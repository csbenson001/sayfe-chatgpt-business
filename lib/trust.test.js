import { describe, test, expect } from 'vitest';
import T from './trust.js';
import followup from '../api/followup.js';

const NOW = Date.parse('2026-12-19T00:00:00Z');
const daysAgo = (d) => new Date(NOW - d * 86400e3).toISOString();

function fakeFetch({ regDate, html, status = 200, ctype = 'text/html' }) {
  return async (url) => {
    if (/rdap|iana/.test(url)) {
      if (!regDate) return { ok: false, status: 404, json: async () => ({}) };
      return { ok: true, status: 200, json: async () => ({ events: [{ eventAction: 'registration', eventDate: regDate }] }) };
    }
    if (html == null) throw new Error('ENOTFOUND');
    return { ok: status < 400, status, headers: { get: () => ctype }, text: async () => html };
  };
}
const mxYes = async () => [{ exchange: 'mx.example.net', priority: 10 }];
const mxNo = async () => { throw new Error('ENODATA'); };
const REAL_SITE = '<html><title>Maple Ledger CPA | Bookkeeping in Austin</title><body>' + 'Maple Ledger CPA provides tax and bookkeeping for small businesses in Austin, Texas. '.repeat(10) + '</body></html>';

const base = { domClass: 'business', country: 'US', turnstile: 'passed', nameMatch: true, domainAlreadyIssued: false, autoIssuedToday: 0, dailyCap: 15, circuitOpen: false };

describe('registrable domain', () => {
  test('strips subdomains, keeps second-level suffixes', () => {
    expect(T.registrable('portal.aurynova.com')).toBe('aurynova.com');
    expect(T.registrable('mail.firm.co.uk')).toBe('firm.co.uk');
    expect(T.registrable('lscv.com.vn')).toBe('lscv.com.vn');
    expect(T.registrable('maplecpa.com')).toBe('maplecpa.com');
  });
});

describe('inspectDomain + decideTier', () => {
  test('established CPA firm with a real site gets an instant code', async () => {
    const t = await T.inspectDomain('maplecpa.com', { resolveMx: mxYes, fetch: fakeFetch({ regDate: daysAgo(3000), html: REAL_SITE }), now: NOW });
    expect(t).toMatchObject({ mx: true, home_ok: true, subdomain: false });
    expect(t.age_days).toBeGreaterThan(2900);
    const nm = T.nameMatches('Maple Ledger CPA', t._text, 'maplecpa.com');
    expect(nm).toBe(true);
    expect(T.decideTier({ ...base, trust: t, nameMatch: nm })).toEqual({ tier: 'instant', reasons: [] });
  });

  test('code-farm pattern: fresh gibberish domain, no website → reject', async () => {
    const t = await T.inspectDomain('daishafage.com', { resolveMx: mxYes, fetch: fakeFetch({ regDate: daysAgo(20), html: null }), now: NOW });
    const d = T.decideTier({ ...base, trust: t, nameMatch: null });
    expect(d.tier).toBe('reject');
    expect(d.reasons).toEqual(expect.arrayContaining(['domain_too_new', 'no_homepage']));
  });

  test('parked domain counts as no homepage', async () => {
    const t = await T.inspectDomain('swoonyfph.com', { resolveMx: mxYes, fetch: fakeFetch({ regDate: daysAgo(40), html: '<title>swoonyfph.com is for sale</title><body>This domain is for sale. Buy this domain today. ' + 'x'.repeat(400) + '</body>' }), now: NOW });
    expect(t.home_parked).toBe(true);
    expect(T.decideTier({ ...base, trust: t }).tier).toBe('reject');
  });

  test('email on a throwaway subdomain of an old domain → review, not instant', async () => {
    const t = await T.inspectDomain('portal.aurynova.com', { resolveMx: mxYes, fetch: fakeFetch({ regDate: daysAgo(900), html: REAL_SITE }), now: NOW });
    const d = T.decideTier({ ...base, trust: t });
    expect(d.tier).toBe('review');
    expect(d.reasons).toContain('email_on_subdomain');
  });

  test('real but brand-new business with a live site → review (a human decides)', async () => {
    const t = await T.inspectDomain('newcpa.com', { resolveMx: mxYes, fetch: fakeFetch({ regDate: daysAgo(30), html: REAL_SITE }), now: NOW });
    expect(T.decideTier({ ...base, trust: t }).tier).toBe('review');
  });

  test('RDAP unavailable → review, never instant', async () => {
    const t = await T.inspectDomain('maplecpa.com', { resolveMx: mxYes, fetch: fakeFetch({ regDate: null, html: REAL_SITE }), now: NOW });
    expect(t.age_days).toBeNull();
    expect(T.decideTier({ ...base, trust: t }).reasons).toContain('age_unknown');
  });

  test('no MX → review', async () => {
    const t = await T.inspectDomain('maplecpa.com', { resolveMx: mxNo, fetch: fakeFetch({ regDate: daysAgo(3000), html: REAL_SITE }), now: NOW });
    expect(T.decideTier({ ...base, trust: t }).reasons).toContain('no_mx');
  });

  const good = { domain: 'maplecpa.com', registrable: 'maplecpa.com', subdomain: false, mx: true, age_days: 3000, home_ok: true, home_parked: false };

  test.each([
    [{ domClass: 'webmail' }, 'review', 'webmail'],
    [{ country: 'VN' }, 'review', 'outside_us_ca'],
    [{ domainAlreadyIssued: true }, 'review', 'domain_already_has_code'],
    [{ autoIssuedToday: 15 }, 'review', 'daily_auto_cap_reached'],
    [{ circuitOpen: true }, 'review', 'verification_spike'],
    [{ nameMatch: false }, 'review', 'company_not_on_site'],
    [{ domClass: 'blocked' }, 'reject', 'domain_blocked'],
    [{ turnstile: 'failed' }, 'reject', 'turnstile_failed'],
    [{ turnstile: 'missing' }, 'review', 'bot_check_missing'],
  ])('guardrail %o → %s', (over, tier, reason) => {
    const d = T.decideTier({ ...base, trust: good, ...over });
    expect(d.tier).toBe(tier);
    expect(d.reasons).toContain(reason);
  });

  test('domain whose website is an email/OTP service → review (catch-all mailbox farm)', async () => {
    const html = '<title>Get Code — Login codes for your account</title><body>' + 'Receive login codes for any account instantly. '.repeat(20) + '</body>';
    const t = await T.inspectDomain('getotp.fun', { resolveMx: mxYes, fetch: fakeFetch({ regDate: daysAgo(400), html }), now: NOW });
    expect(t.mail_service).toBe(true);
    expect(T.decideTier({ ...base, trust: t }).reasons).toContain('site_is_email_service');
  });

  test('domain under a year old with a generic site → review', async () => {
    const t = await T.inspectDomain('rainflow.foo', { resolveMx: mxYes, fetch: fakeFetch({ regDate: daysAgo(194), html: REAL_SITE }), now: NOW });
    expect(T.decideTier({ ...base, trust: t }).reasons).toContain('domain_too_new');
  });

  test('turnstile unconfigured does not block instant', () => {
    expect(T.decideTier({ ...base, trust: good, turnstile: 'unconfigured' }).tier).toBe('instant');
  });

  test('a network timeout never throws out of inspectDomain', async () => {
    const hang = () => new Promise(() => {});
    const t = await T.inspectDomain('slow.com', { resolveMx: hang, fetch: hang, now: NOW });
    expect(t).toMatchObject({ mx: false, age_days: null, home_ok: false });
  }, 15000);
});

