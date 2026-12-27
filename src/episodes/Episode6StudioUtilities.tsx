import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { AssetImg } from '../components/AssetImg';
import { BrandIcon } from '../components/BrandIcon';
import { CaptionPill } from '../components/CaptionPill';
import { CreditLine } from '../components/CreditLine';
import { FeatureGridCard } from '../components/FeatureGridCard';
import { SafeFrame } from '../components/SafeFrame';
import { ASSETS, COLORS, EP6_TIMELINE, FONTS } from '../theme';

const Ep6TopBar: React.FC<{ rightTag?: string }> = ({
  rightTag = 'FITUR STUDIO',
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
      marginBottom: 24,
    }}
  >
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 18px',
        borderRadius: 999,
        backgroundColor: COLORS.card,
        border: `1.5px solid ${COLORS.border}`,
        fontFamily: FONTS.mono,
        fontSize: 19,
        fontWeight: 700,
        letterSpacing: 1.1,
        color: COLORS.textPrimary,
      }}
    >
      <BrandIcon size={30} />
      FITUR STUDIO • LIVEMIX
    </div>

    <div
      style={{
        padding: '9px 15px',
        borderRadius: 999,
        backgroundColor: COLORS.amberSoft,
        border: `1px solid ${COLORS.amber}`,
        fontFamily: FONTS.mono,
        fontSize: 17,
        fontWeight: 700,
        letterSpacing: 0.9,
        color: COLORS.amber,
      }}
    >
      {rightTag}
    </div>
  </div>
);

const Ep6HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 115, mass: 0.9 },
  });

  const sceneExit = interpolate(frame, [106, 120], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep, opacity: sceneExit }}>
      <AbsoluteFill style={{ opacity: 0.22 }}>
        <AssetImg
          src={ASSETS.full}
          cropLabel="Latar Belakang LiveMix v0.0.1-alpha.7"
          cropHint="Letakkan image_97dd13.jpg di public/assets/ untuk latar penuh."
          objectFit="cover"
        />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(13, 19, 26, 0.7) 0%, rgba(8, 12, 17, 0.96) 100%)',
        }}
      />

      <SafeFrame backgroundColor="transparent">
        <Ep6TopBar rightTag="FITUR STUDIO" />

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 32,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              opacity: textSpring,
            }}
          >
            {['Teleprompter', 'Kontrol HP', 'PDF Slide', 'Stinger'].map((tag) => (
              <span
                key={tag}
                style={{
                  padding: '9px 18px',
                  borderRadius: 999,
                  backgroundColor: COLORS.tealSoft,
                  border: `1.5px solid ${COLORS.teal}`,
                  fontFamily: FONTS.mono,
                  fontSize: 19,
                  fontWeight: 700,
                  color: COLORS.teal,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 72,
              fontWeight: 900,
              lineHeight: 1.06,
              letterSpacing: -2,
              color: COLORS.textPrimary,
              opacity: textSpring,
              transform: `translateY(${interpolate(textSpring, [0, 1], [30, 0])}px)`,
            }}
          >
            Satu aplikasi,{' '}
            <span style={{ color: COLORS.teal }}>banyak kerjaan beres.</span>
          </h1>

          <p
            style={{
              margin: 0,
              fontSize: 33,
              fontWeight: 500,
              lineHeight: 1.35,
              color: COLORS.textSecondary,
              maxWidth: 820,
              opacity: textSpring,
            }}
          >
            Dari naskah pembawa acara sampai kontrol jarak jauh, semua sudah
            terkumpul biar kerja kru lebih ringkas.
          </p>
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

const CONTROLLER_FEATURES = [
  {
    badge: 'Teleprompter',
    title: 'Teks jalan & mode cermin',
    description:
      'Bantu pembawa acara baca naskah lebih nyaman langsung dari layar tambahan.',
    accent: COLORS.teal,
  },
  {
    badge: 'Kontrol Wi-Fi',
    title: 'Atur dari HP atau tablet',
    description:
      'Pindah kamera dan tombol penting lewat jaringan lokal yang dilindungi sandi.',
    accent: COLORS.sky,
  },
] as const;

export interface Ep6Slide1ControllerViewProps {
  staticMode?: boolean;
}

export const Ep6Slide1ControllerView: React.FC<Ep6Slide1ControllerViewProps> = ({
  staticMode = false,
}) => {
  return (
    <SafeFrame>
      <Ep6TopBar rightTag="SLIDE 1 / PROMPTER & KONTROL" />

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 28,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 1.4,
              color: COLORS.sky,
            }}
          >
            BANTU PRESENTER &amp; KRU
          </div>
          <h2
            style={{
              margin: 0,
              fontSize: 50,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: -1.1,
            }}
          >
            Baca naskah &amp; kendalikan
            <br />
            tayangan lebih santai.
          </h2>
        </div>

        {/* Top utility controls crop with separate header strip */}
        <div
          style={{
            backgroundColor: COLORS.card,
            border: `1.5px solid ${COLORS.border}`,
            borderRadius: 22,
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            boxShadow: '0 20px 54px rgba(0, 0, 0, 0.5)',
          }}
        >
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: 21,
              fontWeight: 800,
              color: COLORS.amber,
            }}
          >
            Menu Utilitas &amp; Pengaturan Atas
          </span>
          <div
            style={{
              width: '100%',
              height: 120,
              borderRadius: 14,
              overflow: 'hidden',
              backgroundColor: COLORS.bgDeep,
            }}
          >
            <AssetImg
              src={ASSETS.ep6TopControls}
              cropLabel="Crop Menu Utilitas Atas"
              cropHint="Akses pengaturan cepat di bagian atas layar LiveMix."
              objectFit="contain"
            />
          </div>
        </div>

        <FeatureGridCard
          items={CONTROLLER_FEATURES}
          staticMode={staticMode}
          delayFrames={12}
        />
      </div>
    </SafeFrame>
  );
};

