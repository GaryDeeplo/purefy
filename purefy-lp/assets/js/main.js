/* =========================================================
   Purefy LP — Main behaviors
   - Reveal au scroll
   - Compteurs animés
   - FAQ tracking
   - Lecture de la vidéo YouTube au clic (perf)
   - Sticky CTA mobile
   - Capture UTM dans les champs hidden du formulaire
   ========================================================= */
(function () {
  'use strict';

  var CFG = window.PUREFY_CONFIG || {};

  /* ─── Reveal on scroll ─── */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ─── Counters ─── */
  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-target'), 10) || 0;
    var duration = 1400;
    var start = null;
    var from = 0;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = new Intl.NumberFormat('fr-BE').format(Math.round(from + (target - from) * eased));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    document.querySelectorAll('[data-counter]').forEach(function (el) { cio.observe(el); });
  } else {
    document.querySelectorAll('[data-counter]').forEach(animateCounter);
  }

  /* ─── FAQ tracking ─── */
  document.querySelectorAll('.faq__item').forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open && window.purefyTrack) {
        var q = item.querySelector('summary');
        window.purefyTrack('faq_open', { question: q ? q.textContent.trim() : '' });
      }
    });
  });

  /* ─── Vidéo YouTube lazy load au clic ─── */
  document.querySelectorAll('[data-video-id]').forEach(function (wrap) {
    function load() {
      var id = wrap.getAttribute('data-video-id');
      if (!id) return;
      wrap.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id +
        '?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="Témoignage client Purefy"' +
        ' frameborder="0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
      if (window.purefyTrack) window.purefyTrack('video_play', { video_id: id });
    }
    wrap.addEventListener('click', load);
    wrap.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); load(); }
    });
  });

  /* ─── Sticky mobile CTA — apparaît après 1er scroll ─── */
  var sticky = document.getElementById('stickyCta');
  if (sticky) {
    window.addEventListener('scroll', function () {
      if (window.pageYOffset > 500) sticky.classList.add('is-visible');
      else sticky.classList.remove('is-visible');
    }, { passive: true });
  }

  /* ─── Capture UTM + page_url dans le formulaire ─── */
  var params = new URLSearchParams(location.search);
  document.querySelectorAll('[data-utm]').forEach(function (input) {
    var key = input.getAttribute('data-utm');
    input.value = params.get(key) || '';
  });
  var pageUrlInput = document.querySelector('[data-page-url]');
  if (pageUrlInput) pageUrlInput.value = location.href;

  /* ─── Ancres smooth vers #formulaire — focus accessibilité ─── */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href="#formulaire"]');
    if (!a) return;
    setTimeout(function () {
      var firstInput = document.querySelector('#formulaire input:not([type=hidden]):not([tabindex="-1"])');
      if (firstInput) firstInput.focus({ preventScroll: true });
    }, 450);
  });

})();
