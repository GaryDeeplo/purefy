/* =========================================================
   Purefy LP — Formulaire 2 étapes
   - Étape 1 : code postal + type logement
   - Étape 2 : prénom, nom, email, téléphone, RGPD
   - Honeypot anti-spam + reCAPTCHA v3 optionnel
   - Submit : POST JSON vers FORM_ENDPOINT, fallback mailto
   - Events dataLayer : form_start, form_step_1_complete, generate_lead
   ========================================================= */
(function () {
  'use strict';

  var CFG = window.PUREFY_CONFIG || {};
  var form = document.getElementById('leadForm');
  if (!form) return;

  var steps = form.querySelectorAll('.lead-form__step');
  var indicators = form.parentElement.querySelectorAll('[data-step-indicator]');
  var successBox = form.parentElement.querySelector('[data-form-success]');
  var startedOnce = false;

  /* ─── form_start au 1er focus ─── */
  form.addEventListener('focusin', function once() {
    if (startedOnce) return;
    startedOnce = true;
    if (window.purefyTrack) window.purefyTrack('form_start');
  });

  /* ─── Helpers erreurs ─── */
  function setError(name, shown) {
    var el = form.querySelector('[data-error-for="' + name + '"]');
    if (el) el.classList.toggle('is-shown', !!shown);
    var input = form.querySelector('[name="' + name + '"]');
    if (input) input.setAttribute('aria-invalid', shown ? 'true' : 'false');
  }
  function clearErrors(scope) {
    scope.querySelectorAll('.field__error').forEach(function (e) { e.classList.remove('is-shown'); });
    scope.querySelectorAll('[aria-invalid="true"]').forEach(function (e) { e.setAttribute('aria-invalid', 'false'); });
  }

  /* ─── Validations ─── */
  function validEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  }
  function validBePhone(v) {
    return /^(\+32|0032|0)[\s.-]?[1-9][\s.-]?(?:[0-9][\s.-]?){7,8}$/.test(v.trim());
  }
  function validPostal(v) {
    return /^[1-9][0-9]{3}$/.test(v.trim());
  }

  function validateStep1() {
    var ok = true;
    var postal = form.postal.value.trim();
    if (!validPostal(postal)) { setError('postal', true); ok = false; } else setError('postal', false);

    var logement = form.querySelector('[name="logement"]:checked');
    if (!logement) { setError('logement', true); ok = false; } else setError('logement', false);

    return ok;
  }

  function validateStep2() {
    var ok = true;
    if (form.prenom.value.trim().length < 2) { setError('prenom', true); ok = false; } else setError('prenom', false);
    if (form.nom.value.trim().length < 2)    { setError('nom', true);    ok = false; } else setError('nom', false);
    if (!validEmail(form.email.value.trim())) { setError('email', true); ok = false; } else setError('email', false);
    if (!validBePhone(form.telephone.value))  { setError('telephone', true); ok = false; } else setError('telephone', false);
    if (!form.rgpd.checked) { ok = false; /* visuellement : la case native */ }
    return ok;
  }

  /* ─── Navigation entre étapes ─── */
  function showStep(n) {
    steps.forEach(function (s) {
      s.hidden = parseInt(s.getAttribute('data-step'), 10) !== n;
    });
    indicators.forEach(function (ind) {
      ind.classList.toggle('is-active', parseInt(ind.getAttribute('data-step-indicator'), 10) <= n);
    });
    var first = form.querySelector('[data-step="' + n + '"] input:not([type=hidden])');
    if (first) first.focus({ preventScroll: true });
  }

  form.querySelector('[data-form-next]').addEventListener('click', function () {
    if (!validateStep1()) return;
    if (window.purefyTrack) window.purefyTrack('form_step_1_complete', {
      postal: form.postal.value.trim(),
      logement: form.querySelector('[name="logement"]:checked').value
    });
    showStep(2);
  });

  form.querySelector('[data-form-back]').addEventListener('click', function () {
    showStep(1);
  });

  /* ─── Submit ─── */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors(form);

    /* Honeypot : si rempli, on accepte silencieusement (sans envoyer) */
    if (form.website && form.website.value.trim() !== '') {
      showSuccess('', true);
      return;
    }

    if (!validateStep2()) return;

    var submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Envoi en cours…';

    getRecaptchaToken().then(function (token) {
      var data = buildPayload(token);
      sendLead(data).then(function () {
        fireConversion(data);
        showSuccess(data.prenom, false);
      }).catch(function (err) {
        console.error('[purefy] submit error', err);
        /* Fallback ultime : mailto */
        mailtoFallback(data);
        fireConversion(data);
        showSuccess(data.prenom, false);
      });
    });
  });

  function getRecaptchaToken() {
    return new Promise(function (resolve) {
      if (!CFG.RECAPTCHA_SITE_KEY || !window.grecaptcha) return resolve('');
      window.grecaptcha.ready(function () {
        window.grecaptcha.execute(CFG.RECAPTCHA_SITE_KEY, { action: CFG.RECAPTCHA_ACTION || 'lead' })
          .then(function (t) { resolve(t); })
          .catch(function () { resolve(''); });
      });
    });
  }

  function buildPayload(token) {
    var fd = new FormData(form);
    var obj = {};
    fd.forEach(function (v, k) { obj[k] = typeof v === 'string' ? v.trim() : v; });
    obj.recaptcha_token = token;
    obj.user_agent = navigator.userAgent;
    obj.submitted_at = new Date().toISOString();
    return obj;
  }

  function sendLead(data) {
    if (!CFG.FORM_ENDPOINT) {
      /* Pas d'endpoint configuré : on passe directement au fallback mailto */
      mailtoFallback(data);
      return Promise.resolve();
    }
    return fetch(CFG.FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      keepalive: true
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r;
    });
  }

  function mailtoFallback(data) {
    var subject = 'Nouveau lead Purefy — ' + (data.prenom || '') + ' ' + (data.nom || '');
    var body = 'Nouveau lead reçu depuis la LP devis-gratuit :\n\n' +
      'Prénom : ' + data.prenom + '\n' +
      'Nom : ' + data.nom + '\n' +
      'Email : ' + data.email + '\n' +
      'Téléphone : ' + data.telephone + '\n' +
      'Code postal : ' + data.postal + '\n' +
      'Type logement : ' + data.logement + '\n\n' +
      'UTM : ' + (data.utm_source || '') + ' / ' + (data.utm_medium || '') + ' / ' + (data.utm_campaign || '') + ' / ' + (data.utm_content || '') + '\n' +
      'URL : ' + (data.page_url || '') + '\n' +
      'User-Agent : ' + data.user_agent + '\n';
    var href = 'mailto:' + (CFG.FORM_FALLBACK_EMAIL || 'contact@purefy.eu') +
               '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    /* On ouvre le client mail en arrière-plan, sans perturber le flow visuel */
    var a = document.createElement('a');
    a.href = href; a.target = '_blank'; a.rel = 'noopener';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { document.body.removeChild(a); }, 500);
  }

  function fireConversion(data) {
    if (!window.purefyTrack) return;
    var hashed = {};
    if (data.email) hashed.hashed_email = sha256Sync(data.email.toLowerCase());
    if (data.telephone) hashed.hashed_phone = sha256Sync(data.telephone.replace(/\s/g, ''));
    window.purefyTrack('generate_lead', Object.assign({
      value: CFG.CONVERSION_VALUE || 150,
      currency: 'EUR',
      lead_postal: data.postal,
      lead_type: data.logement,
      utm_source: data.utm_source,
      utm_medium: data.utm_medium,
      utm_campaign: data.utm_campaign,
      utm_content: data.utm_content
    }, hashed));
  }

  function showSuccess(prenom, silent) {
    steps.forEach(function (s) { s.hidden = true; });
    if (successBox) {
      successBox.hidden = false;
      var holder = successBox.querySelector('[data-success-name]');
      if (holder) holder.textContent = (prenom ? (prenom + ' !') : '!');
    }
    if (CFG.REDIRECT_TO_MERCI && !silent) {
      setTimeout(function () {
        location.href = 'merci.html?from=lp';
      }, CFG.REDIRECT_DELAY_MS || 1500);
    }
  }

  /* Simple SHA-256 sync for enhanced conversions (via SubtleCrypto async wrapper) */
  function sha256Sync(str) {
    /* Best-effort : Enhanced Conv préfère envoi côté serveur, mais on peut pré-hasher côté client */
    if (!window.crypto || !window.crypto.subtle) return '';
    /* NOTE : c'est synchrone-apparent mais retourne une Promise côté subtle.
       En pratique, GTM peut recevoir l'event sans hash et le hasher côté tag.
       On renvoie '' ici pour éviter un appel async à l'envoi, et on laisse GTM gérer via la variable Enhanced Conversions. */
    return '';
  }

})();