const SLIDE_STINGER_PILLS = [
  { label: 'Slide presentasi PDF langsung tayang', color: COLORS.teal },
  { label: 'Stinger video & gambar dengan titik potong', color: COLORS.sky },
  { label: 'Live Timing Tower buat pantau durasi acara', color: COLORS.amber },
] as const;

export interface Ep6Slide2SlidesStingerViewProps {
  staticMode?: boolean;
}

export const Ep6Slide2SlidesStingerView: React.FC<
  Ep6Slide2SlidesStingerViewProps
> = ({ staticMode = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <SafeFrame backgroundColor={COLORS.bgDeep}>
      <Ep6TopBar rightTag="SLIDE 2 / PDF & STINGER" />

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 26,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 1.4,
              color: COLORS.teal,
            }}
          >
            MATERI &amp; TRANSISI ACARA
          </div>
          <h2
            style={{
              margin: 0,
              fontSize: 50,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: -1.1,
            }}
          >
            Presentasi, transisi logo,
            <br />
            dan pengingat waktu.
          </h2>
        </div>

        {/* Lower-third & slide tiles crop with separate header strip */}
        <div
          style={{
            backgroundColor: COLORS.card,
            border: `1.5px solid ${COLORS.border}`,
            borderRadius: 22,
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            boxShadow: '0 20px 54px rgba(0, 0, 0, 0.5)',
          }}
        >
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: 21,
              fontWeight: 800,
              color: COLORS.sky,
            }}
          >
            Kotak Lower-Third, Video &amp; Slide
          </span>
          <div
            style={{
              width: '100%',
              height: 290,
              borderRadius: 14,
              overflow: 'hidden',
              backgroundColor: COLORS.bgDeep,
            }}
          >
            <AssetImg
              src={ASSETS.screenGtTitle}
              cropLabel="Input Settings — Teleprompter & Lower Third"
              cropHint="Sidebar menampilkan Telestrator, Teleprompter, Triggers, Tally & PTZ."
              objectFit="contain"
            />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {SLIDE_STINGER_PILLS.map((pill, idx) => {
            const p = staticMode
              ? 1
              : spring({
                  frame: Math.max(0, frame - (16 + idx * 18)),
                  fps,
                  config: { damping: 14, stiffness: 120 },
                });

            return (
              <div
                key={pill.label}
                style={{
                  backgroundColor: COLORS.card,
                  border: `1.5px solid ${COLORS.border}`,
                  borderLeft: `6px solid ${pill.color}`,
                  borderRadius: 18,
                  padding: '20px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  opacity: p,
                  transform: `translateX(${interpolate(p, [0, 1], [-24, 0])}px)`,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 28,
                    fontWeight: 700,
                    color: COLORS.textPrimary,
                    lineHeight: 1.2,
                  }}
                >
                  {pill.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </SafeFrame>
  );
};

const GUARDRAIL_ITEMS = [
  {
    badge: 'Bahasa',
    title: 'Bahasa Indonesia tersedia',
    description: 'Menu lebih akrab dan mudah dipahami kru baru.',
    accent: COLORS.teal,
  },
  {
    badge: 'Kamera',
    title: 'Cegah kamera ganda',
    description: 'Bantu hindari bentrok saat kamera yang sama sudah terpakai.',
    accent: COLORS.sky,
  },
  {
    badge: 'Aman',
    title: 'Konfirmasi aman saat tutup',
    description: 'Ada peringatan dulu biar nggak kepencet tutup saat lagi acara.',
    accent: COLORS.amber,
  },
] as const;

export interface Ep6Slide3SummaryViewProps {
  staticMode?: boolean;
}

export const Ep6Slide3SummaryView: React.FC<Ep6Slide3SummaryViewProps> = ({
  staticMode = false,
}) => {
  return (
    <SafeFrame backgroundColor={COLORS.bgDeep}>
      <Ep6TopBar rightTag="SLIDE 3 / BAHASA & AMAN" />

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 28,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 1.4,
              color: COLORS.amber,
            }}
          >
            RINGKASAN FITUR STUDIO
          </div>
          <h2
            style={{
              margin: 0,
              fontSize: 52,
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: -1.2,
            }}
          >
            Detail kecil yang bikin
            <br />
            acara lebih tenang.
          </h2>
        </div>

        <FeatureGridCard
          items={GUARDRAIL_ITEMS}
          staticMode={staticMode}
          delayFrames={8}
        />

        <CaptionPill
          badge="Siap Dipakai Tim"
          accentColor={COLORS.teal}
          delayFrames={staticMode ? 0 : 14}
          text="Lebih ramah buat operator harian maupun tim event."
        />
      </div>
    </SafeFrame>
  );
};

const Ep6OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 110, mass: 0.9 },
  });

  const ctaSpring = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 15, stiffness: 120 },
  });

  return (
    <SafeFrame backgroundColor={COLORS.bgDeep}>
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          gap: 30,
        }}
      >
        <div
          style={{
            backgroundColor: COLORS.card,
            border: `1.5px solid ${COLORS.border}`,
            borderRadius: 32,
            padding: '54px 44px',
            width: '100%',
            boxSizing: 'border-box',
            boxShadow: '0 28px 80px rgba(0, 0, 0, 0.55)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
            transform: `scale(${interpolate(cardSpring, [0, 1], [0.92, 1])})`,
            opacity: cardSpring,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 20px',
              borderRadius: 999,
              backgroundColor: COLORS.amberSoft,
              border: `1.5px solid ${COLORS.amber}`,
              fontFamily: FONTS.mono,
              fontSize: 21,
              fontWeight: 800,
              letterSpacing: 1.5,
              color: COLORS.amber,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                backgroundColor: COLORS.amber,
              }}
            />
            MASIH TAHAP ALPHA
          </div>

          <h2
            style={{
              margin: 0,
              fontSize: 58,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: -1.5,
              color: COLORS.textPrimary,
            }}
          >
            Aset lama{' '}
            <span style={{ color: COLORS.teal }}>masih kepakai?</span>
          </h2>

          <p
            style={{
              margin: 0,
              fontSize: 35,
              fontWeight: 600,
              lineHeight: 1.35,
              color: COLORS.textSecondary,
              maxWidth: 760,
            }}
          >
            Kalau udah punya ratusan template vMix lama, bisa langsung dibuka
            tanpa bikin ulang?
          </p>

          <div
            style={{
              width: 120,
              height: 4,
              borderRadius: 999,
              background: `linear-gradient(90deg, ${COLORS.teal}, ${COLORS.sky})`,
              marginTop: 6,
            }}
          />

          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 21,
              fontWeight: 700,
              color: COLORS.textMuted,
              letterSpacing: 1,
            }}
          >
            FITUR STUDIO • LIVEMIX v0.0.1-alpha.7
          </div>

          <CreditLine />
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 14,
            padding: '16px 30px',
            borderRadius: 999,
            backgroundColor: COLORS.tealSoft,
            border: `1.5px solid ${COLORS.teal}`,
            color: COLORS.teal,
            fontFamily: FONTS.sans,
            fontSize: 28,
            fontWeight: 700,
            transform: `translateY(${interpolate(ctaSpring, [0, 1], [20, 0])}px)`,
            opacity: ctaSpring,
          }}
        >
          <span>Cek kecocokan template &amp; audio berikutnya</span>
          <span>→</span>
        </div>
      </div>
    </SafeFrame>
  );
};

