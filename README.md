# LiveMix Remotion â€” Episode 1 (TikTok 9:16)

Proyek Remotion untuk video dokumentasi TikTok **LiveMix v0.0.1-alpha.7** (1080Ã—1920, 9:16, 30 fps, 26 detik / 780 frame) dengan bahasa Indonesia santai dan visual studio gelap.

- **Official Web**: [aliefadityanugraha.github.io/livemix/](https://aliefadityanugraha.github.io/livemix/)
- **Source / Credit**: forked from [mrbocao/livemix](https://github.com/mrbocao/livemix)

## Fitur Utama
- **Safe zone TikTok**: Top ~140px lega, margin kiri/kanan 64px, dan caption aman di atas area bawah ~340px.
- **Hybrid video + photo-slide**: Selain video `Episode1LiveMix`, tersedia still compositions `Slide1Full`, `Slide2Switcher`, dan `Slide3Outputs` untuk ekspor PNG carousel.
- **Asset fallback aman**: Jika aset belum di-crop atau belum diletakkan di `public/assets/`, `remotion studio` tetap berjalan tanpa crash dengan kartu placeholder bertanda label crop.

## Struktur Proyek
```text
package.json
tsconfig.json
scripts/prepare-assets.mjs
src/
  index.ts
  Root.tsx
  theme.ts
  components/
    AssetImg.tsx
    CalloutPin.tsx
    CaptionPill.tsx
    SafeFrame.tsx
  episodes/
    Episode1LiveMix.tsx
public/assets/         # dihasilkan oleh scripts/prepare-assets.mjs
out/                   # hasil render MP4 & PNG slide
```

## Langkah Pakai

### 1. Install dependensi
```bash
npm install
```

### 2. Siapkan screenshot & crop aset slide
Letakkan screenshot penuh LiveMix di root proyek sebagai `image_97dd13.jpg` (atau biarkan skrip memakai `screen/main.png` yang sudah tersedia), lalu jalankan:
```bash
npm run slides:prep
```
Perintah ini menghasilkan:
- `public/assets/image_97dd13.jpg`
- `public/assets/slide-switcher.png`
- `public/assets/slide-outputs.png`
- `public/assets/slide-audio.png`

### 3. Preview di Remotion Studio
```bash
npm start
```

### 4. Render Video Episode 1 (MP4)
```bash
npm run render:ep1
```
Output: `out/episode-1.mp4`

### 5. Ekspor Photo-Slide Carousel (PNG)
```bash
npm run render:slides
```
Output:
- `out/slide-1-full.png`
- `out/slide-2-switcher.png`
- `out/slide-3-outputs.png`

### 6. Cek TypeScript
```bash
npm run typecheck
```

## Timeline Episode 1 (780 frame @ 30 fps)
| Waktu | Frame | Bagian |
|---|---|---|
| `00:00â€“00:03` | `0â€“90` | **Hook** â€” Badge `LIVEMIX â€¢ v0.0.1-alpha.7` & headline utama |
| `00:03â€“00:09` | `90â€“270` | **UI Overview (Slide 1)** â€” Callout Preview (kiri) & Program (kanan) |
| `00:09â€“00:15` | `270â€“450` | **Switcher & Inputs (Slide 2)** â€” Sorotan transisi & kotak input |
| `00:15â€“00:21` | `450â€“630` | **Dual Format & Audio (Slide 3 & 4)** â€” `16:9`/`9:16`/`Both` & Audio Mixer |
| `00:21â€“00:26` | `630â€“780` | **Outro / Hook** â€” Highlight tanpa kasta edisi & ajakan komentar/follow |

---

## Episode 2 â€” Tanpa Kasta Edisi (`Episode2LiveMix`)

### Crop aset Episode 1 & 2
```bash
npm run slides:prep
```
Menghasilkan tambahan:
- `public/assets/slide-ep2-inputs.png`
- `public/assets/slide-ep2-bottombar.png`

### Render Video Episode 2 (MP4)
```bash
npm run render:ep2
```
Output: `out/episode-2.mp4`

### Ekspor Photo-Slide Episode 2 (PNG)
```bash
npm run render:ep2-slides
```
Output:
- `out/ep2-slide-1-features.png`
- `out/ep2-slide-2-system-safe.png`
- `out/ep2-slide-3-summary.png`

### Timeline Episode 2 (780 frame @ 30 fps)
| Waktu | Frame | Bagian |
|---|---|---|
| `00:00â€“00:04` | `0â€“120` | **Hook & Tier Contrast** â€” Basic/HD/4K/Pro dicoret menjadi "Semua Fitur Terbuka" |
| `00:04â€“00:11` | `120â€“330` | **Core Capabilities** â€” Input grid & fitur inti bertahap |
| `00:11â€“00:18` | `330â€“540` | **System-Friendly Note** â€” Bar kontrol bawah & catatan aman di Windows |
| `00:18â€“00:22` | `540â€“660` | **Carousel Summary Card** â€” Ringkasan 3 poin |
| `00:22â€“00:26` | `660â€“780` | **Outro / Hook** â€” Teaser Mac vs Windows & ajakan komentar/follow |

---

## Episode 3 â€” Mac Juga Kebagian (`Episode3LiveMix`)

### Crop aset Episode 1, 2 & 3
```bash
npm run slides:prep
```
Menghasilkan tambahan:
- `public/assets/slide-ep3-workspace.png`
- `public/assets/slide-ep3-inputs.png`

### Render Video Episode 3 (MP4)
```bash
npm run render:ep3
```
Output: `out/episode-3.mp4`

### Ekspor Photo-Slide Episode 3 (PNG)
```bash
npm run render:ep3-slides
```
Output:
- `out/ep3-slide-1-compare.png`
- `out/ep3-slide-2-workflow.png`
- `out/ep3-slide-3-alpha-note.png`

### Timeline Episode 3 (780 frame @ 30 fps)
| Waktu | Frame | Bagian |
|---|---|---|
| `00:00â€“00:04` | `0â€“120` | **Hook** â€” Badge Windows & Mac Apple Silicon |
| `00:04â€“00:11` | `120â€“330` | **Platform Comparison** â€” vMix (Windows) vs LiveMix (Windows + Mac) |
| `00:11â€“00:18` | `330â€“540` | **Team Workflow Slide** â€” Workspace & input tiles |
| `00:18â€“00:22` | `540â€“660` | **Honest Alpha Note** â€” Catatan pengujian antar-sistem |
| `00:22â€“00:26` | `660â€“780` | **Outro / CTA** â€” Teaser Episode 4 (16:9 & 9:16) & ajakan follow |

---

## Episode 4 â€” Live 16:9 & 9:16 Bareng (`Episode4LiveMix`)

### Crop aset Episode 1â€“4
```bash
npm run slides:prep
```
Menghasilkan tambahan:
- `public/assets/slide-ep4-modes.png`
- `public/assets/slide-ep4-streambar.png`

### Render Video Episode 4 (MP4)
```bash
npm run render:ep4
```
Output: `out/episode-4.mp4`

### Ekspor Photo-Slide Episode 4 (PNG)
```bash
npm run render:ep4-slides
```
Output:
- `out/ep4-slide-1-modes.png`
- `out/ep4-slide-2-safe-zone.png`
- `out/ep4-slide-3-summary.png`

### Timeline Episode 4 (780 frame @ 30 fps)
| Waktu | Frame | Bagian |
|---|---|---|
| `00:00â€“00:04` | `0â€“120` | **Hook** â€” Frame animasi 16:9 & 9:16 |
| `00:04â€“00:11` | `120â€“330` | **Vertical Editor & Safe Zones** â€” Mode Fill/Fit/Top-Third & area aman |
| `00:11â€“00:18` | `330â€“540` | **Slot Controls & Countdown** â€” Toggle slot & hitung mundur 3-2-1 |
| `00:18â€“00:22` | `540â€“660` | **Carousel Summary Card** â€” Ringkasan 3 poin |
| `00:22â€“00:26` | `660â€“780` | **Outro / CTA** â€” Teaser Episode 5 & ajakan follow |

---

## Episode 5 â€” Sinyal Aman & Anti Panik (`Episode5LiveMix`)

### Crop aset Episode 1â€“5
```bash
npm run slides:prep
```
Menghasilkan tambahan:
- `public/assets/slide-ep5-statusbar.png`
- `public/assets/slide-ep5-overview.png`

### Render Video Episode 5 (MP4)
```bash
npm run render:ep5
```
Output: `out/episode-5.mp4`

### Ekspor Photo-Slide Episode 5 (PNG)
```bash
npm run render:ep5-slides
```
Output:
- `out/ep5-slide-1-signal.png`
- `out/ep5-slide-2-reconnect.png`
- `out/ep5-slide-3-summary.png`

### Timeline Episode 5 (780 frame @ 30 fps)
| Waktu | Frame | Bagian |
|---|---|---|
| `00:00â€“00:04` | `0â€“120` | **Hook** â€” Indikator sinyal 3 bar & headline utama |
| `00:04â€“00:11` | `120â€“330` | **Signal Monitor & Live Bitrate** â€” Grafik 60 dtk & Apply/Restart bitrate |
| `00:11â€“00:18` | `330â€“540` | **Auto-Reconnect & Ready-to-Use** â€” `2 dtk` â†’ `5 dtk` â†’ `tiap 10 dtk` |
| `00:18â€“00:22` | `540â€“660` | **Carousel Summary Card** â€” Ringkasan 3 poin |
| `00:22â€“00:26` | `660â€“780` | **Outro / CTA** â€” Teaser Episode 6 & ajakan follow |

---

## Episode 6 â€” Fitur Studio Bikin Ringkas (`Episode6LiveMix`)

### Crop aset Episode 1â€“6
```bash
npm run slides:prep
```
Menghasilkan tambahan:
- `public/assets/slide-ep6-lowerthird.png`
- `public/assets/slide-ep6-topcontrols.png`

### Render Video Episode 6 (MP4)
```bash
npm run render:ep6
```
Output: `out/episode-6.mp4`

### Ekspor Photo-Slide Episode 6 (PNG)
```bash
npm run render:ep6-slides
```
Output:
- `out/ep6-slide-1-controller.png`
- `out/ep6-slide-2-slides-stinger.png`
- `out/ep6-slide-3-summary.png`

### Timeline Episode 6 (780 frame @ 30 fps)
| Waktu | Frame | Bagian |
|---|---|---|
| `00:00â€“00:04` | `0â€“120` | **Hook** â€” Headline & chip fitur studio |
| `00:04â€“00:11` | `120â€“330` | **Teleprompter & Phone Controller** â€” Mode cermin & kontrol Wi-Fi |
| `00:11â€“00:18` | `330â€“540` | **PDF Slides, Stinger & Timing** â€” Presentasi, transisi & timing tower |
| `00:18â€“00:22` | `540â€“660` | **Localization & Guardrails** â€” Bahasa Indonesia & pengaman |
| `00:22â€“00:26` | `660â€“780` | **Outro / CTA** â€” Teaser Episode 7 & ajakan follow |

---

## Episode 7 â€” Pindahan Lebih Mulus (`Episode7LiveMix`)

### Crop aset Episode 1â€“7
```bash
npm run slides:prep
```
Menghasilkan tambahan:
- `public/assets/slide-ep7-mixer.png`
- `public/assets/slide-ep7-title.png`

### Render Video Episode 7 (MP4)
```bash
npm run render:ep7
```
Output: `out/episode-7.mp4`

### Ekspor Photo-Slide Episode 7 (PNG)
```bash
npm run render:ep7-slides
```
Output:
- `out/ep7-slide-1-templates.png`
- `out/ep7-slide-2-audio-mixer.png`
- `out/ep7-slide-3-summary.png`

### Timeline Episode 7 (780 frame @ 30 fps)
| Waktu | Frame | Bagian |
|---|---|---|
| `00:00â€“00:04` | `0â€“120` | **Hook** â€” Headline & badge template/audio |
| `00:04â€“00:11` | `120â€“330` | **GT Title Compatibility** â€” Counter `733 / 743` & progress bar |
| `00:11â€“00:18` | `330â€“540` | **Desktop Audio & Balance** â€” Mixer, meter live & 4 pill audio |
| `00:18â€“00:22` | `540â€“660` | **Carousel Summary Card** â€” Ringkasan 3 poin |
| `00:22â€“00:26` | `660â€“780` | **Outro / CTA** â€” Teaser Episode 8 & ajakan follow |

---

## Episode 8 â€” Jujur Soal Status Alpha (`Episode8LiveMix` â€¢ Finale)

### Crop aset Episode 1â€“8
```bash
npm run slides:prep
```
Menghasilkan tambahan:
- `public/assets/slide-ep8-recap.png`
- `public/assets/slide-ep8-footer.png`

### Render Video Episode 8 (MP4)
```bash
npm run render:ep8
```
Output: `out/episode-8.mp4`

### Ekspor Photo-Slide Episode 8 (PNG)
```bash
npm run render:ep8-slides
```
Output:
- `out/ep8-slide-1-tradeoffs.png`
- `out/ep8-slide-2-build-in-public.png`
- `out/ep8-slide-3-finale.png`

### Timeline Episode 8 (780 frame @ 30 fps)
| Waktu | Frame | Bagian |
|---|---|---|
| `00:00â€“00:04` | `0â€“120` | **Hook** â€” Finale header & headline jujur soal alpha |
| `00:04â€“00:11` | `120â€“330` | **Honest Trade-Offs** â€” Kartu amber catatan batas versi alpha |
| `00:11â€“00:18` | `330â€“540` | **Why Build in Public** â€” Overview studio & 3 pill bertahap |
| `00:18â€“00:22` | `540â€“660` | **Series Summary Card** â€” Ringkasan Seri 1 |
| `00:22â€“00:26` | `660â€“780` | **Outro / CTA** â€” `SERI 1 SELESAI`, follow & komentar perangkat |

---

## Episode 9 â€” Update Besar v0.0.1-alpha.8 (`Episode9LiveMix`)

Durasi: **32 detik / 960 frame @ 30 fps**.

### Render Video Episode 9 (MP4)
```bash
npm run render:ep9
```
Output: `out/episode-9.mp4`

### Ekspor Photo-Slide Episode 9 (PNG)
```bash
npm run render:ep9-slides
```
Output:
- `out/ep9-slide-1-remote-tally.png`
- `out/ep9-slide-2-redesign.png`
- `out/ep9-slide-3-installer.png`

### Timeline Episode 9 (960 frame @ 30 fps)
| Waktu | Frame | Bagian |
|---|---|---|
| `00:00â€“00:04` | `0â€“120` | **Hook** â€” `EP. 9 â€¢ RILIS BARU â€¢ v0.0.1-alpha.8` & headline utama |
| `00:04â€“00:10` | `120â€“300` | **Beat 1: Remote HP & Tally Light** â€” QR, tab mobile & Previewâ†’On-Air |
| `00:10â€“00:16` | `300â€“480` | **Beat 2: Redesign Audio & Settings** â€” 3 kolom audio & toggle pill |
| `00:16â€“00:22` | `480â€“660` | **Beat 3: Ganti Kamera & Startup Bersih** â€” Reselect Source & 1 input kosong |
| `00:22â€“00:27` | `660â€“810` | **Beat 4: Template & Installer 1-Klik** â€” 4 template & `LiveMix-Setup.exe` |
| `00:27â€“00:32` | `810â€“960` | **Outro / CTA** â€” `LIVEMIX v0.0.1-alpha.8`, Gratis & Open-Source |

---

## Batch Render Semua Episode (1â€“9)
```bash
npm run render:all
```
Menghasilkan `out/episode-1.mp4` hingga `out/episode-9.mp4` secara berurutan.

---

## Episode 7 â€” Pindahan Lebih Mulus (`Episode7LiveMix`)

### Crop aset Episode 1â€“7
```bash
npm run slides:prep
```
Menghasilkan tambahan:
- `public/assets/slide-ep7-mixer.png`
- `public/assets/slide-ep7-title.png`

### Render Video Episode 7 (MP4)
```bash
npm run render:ep7
```
Output: `out/episode-7.mp4`

### Ekspor Photo-Slide Episode 7 (PNG)
```bash
npm run render:ep7-slides
```
Output:
- `out/ep7-slide-1-templates.png`
- `out/ep7-slide-2-audio-mixer.png`
- `out/ep7-slide-3-summary.png`

### Timeline Episode 7 (780 frame @ 30 fps)
| Waktu | Frame | Bagian |
|---|---|---|
| `00:00â€“00:04` | `0â€“120` | **Hook** â€” Headline & badge template/audio |
| `00:04â€“00:11` | `120â€“330` | **GT Title Compatibility** â€” Counter `733 / 743` & progress bar |
| `00:11â€“00:18` | `330â€“540` | **Desktop Audio & Balance** â€” Mixer, meter live & 4 pill audio |
| `00:18â€“00:22` | `540â€“660` | **Carousel Summary Card** â€” Ringkasan 3 poin |
| `00:22â€“00:26` | `660â€“780` | **Outro / CTA** â€” Teaser Episode 8 & ajakan follow |

---

## Episode 8 â€” Jujur Soal Status Alpha (`Episode8LiveMix` â€¢ Finale)

### Crop aset Episode 1â€“8
```bash
npm run slides:prep
```
Menghasilkan tambahan:
- `public/assets/slide-ep8-recap.png`
- `public/assets/slide-ep8-footer.png`

### Render Video Episode 8 (MP4)
```bash
npm run render:ep8
```
Output: `out/episode-8.mp4`

### Ekspor Photo-Slide Episode 8 (PNG)
```bash
npm run render:ep8-slides
```
Output:
- `out/ep8-slide-1-tradeoffs.png`
- `out/ep8-slide-2-build-in-public.png`
- `out/ep8-slide-3-finale.png`

### Timeline Episode 8 (780 frame @ 30 fps)
| Waktu | Frame | Bagian |
|---|---|---|
| `00:00â€“00:04` | `0â€“120` | **Hook** â€” Finale header & headline jujur soal alpha |
| `00:04â€“00:11` | `120â€“330` | **Honest Trade-Offs** â€” Kartu amber catatan batas versi alpha |
| `00:11â€“00:18` | `330â€“540` | **Why Build in Public** â€” Overview studio & 3 pill bertahap |
| `00:18â€“00:22` | `540â€“660` | **Series Summary Card** â€” Ringkasan Seri 1 |
| `00:22â€“00:26` | `660â€“780` | **Outro / CTA** â€” `SERI 1 SELESAI`, follow & komentar perangkat |

---

