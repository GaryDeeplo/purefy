# =========================================================
# Purefy LP - Fetch & swap assets (version Windows PowerShell)
#
# Usage :
#   cd purefy-lp
#   powershell -ExecutionPolicy Bypass -File scripts\fetch-assets.ps1
#
# Ce script :
#   1. Installe yt-dlp + ffmpeg via winget si absents
#   2. Telecharge la video YouTube temoignage
#   3. Extrait 8 s de boucle hero (MP4 + WebM) + poster
#   4. Tente de recuperer le logo depuis purefy.be
#   5. Imprime la checklist des swaps manuels restants
#
# Idempotent : sur a relancer autant de fois que voulu.
# =========================================================

[CmdletBinding()]
param(
  [string]$YtUrl        = "https://www.youtube.com/watch?v=0HTU8yG7ekY",
  [int]   $ClipStart    = 5,
  [int]   $ClipDuration = 8,
  [string]$PurefyHome   = "https://purefy.be/"
)

$ErrorActionPreference = "Stop"

function Write-Blue   { param($m) Write-Host $m -ForegroundColor Cyan }
function Write-Green  { param($m) Write-Host $m -ForegroundColor Green }
function Write-Yellow { param($m) Write-Host $m -ForegroundColor Yellow }
function Write-Red    { param($m) Write-Host $m -ForegroundColor Red }

function Have-Cmd { param($name) [bool](Get-Command $name -ErrorAction SilentlyContinue) }

function Ensure-Tool {
  param([string]$Cmd, [string]$WingetId)
  if (Have-Cmd $Cmd) { return }
  Write-Blue "-> Installation de $Cmd (winget id: $WingetId)..."
  if (-not (Have-Cmd "winget")) {
    Write-Red "winget n'est pas disponible. Installe $Cmd manuellement :"
    Write-Red "  yt-dlp : https://github.com/yt-dlp/yt-dlp/releases"
    Write-Red "  ffmpeg : https://www.gyan.dev/ffmpeg/builds/"
    exit 1
  }
  winget install --id $WingetId --accept-package-agreements --accept-source-agreements --silent
  # Rafraichit le PATH pour la session en cours
  $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" +
              [System.Environment]::GetEnvironmentVariable("Path","User")
  if (-not (Have-Cmd $Cmd)) {
    Write-Red "$Cmd toujours introuvable apres install. Redemarre PowerShell puis relance le script."
    exit 1
  }
}

# Racine du projet (un niveau au-dessus de ce script)
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$LpRoot    = Resolve-Path (Join-Path $ScriptDir "..")
$Assets    = Join-Path $LpRoot "assets"
$Tmp       = New-Item -ItemType Directory -Path (Join-Path $env:TEMP "purefy-lp-$(Get-Random)") -Force

