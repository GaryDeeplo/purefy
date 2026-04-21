# Tracking — Configuration GTM

La LP pousse tous les événements utiles dans `window.dataLayer`. À Gary de les brancher sur les tags GA4 et Google Ads via GTM.

---

## 1. Événements envoyés par la LP

| `event` dataLayer | Déclenché quand | Params associés |
|---|---|---|
| `page_view` | chargement de la page | `page_path`, `page_title` |
| `scroll_depth` | scroll atteint 50 / 75 / 100 % | `percent` |
| `cta_click` | clic sur tout `[data-track]` (header, solution, sticky, final) | `cta_id`, `cta_text` |
| `phone_click` | clic sur `tel:` | `phone_number` |
| `video_play` | clic sur la vidéo YouTube témoignage (chargée lazy) | `video_id` |
| `faq_open` | ouverture d'une question FAQ | `question` |
| `form_start` | 1er focus sur un champ du formulaire | — |
| `form_step_1_complete` | validation étape 1 (postal + logement) | `postal`, `logement` |
| `generate_lead` | **CONVERSION PRINCIPALE** — soumission formulaire OK | `value` (150 €), `currency` (EUR), `lead_postal`, `lead_type`, `utm_*` |
| `generate_lead_confirmed` | arrivée sur `/merci.html?from=lp` (ceinture-bretelles) | `value`, `currency` |
| `consent_accept` / `consent_refuse` | choix cookie banner | — |
| `merci_page_view` | vue de la page merci | — |

---

## 2. Variables dataLayer à créer dans GTM

Pour chaque param d'event, créer une variable GTM **Data Layer Variable** :

- `dlv_cta_id` → `cta_id`
- `dlv_lead_postal` → `lead_postal`
- `dlv_lead_type` → `lead_type`
- `dlv_value` → `value`
- `dlv_currency` → `currency`
- `dlv_utm_source` → `utm_source`
- `dlv_utm_medium` → `utm_medium`
- `dlv_utm_campaign` → `utm_campaign`
- `dlv_utm_content` → `utm_content`

---

## 3. Triggers

Dans GTM → **Triggers → New → Custom Event** pour chacun :

| Nom trigger | Event name |
|---|---|
| `CE - page_view` | `page_view` |
| `CE - scroll_depth` | `scroll_depth` |
| `CE - cta_click` | `cta_click` |
| `CE - phone_click` | `phone_click` |
| `CE - video_play` | `video_play` |
| `CE - faq_open` | `faq_open` |
| `CE - form_start` | `form_start` |
| `CE - form_step_1_complete` | `form_step_1_complete` |
| `CE - generate_lead` | `generate_lead` |
| `CE - generate_lead_confirmed` | `generate_lead_confirmed` |

---

## 4. Tags à créer

### 4.1 GA4 Configuration

- **Type** : GA4 Configuration
- **Measurement ID** : `G-XXXXXXXXXX` (à demander au compte GA4)
- **Trigger** : All Pages
- **Fields to set** :
  - `send_page_view` = `true`

### 4.2 GA4 Event — generate_lead

- **Type** : GA4 Event
- **Event Name** : `generate_lead`
- **Event Parameters** :
  - `value` = `{{dlv_value}}`
  - `currency` = `{{dlv_currency}}`
  - `lead_postal` = `{{dlv_lead_postal}}`
  - `lead_type` = `{{dlv_lead_type}}`
  - `utm_source` = `{{dlv_utm_source}}`
  - `utm_campaign` = `{{dlv_utm_campaign}}`
- **Trigger** : `CE - generate_lead`

Dupliquer ce tag pour `scroll_depth`, `video_play`, `faq_open`, `form_start`, `form_step_1_complete`, `cta_click` (avec leurs params respectifs).

### 4.3 Google Ads Conversion Tracking

- **Type** : Google Ads Conversion Tracking
- **Conversion ID** : `AW-XXXXXXXXXX`
- **Conversion Label** : à coller depuis Google Ads (créer une nouvelle action de conversion *Lead*)
- **Conversion Value** : `{{dlv_value}}`
- **Currency Code** : `{{dlv_currency}}`
- **Conversion Linker enabled** : oui (créer un tag séparé Conversion Linker, triggered on All Pages)
- **Trigger** : `CE - generate_lead`

### 4.4 Google Ads — Enhanced Conversions

Sur la même action de conversion, activer **Enhanced Conversions for Leads** :
- **Method** : Google Tag
- **User-provided data** : utiliser une variable GTM dédiée qui lit l'email et le téléphone depuis le DOM au moment du submit, ou alimenter via le dataLayer.
- Option recommandée : ajouter les params `user_data.email_address` et `user_data.phone_number` dans le tag Google Ads Conversion (non hashés — Google hashe côté serveur).

### 4.5 Meta Pixel (conservé)

- **Type** : Custom HTML
- Script Meta Pixel standard avec `fbq('track', 'Lead')` sur l'event `CE - generate_lead`.

---

## 5. Google Ads — côté compte

1. Créer une **action de conversion** nommée *Purefy — Lead YouTube*
   - Catégorie : Lead (form submission)
   - Valeur : 150 € (correspond au tROAS configuré dans la LP)
   - Fenêtre de conversion : 30 jours (clic) / 1 jour (view-through)
   - Modèle d'attribution : Data-driven
2. Récupérer le **Conversion ID** et le **Conversion Label**, les coller dans le tag GTM (4.3).
3. Activer **Enhanced Conversions for Leads** sur cette action.
4. Dans la campagne YouTube Demand Gen, sélectionner cette conversion comme **objectif primaire**.

---

## 6. URLs de campagne (rappel)

Toutes les URLs finales doivent être taguées UTM :

```
https://purefy.be/devis-gratuit
  ?utm_source=google
  &utm_medium=cpc
  &utm_campaign=youtube_leads_particuliers
  &utm_content=temoignage_v1
```

Le JS capture automatiquement ces UTM et les pousse dans le dataLayer + le payload envoyé au CRM.

---

## 7. Tests avant mise en ligne

1. **GTM Preview Mode** : ouvrir la LP avec GTM en mode preview, vérifier que tous les events listés ci-dessus remontent.
2. **Google Tag Assistant** : confirmer que la conversion Google Ads est détectée sur `generate_lead`.
3. **GA4 DebugView** : vérifier l'arrivée de `generate_lead` avec les bons params.
4. **Soumission test** : utiliser un email réel + vérifier qu'il arrive côté Purefy (endpoint ou mailto).
