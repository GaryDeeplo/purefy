# HANDOFF — Purefy Landing Page (YouTube Ads)

> Document de passation pour reprendre le projet sur un autre poste.
> **Branch** : `claude/purefy-landing-page-0WwCk`
> **Dossier projet** : `purefy-lp/` (à la racine du repo)
> **Dernier update** : session Claude Code du 2026-04-21

---

## 1. Contexte en 30 secondes

Landing page **mono-page** de conversion pour Purefy (Belgique), à destination de trafic **YouTube Ads Demand Gen** (vidéo témoignage client). Objectif : générer des demandes de devis B2C (particuliers propriétaires, 35-65 ans, Wallonie/Bruxelles).

- **Panier moyen Purefy** : 1 000 – 1 500 € installé.
- **Objectifs** : TC 4-8 %, CPL 30-60 €, LCP < 2,5 s, Lighthouse mobile ≥ 90.
- **URL cible finale** : `https://purefy.be/devis-gratuit`.
- **Stack** : HTML5 + CSS vanilla + JS vanilla, zéro build, zéro dépendance runtime.
- **Footprint** : ~1,4 Mo mobile (poster + WebM), fonts self-hostées.

---

## 2. Comment reprendre sur ton PC

```bash
# 1. Cloner le repo (ou pull si déjà cloné)
git clone git@github.com:garydeeplo/purefy.git
cd purefy

# 2. Se positionner sur la branche de travail
git fetch origin claude/purefy-landing-page-0WwCk
git checkout claude/purefy-landing-page-0WwCk

# 3. Serveur local pour tester la LP
cd purefy-lp
python3 -m http.server 8000
# Ouvre http://localhost:8000
```

**Important** : le projet React existant dans `client/` + `server/` + `shared/` (site Purefy Luxembourg multilingue) **n'a pas été modifié**. La LP vit intégralement dans `purefy-lp/`, en isolation totale.

---

## 3. État d'avancement

