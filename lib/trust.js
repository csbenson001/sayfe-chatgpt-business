/**
 * Sayfe.ai — domain trust check for the instant-code path (server-side only).
 *
 * A "work email" alone proves nothing: code farmers register fresh domains with
 * catch-all mailboxes. So a request only gets a code instantly when the domain
 * looks like a real, established business:
 *   - not webmail / disposable / blocklisted
 *   - email is at the registrable domain (no throwaway subdomains)
 *   - domain receives mail (MX)
 *   - domain registered at least MIN_AGE_DAYS ago (RDAP)
 *   - domain serves a real homepage (not parked / for sale / empty)
 *   - request from US or Canada, Turnstile not failed
 * Anything unknown or borderline goes to human review, never straight to reject.
 */
const dns = require('dns').promises;

const MIN_AGE_DAYS = parseInt(process.env.TRUST_MIN_DOMAIN_AGE_DAYS || '365', 10);
// A site that answers but refuses our checker (bot protection) is not a missing site. On a domain this old,
// with the bot check passed, that alone no longer holds up a real business.
const BLOCKED_SITE_MIN_AGE_DAYS = Math.max(MIN_AGE_DAYS, 1095);
const BLOCKED_STATUS = new Set([401, 403, 406, 429, 503]);
const TIMEOUT_MS = 4000;
const INSTANT_COUNTRIES = new Set(['US', 'CA']);

// Second-level public suffixes we see in practice; email at a.b.co.uk is fine.
const SLD = new Set(['co.uk', 'org.uk', 'ac.uk', 'com.au', 'net.au', 'org.au', 'co.nz', 'com.br', 'com.mx', 'co.jp', 'ne.jp', 'or.jp', 'ac.jp',
  'com.vn', 'net.vn', 'io.vn', 'edu.vn', 'gov.vn', 'com.cn', 'net.cn', 'org.cn', 'com.hk', 'com.sg', 'com.tw', 'co.kr', 'ac.kr', 'or.kr', 'ac.th', 'co.th',
  'co.in', 'com.my', 'com.ph', 'com.pk', 'co.za', 'com.tr', 'com.ar', 'us.kg', 'edu.kg', 'eu.cc', 'cc.cd', 'us.ci', 'my.id', 'qzz.io']);

const PARKED = /(domain (is )?for sale|buy this domain|this domain (may be|is) for sale|parked (free|domain)|hugedomains|sedo(parking)?\.com|dan\.com|afternic|godaddy\.com\/domainsearch|domain has expired|coming soon|under construction|future home of|website is under construction|index of \/|default web page|welcome to nginx|it works!|chưa xuất bản|not (yet )?published|site (is )?unpublished)/i;
// Sites whose business IS email / one-time codes: catch-all mailboxes used by code farms.
const MAIL_SERVICE = /(webmail|e-?mail service|email provider|free e-?mail|temporary e-?mail|temp ?mail|disposable|mailbox|login codes|one-time (pass)?code|\botp\b|verification codes?|receive sms|^mailo$)/i;

function registrable(dom) {
  const p = String(dom || '').toLowerCase().split('.').filter(Boolean);
  if (p.length < 2) return dom;
  const last2 = p.slice(-2).join('.');
  return SLD.has(last2) && p.length >= 3 ? p.slice(-3).join('.') : last2;
}

