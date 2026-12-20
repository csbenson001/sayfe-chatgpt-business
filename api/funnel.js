/**
 * Admin only (X-Admin-Token).
 *  GET /api/funnel                 → funnel counts (7 and 30 days) + code vault
 *  GET /api/funnel?replay=verified → re-run the trust check on stored leads of that status (read-only, max 60)
 *  GET /api/funnel?domains=a.com,b.com&country=US → trust check for ad-hoc domains (read-only)
 */
const G = require('./_gate');
const T = require('../lib/trust');

async function counts(days) {
  const since = new Date(Date.now() - days * 86400e3).toISOString();
  const c = (q) => G.sbCount(q);
  const [requests, rejected, confirmed, issued, auto, reported] = await Promise.all([
    c(`leads?created_at=gte.${since}`), c(`leads?created_at=gte.${since}&status=eq.rejected`),
    c(`code_events?event=eq.verified&at=gte.${since}`), c(`code_events?event=eq.issued&at=gte.${since}`),
    c(`code_events?event=eq.issued&actor=eq.auto&at=gte.${since}`), c(`code_events?event=eq.reported_setup&at=gte.${since}`),
  ]);
  return { days, requests, rejected, confirmed, issued, issued_auto: auto, reported_setup: reported };
}

async function check(dom, country, company) {
  const t = await T.inspectDomain(dom);
  const nameMatch = T.nameMatches(company, t._text, dom); delete t._text;
  const d = T.decideTier({ domClass: G.classifyDomain(dom), trust: t, country, turnstile: 'unconfigured', nameMatch });
  return { domain: dom, company: company || null, tier: d.tier, reasons: d.reasons, age_days: t.age_days, mx: t.mx, home_ok: t.home_ok, home_title: t.home_title };
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const q = req.query || {};
  // Ad-hoc domain checks hold no lead data, so previews allow them without a token (for holdout replays).
  const previewDomains = process.env.VERCEL_ENV === 'preview' && q.domains;
  if (!previewDomains && !G.adminOk(req)) return res.status(401).json({ error: 'unauthorized' });
  try {
    if (q.domains) {
      const doms = String(q.domains).split(',').map(s => s.trim().toLowerCase()).filter(Boolean).slice(0, 40);
      const out = await Promise.all(doms.map(d => check(d, String(q.country || 'US'), null)));
      return res.status(200).json({ results: out });
    }
    if (q.replay) {
      const status = String(q.replay).replace(/[^a-z]/g, '');
      const rows = await G.sbJson(`leads?status=eq.${status}&select=email,company,country&order=created_at.desc&limit=400`);
      const seen = new Map();
      for (const r of rows) { const d = G.domainOf(r.email); if (!seen.has(d)) seen.set(d, r); }
      const list = [...seen.entries()].slice(0, parseInt(q.limit || '60', 10));
      const results = [];
      for (let i = 0; i < list.length; i += 10) {
        results.push(...await Promise.all(list.slice(i, i + 10).map(([d, r]) => check(d, r.country, r.company))));
      }
      const tally = results.reduce((a, r) => (a[r.tier] = (a[r.tier] || 0) + 1, a), {});
      return res.status(200).json({ status, domains: results.length, tally, results });
    }
    const [w, m, available, issuedCodes] = await Promise.all([counts(7), counts(30), G.sbCount('promo_codes?status=eq.available'), G.sbCount('promo_codes?status=in.(issued,redeemed)')]);
    return res.status(200).json({ week: w, month: m, codes: { available, issued: issuedCodes } });
  } catch (e) { return res.status(500).json({ error: e.message }); }
};
