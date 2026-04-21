/* =========================================================
   Purefy LP — Cookie Banner (CMP maison)
   Deux options sur pied d'égalité : Accepter / Refuser.
   Stocke le choix en localStorage (365 j).
   ========================================================= */
(function () {
  'use strict';

  var KEY = 'purefy_cookie_consent_v1';
  var TTL_DAYS = 365;

  function getStored() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var obj = JSON.parse(raw);
      if (!obj.ts || (Date.now() - obj.ts) > TTL_DAYS * 86400 * 1000) return null;
      return obj.status; /* 'accept' | 'refuse' */
    } catch (_) { return null; }
  }
  function setStored(status) {
    try { localStorage.setItem(KEY, JSON.stringify({ status: status, ts: Date.now() })); } catch (_) {}
  }

  function applyConsent(status) {
    if (status === 'accept') {
      if (window.purefyLoadGTM) window.purefyLoadGTM();
      if (window.purefyLoadRecaptcha) window.purefyLoadRecaptcha();
      if (window.purefyTrack) window.purefyTrack('consent_accept');
    } else {
      if (window.purefyTrack) window.purefyTrack('consent_refuse');
    }
  }

  var banner = document.getElementById('cookieBanner');
  if (!banner) return;

  var existing = getStored();
  if (existing) {
    applyConsent(existing);
    return;
  }

  banner.hidden = false;
  banner.classList.add('is-visible');

  banner.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-cookie]');
    if (!btn) return;
    var choice = btn.getAttribute('data-cookie'); /* 'accept' | 'refuse' */
    setStored(choice);
    banner.classList.remove('is-visible');
    banner.hidden = true;
    applyConsent(choice);
  });
})();
