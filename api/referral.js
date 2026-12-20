/**
 * Sayfe.ai — ChatGPT Business Referral Redirect
 * Vercel Serverless Function
 *
 * Server-side redirect to the OpenAI attribution URL.
 * The actual attribution URL is stored in the CHATGPT_ATTRIBUTION_URL
 * environment variable and NEVER exposed in client-side code.
 *
 * This protects against the fraudulent redemption activity
 * described in OpenAI's partner security advisory (May 2026).
 *
 * Usage: GET /api/referral → 302 redirect to chatgpt.com/p/XXXXX
 */

module.exports = async function handler(req, res) {
  // CORS headers (for preflight from tracking scripts)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only allow GET
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const ATTRIBUTION_URL = process.env.CHATGPT_ATTRIBUTION_URL;

  // If the env var is missing or explicitly set to "disabled", show a fallback
  // Disabled (the normal state since single-use codes): send people straight to the request form,
  // no intermediate page. Nav "Get Started" links across the site land here.
  if (!ATTRIBUTION_URL || ATTRIBUTION_URL === 'disabled') {
    const src = String((req.query && req.query.source) || 'nav').replace(/[^a-z0-9-]/gi, '').slice(0, 40);
    res.setHeader('Location', `/get-started?src=${encodeURIComponent(src)}`);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(302).end();
  }

  // Log the referral click for analytics
  const logData = {
    timestamp: new Date().toISOString(),
    referrer: req.headers.referer || req.headers.referrer || 'direct',
    userAgent: req.headers['user-agent'] || 'unknown',
    ip: req.headers['x-forwarded-for'] || req.connection?.remoteAddress || 'unknown',
    source: req.query?.source || 'unknown',
  };
  console.log('Sayfe.ai Referral Click:', JSON.stringify(logData));

  // 302 redirect to the attribution URL
  res.setHeader('Location', ATTRIBUTION_URL);
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  return res.status(302).end();
};
