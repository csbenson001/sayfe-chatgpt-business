/**
 * GET  /api/verify?t=TOKEN — confirms the requester's email (idempotent). For an instant-tier
 *      domain it shows a one-click button; for everyone else it explains the manual check.
 * POST /api/verify (t=TOKEN) — issues the code and shows it on screen (also emailed).
 * Issuing needs a POST so mail-scanner link prefetching (Outlook Safe Links etc.) can't burn codes.
 */
const G = require('./_gate');
const { finalTier } = require('./_tier');

const TOKEN_RE = /^[a-f0-9]{48}$/;
const PROMO = '20% off up to five ChatGPT Business Standard seats for 48 months';
const SELECT = 'id,status,verified_at,email,name,company,country,flags,team_size,verify_token';

function bad(res, code, h, p) { return res.status(code).send(G.page(h, `<h1>${h}</h1><p>${p}</p><a class="btn" href="/get-started">Back to Get Started</a>`)); }

function linkPage(res, first, codeUrl, emailed, token) {
  return res.status(200).send(G.page('Your setup link', `<h1>${first ? 'You\'re all set, ' + G.esc(first) : 'You\'re all set'}</h1>
<p>Your personal setup link opens OpenAI's own checkout with the partner promotion applied: <strong style="color:#fff">${PROMO}</strong> on monthly billing.</p>
<a class="btn" href="${G.esc(codeUrl)}" rel="noopener">Set up ChatGPT Business</a>
<p style="margin-top:20px;font-size:.9rem">${emailed ? 'We also emailed this link to you.' : 'Save this page: our email to you may be delayed.'} It works once, for one workspace, so please don't share it.</p>
<p style="font-size:.9rem">Workspace set up? <a style="color:#7cc0ff" href="/api/done?t=${token}">Tell us</a> and we'll send your free onboarding kit.</p>`));
}

function reviewPage(res, reasons) {
  const webmail = (reasons || []).includes('webmail');
  const p = webmail
    ? 'OpenAI\'s partner promotion is for businesses, so we check the company behind each request. Reply to our email with your company website, or request again with your work email for an instant link.'
    : 'Your business domain needs a quick manual check. We\'ll email your setup link within one business day. If it helps, reply to our email with your company website.';
  return res.status(200).send(G.page('Request confirmed', `<h1>Thanks, you're confirmed</h1><p>${p}</p><p style="font-size:.9rem">Sayfe.ai is an OpenAI SMB Channel Partner.</p><a class="btn" href="/">Back to Sayfe.ai</a>`));
}

