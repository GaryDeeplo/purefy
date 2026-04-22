# Purefy — Landing Page Devis Gratuit

Landing page mono-page pour campagne YouTube Ads. Statique, zéro dépendance runtime, déployable en drag-and-drop.

---

## 🗂️ Structure

```
purefy-lp/
├── index.html            ← landing page principale (9 sections)
├── merci.html            ← page de confirmation post-submit (conversion n°2)
├── robots.txt            ← noindex total
├── assets/
│   ├── css/styles.css    ← design system + tous les styles (~22 Ko)
│   ├── js/
│   │   ├── config.js     ← config globale (GTM ID, endpoint, reCAPTCHA…)
│   │   ├── tracking.js   ← dataLayer / GTM / scroll / CTA / phone clicks
│   │   ├── cookie-banner.js ← CMP maison (accepter/refuser à pied d'égalité)
│   │   ├── main.js       ← reveal, count-up, FAQ, vidéo lazy, sticky CTA, UTM capture
│   │   └── form.js       ← formulaire 2 étapes, validation, honeypot, submit
│   ├── fonts/
│   │   └── inter-var.woff2  ← Inter 400-800 self-hosted (48 Ko)
│   ├── img/
│   │   ├── logo-purefy.{png,webp}
│   │   ├── hero-poster.{webp,jpg}
│   │   ├── solution-product.webp
│   │   ├── lifestyle-*.webp
│   │   ├── favicon.svg
│   │   ├── waves/ wave-tri-{01,02,03}.svg
│   │   └── testimonials/ t{1,2,3,4}.webp
│   └── video/
│       ├── hero-loop.mp4   (≈1.9 Mo)
│       └── hero-loop.webm  (≈900 Ko)
├── README.md              ← ce fichier
├── TRACKING.md            ← configuration des tags GTM
└── HANDOFF.md             ← état d'avancement + brief complet + chat logs
```

---

## 🚀 Déploiement

### Netlify (recommandé, 2 minutes)

1. Zipper le dossier `purefy-lp/` entier.
2. Aller sur https://app.netlify.com/drop et glisser-déposer le ZIP.
3. Aller dans **Site settings → Domain management** et brancher le sous-dossier sur `purefy.be/devis-gratuit` (via redirect/proxy depuis le site principal, ou sur un sous-domaine `devis.purefy.be`).

### Hostinger / FTP

