/**
 * GET  /api/done?t=TOKEN — "my workspace is set up" confirmation page (button only; scanners can't trigger it).
 * POST /api/done (t=TOKEN) — records a self-reported setup and sends the onboarding kit.
 * OpenAI's partner dashboard gives little visibility, so the customer's own "done" is our redemption signal.
 */
const G = require('./_gate');
const TOKEN_RE = /^[a-f0-9]{48}$/;

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const src = req.method === 'POST' ? (typeof req.body === 'string' ? Object.fromEntries(new URLSearchParams(req.body)) : (req.body || {})) : (req.query || {});
  const t = String(src.t || '');
  if (!TOKEN_RE.test(t)) return res.status(400).send(G.page('Invalid link', '<h1>That link isn\'t valid</h1><p>Use the link from your setup email, or just reply to that email.</p>'));
  try {
    const rows = await G.sbJson(`leads?verify_token=eq.${t}&select=id,email,name,company,industry,status,flags`);
    const lead = rows[0];
    if (!lead || !['issued', 'redeemed'].includes(lead.status)) return res.status(404).send(G.page('Not found', '<h1>We couldn\'t match that link</h1><p>Reply to your setup email and we\'ll sort it out.</p>'));
    if (req.method === 'GET') {
      if (lead.status === 'redeemed') return res.status(200).send(G.page('Thanks', '<h1>You\'re on our list</h1><p>Your onboarding kit is on its way (check your inbox). Reply to that email any time.</p><a class="btn" href="/">Back to Sayfe.ai</a>'));
      return res.status(200).send(G.page('Workspace set up?', `<h1>Is your workspace set up?</h1><p>Confirm and we'll email your free onboarding kit: admin and SSO checklist, the 50-prompt guide, and a time to walk your team through your industry Starter Pack.</p>
<form method="POST" action="/api/done"><input type="hidden" name="t" value="${t}"><button class="btn" style="border:0;font:inherit;cursor:pointer" type="submit">Yes, it's set up</button></form>
<p style="margin-top:18px;font-size:.9rem">Hit a snag at checkout? Reply to your setup email instead.</p>`));
    }
    if (lead.status !== 'redeemed') {
      const now = new Date().toISOString();
      await G.sbJson(`leads?id=eq.${lead.id}`, { method: 'PATCH', headers: { 'Prefer': 'return=minimal' }, body: JSON.stringify({ status: 'redeemed' }) });
      await G.sbJson(`promo_codes?lead_id=eq.${lead.id}`, { method: 'PATCH', headers: { 'Prefer': 'return=minimal' }, body: JSON.stringify({ status: 'redeemed', redeemed_at: now, notes: 'self-reported' }) });
      await G.sbJson('code_events', { method: 'POST', headers: { 'Prefer': 'return=minimal' }, body: JSON.stringify({ lead_id: lead.id, event: 'reported_setup', actor: 'customer' }) });
      const first = (lead.name || '').split(' ')[0];
      try {
        await G.sendEmail({ to: lead.email, subject: 'Your ChatGPT Business onboarding kit — Sayfe.ai',
          text: `${first ? 'Hi ' + first + ',' : 'Hello,'}\n\nCongratulations on setting up ChatGPT Business. Your free onboarding kit:\n\n1. Admin checklist: invite your team from Settings > Members, turn on SSO if you use Google Workspace or Microsoft 365, and review data controls.\n2. 50 ready-to-use business prompts: ${G.SITE}/free-guide\n3. Your industry Starter Pack (six custom GPTs): ${G.SITE}/#starter-packs\n\nWant us to set up the Starter Pack with your team? Reply with two times that work and we'll book a 30-minute walkthrough. It's free.\n\nSayfe.ai — OpenAI SMB Channel Partner` });
      } catch (e) { console.error('onboarding email', e.message); }
      await G.notifyOwner(`Workspace set up: ${lead.email}`, `${lead.email} | ${lead.company || ''} | ${lead.industry || ''} reported their ChatGPT Business workspace is set up. Onboarding kit sent; consulting follow-up opportunity.`);
    }
    return res.status(200).send(G.page('Thanks', '<h1>Thanks, that\'s recorded</h1><p>Your onboarding kit is on its way to your inbox. Reply to it any time to book a free walkthrough with your team.</p><a class="btn" href="/">Back to Sayfe.ai</a>'));
  } catch (e) {
    console.error('done failed', e.message);
    return res.status(500).send(G.page('Error', '<h1>Something went wrong</h1><p>Please try again in a minute.</p>'));
  }
};