function withTimeout(promise, ms = TIMEOUT_MS) {
  return Promise.race([promise, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);
}

async function checkMx(dom, resolveMx = dns.resolveMx) {
  try { const r = await withTimeout(resolveMx(dom)); return Array.isArray(r) && r.some(x => x && x.exchange && x.exchange !== '.'); }
  catch (_) { return false; }
}

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 SayfeVerify/1.0';
// Registry RDAP servers for the TLDs we see most; anything else uses IANA's bootstrap file (cached per instance).
const RDAP_BASE = { com: 'https://rdap.verisign.com/com/v1/', net: 'https://rdap.verisign.com/net/v1/', org: 'https://rdap.publicinterestregistry.org/rdap/' };
let bootstrap = null;
async function rdapBase(tld, fetchImpl) {
  if (RDAP_BASE[tld]) return RDAP_BASE[tld];
  try {
    if (!bootstrap) { const r = await withTimeout(fetchImpl('https://data.iana.org/rdap/dns.json', { headers: { 'user-agent': UA } })); bootstrap = r.ok ? await r.json() : { services: [] }; }
    const svc = (bootstrap.services || []).find(sv => (sv[0] || []).includes(tld));
    if (svc && svc[1] && svc[1][0]) return svc[1][0].replace(/\/?$/, '/');
  } catch (_) {}
  return 'https://rdap.org/';
}

/** Days since registration via RDAP. Returns { days, err } (days null when unknown). */
async function domainAge(dom, fetchImpl = fetch, now = Date.now()) {
  try {
    const tld = String(dom).split('.').pop();
    const base = await rdapBase(tld, fetchImpl);
    const r = await withTimeout(fetchImpl(`${base}domain/${encodeURIComponent(dom)}`, { headers: { accept: 'application/rdap+json, application/json', 'user-agent': UA }, redirect: 'follow' }), 6000);
    if (!r.ok) return { days: null, err: 'rdap_' + r.status };
    const j = await r.json();
    const ev = (j.events || []).find(e => /registration/i.test(e.eventAction || ''));
    if (!ev || !ev.eventDate) return { days: null, err: 'rdap_no_registration' };
    const t = Date.parse(ev.eventDate);
    return Number.isFinite(t) ? { days: Math.floor((now - t) / 86400e3), err: null } : { days: null, err: 'rdap_bad_date' };
  } catch (e) { return { days: null, err: 'rdap_' + (e.message || 'error').slice(0, 40) }; }
}
async function domainAgeDays(dom, fetchImpl, now) { return (await domainAge(dom, fetchImpl, now)).days; }

/** Fetch the homepage; returns { ok, status, parked, title, bytes, text }. */
async function homepage(dom, fetchImpl = fetch) {
  let err = null, blocked = null;
  const tries = [`https://${dom}/`, `https://www.${dom}/`, `http://${dom}/`];
  for (const url of tries) {
    try {
      const r = await withTimeout(fetchImpl(url, { redirect: 'follow', headers: { 'user-agent': UA, accept: 'text/html,application/xhtml+xml', 'accept-language': 'en-US,en;q=0.9' } }));
      const ctype = (r.headers && r.headers.get && r.headers.get('content-type')) || '';
      if (!r.ok || (ctype && !/html/i.test(ctype))) { err = 'http_' + r.status; if (BLOCKED_STATUS.has(r.status)) blocked = blocked || err; continue; }
      const html = (await r.text()).slice(0, 300000);
      const title = ((/<title[^>]*>([^<]*)<\/title>/i.exec(html) || [])[1] || '').trim();
      const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      const parked = PARKED.test(title) || PARKED.test(text.slice(0, 4000));
      const mailService = MAIL_SERVICE.test(title) || MAIL_SERVICE.test(text.slice(0, 300));
      const ok = !parked && text.length >= 300;
      return { ok, status: r.status, parked, mail_service: mailService, title: title.slice(0, 120), bytes: html.length, text: text.slice(0, 20000), err: ok ? null : (parked ? 'parked' : 'thin_' + text.length) };
    } catch (e) { err = (e.cause && e.cause.code) || e.message || 'error'; }
  }
  return { ok: false, status: null, parked: false, title: '', bytes: 0, text: '', err: String(blocked || err).slice(0, 40) };
}

const GENERIC = new Set(['the', 'and', 'company', 'co', 'inc', 'llc', 'ltd', 'group', 'services', 'service', 'solutions', 'studio', 'labs', 'lab', 'digital',
  'consulting', 'landscaping', 'landscape', 'design', 'software', 'systems', 'technologies', 'technology', 'tech', 'corp', 'corporation', 'partners', 'firm']);
/** Does the homepage plausibly belong to the company named on the form? null = no company given. */
function nameMatches(company, pageText, dom) {
  if (!company) return null;
  const toks = String(company).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(t => t.length >= 4 && !GENERIC.has(t));
  if (!toks.length) return null;
  const hay = (String(pageText || '') + ' ' + String(dom || '')).toLowerCase();
  return toks.some(t => hay.includes(t));
}

/**
 * Run all network checks for a domain. deps lets tests inject fakes.
 * Returns plain JSON safe to store in leads.flags.trust.
 */
async function inspectDomain(emailDomain, deps = {}) {
  const dom = String(emailDomain || '').toLowerCase();
  const reg = registrable(dom);
  const [mx, age, home] = await Promise.all([
    checkMx(dom, deps.resolveMx),
    domainAge(reg, deps.fetch || fetch, deps.now || Date.now()),
    homepage(reg, deps.fetch || fetch),
  ]);
  return { domain: dom, registrable: reg, subdomain: reg !== dom, mx, age_days: age.days, age_err: age.err, home_ok: home.ok, home_parked: home.parked, home_title: home.title, home_err: home.err, mail_service: !!home.mail_service, _text: home.text };
}

/**
 * Pure decision. inputs: { domClass, trust (from inspectDomain), country, turnstile, company,
 *   domainAlreadyIssued, autoIssuedToday, dailyCap, circuitOpen }
 * returns { tier: 'instant'|'review'|'reject', reasons: [] }
 */
function decideTier(i) {
  const reasons = [];
  if (i.domClass === 'blocked' || i.domClass === 'invalid') return { tier: 'reject', reasons: ['domain_' + i.domClass] };
  if (i.turnstile === 'failed') return { tier: 'reject', reasons: ['turnstile_failed'] };
  if (i.domClass === 'webmail') reasons.push('webmail');
  if (i.turnstile === 'missing') reasons.push('bot_check_missing');
  const t = i.trust || {};
  if (t.subdomain) reasons.push('email_on_subdomain');
  if (!t.mx) reasons.push('no_mx');
  if (t.age_days == null) reasons.push('age_unknown');
  else if (t.age_days < MIN_AGE_DAYS) reasons.push('domain_too_new');
  if (!t.home_ok) {
    const m = /^http_(\d+)$/.exec(t.home_err || '');
    const siteBlocked = !t.home_parked && !!m && BLOCKED_STATUS.has(Number(m[1])) && t.age_days >= BLOCKED_SITE_MIN_AGE_DAYS;
    if (!siteBlocked) reasons.push(t.home_parked ? 'homepage_parked' : 'no_homepage');
    else if (i.turnstile !== 'passed') reasons.push('homepage_blocked');
  }
  if (t.mail_service) reasons.push('site_is_email_service');
  if (i.nameMatch === false) reasons.push('company_not_on_site');
  if (!INSTANT_COUNTRIES.has(String(i.country || '').toUpperCase())) reasons.push('outside_us_ca');
  if (i.domainAlreadyIssued) reasons.push('domain_already_has_code');
  if (i.circuitOpen) reasons.push('verification_spike');
  if (i.dailyCap != null && i.autoIssuedToday >= i.dailyCap) reasons.push('daily_auto_cap_reached');
  // A fresh domain AND no real homepage AND company not on site is the code-farm signature.
  if (reasons.includes('domain_too_new') && (reasons.includes('no_homepage') || reasons.includes('homepage_parked'))) return { tier: 'reject', reasons };
  return { tier: reasons.length ? 'review' : 'instant', reasons };
}

module.exports = { registrable, checkMx, domainAge, domainAgeDays, homepage, nameMatches, inspectDomain, decideTier, MIN_AGE_DAYS };