1. Uploader tout le contenu de `purefy-lp/` dans un dossier `/devis-gratuit/` sur le serveur qui sert `purefy.be`.
2. Vérifier que `.htaccess` (s'il existe) n'interfère pas. Sinon, forcer HTTPS.

### Test local

```bash
cd purefy-lp
python3 -m http.server 8000
# puis ouvre http://localhost:8000
```

---

## 🤖 Swap des assets bloqués en 1 commande

Certaines ressources (vidéo YouTube, logo purefy.be, photos produit) n'ont pas pu être récupérées lors du build initial (allowlist sandbox). Un script est prêt pour les chercher automatiquement depuis ton PC :

```bash
cd purefy-lp
bash scripts/fetch-assets.sh
```

Il installe `yt-dlp` + `ffmpeg` si absents (brew sur Mac, apt sur Linux), télécharge la vidéo YouTube témoignage, extrait 8 s de boucle hero + poster, tente de récupérer le logo depuis purefy.be, et imprime la liste des swaps manuels restants (avis Google, photo produit). **Idempotent** : sûr à relancer autant de fois que tu veux.

Variables d'env pour customiser :
```bash
YT_URL="https://youtu.be/XXXX" YT_CLIP_START=10 YT_CLIP_DURATION=8 bash scripts/fetch-assets.sh
```

---

## ⚙️ Placeholders À REMPLACER avant mise en ligne

Tout est centralisé dans **`assets/js/config.js`** :

| Placeholder | Où | Valeur à fournir |
|---|---|---|
| `FORM_ENDPOINT` | `config.js` | URL webhook CRM / Zapier / make.com (POST JSON). Si vide → fallback mailto automatique. |
| `GTM_ID` | `config.js` | ID conteneur Google Tag Manager (`GTM-XXXXXX`). |
| `RECAPTCHA_SITE_KEY` | `config.js` | Clé publique reCAPTCHA v3 (optionnel). |
| `GOOGLE_REVIEWS_COUNT` | `config.js` + `index.html` (attr `data-reviews-count`) | Nombre réel d'avis Google (à vérifier sur la fiche Google Business). |
| Témoignages textuels | `index.html` section 6 | 3 citations réelles avec prénom + ville + note (marqués `[Témoignage X — à remplacer]`). |
| Photos avatars témoignages | `assets/img/testimonials/t*.webp` | Remplacer par photos réelles des clients (si accord). |
| Photos lifestyle & produit | `assets/img/solution-product.webp`, `lifestyle-*.webp` | Remplacer par photos officielles Purefy si disponibles. |
| Vidéo YouTube ID | `config.js` (`YOUTUBE_VIDEO_ID`) | Défaut : `0HTU8yG7ekY`. À changer si nouvelle créa. |
| Vidéo de fond hero | `assets/video/hero-loop.{mp4,webm}` + poster `hero-poster.webp` | Actuellement clip générique. Remplacer par 8 s extraites de la vidéo témoignage réelle pour maximiser la cohérence avec l'ad. |
| Logo SVG | `assets/img/logo-purefy.*` | PNG présent, idéalement remplacer par SVG officiel Purefy. |
| URLs légales | Footer `index.html` (`/mentions-legales`, `/politique-de-confidentialite`, `/cgv`) | Confirmer que ces slugs existent sur purefy.be. |
| OG image | `assets/img/hero-poster.jpg` (référencé en `og:image`) | Optionnel : produire un 1200×630 dédié plus brandé. |

---

## ✅ Checklist pré-mise en ligne

### Fonctionnel
- [ ] `GTM_ID` renseigné dans `config.js`
- [ ] Conteneur GTM créé avec les tags listés dans `TRACKING.md`
- [ ] `FORM_ENDPOINT` branché OU fallback mailto testé
- [ ] Soumission test reçue côté Purefy
- [ ] Conversion `generate_lead` visible dans Google Ads DebugView
- [ ] reCAPTCHA clé site configurée (si utilisé)

### Performance & SEO
- [ ] Lighthouse mobile : Performance ≥ 90
- [ ] LCP < 2,5 s
- [ ] CLS < 0,1
- [ ] `<meta name="robots" content="noindex,nofollow">` actif
- [ ] Images WebP servies correctement (tester sur iOS Safari qui fallback JPEG/PNG)

### Design & contenu
- [ ] Cohérence visuelle avec la vidéo ad YouTube (visage client reconnaissable)
- [ ] Relecture orthographique professionnelle (FR Belgique)
- [ ] Rendu OK Chrome / Safari / Firefox / Edge
- [ ] Rendu OK iPhone SE (320px) / iPhone Pro Max / Galaxy S / iPad

### Légal
- [ ] Bandeau cookies actif (accepter/refuser à pied d'égalité)
- [ ] Liens Mentions légales / Politique de confidentialité / CGV fonctionnels
- [ ] Checkbox RGPD obligatoire dans le formulaire

---

## 📐 Budget assets (mesures actuelles)

| Catégorie | Poids |
|---|---:|
| HTML `index.html` | ~22 Ko |
| CSS `styles.css` | ~18 Ko |
| JS total (4 fichiers) | ~14 Ko |
| Font Inter variable WOFF2 | 48 Ko |
| Logo Purefy WebP | 24 Ko |
| Hero poster WebP | 88 Ko |
| Vidéo hero WebM | 900 Ko |
| Vidéo hero MP4 (fallback) | 1,9 Mo |
| Photos lifestyle/produit (4 fichiers) | ~340 Ko |
| Avatars témoignages (4 fichiers) | ~90 Ko |

**Total page initiale mobile (sans lecture vidéo YT)** : ~1,4 Mo avec poster + WebM, ~2,4 Mo avec fallback MP4.

---

## 🧪 Tests rapides en local

```bash
# Serveur dev
python3 -m http.server 8000

# Lighthouse CLI
npx -y lighthouse http://localhost:8000 --preset=desktop
npx -y lighthouse http://localhost:8000 --emulated-form-factor=mobile
```

---

## 📎 Documents liés

- **`TRACKING.md`** — détail de la configuration GTM à faire côté Gary (tags, triggers, variables, Google Ads conversion).
- **`HANDOFF.md`** — état complet du projet, contexte, échanges, ce qui reste à faire pour reprendre sur un autre poste.