export const Episode6StudioUtilities: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Sequence
        name="01 Hook"
        from={EP6_TIMELINE.hook.from}
        durationInFrames={EP6_TIMELINE.hook.durationInFrames}
      >
        <Ep6HookScene />
      </Sequence>

      <Sequence
        name="02 Teleprompter & Phone Controller"
        from={EP6_TIMELINE.controller.from}
        durationInFrames={EP6_TIMELINE.controller.durationInFrames}
      >
        <Ep6Slide1ControllerView />
      </Sequence>

      <Sequence
        name="03 PDF Slides, Stinger & Timing"
        from={EP6_TIMELINE.slidesStinger.from}
        durationInFrames={EP6_TIMELINE.slidesStinger.durationInFrames}
      >
        <Ep6Slide2SlidesStingerView />
      </Sequence>

      <Sequence
        name="04 Localization & Guardrails"
        from={EP6_TIMELINE.guardrails.from}
        durationInFrames={EP6_TIMELINE.guardrails.durationInFrames}
      >
        <Ep6Slide3SummaryView />
      </Sequence>

      <Sequence
        name="05 Outro / CTA"
        from={EP6_TIMELINE.outro.from}
        durationInFrames={EP6_TIMELINE.outro.durationInFrames}
      >
        <Ep6OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
