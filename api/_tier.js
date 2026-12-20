/** Final tier for a verified lead: trust signals stored at request time + live caps. Server-side only. */
const G = require('./_gate');
const { decideTier } = require('../lib/trust');

const DAILY_CAP = () => parseInt(process.env.AUTO_ISSUE_DAILY_CAP || '15', 10);
const AUTO_ON = () => (process.env.AUTO_ISSUE || 'on') !== 'off'; // kill switch: set AUTO_ISSUE=off in Vercel

async function finalTier(lead, { circuitOpen = false } = {}) {
  const f = lead.flags || {};
  const dom = G.domainOf(lead.email);
  const since = new Date(Date.now() - 86400e3).toISOString();
  const [domainIssued, autoToday] = await Promise.all([
    G.sbCount(`leads?status=in.(issued,redeemed)&email=like.${encodeURIComponent('*@' + dom)}`),
    G.sbCount(`code_events?event=eq.issued&actor=eq.auto&at=gte.${since}`),
  ]);
  const d = decideTier({
    domClass: f.domain, trust: f.trust, country: lead.country || f.country, turnstile: f.turnstile, nameMatch: f.name_match,
    domainAlreadyIssued: domainIssued > 0, autoIssuedToday: autoToday, dailyCap: DAILY_CAP(), circuitOpen,
  });
  if (!AUTO_ON() && d.tier === 'instant') return { tier: 'review', reasons: ['auto_issue_off'] };
  return d;
}

module.exports = { finalTier };
