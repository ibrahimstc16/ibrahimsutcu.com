# ibrahimsutcu.com

İbrahim Sütçü'nün kişisel sitesi. Türkçe ve İngilizce, 22 statik sayfa. GitHub Pages `main` dalının kökünü yayınlar.

## Çalıştırma

```bash
npm install
npm run media     # inputs/ içindeki portre ve filmden web kopyalarını üretir (ffmpeg, Python + Pillow)
npm run build     # src/ -> depo kökündeki HTML dosyaları
npm run serve     # http://localhost:4173
npm test          # sunucu açıkken: bağlantı, içerik, menü, film denetimleri (Playwright)
npm run og        # sunucu açıkken: paylaşım görselleri ve simgeler (Playwright)
```

HTML dosyalarını elle düzenlemeyin, `npm run build` üzerine yazar.

## Neyi nerede değiştirirsiniz?

| Ne | Nerede |
| --- | --- |
| E-posta, LinkedIn, konu satırları | `src/site.mjs` |
| VizaExpress satış durumu (bütün sayfalar) | `src/site.mjs`, `vizaExpressStatus` |
| Proje aşamaları ve tek cümlelik tanıtımlar | `src/site.mjs`, `projects` |
| Sayfa metinleri (TR ve EN yan yana) | `src/pages.mjs` |
| Portre | `inputs/ibrahim-sutcu-portrait.png` değiştirip `npm run media`; ayar `media.portrait` |
| Film | `inputs/` içindeki MP4, ayar `media.film` |
| Açılış, proje ve Widgeboo görselleri | `inputs/gemi.png`, `projeler.png`, `widgeboo.png`, sonra `python3 scripts/images.py` |
| VizaExpress ekranları (TR ve EN ayrı) | `inputs/vizaexpress/{tr,en}-{next,notes,case,mobile}.png`, sonra `python3 scripts/images.py` |
| Animasyonlar | `src/styles.css` sonundaki "hareket" bölümü, `src/main.js` |

## Medya ve yayın

- `inputs/` (asıl dosyalar) git'e girmez. `media/` içinden yalnızca film elle eklenir.
- Film `src/site.mjs` içindeki `media.film.enabled` ile açılıp kapanır, kapalıyken sayfa ürün ekranlarıyla kurulur. Film yayında `/media/vizaexpress-film.mp4` adresinde olmalı (44,6 MB, yeniden kodlanmadı, yalnızca faststart). Depoya İbrahim'in onayıyla `git add -f` ile eklendi. GitHub'ın dosya sınırı 100 MB. Dosya yoksa sayfa açıklama gösterir, diğer bölümler çalışır.
- `_config.yml` kaynak kodu ve bu dosyayı yayından çıkarır. `.nojekyll` eklemeyin, yoksa bu ayar devre dışı kalır.
