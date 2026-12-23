#!/usr/bin/env bash
# Hazırlık: kaynak dosyalardan (inputs/) web'e uygun kopyalar üretir.
# Kaynak dosyalar değiştirilmez. inputs/ ve media/ git'e girmez.
#
#   inputs/ibrahim-sutcu-portrait.png                       -> assets/img/portrait/*.webp
#   inputs/VizaExpress-Flagship-v4-60s-EN-1080p-music-noVO.mp4 -> media/vizaexpress-film.mp4 (+faststart, stream copy)
#                                                           -> assets/img/vizaexpress/poster-*.webp (afiş)
#   inputs/gemi.png, projeler.png, widgeboo.png, vizaexpress/*.png -> assets/img/ (scripts/images.py)
set -euo pipefail
cd "$(dirname "$0")/.."

PORTRAIT="${PORTRAIT:-inputs/ibrahim-sutcu-portrait.png}"
FILM="${FILM:-inputs/VizaExpress-Flagship-v4-60s-EN-1080p-music-noVO.mp4}"

if [[ -f "$PORTRAIT" ]]; then
  mkdir -p assets/img/portrait
  python3 -I scripts/portrait.py "$PORTRAIT" assets/img/portrait
else
  echo "Portre bulunamadı: $PORTRAIT (yolculuk sayfası tipografik düzenle çalışır)" >&2
fi

if [[ -f "$FILM" ]]; then
  mkdir -p media assets/img/vizaexpress
  # Kalite kaybı yok: yalnızca kapsayıcı yeniden yazılır, moov atom başa alınır.
  ffmpeg -v error -y -i "$FILM" -map 0 -c copy -movflags +faststart media/vizaexpress-film.mp4
  # Afiş: 00:57,5 kapanış kartı
  for spec in "poster:57.5"; do
    name="${spec%%:*}"; t="${spec##*:}"
    ffmpeg -v error -y -ss "$t" -i "$FILM" -frames:v 1 -f image2 -c:v png "/tmp/vx-$name.png"
    python3 -I scripts/still.py "/tmp/vx-$name.png" "assets/img/vizaexpress/$name"
  done
else
  echo "Film bulunamadı: $FILM (sayfa film olmadan çalışır)" >&2
fi

if [[ -f inputs/gemi.png ]]; then python3 scripts/images.py; else echo "Görsel kaynakları yok, assets/img içindeki kopyalar kullanılır" >&2; fi
