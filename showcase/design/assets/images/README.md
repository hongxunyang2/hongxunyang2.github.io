# Poster gallery images

These WebP files are website copies of the user's originals in ignored `showcase/temp_assets/`. Originals are unchanged. Dates and event labels follow the user's supplied descriptions.

| Website basename | Original | Context |
| --- | --- | --- |
| `uzh-open-day-2025` | `design1.png` | 2025 UZH open day; research-group recruitment |
| `quantum-century-2025` | `design2.png` | 2025 Quantum Century Symposium |
| `uzh-open-day-2024` | `design3.jpg` | 2024 UZH open day; research-group recruitment |
| `sps-2025` | `design4.png` | 2025 SPS conference |
| `manep-2025` | `design5.png` | 2025 MaNEP conference |
| `uzh-open-day-interactive` | `open-day3.jpg` (deleted after conversion at the user's request) | UZH open day; illustrated poster whose QR codes link to the interactive physics pages; year not recorded |

Each poster has a `-preview.webp` version (long edge 1200 px, WebP quality 90) for the gallery and a larger `.webp` version (long edge at most 3200 px, quality 94) for reading fine text. Images are EXIF-oriented, transparency is composited onto white, and aspect ratios are preserved. Resizing uses Pillow's Lanczos filter; WebP uses method 6. Images are never cropped or upscaled. Exception: `uzh-open-day-interactive.webp` exists in one size only (764 × 1082 px, WebP quality 90), because its original was already that small; the page uses it as both preview and full-size image. The large 2024 JPEG is a known 9930 × 14040 px image; a converter needs to allow this size explicitly.

Event context: https://www.physik.uzh.ch/de/Quantum25/Symposium.html
