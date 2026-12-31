/* Visit counting for every page. Runs on the live site only.
   1. Surfaced: one count when a visitor arrives from an AI assistant (assistant and page path only).
   2. Google Analytics, unless the page already loads it. Email addresses and one-time tokens are
      removed from page addresses before anything is sent. */
(function () {
  'use strict';
  if (window.__sayfeGA || location.hostname !== 'sayfeai.com') return;
  window.__sayfeGA = true;

  // ChatGPT's app often sends no referrer but tags its links with utm_source=chatgpt.com.
  try {
    var AI = /(^|\.)(chatgpt\.com|chat\.openai\.com|perplexity\.ai|gemini\.google\.com|claude\.ai|copilot\.microsoft\.com|grok\.com|chat\.deepseek\.com|chat\.mistral\.ai|meta\.ai|you\.com)$/;
    var from = document.referrer ? new URL(document.referrer).hostname : '';
    var tag = (new URLSearchParams(location.search).get('utm_source') || '').toLowerCase();
    var ai = AI.test(from) ? from : (from !== 'sayfeai.com' && AI.test(tag) ? tag : '');
    if (ai) new Image().src = 'https://www.surfaced.cloud/t/Rz3YhawuYmoMTbkRD0ItaqEkqT9PQFjR.gif?r=' + encodeURIComponent('https://' + ai + '/') + '&p=' + encodeURIComponent(location.pathname);
  } catch (_) {}

  if (window.gtag) return;
  var ID = 'G-4B7B5C2WWQ';
  function clean(u) {
    if (!u) return u;
    try {
      var x = new URL(u);
      ['email', 't', 'token', 'name', 'phone'].forEach(function (k) { x.searchParams.delete(k); });
      return x.toString();
    } catch (_) { return u.split('?')[0]; }
  }
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  var page = { page_location: clean(location.href), page_referrer: clean(document.referrer) };
  window.gtag('js', new Date());
  window.gtag('set', page);
  window.gtag('config', ID, { page_location: page.page_location, page_referrer: page.page_referrer, allow_google_signals: false, allow_ad_personalization_signals: false });
  var s = document.createElement('script');
  s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
})();
