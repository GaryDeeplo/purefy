/* =========================================================
   Purefy LP — Configuration globale
   À modifier par Gary avant mise en ligne.
   ========================================================= */

window.PUREFY_CONFIG = {
  /* ─── Endpoint formulaire ────────────────────────────── */
  /* Laisser vide ("") pour fallback mailto: contact@purefy.eu.
     Sinon : URL du webhook CRM / Zapier / make.com qui accepte POST JSON. */
  FORM_ENDPOINT: "",
  FORM_FALLBACK_EMAIL: "contact@purefy.eu",

  /* ─── Redirection post-succès ────────────────────────── */
  /* Redirige vers /merci après 1.5s pour déclencher une 2e conversion.
     false = reste sur la LP avec le thank-you state uniquement. */
  REDIRECT_TO_MERCI: true,
  REDIRECT_DELAY_MS: 1500,

  /* ─── Tracking ──────────────────────────────────────── */
  GTM_ID: "GTM-XXXXXX",           /* à remplacer par le conteneur réel */
  CONVERSION_VALUE: 150,           /* valeur €  envoyée avec generate_lead */

  /* ─── reCAPTCHA v3 ──────────────────────────────────── */
  RECAPTCHA_SITE_KEY: "",          /* vide = non chargé */
  RECAPTCHA_ACTION: "lead_submit",
  RECAPTCHA_THRESHOLD: 0.5,

  /* ─── Vidéo témoignage YouTube ──────────────────────── */
  YOUTUBE_VIDEO_ID: "0HTU8yG7ekY",

  /* ─── Chiffres Google Reviews ───────────────────────── */
  GOOGLE_RATING: "4,8",
  GOOGLE_REVIEWS_COUNT: 127,       /* à vérifier avec Gary */

  /* ─── Debug ─────────────────────────────────────────── */
  DEBUG: false
};
