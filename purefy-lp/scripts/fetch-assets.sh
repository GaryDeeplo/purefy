#!/usr/bin/env bash
# =========================================================
# Purefy LP — Fetch & swap assets bloqués par le sandbox
#
# À exécuter depuis TA MACHINE (PC avec internet libre).
#
#   cd purefy-lp
#   bash scripts/fetch-assets.sh
#
# Ce script :
#   1. Installe yt-dlp + ffmpeg si absents (via brew ou apt)
#   2. Télécharge la vidéo YouTube témoignage (ID configurable)
#   3. Extrait 8 s de boucle pour le hero (MP4 + WebM) + poster
#   4. Tente de récupérer le logo depuis purefy.be
#   5. Ouvre les URLs manuelles (avis Google, photos produit)
#
# Idempotent : sûr à relancer. Touche uniquement les fichiers
# qu'il remplace avec succès.
# =========================================================

set -euo pipefail

# ─── Config ──────────────────────────────────────────────
YT_URL="${YT_URL:-https://www.youtube.com/watch?v=0HTU8yG7ekY}"
YT_CLIP_START="${YT_CLIP_START:-5}"   # seconde de début du loop
YT_CLIP_DURATION="${YT_CLIP_DURATION:-8}"
PUREFY_HOME="${PUREFY_HOME:-https://purefy.be/}"

# Résout la racine du projet (un niveau au-dessus de ce script)
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LP_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
ASSETS="$LP_ROOT/assets"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

# ─── Helpers ─────────────────────────────────────────────
blue()   { printf "\033[1;34m%s\033[0m\n" "$*"; }
green()  { printf "\033[1;32m%s\033[0m\n" "$*"; }
yellow() { printf "\033[1;33m%s\033[0m\n" "$*"; }
red()    { printf "\033[1;31m%s\033[0m\n" "$*" >&2; }

have() { command -v "$1" >/dev/null 2>&1; }

detect_os() {
  case "$(uname -s)" in
    Darwin) echo "mac" ;;
    Linux)  echo "linux" ;;
    *)      echo "other" ;;
  esac
}

install_tool() {
  local tool="$1"
  if have "$tool"; then return 0; fi
  blue "→ Installation de $tool…"
  case "$(detect_os)" in
    mac)
      have brew || { red "Homebrew requis. https://brew.sh"; exit 1; }
      brew install "$tool"
      ;;
    linux)
      if have apt-get; then sudo apt-get update -y && sudo apt-get install -y "$tool"
      elif have pacman; then sudo pacman -S --noconfirm "$tool"
      elif have dnf; then sudo dnf install -y "$tool"
      else red "Gestionnaire de paquets inconnu. Installe $tool manuellement."; exit 1
      fi
      ;;
    *) red "OS non géré. Installe $tool manuellement."; exit 1 ;;
  esac
}

install_ytdlp() {
  if have yt-dlp; then return 0; fi
  blue "→ Installation de yt-dlp…"
  if [[ "$(detect_os)" == "mac" ]] && have brew; then
    brew install yt-dlp
  elif have pipx; then
    pipx install yt-dlp
  elif have pip3; then
    pip3 install --user -U yt-dlp
  elif have pip; then
    pip install --user -U yt-dlp
  else
    red "Impossible d'installer yt-dlp (ni brew, ni pipx, ni pip)."
    exit 1
  fi
}

# ─── 1. Dépendances ──────────────────────────────────────
blue "========================================="
blue "  Purefy LP — Fetch assets"
blue "========================================="
echo ""
blue "[1/5] Vérification des outils…"
install_ytdlp
install_tool ffmpeg
have curl || install_tool curl
green "  ✓ yt-dlp, ffmpeg, curl prêts"

# ─── 2. Téléchargement vidéo YouTube ─────────────────────
echo ""
blue "[2/5] Téléchargement de la vidéo YouTube…"
echo "  source : $YT_URL"
yt-dlp \
  -f "bestvideo[height<=1080][ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best" \
  --merge-output-format mp4 \
  -o "$TMP/source.%(ext)s" \
  --quiet --no-warnings \
  "$YT_URL"

SRC="$TMP/source.mp4"
[[ -f "$SRC" ]] || { red "  ✗ Échec téléchargement YouTube"; exit 1; }
SIZE=$(du -h "$SRC" | awk '{print $1}')
green "  ✓ Vidéo source téléchargée ($SIZE)"

# ─── 3. Extraction hero loop + poster ────────────────────
echo ""
blue "[3/5] Extraction du loop hero + poster…"

# a) MP4 fallback (pour Safari iOS notamment)
ffmpeg -y -v error \
  -i "$SRC" \
  -ss "$YT_CLIP_START" -t "$YT_CLIP_DURATION" \
  -vf "scale=854:-2,fps=24" \
  -an -c:v libx264 -preset slow -crf 32 \
  -profile:v high -level 4.0 \
  -movflags +faststart -pix_fmt yuv420p \
  "$ASSETS/video/hero-loop.mp4"