async function existingCode(leadId) {
  const rows = await G.sbJson(`promo_codes?lead_id=eq.${leadId}&select=code_url&limit=1`);
  return rows[0] && rows[0].code_url;
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Referrer-Policy', 'no-referrer');
  const src = req.method === 'POST' ? (typeof req.body === 'string' ? Object.fromEntries(new URLSearchParams(req.body)) : (req.body || {})) : (req.query || {});
  const t = String(src.t || '');
  if (!TOKEN_RE.test(t)) return bad(res, 400, 'That link isn\'t valid', 'Please use the link from your confirmation email, or request again from the site.');

  try {
    const rows = await G.sbJson(`leads?verify_token=eq.${t}&select=${SELECT}`);
    if (!rows.length) return bad(res, 404, 'We couldn\'t find that request', 'Please request again from the site.');
    let lead = rows[0];
    const first = (lead.name || '').split(' ')[0];

    if (lead.status === 'issued' || lead.status === 'redeemed') {
      const url = await existingCode(lead.id);
      if (url) return linkPage(res, first, url, true, t);
    }

    // Confirm the email (both methods). Circuit breaker: a burst of confirmations = catch-all mailbox automation.
    let circuitOpen = false;
    if (lead.status === 'new') {
      const hour = new Date(Date.now() - 3600e3).toISOString();
      const recent = await G.sbCount(`leads?verified_at=gte.${hour}`);
      circuitOpen = recent >= 20;
      const newStatus = circuitOpen ? 'suspect' : 'verified';
      await G.sbJson(`leads?id=eq.${lead.id}`, { method: 'PATCH', headers: { 'Prefer': 'return=minimal' }, body: JSON.stringify({ status: newStatus, verified_at: new Date().toISOString() }) });
      await G.sbJson('code_events', { method: 'POST', headers: { 'Prefer': 'return=minimal' }, body: JSON.stringify({ lead_id: lead.id, event: 'verified', actor: 'customer' }) });
      lead = { ...lead, status: newStatus };
    }
    if (lead.status === 'rejected') return bad(res, 200, 'We couldn\'t verify this request', 'Please email us from your work address with your company website and we\'ll take a look.');

    const decision = lead.status === 'verified' ? await finalTier(lead, { circuitOpen }) : { tier: 'review', reasons: ['status_' + lead.status] };

    if (decision.tier !== 'instant') {
      if (req.method === 'GET' && !(lead.flags && lead.flags.review_notified)) {
        await G.sbJson(`leads?id=eq.${lead.id}`, { method: 'PATCH', headers: { 'Prefer': 'return=minimal' }, body: JSON.stringify({ flags: { ...(lead.flags || {}), review_notified: true, final_reasons: decision.reasons } }) }).catch(() => {});
        // Email the owner only for near-misses (likely real business held by a guardrail). Everything else waits in GET /api/issue.
        const NEAR_MISS = new Set(['homepage_blocked', 'age_unknown', 'no_mx', 'company_not_on_site', 'domain_already_has_code', 'daily_auto_cap_reached', 'auto_issue_off', 'trust_check_error']);
        // A missing bot check alone is not worth an email, but alongside a blocked site on a long-established domain it is.
        if (decision.reasons.includes('homepage_blocked')) NEAR_MISS.add('bot_check_missing');
        if (lead.status === 'verified' && (decision.reasons || []).length && decision.reasons.every(r => NEAR_MISS.has(r))) {
          await G.notifyOwner(`Review: ${lead.email} (${(decision.reasons || []).join(', ')})`,
            `${lead.email} | ${lead.company || ''} | seats ${lead.team_size || '?'} | ${lead.country || ''}\nReasons: ${(decision.reasons || []).join(', ')}\nTrust: ${JSON.stringify((lead.flags || {}).trust || {})}\n\nApprove: POST /api/issue {"lead_id":"${lead.id}"} with your admin token.`);
        }
      }
      return reviewPage(res, decision.reasons);
    }

    if (req.method === 'GET') {
      return res.status(200).send(G.page('Email confirmed', `<h1>Email confirmed</h1><p>Your business checks out. Your setup link includes OpenAI's partner promotion: <strong style="color:#fff">${PROMO}</strong>.</p>
<form method="POST" action="/api/verify"><input type="hidden" name="t" value="${t}"><button class="btn" style="border:0;font:inherit;cursor:pointer" type="submit">Show my setup link</button></form>
<p style="margin-top:20px;font-size:.85rem">Sayfe.ai is an OpenAI SMB Channel Partner.</p>`));
    }

    let code;
    try { code = await G.issueAndEmail(lead, 'auto'); }
    catch (e) {
      if (e.message === 'ALREADY_ISSUED') { const url = await existingCode(lead.id); if (url) return linkPage(res, first, url, true, t); }
      console.error('auto issue failed', e.message);
      await G.notifyOwner(`Auto-issue failed: ${lead.email} (${e.message})`, `Lead ${lead.id} passed every check but issuing failed: ${e.message}. Codes may be exhausted.`);
      return reviewPage(res, []);
    }
    await G.notifyOwner(`Code issued: ${lead.email}`, `${lead.email} | ${lead.company || ''} | seats ${lead.team_size || '?'} | ${lead.country || ''}\nIssued automatically. Domain age ${((lead.flags || {}).trust || {}).age_days} days, homepage "${((lead.flags || {}).trust || {}).home_title || ''}".`);
    return linkPage(res, first, code.code_url, code.emailed, t);
  } catch (e) {
    console.error('verify failed', e.message);
    return res.status(500).send(G.page('Error', '<h1>Something went wrong</h1><p>Please try the link again in a minute.</p>'));
  }
};
