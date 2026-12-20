/**
 * Admin only (X-Admin-Token).
 *  GET  /api/issue            → pending verified leads (the digest view) + vault counts
 *  POST /api/issue {lead_id}  → issue next available code to that lead and email it
 *  POST /api/issue {lead_id, reject:true, reason} → reject without issuing
 */
const G = require('./_gate');

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!G.adminOk(req)) return res.status(401).json({ error: 'unauthorized' });

  if (req.method === 'GET') {
    try {
      const pending = await G.sbJson(`leads?status=eq.verified&select=id,email,verified_at,name,company,industry,team_size,message,source,referrer,country,score,flags,created_at&order=score.desc,verified_at.asc&limit=100`);
      const [avail, issued] = await Promise.all([G.sbCount('promo_codes?status=eq.available'), G.sbCount('promo_codes?status=eq.issued')]);
      return res.status(200).json({ pending, codes: { available: avail, issued } });
    } catch (e) { return res.status(500).json({ error: e.message }); }
  }

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const b = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body) || {};
  const leadId = String(b.lead_id || '');
  if (!/^[0-9a-f-]{36}$/.test(leadId)) return res.status(400).json({ error: 'lead_id required' });

  if (b.reject) {
    try {
      await G.sbJson(`leads?id=eq.${leadId}`, { method: 'PATCH', headers: { 'Prefer': 'return=minimal' }, body: JSON.stringify({ status: 'rejected', flags_reason: undefined }) });
      await G.sbJson('code_events', { method: 'POST', headers: { 'Prefer': 'return=minimal' }, body: JSON.stringify({ lead_id: leadId, event: 'rejected', actor: b.actor || 'admin', detail: { reason: b.reason || null } }) });
      return res.status(200).json({ ok: true, rejected: leadId });
    } catch (e) { return res.status(500).json({ error: e.message }); }
  }

  let lead;
  try { const rows = await G.sbJson(`leads?id=eq.${leadId}&select=id,email,name,company,status,verify_token`); lead = rows[0]; } catch (e) { return res.status(500).json({ error: e.message }); }
  if (!lead) return res.status(404).json({ error: 'lead not found' });
  if (lead.status === 'issued' || lead.status === 'redeemed') return res.status(409).json({ error: 'already issued' });
  // Approving a review-tier lead: mark approved so issue_code accepts it.
  if (lead.status !== 'verified' && lead.status !== 'approved') {
    try { await G.sbJson(`leads?id=eq.${leadId}`, { method: 'PATCH', headers: { 'Prefer': 'return=minimal' }, body: JSON.stringify({ status: 'approved' }) }); lead.status = 'approved'; }
    catch (e) { return res.status(500).json({ error: e.message }); }
  }
  try {
    const code = await G.issueAndEmail(lead, b.actor || 'admin');
    if (!code.emailed) return res.status(502).json({ error: 'code issued but email failed; resend manually', code_id: code.code_id });
    return res.status(200).json({ ok: true, lead_id: leadId, code_id: code.code_id, email: lead.email });
  } catch (e) {
    const m = e.message;
    return res.status(m === 'ALREADY_ISSUED' ? 409 : /NO_CODES|NOT_VERIFIED|NOT_FOUND/.test(m) ? 422 : 500).json({ error: m });
  }
};
