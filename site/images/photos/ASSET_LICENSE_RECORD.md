# VOLTERRA ENERGY — Photography Asset & License Record

All photographs below were sourced from **Pexels** (pexels.com) and are used under the
**Pexels License** (https://www.pexels.com/license/): free for commercial and
non-commercial use, no attribution required, modification permitted. Images are not
resold unaltered and do not depict any identifiable, real VOLTERRA customer, site,
or project — they illustrate the brand's visual direction only, consistent with
VOLTERRA's status as a fictional concept brand.

Each source photo was downloaded directly from Pexels' CDN (`images.pexels.com`),
then graded (brand-tinted shadow/highlight levels, contrast, subtle desaturation,
cinematic vignette) and re-encoded to WebP at three widths (2000 / 1200 / 640 px)
for responsive, optimized delivery.

| Asset base name | Pexels photo ID | Source URL | Subject | Used on |
|---|---|---|---|---|
| `solar-sunset-371917` | 371917 | https://www.pexels.com/photo/371917/ | Solar array silhouetted at sunset over water | Homepage hero backdrop, About |
| `energy-towers-dusk-3334038` | 3334038 | https://www.pexels.com/photo/3334038/ | Transmission towers at dusk, dramatic sky | Battery storage page, gallery |
| `solar-farm-aerial-19205947` | 19205947 | https://www.pexels.com/photo/19205947/ | Aerial view, large ground-mount solar farm | Commercial solar page, projects |
| `solar-texture-356049` | 356049 | https://www.pexels.com/photo/356049/ | Close-up solar panel grid texture | Residential solar page, gallery |
| `ev-charging-port-9799996` | 9799996 | https://www.pexels.com/photo/9799996/ | Premium EV charging port detail | EV charging page, gallery |
| `residence-dusk-1396122` | 1396122 | https://www.pexels.com/photo/1396122/ | Upscale residential exterior at dusk | Residential solar page, projects (Maple Ridge) |
| `data-monitoring-4508751` | 4508751 | https://www.pexels.com/photo/4508751/ | Server / monitoring room, blue light | Energy management page |
| `substation-detail-236089` | 236089 | https://www.pexels.com/photo/236089/ | High-voltage substation equipment detail | Battery storage page, gallery |
| `commercial-glass-2467168` | 2467168 | https://www.pexels.com/photo/2467168/ | Modern angular glass commercial building | Commercial solar page, projects (Harborview), About |

## Processing pipeline

```
convert <source>.jpg \
  -level-colors "#0d1a17,#fbf8ee" \
  -brightness-contrast 0x8 \
  -modulate 100,94,100 \
  -background "#0a1511" -vignette 0x240+0+0 \
  -resize <2000|1200|640>x \
  -quality 82 \
  <base>-<width>.webp
```

The level-colors step maps black→Midnight Forest–adjacent (`#0d1a17`) and
white→Warm Ivory–adjacent (`#fbf8ee`), tying every photo's tonal range to the
VOLTERRA palette. All other brand values (exact hex codes, typography) are
unchanged from the approved identity.

Raw, ungraded source JPEGs are not committed to the repository (kept only in the
build environment) — only the graded, optimized WebP derivatives ship on the site.
