/**
 * Sayfe.ai — shared helpers for the promo-code gate (server-side only).
 * Never import this from client code. Codes and keys never leave the server.
 */
const crypto = require('crypto');

const SB_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const SB_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
// Preview deployments use their own branch URL so the full flow can be tested before production.
const PREVIEW_HOST = process.env.VERCEL_ENV === 'preview' && (process.env.VERCEL_BRANCH_URL || process.env.VERCEL_URL);
const SITE = (PREVIEW_HOST ? `https://${PREVIEW_HOST}` : (process.env.SITE_URL || 'https://sayfeai.com')).replace(/\/$/, '');
const FROM = 'Sayfe.ai <onboarding@onboarding.sayfe.ai>';
const REPLY_TO = process.env.NOTIFY_EMAIL || 'csbenson001@gmail.com';

const WEBMAIL = new Set(['gmail.com','yahoo.com','hotmail.com','outlook.com','live.com','aol.com','icloud.com','me.com','msn.com','proton.me','protonmail.com','zohomail.com','zoho.com','qq.com','163.com','126.com','yandex.com','mail.com','gmx.com','ymail.com']);
const BLOCKLIST = ['joinnepi.org','amazo.de5.net','nidi.cc.cd','nvdi.us.ci','bookskidssucceed.org','aefde.org','pkppkq.bond','gihb.cc.cd','aemzon.cc.cd','dpdns.org','it.com','sub2api.it.com','eiben.it.com','mysuperlee.me','querynara.com','metriforgeworks.com','firmaxonapp.com','prismavellabs.com','sensinya.com','cogniferraai.com','deaptos.com','novusu.uk','lk1950.online'];
const BLOCK_TLD = /\.(cd|ci|bond|xyz|top|icu|cfd|sbs|buzz|click|rest|online|site|shop|store|me)$/i;
const BROWSER_UA = /Mozilla\/5\.0 .*(Chrome|Safari|Firefox|Edg|OPR|CriOS|FxiOS)\//;
const DISPOSABLE = /(mailinator|guerrillamail|10minutemail|tempmail|temp-mail|yopmail|trashmail|sharklasers|getnada|dispostable|fakeinbox|maildrop|throwaway)/i;

function sb(path, opts = {}) {
  if (!SB_URL || !SB_KEY) throw new Error('Supabase server credentials not configured');
  return fetch(`${SB_URL}/rest/v1/${path}`, {
    ...opts,
    headers: { 'apikey': SB_KEY, 'Authorization': `Bearer ${SB_KEY}`, 'Content-Type': 'application/json', ...(opts.headers || {}) },
  });
}
async function sbJson(path, opts) { const r = await sb(path, opts); const t = await r.text(); if (!r.ok) throw new Error(`supabase ${r.status}: ${t.slice(0, 300)}`); return t ? JSON.parse(t) : null; }
async function sbCount(path) { const r = await sb(path, { method: 'HEAD', headers: { 'Prefer': 'count=exact' } }); const cr = r.headers.get('content-range') || ''; return parseInt(cr.split('/')[1] || '0', 10) || 0; }

async function sendEmail({ to, subject, html, text }) {
  const key = process.env.RESEND_API_KEY; if (!key) throw new Error('RESEND_API_KEY not configured');
  const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${key}` },
    body: JSON.stringify({ from: FROM, to: [to], reply_to: REPLY_TO, subject, html, text }) });
  const body = await r.text(); if (!r.ok) throw new Error(`resend ${r.status}: ${body.slice(0, 300)}`); return JSON.parse(body);
}

function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function same(a, b) { return !!a && !!b && a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b)); }
function adminOk(req) {
  const h = req.headers['x-admin-token'] || (req.query && req.query.token) || '';
  if (same(h, process.env.LEAD_ADMIN_TOKEN)) return true;
  const bearer = (req.headers['authorization'] || '').replace(/^Bearer\s+/i, '');
  return same(bearer, process.env.CRON_SECRET); // Vercel Cron
}
function clientIp(req) { return ((req.headers['x-forwarded-for'] || '').split(',')[0] || req.socket?.remoteAddress || '').trim(); }
function domainOf(email) { return (email.split('@')[1] || '').toLowerCase(); }

function classifyDomain(dom) {
  if (!dom) return 'invalid';
  if (BLOCKLIST.some(b => dom === b || dom.endsWith('.' + b)) || BLOCK_TLD.test(dom) || DISPOSABLE.test(dom)) return 'blocked';
  if (WEBMAIL.has(dom)) return 'webmail';
  return 'business';
}

function page(title, body) {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} — Sayfe.ai</title><meta name="robots" content="noindex">
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;700&display=swap" rel="stylesheet">
<style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Figtree',system-ui,sans-serif;background:#0a2240;color:#fff;display:flex;align-items:center;justify-content:center;min-height:100vh;padding:24px;text-align:center}.card{max-width:520px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:48px 36px}h1{font-size:1.6rem;margin-bottom:12px}p{color:rgba(255,255,255,.7);line-height:1.7;margin-bottom:16px}a.btn,button.btn{display:inline-block;border:0;font:inherit;font-weight:600;cursor:pointer;background:#2d8cf0;color:#fff;padding:14px 32px;border-radius:100px;text-decoration:none;font-weight:600;margin-top:8px}</style></head>
<body><div class="card">${body}</div></body></html>`;
}