try {

Write-Blue "========================================="
Write-Blue "  Purefy LP - Fetch assets (Windows)"
Write-Blue "========================================="
Write-Host ""

# ---------- 1. Dependances ----------
Write-Blue "[1/5] Verification des outils..."
Ensure-Tool -Cmd "yt-dlp" -WingetId "yt-dlp.yt-dlp"
Ensure-Tool -Cmd "ffmpeg" -WingetId "Gyan.FFmpeg"
Write-Green "  OK yt-dlp, ffmpeg prets"

# ---------- 2. Download YouTube ----------
Write-Host ""
Write-Blue "[2/5] Telechargement de la video YouTube..."
Write-Host "  source : $YtUrl"
$Src = Join-Path $Tmp "source.mp4"
yt-dlp `
  -f "bestvideo[height<=1080][ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best" `
  --merge-output-format mp4 `
  -o "$Src" `
  --quiet --no-warnings `
  "$YtUrl"
if (-not (Test-Path $Src)) { Write-Red "  Echec telechargement"; exit 1 }
$SrcSize = (Get-Item $Src).Length / 1MB
Write-Green ("  OK video source telechargee ({0:N1} Mo)" -f $SrcSize)

# ---------- 3. Hero loop + poster ----------
Write-Host ""
Write-Blue "[3/5] Extraction du loop hero + poster..."

$Mp4Out  = Join-Path $Assets "video\hero-loop.mp4"
$WebmOut = Join-Path $Assets "video\hero-loop.webm"
$JpgOut  = Join-Path $Assets "img\hero-poster.jpg"
$WebpOut = Join-Path $Assets "img\hero-poster.webp"

# a) MP4
ffmpeg -y -v error `
  -i $Src `
  -ss $ClipStart -t $ClipDuration `
  -vf "scale=854:-2,fps=24" `
  -an -c:v libx264 -preset slow -crf 32 `
  -profile:v high -level 4.0 `
  -movflags +faststart -pix_fmt yuv420p `
  $Mp4Out

# b) WebM
ffmpeg -y -v error `
  -i $Mp4Out `
  -c:v libvpx-vp9 -b:v 900k -crf 36 `
  -an -row-mt 1 -pix_fmt yuv420p `
  $WebmOut

# c) Poster frame
$PosterTs = $ClipStart + ($ClipDuration / 2)
ffmpeg -y -v error `
  -i $Src -ss $PosterTs -frames:v 1 `
  -vf "scale=1600:-2" -q:v 2 `
  $JpgOut

# d) WebP poster
ffmpeg -y -v error `
  -i $JpgOut `
  -c:v libwebp -quality 82 -compression_level 6 `
  $WebpOut

$Mp4Size   = (Get-Item $Mp4Out).Length  / 1MB
$WebmSize  = (Get-Item $WebmOut).Length / 1KB
$PosterSize = (Get-Item $WebpOut).Length / 1KB
Write-Green ("  OK hero-loop.mp4 ({0:N1} Mo) + hero-loop.webm ({1:N0} Ko)" -f $Mp4Size, $WebmSize)
Write-Green ("  OK hero-poster.webp ({0:N0} Ko)" -f $PosterSize)

# ---------- 4. Logo Purefy ----------
Write-Host ""
Write-Blue "[4/5] Recuperation du logo depuis purefy.be..."

$UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36"
try {
  $HtmlPath = Join-Path $Tmp "home.html"
  Invoke-WebRequest -Uri $PurefyHome -UserAgent $UA -OutFile $HtmlPath -UseBasicParsing
  $Html = Get-Content $HtmlPath -Raw

  $Matches = [regex]::Matches($Html, 'https://[^"''\s<>]+\.(svg|png|webp)', 'IgnoreCase')
  $Urls = $Matches | ForEach-Object { $_.Value } |
          Where-Object { $_ -match '(?i)logo|purefy' } |
          Select-Object -Unique

  if ($Urls.Count -gt 0) {
    Write-Host "  URLs logo candidates :"
    $Urls | ForEach-Object { Write-Host "    $_" }
    $svgUrl = $Urls | Where-Object { $_ -match '\.svg$' } | Select-Object -First 1
    $rasterUrl = $Urls | Where-Object { $_ -match '\.(png|webp)$' } | Select-Object -First 1
    if ($svgUrl) {
      Invoke-WebRequest -Uri $svgUrl -UserAgent $UA -OutFile (Join-Path $Assets "img\logo-purefy.svg") -UseBasicParsing
      Write-Green "  OK logo-purefy.svg telecharge"
    }
    if ($rasterUrl) {
      $ext = ($rasterUrl -split '\.')[-1]
      $out = Join-Path $Assets "img\logo-purefy-online.$ext"
      Invoke-WebRequest -Uri $rasterUrl -UserAgent $UA -OutFile $out -UseBasicParsing
      Write-Green "  OK logo-purefy-online.$ext (verifie visuellement puis renomme si besoin)"
    }
  } else {
    Write-Yellow "  ! Aucune URL de logo reperee. Recuperation manuelle recommandee."
  }
} catch {
  Write-Yellow "  ! Impossible de recuperer purefy.be : $($_.Exception.Message)"
}

# ---------- 5. Instructions manuelles ----------
Write-Host ""
Write-Blue "[5/5] Ce qu'il te reste a faire manuellement :"
Write-Host @"

  --------------------------------------------------------
  1. AVIS GOOGLE (temoignages texte + nombre total)
     -> ouvre https://www.google.com/maps/search/Purefy+Herstal
     -> copie 3 avis (prenom + ville + citation)
     -> remplace dans purefy-lp\index.html les 3 blocs
        [Temoignage X - a remplacer]
     -> mets a jour GOOGLE_REVIEWS_COUNT dans
        purefy-lp\assets\js\config.js
     -> mets a jour data-reviews-count dans index.html
        (2 occurrences)

  2. PHOTO PRODUIT INSTALLE
     -> visite https://purefy.be/secteurs/particuliers
     -> enregistre une photo d'adoucisseur installe
     -> remplace purefy-lp\assets\img\solution-product.webp
     -> format : WebP 800x1000, < 120 Ko

  3. PHOTOS AVATARS TEMOIGNAGES (si accord clients)
     -> remplace purefy-lp\assets\img\testimonials\t1..t4.webp
     -> format : WebP 200x200, < 20 Ko

  4. REMPLIR config.js
     -> purefy-lp\assets\js\config.js :
        GTM_ID, FORM_ENDPOINT, RECAPTCHA_SITE_KEY
"@

Write-Host ""
Write-Blue "========================================="
Write-Green "Fetch termine."
Write-Blue "========================================="

} finally {
  if (Test-Path $Tmp) { Remove-Item $Tmp -Recurse -Force }
}
