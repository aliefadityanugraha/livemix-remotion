import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT_DIR = process.cwd();
const OUT_DIR = path.join(ROOT_DIR, 'public', 'assets');

const CANDIDATE_SOURCES = [
  path.join(ROOT_DIR, 'image_97dd13.jpg'),
  path.join(ROOT_DIR, 'screen', 'main.png'),
];

const sourcePath = CANDIDATE_SOURCES.find((p) => fs.existsSync(p));

if (!sourcePath) {
  console.error(
    [
      'Screenshot sumber tidak ditemukan.',
      'Letakkan file `image_97dd13.jpg` di folder root proyek (atau gunakan `screen/main.png`), lalu jalankan:',
      '  npm run slides:prep',
    ].join('\n'),
  );
  process.exit(1);
}

fs.mkdirSync(OUT_DIR, { recursive: true });

function cropRegion(meta, { x, y, w, h }) {
  const width = meta.width ?? 1919;
  const height = meta.height ?? 1032;

  const left = Math.max(0, Math.round(x * width));
  const top = Math.max(0, Math.round(y * height));
  const cropWidth = Math.min(width - left, Math.round(w * width));
  const cropHeight = Math.min(height - top, Math.round(h * height));

  return { left, top, width: cropWidth, height: cropHeight };
}