/** Claim the next code for a verified lead via the issue_code RPC. Returns {code_id, code_url} or throws Error(REASON). */
async function claimCode(leadId, email, actor) {
  const r = await sb('rpc/issue_code', { method: 'POST', body: JSON.stringify({ p_lead: leadId, p_email: email, p_actor: actor }) });
  const t = await r.text();
  if (!r.ok) { const m = /ALREADY_ISSUED|LEAD_NOT_VERIFIED|NO_CODES_AVAILABLE|LEAD_NOT_FOUND/.exec(t); throw new Error(m ? m[0] : t.slice(0, 200)); }
  return JSON.parse(t)[0];
}

// Requests for more than five seats get a note about larger-team options (the promo covers five).
function largeTeam(seats) { const n = parseInt(String(seats || '').replace(/[^0-9]/g, ' ').trim().split(' ')[0], 10); return Number.isFinite(n) && n > 5; }
const LARGE_TEXT = "You mentioned a larger team. The promotion covers your first five seats; extra seats are list price. If you're planning a bigger rollout, we also help with larger teams: ChatGPT Enterprise, company-wide rollout and training, and custom AI agents connected to your own systems. Just reply to this email and we'll set up a quick call.";

function codeEmail(first, codeUrl, doneUrl, seats) {
  const hi = first ? 'Hi ' + first + ',' : 'Hello,';
  const big = largeTeam(seats);
  return {
    subject: 'Your ChatGPT Business setup link (20% off up to 5 seats) — Sayfe.ai',
    text: `${hi}\n\nHere is your ChatGPT Business setup link with OpenAI's partner promotion applied:\n\n${codeUrl}\n\nHow it works: the link opens OpenAI's own checkout. Choose Standard seats on monthly billing; the first five are 20% off list for 48 months (4 seats = $80/month instead of $100). Seats beyond five are list price. The link works once, for one workspace, so please don't share it.\n\n${big ? LARGE_TEXT + '\n\n' : ''}When your workspace is set up, tell us here and we'll send your free onboarding kit (admin setup, SSO, your industry Starter Pack):\n${doneUrl}\n\nQuestions or a problem at checkout? Just reply to this email.\n\nSayfe.ai — OpenAI SMB Channel Partner`,
    html: page('Your setup link', `<h1>${first ? 'Hi ' + esc(first) + ', here\'s your setup link' : 'Here\'s your setup link'}</h1><p>It opens OpenAI's own checkout with the partner promotion applied: <strong style="color:#fff">20% off up to five Standard seats for 48 months</strong> on monthly billing (4 seats = $80/month instead of $100). Seats beyond five are list price.</p><a class="btn" href="${esc(codeUrl)}">Set up ChatGPT Business</a><p style="margin-top:20px;font-size:.9rem">This link works once, for one workspace. Please don't share it.</p>${big ? '<p>' + esc(LARGE_TEXT) + '</p>' : ''}<p style="font-size:.9rem">Done? <a style="color:#7cc0ff" href="${esc(doneUrl)}">Tell us your workspace is set up</a> and we'll send your free onboarding kit.</p><p style="font-size:.85rem">Problem at checkout? Reply to this email. Sayfe.ai is an OpenAI SMB Channel Partner.</p>`),
  };
}

/** Claim a code, email it, log events. Returns { code_id, code_url, emailed }. */
async function issueAndEmail(lead, actor) {
  const code = await claimCode(lead.id, lead.email, actor);
  const first = (lead.name || '').split(' ')[0];
  const doneUrl = `${SITE}/api/done?t=${lead.verify_token || ''}`;
  let emailed = false;
  try {
    const m = codeEmail(first, code.code_url, doneUrl, lead.team_size);
    const mail = await sendEmail({ to: lead.email, ...m });
    emailed = true;
    await sbJson('code_events', { method: 'POST', headers: { 'Prefer': 'return=minimal' }, body: JSON.stringify({ code_id: code.code_id, lead_id: lead.id, event: 'emailed', actor: 'api', detail: { resend_id: mail.id } }) });
  } catch (e) {
    console.error('code email failed', e.message);
    await sbJson('code_events', { method: 'POST', headers: { 'Prefer': 'return=minimal' }, body: JSON.stringify({ code_id: code.code_id, lead_id: lead.id, event: 'email_failed', actor: 'api', detail: { error: e.message } }) }).catch(() => {});
  }
  return { ...code, emailed };
}

async function notifyOwner(subject, text) {
  if (!process.env.RESEND_API_KEY) return;
  try { await sendEmail({ to: process.env.NOTIFY_EMAIL || 'csbenson001@gmail.com', subject, text }); } catch (e) { console.error('notify owner', e.message); }
}

module.exports = { largeTeam, claimCode, codeEmail, issueAndEmail, notifyOwner, BROWSER_UA, sb, sbJson, sbCount, sendEmail, esc, adminOk, clientIp, domainOf, classifyDomain, page, SITE, WEBMAIL };