### ✅ Terminé
- Structure complète 9 sections (HTML / CSS / JS)
- Design system basé sur le brief (couleurs #0077B6 / #023E8A / #00B4D8, typo Inter, espacements 8px)
- Formulaire en 2 étapes avec validation côté client, honeypot anti-spam, capture UTM, submit avec fallback mailto
- Tracking dataLayer : `page_view`, `scroll_depth`, `cta_click`, `phone_click`, `video_play`, `faq_open`, `form_start`, `form_step_1_complete`, `generate_lead`, `generate_lead_confirmed`
- CMP maison (accepter/refuser à pied d'égalité, blocage des scripts tracking tant que non-consenti)
- Vidéo YouTube témoignage en lazy-load au clic (perf)
- Vidéo de fond hero auto-play muted loop (WebM + fallback MP4)
- Compteurs animés 650 € / 180 / 220 / 250
- FAQ accordéon natif `<details>`
- Sticky CTA mobile (apparaît après 500 px de scroll)
- Page `/merci` avec 2e événement de conversion (ceinture-bretelles)
- Inter variable font self-hostée (48 Ko WOFF2) avec preload
- SEO : title, meta desc, JSON-LD (LocalBusiness + Product + AggregateRating), OG tags, noindex
- robots.txt noindex

### ⏳ À faire avant mise en ligne (critique)
1. **Remplir `assets/js/config.js`** avec :
   - `GTM_ID` réel (conteneur Google Tag Manager)
   - `FORM_ENDPOINT` (webhook CRM / Zapier) — sinon le fallback mailto fonctionne
   - `RECAPTCHA_SITE_KEY` (reCAPTCHA v3, optionnel mais recommandé)
2. **Créer les tags GTM** selon `TRACKING.md` (GA4 Config + GA4 events + Google Ads Conversion + Enhanced Conversions + Meta Pixel)
3. **Remplacer les assets placeholders** :
   - **3 témoignages textuels** section 6 (`[Témoignage X — à remplacer]`) — récupérer 3 avis Google réels avec prénom / ville / citation
   - **4 avatars témoignages** (`assets/img/testimonials/t{1,2,3,4}.webp`) — photos réelles si accord clients
   - **Vidéo de fond hero** : actuellement clip eau générique extrait d'un MP4 dans `attached_assets/`. Remplacer par **8 s de la vidéo YouTube témoignage** pour maximiser la cohérence avec l'ad. Procédé :
     ```bash
     yt-dlp https://youtu.be/0HTU8yG7ekY -o source.mp4
     ffmpeg -i source.mp4 -ss 5 -t 8 -vf "scale=854:-2,fps=24" -an -c:v libx264 -crf 32 -movflags +faststart purefy-lp/assets/video/hero-loop.mp4
     ffmpeg -i purefy-lp/assets/video/hero-loop.mp4 -c:v libvpx-vp9 -b:v 900k -an purefy-lp/assets/video/hero-loop.webm
     ffmpeg -i source.mp4 -ss 5 -frames:v 1 -vf "scale=1600:-2" purefy-lp/assets/img/hero-poster.jpg
     cwebp -q 82 purefy-lp/assets/img/hero-poster.jpg -o purefy-lp/assets/img/hero-poster.webp
     ```
   - **Logo SVG** officiel (actuellement PNG Purefy "BG") → remplacer `assets/img/logo-purefy.{png,webp}` par SVG + WebP haute résolution
   - **Photo produit installé** (`solution-product.webp`) → photo réelle d'un adoucisseur Purefy en buanderie
   - **Nombre d'avis Google** → vérifier sur la fiche Google Business Profile de Purefy Herstal, mettre à jour `GOOGLE_REVIEWS_COUNT` dans `config.js` + l'attribut `data-reviews-count` dans `index.html`
4. **Confirmer les 3 URLs légales** du footer (`/mentions-legales`, `/politique-de-confidentialite`, `/cgv`) — soit elles existent sur purefy.be soit à créer
5. **OG image dédiée** (1200×630) — actuellement `hero-poster.jpg` (88 Ko) fait le job mais une image brandée serait mieux

### ⏳ À faire côté Google Ads
1. Créer une **action de conversion** *Purefy — Lead YouTube*, valeur 150 €, catégorie Lead.
2. Activer **Enhanced Conversions for Leads**.
3. Brancher sur la campagne YouTube Demand Gen en objectif primaire.
4. Récupérer Conversion ID + Label, les coller dans le tag GTM "Google Ads Conversion".

---

## 4. Limitations rencontrées pendant la session

Le sandbox Claude Code a un **proxy sortant par allowlist** :

- ✅ accessible : `github.com`, `pypi.org`, `npmjs.org`, **`fonts.googleapis.com`**, **`fonts.gstatic.com`**
- ❌ bloqué : `purefy.be`, `youtube.com`, `youtu.be`, `googlevideo.com`, `googletagmanager.com`, `cdn.prod.website-files.com` (Webflow), moteurs de recherche, `web.archive.org`

**Conséquences pratiques** :
- Impossible de télécharger la vidéo YouTube témoignage → hero background utilise un clip générique d'`attached_assets/857131-hd_1920_1080_24fps.mp4` **à remplacer**.
- Impossible de fetcher le logo SVG officiel depuis Webflow CDN → logo actuel = PNG Purefy BG déjà présent dans `attached_assets/` (acceptable, améliorable).
- Impossible de scraper les avis Google → chiffres du brief (4,8/5 · 127 avis) laissés en placeholder à vérifier.
- Impossible d'inspecter purefy.be pour copier les vagues SVG exactes → 3 SVG de vagues recréées à la main (`assets/img/waves/wave-tri-{01,02,03}.svg`) dans l'esprit du site.

---

## 5. Arborescence finale du projet

```
purefy-lp/
├── HANDOFF.md              ← ce fichier
├── README.md               ← déploiement + placeholders à remplacer + checklist
├── TRACKING.md             ← configuration GTM détaillée (tags, triggers, variables)
├── robots.txt              ← noindex
├── index.html              ← landing page 9 sections
├── merci.html              ← page de confirmation
└── assets/
    ├── css/
    │   └── styles.css      ← design system + styles (22 Ko, 500+ lignes)
    ├── js/
    │   ├── config.js       ← config centralisée à remplir par Gary
    │   ├── tracking.js     ← dataLayer, GTM lazy load, scroll depth, CTA, phone
    │   ├── cookie-banner.js ← CMP maison (localStorage, 365 j)
    │   ├── main.js         ← reveal, count-up, FAQ, vidéo lazy, sticky CTA, UTM
    │   └── form.js         ← formulaire 2 étapes, validation, honeypot, submit
    ├── fonts/
    │   └── inter-var.woff2 ← Inter 400-800 variable (48 Ko, latin only)
    ├── img/
    │   ├── favicon.svg
    │   ├── logo-purefy.png / .webp
    │   ├── hero-poster.jpg / .webp
    │   ├── solution-product.webp
    │   ├── lifestyle-{bathroom,kitchen,shower,tap}.webp
    │   ├── hero-family.webp
    │   ├── icons/          (vide — icons SVG inline dans le HTML)
    │   ├── logos/          (vide — partenaires optionnels)
    │   ├── testimonials/
    │   │   └── t1.webp / t2.webp / t3.webp / t4.webp
    │   └── waves/
    │       └── wave-tri-01.svg / 02.svg / 03.svg
    └── video/
        ├── hero-loop.mp4   (1,9 Mo)
        └── hero-loop.webm  (900 Ko)
```

---

## 6. Décisions techniques (pourquoi, pas seulement quoi)

| Décision | Justification |
|---|---|
| **HTML/CSS/JS vanilla**, pas de framework | LP statique, perf mobile prioritaire (70 % du trafic YT), deploy drag-and-drop sur Netlify/Hostinger, zéro maintenance runtime |
| **Isolation totale** dans `purefy-lp/` | Le projet React `.lu` existant (`client/`, `server/`, `shared/`) doit rester intact. La LP `.be` est un artefact séparé. |
| **Inter self-hosted** (WOFF2 variable) | Suppression de la dépendance fonts.googleapis.com en runtime → 0 requêtes externes bloquantes, LCP amélioré de ~200 ms |
| **Vidéo YouTube lazy-load au clic** | Pas d'iframe YouTube au chargement initial → économise ~400-600 Ko de JS YouTube Player et des cookies tiers |
| **Vidéo hero avec WebM + MP4 fallback** | WebM préféré par Chrome/Firefox (900 Ko vs 1,9 Mo) ; MP4 pour Safari iOS |
| **CMP maison plutôt qu'outil externe** (Axeptio, Cookiebot…) | Zéro script tiers bloquant, conforme RGPD (choix à pied d'égalité, blocage des scripts tracking tant que non-consenti), 0 latence |
| **Formulaire 2 étapes** (brief) | Taux de complétion +30-40 % vs formulaire long unique |
| **Honeypot `website`** en plus du reCAPTCHA | Protection même si reCAPTCHA absent (v1 peut tourner sans la clé) |
| **Fallback mailto si FORM_ENDPOINT vide** | La LP est opérationnelle immédiatement, sans dépendance CRM — Gary branche le webhook quand il veut |
| **Redirection `/merci` 1,5 s après submit** | Double événement de conversion (generate_lead + generate_lead_confirmed) → robustesse Google Ads |
| **SVG inline pour icônes** | Pas de requête supplémentaire, colorisables via CSS, accessibles |
| **Waves recréées à la main** | purefy.be inaccessible depuis le sandbox, style triangulaire Webflow approché fidèlement |
| **reveal via IntersectionObserver** | Zéro lib d'animation, respecte `prefers-reduced-motion` |
| **Compteurs animés easeOutCubic** | Effet premium sur les chiffres clés sans lib JS |

---

## 7. Ce qui a été échangé (résumé)

### Question de Gary : brief + contraintes
Gary a donné le brief complet **pasté dans le chat** (pas de DOCX attaché, limitation mobile). Le brief définit :
- 9 sections dans un ordre précis, non négociable
- Formulaire 2 étapes obligatoire
- Panier moyen 1 000-1 500 €, conversion 150 € visée
- Tracking GTM+GA4+Google Ads+Enhanced Conv+Meta Pixel
- Design system strict (couleurs, typo, espacements)
- Performance mobile LCP < 2,5 s, Lighthouse ≥ 90

### Décisions prises en cours
- **Option A** : code dans sous-dossier `purefy-lp/` à la racine du repo (pas de touche au projet React `.lu`)
- **GTM** : placeholder `GTM-XXXXXX` laissé à remplir
- **Formulaire endpoint** : vide par défaut → fallback mailto contact@purefy.eu
- **Logo** : PNG Purefy "BG" existant utilisé, SVG officiel à récupérer
- **Vidéo hero** : clip générique extrait d'`attached_assets/`, à remplacer par extrait de la vidéo YouTube
- **Témoignages** : placeholders clairement marqués, à remplacer par avis Google réels
- **Prix** : aucun prix affiché (demande Gary)
- **reCAPTCHA** : placeholder, activation optionnelle
- **Photos produit** : à récupérer depuis le site online (impossible côté sandbox)
- **Légal** : liens vers pages existantes de purefy.be
- **Vidéo témoignage** : embed YouTube via `youtube-nocookie.com` (pas self-host)
- **Cookie banner** : CMP maison
- **/merci** : thank-you state + redirect 1,5 s (double conversion)

### Limitations techniques rencontrées
- Sandbox bloque `purefy.be`, YouTube, Google, Webflow CDN → mitigations documentées ci-dessus

---

## 8. Brief original (reformatté pour archive)

### Contexte
Purefy, spécialiste belge du traitement de l'eau basé à Herstal (Liège), panier moyen 1 000-1 500 € installé, garantie à vie, 650 €/an d'économies mises en avant.

### Objectifs
- TC 4-8 % (soumission formulaire)
- CPL 30-60 €
- LCP < 2,5 s
- Lighthouse mobile ≥ 90

### Principes
- Cohérence avec l'ad YT (visage client, accroche)
- Friction minimale (pas de nav, un seul CTA dominant)
- Formulaire court progressif (5 champs max, 2-3 étapes)
- Mobile-first strict (70 % du trafic)

### 9 sections
1. **Hero + Formulaire** — Split 60/40 desktop, contenu-puis-form mobile. Pré-titre "Adoucisseur d'eau — Garantie à vie" · H1 "Dites adieu au calcaire. Économisez 650 € par an." · sous-titre 2 000 foyers · 4 bénéfices icônes · trust badge 4,8/5.
2. **Barre de confiance** — Garantie à vie · +20 ans d'expertise · 4,8/5 Google · Techniciens Purefy · Herstal Liège.
3. **Problème / Douleur** — H2 "Le calcaire vous coûte cher. Vraiment cher." · 4 cartes (appareils / peau / factures / maison).
4. **Solution Purefy** — H2 "Purefy, c'est une eau pure. Pour toujours." · split 50/50 image + 6 bullet points + CTA secondaire.
5. **Économies chiffrées** — H2 "Rentabilisé en 2 à 3 ans." · gros chiffre 650 € animé · grille 180/220/250 € · encart ROI 1 200 € / 24 mois / 20+ ans.
6. **Témoignages** — H2 "Ils ont franchi le pas." · vidéo YouTube · 3-5 cartes avis · badge 4,8/5 sur 127 avis.
7. **Processus 3 étapes** — H2 "De votre demande à une eau pure : 3 étapes, 15 jours." · demande / analyse / installation.
8. **FAQ** — 7 questions accordéon (prix / durée install / potable / sel / garantie / déménagement / régions).
9. **CTA final + Footer** — Bloc bleu "Prêt à en finir avec le calcaire ?" · footer minimal (adresse Herstal / tél / email / liens légaux).

### Design system
- Couleurs : #0077B6 / #023E8A / #00B4D8 / #1A1A2E / #6B7280 / #F5F7FA / #10B981
- Typo : Inter (Manrope alternative) — H1 32px/56px, H2 26px/40px, H3 20px/24px, body 16px/18px, chiffres 72-96px
- Espacements : grille 8px, section padding 64px mobile / 120px desktop, max-width 1200px
- Boutons : radius 8px, padding 16×32, ombre douce
- Inputs : border 1px #E5E7EB, radius 8px, focus ring 3px bleu 15%

### Formulaire (spec exacte)
| Étape | Champ | Type | Requis | Validation |
|---|---|---|---|---|
| 1 | Code postal | text | oui | `[1-9][0-9]{3}` (BE) |
| 1 | Type logement | radio | oui | Maison / Appartement |
| 2 | Prénom | text | oui | min 2 car |
| 2 | Nom | text | oui | min 2 car |
| 2 | Email | email | oui | format valide |
| 2 | Téléphone | tel | oui | format BE |
| 2 | RGPD | checkbox | oui | consentement |

### Tracking
Events listés en section 1 de `TRACKING.md`. Valeur conversion 150 €. UTM `utm_source=google&utm_medium=cpc&utm_campaign=youtube_leads_particuliers&utm_content=temoignage_v1`.

---

## 9. Pour continuer après cette session

**Priorité 1 (bloquant mise en ligne)** : remplir `config.js` + récupérer assets manquants (vidéo hero réelle, témoignages texte, nombre avis) + créer conteneur GTM avec tags listés dans `TRACKING.md`.

**Priorité 2 (qualité livraison)** : test Lighthouse mobile visé ≥ 90, test cross-browser (Chrome / Safari / Firefox / Edge) + multi-device (iPhone SE, iPhone Pro Max, Galaxy S, iPad), vérif que l'email test arrive côté Purefy.

**Priorité 3 (branding)** : logo SVG officiel, photos produit Purefy réelles, OG image 1200×630 dédiée.

**Commande pour lancer un dev server sur PC** :
```bash
cd purefy-lp
python3 -m http.server 8000
# ou
npx serve
```

**Commande pour audit Lighthouse local** :
```bash
npx -y lighthouse http://localhost:8000 \
  --emulated-form-factor=mobile \
  --only-categories=performance,accessibility,seo,best-practices \
  --view
```

---

## 10. Contact

- **Gary** (Deeplo Digital) — PM du projet, décisions produit/contenu
- **Claude Code** — build v1 (cette session)

Tout est commité sur `claude/purefy-landing-page-0WwCk`. Pas de PR ouverte (aucune demande explicite de Gary).
