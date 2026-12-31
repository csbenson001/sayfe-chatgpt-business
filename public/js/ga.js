/* Google Analytics for every page. Runs on the live site only.
   Email addresses and one-time tokens are removed from page addresses before anything is sent. */
(function () {
  'use strict';
  if (window.__sayfeGA || location.hostname !== 'sayfeai.com') return;
  window.__sayfeGA = true;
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
