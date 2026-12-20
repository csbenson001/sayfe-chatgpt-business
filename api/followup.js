/**
 * GET /api/followup (admin / Vercel Cron, daily). Two nudges for issued-but-not-confirmed links:
 *   day 2: "any trouble at checkout?"   day 7: last reminder.
 * Leads who clicked "it's set up" (status redeemed) get nothing.
 */
const G = require('./_gate');

const DAY = 86400e3;

function nudge(n, first, doneUrl) {
  const hi = first ? 'Hi ' + first + ',' : 'Hello,';
  if (n === 1) return { subject: 'Any trouble with your ChatGPT Business link? — Sayfe.ai',
    text: `${hi}\n\nQuick check on the ChatGPT Business setup link we sent. If checkout went fine, one click helps us send your free onboarding kit:\n${doneUrl}\n\nIf something went wrong (seat count, an existing workspace, billing), just reply and we'll fix it.\n\nSayfe.ai — OpenAI SMB Channel Partner` };
  return { subject: 'Your 20% ChatGPT Business link is still waiting — Sayfe.ai',
    text: `${hi}\n\nYour personal setup link (20% off up to five Standard seats for 48 months) hasn't been confirmed yet. It's in our first email to you, subject "Your ChatGPT Business setup link".\n\nAlready set up? Tell us here: ${doneUrl}\nChanged your mind or need help? Reply and let us know.\n\nThis is our last reminder.\n\nSayfe.ai — OpenAI SMB Channel Partner` };
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!G.adminOk(req)) return res.status(401).json({ error: 'unauthorized' });
  const now = Date.now();
  let sent = 0, failed = 0;
  try {
    const due = await G.sbJson(`leads?status=eq.issued&issued_at=lte.${new Date(now - 2 * DAY).toISOString()}&select=id,email,name,flags,issued_at,followup_sent_at,verify_token&limit=100`);
    for (const l of due) {
      const f = l.flags || {};
      const age = now - Date.parse(l.issued_at);
      const n = !l.followup_sent_at ? 1 : (!f.nudge2_at && age >= 7 * DAY ? 2 : 0);
      if (!n) continue;
      const first = (l.name || '').split(' ')[0];
      try {
        await G.sendEmail({ to: l.email, ...nudge(n, first, `${G.SITE}/api/done?t=${l.verify_token}`) });
        const patch = n === 1 ? { followup_sent_at: new Date().toISOString() } : { flags: { ...f, nudge2_at: new Date().toISOString() } };
        await G.sbJson(`leads?id=eq.${l.id}`, { method: 'PATCH', headers: { 'Prefer': 'return=minimal' }, body: JSON.stringify(patch) });
        await G.sbJson('code_events', { method: 'POST', headers: { 'Prefer': 'return=minimal' }, body: JSON.stringify({ lead_id: l.id, event: 'nudge_' + n, actor: 'cron' }) });
        sent++;
      } catch (e) { failed++; console.error('followup', l.id, e.message); }
    }
    return res.status(200).json({ ok: true, sent, failed });
  } catch (e) { return res.status(500).json({ error: e.message }); }
};

module.exports.nudge = nudge;
