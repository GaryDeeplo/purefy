/* =========================================================
   Purefy LP — Tracking (GTM / dataLayer)
   Les scripts tiers (GTM, reCAPTCHA) ne se chargent QU'APRÈS
   consentement. Tant que non-consenti, on ne pousse que des
   événements internes au dataLayer (queue locale).
   ========================================================= */
(function () {
  'use strict';

  var CFG = window.PUREFY_CONFIG || {};
  window.dataLayer = window.dataLayer || [];

  /* Expose un wrapper unique pour pousser des events. */
  window.purefyTrack = function (event, params) {
    var payload = Object.assign({ event: event }, params || {});
    window.dataLayer.push(payload);
    if (CFG.DEBUG) console.info('[purefy] dataLayer ←', payload);
  };

  /* page_view — toujours, même sans consentement (non-tracking). */
  window.purefyTrack('page_view', {
    page_path: location.pathname + location.search,
    page_title: document.title
  });

  /* ─── Chargement différé GTM après consentement ─── */
  window.purefyLoadGTM = function () {
    if (!CFG.GTM_ID || CFG.GTM_ID === 'GTM-XXXXXX') {
      if (CFG.DEBUG) console.warn('[purefy] GTM_ID placeholder — skip load');
      return;
    }
    if (document.getElementById('gtm-script')) return;
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.id = 'gtm-script';
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + CFG.GTM_ID;
    document.head.appendChild(s);
  };

  /* ─── Chargement différé reCAPTCHA v3 après consentement ─── */
  window.purefyLoadRecaptcha = function () {
    if (!CFG.RECAPTCHA_SITE_KEY) return;
    if (document.getElementById('recaptcha-script')) return;
    var s = document.createElement('script');
    s.id = 'recaptcha-script';
    s.async = true; s.defer = true;
    s.src = 'https://www.google.com/recaptcha/api.js?render=' + CFG.RECAPTCHA_SITE_KEY;
    document.head.appendChild(s);
  };

  /* ─── Scroll depth 50/75/100 ─── */
  var scrollFired = { 50: false, 75: false, 100: false };
  function onScroll() {
    var doc = document.documentElement;
    var scrollTop = window.pageYOffset || doc.scrollTop;
    var height = doc.scrollHeight - doc.clientHeight;
    if (height <= 0) return;
    var pct = (scrollTop / height) * 100;
    [50, 75, 100].forEach(function (threshold) {
      if (!scrollFired[threshold] && pct >= threshold) {
        scrollFired[threshold] = true;
        window.purefyTrack('scroll_depth', { percent: threshold });
      }
    });
  }
  window.addEventListener('scroll', throttle(onScroll, 250), { passive: true });

  /* ─── CTA clicks avec data-track ─── */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-track]');
    if (!el) return;
    window.purefyTrack('cta_click', {
      cta_id: el.getAttribute('data-track'),
      cta_text: (el.textContent || '').trim().slice(0, 80)
    });
  });

  /* ─── Phone clicks ─── */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="tel:"]');
    if (!a) return;
    window.purefyTrack('phone_click', { phone_number: a.getAttribute('href').replace('tel:', '') });
  });

  function throttle(fn, wait) {
    var t = 0, timer;
    return function () {
      var now = Date.now(), args = arguments, ctx = this;
      var remaining = wait - (now - t);
      if (remaining <= 0) {
        clearTimeout(timer); timer = null; t = now; fn.apply(ctx, args);
      } else if (!timer) {
        timer = setTimeout(function () { t = Date.now(); timer = null; fn.apply(ctx, args); }, remaining);
      }
    };
  }
})();