async function run() {
  const meta = await sharp(sourcePath).metadata();
  console.log(`Sumber: ${path.relative(ROOT_DIR, sourcePath)} (${meta.width}x${meta.height})`);

  // 1. Copy/convert full UI screenshot to public/assets/image_97dd13.jpg
  const fullOut = path.join(OUT_DIR, 'image_97dd13.jpg');
  await sharp(sourcePath).jpeg({ quality: 92 }).toFile(fullOut);
  console.log(`✓ ${path.relative(ROOT_DIR, fullOut)}`);

  // 2. slide-switcher.png — center transitions + input grid
  const switcherOut = path.join(OUT_DIR, 'slide-switcher.png');
  const switcherBox = cropRegion(meta, { x: 0.0, y: 0.05, w: 0.71, h: 0.88 });
  await sharp(sourcePath)
    .extract(switcherBox)
    .resize({ width: 1200, withoutEnlargement: false })
    .png()
    .toFile(switcherOut);
  console.log(`✓ ${path.relative(ROOT_DIR, switcherOut)}`);

  // 3. slide-outputs.png — stacked composite of top-right layout controls + bottom control bar
  const topBarBox = cropRegion(meta, { x: 0.80, y: 0.015, w: 0.20, h: 0.075 });
  const bottomBarBox = cropRegion(meta, { x: 0.0, y: 0.925, w: 0.56, h: 0.072 });

  const topBarBuf = await sharp(sourcePath)
    .extract(topBarBox)
    .resize({ width: 1080, fit: 'contain', background: '#0d131a' })
    .png()
    .toBuffer();

  const bottomBarBuf = await sharp(sourcePath)
    .extract(bottomBarBox)
    .resize({ width: 1080, fit: 'contain', background: '#0d131a' })
    .png()
    .toBuffer();

  const topBarMeta = await sharp(topBarBuf).metadata();
  const bottomBarMeta = await sharp(bottomBarBuf).metadata();

  const pad = 28;
  const gap = 24;
  const canvasWidth = 1080 + pad * 2;
  const canvasHeight =
    pad + (topBarMeta.height ?? 120) + gap + (bottomBarMeta.height ?? 100) + pad;

  const outputsOut = path.join(OUT_DIR, 'slide-outputs.png');
  await sharp({
    create: {
      width: canvasWidth,
      height: canvasHeight,
      channels: 4,
      background: '#0d131a',
    },
  })
    .composite([
      { input: topBarBuf, left: pad, top: pad },
      { input: bottomBarBuf, left: pad, top: pad + (topBarMeta.height ?? 120) + gap },
    ])
    .png()
    .toFile(outputsOut);
  console.log(`✓ ${path.relative(ROOT_DIR, outputsOut)}`);

  // 4. slide-audio.png — bottom-right Audio Mixer & Master meter
  const audioOut = path.join(OUT_DIR, 'slide-audio.png');
  const audioBox = cropRegion(meta, { x: 0.715, y: 0.52, w: 0.285, h: 0.43 });
  await sharp(sourcePath)
    .extract(audioBox)
    .resize({ width: 1000, withoutEnlargement: false })
    .png()
    .toFile(audioOut);
  console.log(`✓ ${path.relative(ROOT_DIR, audioOut)}`);

  // 5. slide-ep2-inputs.png — input grid + preview/program tiles
  const ep2InputsOut = path.join(OUT_DIR, 'slide-ep2-inputs.png');
  const ep2InputsBox = cropRegion(meta, { x: 0.0, y: 0.05, w: 1.0, h: 0.86 });
  await sharp(sourcePath)
    .extract(ep2InputsBox)
    .resize({ width: 1400, withoutEnlargement: false })
    .png()
    .toFile(ep2InputsOut);
  console.log(`✓ ${path.relative(ROOT_DIR, ep2InputsOut)}`);

  // 6. slide-ep2-bottombar.png — Record, External, Stream, MultiCorder, Playlist
  const ep2BottomOut = path.join(OUT_DIR, 'slide-ep2-bottombar.png');
  const ep2BottomBox = cropRegion(meta, { x: 0.0, y: 0.92, w: 0.56, h: 0.08 });
  await sharp(sourcePath)
    .extract(ep2BottomBox)
    .resize({ width: 1200, withoutEnlargement: false })
    .png()
    .toFile(ep2BottomOut);
  console.log(`✓ ${path.relative(ROOT_DIR, ep2BottomOut)}`);

  // 7. slide-ep3-workspace.png — Preview/Program + top bar
  const ep3WorkspaceOut = path.join(OUT_DIR, 'slide-ep3-workspace.png');
  const ep3WorkspaceBox = cropRegion(meta, { x: 0.0, y: 0.0, w: 1.0, h: 0.52 });
  await sharp(sourcePath)
    .extract(ep3WorkspaceBox)
    .resize({ width: 1400, withoutEnlargement: false })
    .png()
    .toFile(ep3WorkspaceOut);
  console.log(`✓ ${path.relative(ROOT_DIR, ep3WorkspaceOut)}`);

  // 8. slide-ep3-inputs.png — input tiles & switcher controls
  const ep3InputsOut = path.join(OUT_DIR, 'slide-ep3-inputs.png');
  const ep3InputsBox = cropRegion(meta, { x: 0.0, y: 0.51, w: 0.72, h: 0.44 });
  await sharp(sourcePath)
    .extract(ep3InputsBox)
    .resize({ width: 1200, withoutEnlargement: false })
    .png()
    .toFile(ep3InputsOut);
  console.log(`✓ ${path.relative(ROOT_DIR, ep3InputsOut)}`);

  // 9. slide-ep4-modes.png — top-right Layout / 16:9 / 9:16 / Both controls
  const ep4ModesOut = path.join(OUT_DIR, 'slide-ep4-modes.png');
  const ep4ModesBox = cropRegion(meta, { x: 0.80, y: 0.015, w: 0.20, h: 0.075 });
  await sharp(sourcePath)
    .extract(ep4ModesBox)
    .resize({ width: 1080, fit: 'contain', background: '#0d131a' })
    .png()
    .toFile(ep4ModesOut);
  console.log(`✓ ${path.relative(ROOT_DIR, ep4ModesOut)}`);

  // 10. slide-ep4-streambar.png — bottom Stream / Record / MultiCorder controls
  const ep4StreamOut = path.join(OUT_DIR, 'slide-ep4-streambar.png');
  const ep4StreamBox = cropRegion(meta, { x: 0.06, y: 0.92, w: 0.40, h: 0.08 });
  await sharp(sourcePath)
    .extract(ep4StreamBox)
    .resize({ width: 1200, fit: 'contain', background: '#0d131a' })
    .png()
    .toFile(ep4StreamOut);
  console.log(`✓ ${path.relative(ROOT_DIR, ep4StreamOut)}`);

  // 11. slide-ep5-statusbar.png — bottom status/stream bar
  const ep5StatusOut = path.join(OUT_DIR, 'slide-ep5-statusbar.png');
  const ep5StatusBox = cropRegion(meta, { x: 0.0, y: 0.93, w: 0.60, h: 0.07 });
  await sharp(sourcePath)
    .extract(ep5StatusBox)
    .resize({ width: 1200, fit: 'contain', background: '#0d131a' })
    .png()
    .toFile(ep5StatusOut);
  console.log(`✓ ${path.relative(ROOT_DIR, ep5StatusOut)}`);

  // 12. slide-ep5-overview.png — main switcher + bottom controls
  const ep5OverviewOut = path.join(OUT_DIR, 'slide-ep5-overview.png');
  const ep5OverviewBox = cropRegion(meta, { x: 0.0, y: 0.04, w: 1.0, h: 0.96 });
  await sharp(sourcePath)
    .extract(ep5OverviewBox)
    .resize({ width: 1400, withoutEnlargement: false })
    .png()
    .toFile(ep5OverviewOut);
  console.log(`✓ ${path.relative(ROOT_DIR, ep5OverviewOut)}`);

  // 13. slide-ep6-lowerthird.png — lower-third & slide tiles
  const ep6LowerOut = path.join(OUT_DIR, 'slide-ep6-lowerthird.png');
  const ep6LowerBox = cropRegion(meta, { x: 0.0, y: 0.56, w: 0.68, h: 0.36 });
  await sharp(sourcePath)
    .extract(ep6LowerBox)
    .resize({ width: 1200, withoutEnlargement: false })
    .png()
    .toFile(ep6LowerOut);
  console.log(`✓ ${path.relative(ROOT_DIR, ep6LowerOut)}`);

  // 14. slide-ep6-topcontrols.png — top utility/settings controls
  const ep6TopOut = path.join(OUT_DIR, 'slide-ep6-topcontrols.png');
  const ep6TopBox = cropRegion(meta, { x: 0.0, y: 0.015, w: 1.0, h: 0.065 });
  await sharp(sourcePath)
    .extract(ep6TopBox)
    .resize({ width: 1400, fit: 'contain', background: '#0d131a' })
    .png()
    .toFile(ep6TopOut);
  console.log(`✓ ${path.relative(ROOT_DIR, ep6TopOut)}`);

  // 15. slide-ep7-mixer.png — bottom-right Audio Mixer & Master meter
  const ep7MixerOut = path.join(OUT_DIR, 'slide-ep7-mixer.png');
  const ep7MixerBox = cropRegion(meta, { x: 0.715, y: 0.52, w: 0.285, h: 0.43 });
  await sharp(sourcePath)
    .extract(ep7MixerBox)
    .resize({ width: 1000, withoutEnlargement: false })
    .png()
    .toFile(ep7MixerOut);
  console.log(`✓ ${path.relative(ROOT_DIR, ep7MixerOut)}`);

  // 16. slide-ep7-title.png — Lower Third overlay & tile
  const ep7TitleOut = path.join(OUT_DIR, 'slide-ep7-title.png');
  const ep7TitleBox = cropRegion(meta, { x: 0.0, y: 0.30, w: 0.52, h: 0.26 });
  await sharp(sourcePath)
    .extract(ep7TitleBox)
    .resize({ width: 1200, withoutEnlargement: false })
    .png()
    .toFile(ep7TitleOut);
  console.log(`✓ ${path.relative(ROOT_DIR, ep7TitleOut)}`);

  // 17. slide-ep8-recap.png — full-studio overview with subtle dark scrim
  const ep8RecapOut = path.join(OUT_DIR, 'slide-ep8-recap.png');
  const scrimBuf = await sharp({
    create: {
      width: 1400,
      height: Math.round((1400 * (meta.height ?? 1032)) / (meta.width ?? 1919)),
      channels: 4,
      background: { r: 8, g: 12, b: 17, alpha: 0.32 },
    },
  })
    .png()
    .toBuffer();

  await sharp(sourcePath)
    .resize({ width: 1400, withoutEnlargement: false })
    .composite([{ input: scrimBuf, blend: 'over' }])
    .png()
    .toFile(ep8RecapOut);
  console.log(`✓ ${path.relative(ROOT_DIR, ep8RecapOut)}`);

  // 18. slide-ep8-footer.png — bottom status/controls bar
  const ep8FooterOut = path.join(OUT_DIR, 'slide-ep8-footer.png');
  const ep8FooterBox = cropRegion(meta, { x: 0.0, y: 0.92, w: 1.0, h: 0.08 });
  await sharp(sourcePath)
    .extract(ep8FooterBox)
    .resize({ width: 1400, fit: 'contain', background: '#0d131a' })
    .png()
    .toFile(ep8FooterOut);
  console.log(`✓ ${path.relative(ROOT_DIR, ep8FooterOut)}`);

  // 19. Copy optional dedicated real app screenshots from screen/ if available
  const SCREEN_MAP = [
    ['transition.png', 'screen-transition.png'],
    ['instant replay.png', 'screen-instant-replay.png'],
    ['multicorder 1.png', 'screen-multicorder-1.png'],
    ['multicorder 2.png', 'screen-multicorder-2.png'],
    ['vertical 1.png', 'screen-vertical-1.png'],
    ['vertical layout editor.png', 'screen-vertical-editor.png'],
    ['gt title.png', 'screen-gt-title.png'],
  ];
  for (const [srcName, dstName] of SCREEN_MAP) {
    const srcFile = path.join(ROOT_DIR, 'screen', srcName);
    if (fs.existsSync(srcFile)) {
      const dstFile = path.join(OUT_DIR, dstName);
      fs.copyFileSync(srcFile, dstFile);
      console.log(`✓ ${path.relative(ROOT_DIR, dstFile)} (dari screen/${srcName})`);
    }
  }

  // 20. Copy app icon if present at repo root
  const rootIcon = path.join(ROOT_DIR, 'livemix-icon.png');
  if (fs.existsSync(rootIcon)) {
    const dstIcon = path.join(OUT_DIR, 'livemix-icon.png');
    fs.copyFileSync(rootIcon, dstIcon);
    console.log(`✓ ${path.relative(ROOT_DIR, dstIcon)}`);
  }
}

run().catch((err) => {
  console.error('Gagal menyiapkan aset:', err);
  process.exit(1);
});