describe('nudges', () => {
  test('both nudges carry the done link and never the code', () => {
    for (const n of [1, 2]) {
      const m = followup.nudge(n, 'Pat', 'https://sayfeai.com/api/done?t=abc');
      expect(m.text).toContain('https://sayfeai.com/api/done?t=abc');
      expect(m.text).not.toMatch(/chatgpt\.com\/p\//);
    }
  });
});

describe('site blocks our checker', () => {
  const inspect = (dom, days, status) => T.inspectDomain(dom, { resolveMx: mxYes, fetch: fakeFetch({ regDate: daysAgo(days), html: 'Access denied', status }), now: NOW });
  test('established domain + bot check passed → instant', async () => {
    const t = await inspect('storckindustries.com', 3821, 403);
    expect(t.home_err).toBe('http_403');
    expect(T.decideTier({ ...base, trust: t, nameMatch: null })).toEqual({ tier: 'instant', reasons: [] });
  });
  test('established domain, bot check missing or unconfigured → review, flagged as blocked', async () => {
    const t = await inspect('jmleeconstruction.com', 1634, 403);
    expect(T.decideTier({ ...base, trust: t, nameMatch: null, turnstile: 'missing' })).toEqual({ tier: 'review', reasons: ['bot_check_missing', 'homepage_blocked'] });
    expect(T.decideTier({ ...base, trust: t, nameMatch: null, turnstile: 'unconfigured' }).tier).toBe('review');
  });
  test('younger domain behind a block page is not trusted', async () => {
    expect(T.decideTier({ ...base, trust: await inspect('newish.com', 800, 403), nameMatch: null })).toEqual({ tier: 'review', reasons: ['no_homepage'] });
    expect(T.decideTier({ ...base, trust: await inspect('fresh.com', 20, 403), nameMatch: null }).tier).toBe('reject');
  });
  test('a missing page or dead host is still no homepage', async () => {
    expect(T.decideTier({ ...base, trust: await inspect('old404.com', 4000, 404), nameMatch: null }).reasons).toEqual(['no_homepage']);
    const dead = await T.inspectDomain('olddead.com', { resolveMx: mxYes, fetch: fakeFetch({ regDate: daysAgo(4000), html: null }), now: NOW });
    expect(T.decideTier({ ...base, trust: dead, nameMatch: null }).reasons).toEqual(['no_homepage']);
  });
  test('blocked site does not excuse any other failed check', async () => {
    const t = await inspect('storckindustries.com', 3821, 403);
    expect(T.decideTier({ ...base, trust: t, nameMatch: null, country: 'SG' }).tier).toBe('review');
    expect(T.decideTier({ ...base, trust: t, nameMatch: null, domainAlreadyIssued: true }).tier).toBe('review');
    expect(T.decideTier({ ...base, trust: t, nameMatch: null, turnstile: 'failed' }).tier).toBe('reject');
  });
});