# b) WebM (meilleur poids, Chrome/Firefox)
ffmpeg -y -v error \
  -i "$ASSETS/video/hero-loop.mp4" \
  -c:v libvpx-vp9 -b:v 900k -crf 36 \
  -an -row-mt 1 -pix_fmt yuv420p \
  "$ASSETS/video/hero-loop.webm"

# c) Poster (frame au milieu du loop)
POSTER_TS=$(awk -v s="$YT_CLIP_START" -v d="$YT_CLIP_DURATION" 'BEGIN{print s+(d/2)}')
ffmpeg -y -v error \
  -i "$SRC" -ss "$POSTER_TS" -frames:v 1 \
  -vf "scale=1600:-2" -q:v 2 \
  "$ASSETS/img/hero-poster.jpg"

# WebP version du poster
ffmpeg -y -v error \
  -i "$ASSETS/img/hero-poster.jpg" \
  -c:v libwebp -quality 82 -compression_level 6 \
  "$ASSETS/img/hero-poster.webp"

MP4_SIZE=$(du -h "$ASSETS/video/hero-loop.mp4" | awk '{print $1}')
WEBM_SIZE=$(du -h "$ASSETS/video/hero-loop.webm" | awk '{print $1}')
POSTER_SIZE=$(du -h "$ASSETS/img/hero-poster.webp" | awk '{print $1}')
green "  ✓ hero-loop.mp4 ($MP4_SIZE) + hero-loop.webm ($WEBM_SIZE)"
green "  ✓ hero-poster.webp ($POSTER_SIZE)"

# ─── 4. Logo Purefy depuis purefy.be ─────────────────────
echo ""
blue "[4/5] Récupération du logo depuis purefy.be…"

UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36"

HTML="$TMP/home.html"
if curl -sSL -A "$UA" -o "$HTML" "$PUREFY_HOME"; then
  # Cherche les URLs d'images logo (webflow CDN)
  LOGO_URLS=$(
    grep -oE 'https://[^"'\'' ]+\.(svg|png|webp)' "$HTML" \
    | grep -iE 'logo|purefy' \
    | sort -u
  )
  if [[ -n "$LOGO_URLS" ]]; then
    echo "  URLs logo candidates trouvées :"
    echo "$LOGO_URLS" | sed 's/^/    /'
    # Tente de télécharger la première en SVG, puis en PNG/WebP
    SVG_URL=$(echo "$LOGO_URLS" | grep -i '\.svg$' | head -1 || true)
    PNG_URL=$(echo "$LOGO_URLS" | grep -iE '\.(png|webp)$' | head -1 || true)
    if [[ -n "$SVG_URL" ]]; then
      curl -sSL -A "$UA" -o "$ASSETS/img/logo-purefy.svg" "$SVG_URL"
      green "  ✓ logo-purefy.svg téléchargé"
    fi
    if [[ -n "$PNG_URL" ]]; then
      EXT="${PNG_URL##*.}"
      curl -sSL -A "$UA" -o "$ASSETS/img/logo-purefy-online.$EXT" "$PNG_URL"
      green "  ✓ logo-purefy-online.$EXT téléchargé (vérifie visuellement puis renomme si besoin)"
    fi
  else
    yellow "  ⚠ Aucune URL de logo repérée dans la home. Récupération manuelle recommandée."
  fi
else
  yellow "  ⚠ Impossible de récupérer la home purefy.be (bloquée ?). Skip."
fi

# ─── 5. Instructions manuelles restantes ─────────────────
echo ""
blue "[5/5] Ce qu'il te reste à faire manuellement :"
cat <<'MANUAL'

  ─────────────────────────────────────────────────────────
  1. AVIS GOOGLE (témoignages texte + nombre total)
     → ouvre https://www.google.com/maps/search/Purefy+Herstal
     → copie 3 avis (prénom + ville + citation)
     → remplace dans purefy-lp/index.html (3 blocs [Témoignage X — à remplacer])
     → mets à jour GOOGLE_REVIEWS_COUNT dans purefy-lp/assets/js/config.js
     → mets à jour data-reviews-count dans index.html (2 occurrences)

  2. PHOTO PRODUIT INSTALLÉ
     → visite https://purefy.be/secteurs/particuliers
     → clic-droit "Enregistrer l'image" sur une photo d'adoucisseur installé
     → remplace purefy-lp/assets/img/solution-product.webp
     → format recommandé : WebP 800×1000, < 120 Ko

  3. PHOTOS AVATARS TÉMOIGNAGES (si accord clients)
     → remplace purefy-lp/assets/img/testimonials/t{1,2,3,4}.webp
     → format : WebP carré 200×200, < 20 Ko

  4. REMPLIR config.js
     → purefy-lp/assets/js/config.js :
         GTM_ID, FORM_ENDPOINT, RECAPTCHA_SITE_KEY
MANUAL

echo ""
blue "========================================="
green "✓ Fetch terminé. Relance bash scripts/fetch-assets.sh quand tu veux."
blue "========================================="
