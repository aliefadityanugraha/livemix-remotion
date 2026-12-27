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
import { CompatibilityMeterCard } from '../components/CompatibilityMeterCard';
import { SafeFrame } from '../components/SafeFrame';
import { ASSETS, COLORS, EP7_TIMELINE, FONTS } from '../theme';

const Ep7TopBar: React.FC<{ rightTag?: string }> = ({
  rightTag = 'TEMPLATE & AUDIO',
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
      TEMPLATE &amp; AUDIO • LIVEMIX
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

const Ep7HookScene: React.FC = () => {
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
            'radial-gradient(circle at 50% 42%, rgba(13, 19, 26, 0.72) 0%, rgba(8, 12, 17, 0.96) 100%)',
        }}
      />

      <SafeFrame backgroundColor="transparent">
        <Ep7TopBar rightTag="PINDAHAN MULUS" />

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
              display: 'inline-flex',
              alignItems: 'center',
              alignSelf: 'flex-start',
              gap: 12,
              padding: '10px 20px',
              borderRadius: 999,
              backgroundColor: COLORS.tealSoft,
              border: `1.5px solid ${COLORS.teal}`,
              fontFamily: FONTS.mono,
              fontSize: 20,
              fontWeight: 800,
              color: COLORS.teal,
              opacity: textSpring,
            }}
          >
            TEMPLATE GT • SUARA RAPI
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 70,
              fontWeight: 900,
              lineHeight: 1.06,
              letterSpacing: -1.9,
              color: COLORS.textPrimary,
              opacity: textSpring,
              transform: `translateY(${interpolate(textSpring, [0, 1], [30, 0])}px)`,
            }}
          >
            Pindah alat nggak harus{' '}
            <span style={{ color: COLORS.teal }}>buang aset lama.</span>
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
            Bawa koleksi template lama kamu dan biarkan suara laptop serta mic
            host langsung seimbang.
          </p>
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

export interface Ep7Slide1TemplatesViewProps {
  staticMode?: boolean;
}

export const Ep7Slide1TemplatesView: React.FC<Ep7Slide1TemplatesViewProps> = ({
  staticMode = false,
}) => {
  return (
    <SafeFrame>
      <Ep7TopBar rightTag="SLIDE 1 / TEMPLATE GT" />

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
              color: COLORS.sky,
            }}
          >
            KOMPATIBILITAS TINGGI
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
            Judul &amp; teks lama
            <br />
            langsung bisa dipakai.
          </h2>
        </div>

        {/* Lower Third & overlay crop with header strip */}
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
            Overlay Lower-Third di Preview / Program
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
              cropLabel="Input Settings — Lower Third / Title"
              cropHint="Screenshot asli editor judul & teks Lower Third di LiveMix."
              objectFit="contain"
            />
          </div>
        </div>

        <CompatibilityMeterCard staticMode={staticMode} />
      </div>
    </SafeFrame>
  );
};

const AUDIO_PILLS = [
  { label: 'Suara laptop langsung masuk', color: COLORS.teal },
  { label: 'Auto-ducking saat bicara', color: COLORS.sky },
  { label: 'Limiter & penyeimbang volume', color: COLORS.amber },
  { label: 'Plug-in efek audio', color: COLORS.teal },
] as const;

export interface Ep7Slide2AudioMixerViewProps {
  staticMode?: boolean;
}

export const Ep7Slide2AudioMixerView: React.FC<Ep7Slide2AudioMixerViewProps> = ({
  staticMode = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const barHeights = staticMode
    ? [72, 86, 54, 68, 40]
    : [0, 1, 2, 3, 4].map((i) =>
        Math.round(
          interpolate(
            Math.sin((frame + i * 9) / 7),
            [-1, 1],
            [28, 92 - (i % 2) * 14],
          ),
        ),
      );

  return (
    <SafeFrame backgroundColor={COLORS.bgDeep}>
      <Ep7TopBar rightTag="SLIDE 2 / AUDIO RAPI" />

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 24,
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
            SUARA LAPTOP &amp; KESEIMBANGAN
          </div>
          <h2
            style={{
              margin: 0,
              fontSize: 48,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: -1,
            }}
          >
            Suara host tetap jelas,
            <br />
            musik turun sendiri.
          </h2>
        </div>

        {/* Mixer crop + live animated meter bars side-by-side */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.45fr) minmax(0, 0.75fr)',
            gap: 16,
            alignItems: 'stretch',
          }}
        >
          <div
            style={{
              backgroundColor: COLORS.card,
              border: `1.5px solid ${COLORS.border}`,
              borderRadius: 22,
              padding: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 19,
                fontWeight: 800,
                color: COLORS.teal,
              }}
            >
              Audio Mixer &amp; Master
            </span>
            <div
              style={{
                width: '100%',
                height: 270,
                borderRadius: 14,
                overflow: 'hidden',
                backgroundColor: COLORS.bgDeep,
              }}
            >
              <AssetImg
                src={ASSETS.audio}
                cropLabel="Crop Audio Mixer"
                cropHint="Panel kanan bawah pengatur volume."
                objectFit="contain"
              />
            </div>
          </div>

          {/* Animated meter column */}
          <div
            style={{
              backgroundColor: COLORS.card,
              border: `1.5px solid ${COLORS.teal}`,
              borderRadius: 22,
              padding: '18px 18px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                color: COLORS.teal,
                textAlign: 'center',
              }}
            >
              LEVEL LIVE
            </span>
            <div
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                gap: 12,
                paddingBottom: 8,
              }}
            >
              {barHeights.map((pct, i) => (
                <div
                  key={i}
                  style={{
                    width: 24,
                    height: '100%',
                    borderRadius: 8,
                    backgroundColor: COLORS.bgDeep,
                    border: `1px solid ${COLORS.border}`,
                    display: 'flex',
                    alignItems: 'flex-end',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      height: `${pct}%`,
                      background:
                        pct > 78
                          ? `linear-gradient(180deg, ${COLORS.amber}, ${COLORS.teal})`
                          : `linear-gradient(180deg, ${COLORS.sky}, ${COLORS.teal})`,
                      borderRadius: 6,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Staggered audio pills */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {AUDIO_PILLS.map((pill, idx) => {
            const p = staticMode
              ? 1
              : spring({
                  frame: Math.max(0, frame - (14 + idx * 14)),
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
                  padding: '18px 24px',
                  opacity: p,
                  transform: `translateX(${interpolate(p, [0, 1], [-24, 0])}px)`,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 27,
                    fontWeight: 700,
                    color: COLORS.textPrimary,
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

const EP7_SUMMARY_ROWS = [
  {
    index: '01',
    title: 'Template mayoritas kebuka',
    desc: '733 dari 743 template vMix 28 GT langsung jalan rapi.',
    accent: COLORS.teal,
  },
  {
    index: '02',
    title: 'Tanpa kabel putar-putar',
    desc: 'Suara laptop bisa langsung masuk ke mixer tanpa alat tambahan.',
    accent: COLORS.sky,
  },
  {
    index: '03',
    title: 'Suara host tetap menonjol',
    desc: 'Dilengkapi auto-ducking, limiter, dan penyeimbang volume otomatis.',
    accent: COLORS.amber,
  },
] as const;

export interface Ep7Slide3SummaryViewProps {
  staticMode?: boolean;
}

export const Ep7Slide3SummaryView: React.FC<Ep7Slide3SummaryViewProps> = ({
  staticMode = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <SafeFrame backgroundColor={COLORS.bgDeep}>
      <Ep7TopBar rightTag="SLIDE 3 / RINGKASAN" />

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 30,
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
            RINGKASAN TEMPLATE &amp; AUDIO
          </div>
          <h2
            style={{
              margin: 0,
              fontSize: 54,
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: -1.3,
            }}
          >
            Pindahan lebih ringan,
            <br />
            audio lebih bersih.
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {EP7_SUMMARY_ROWS.map((row, idx) => {
            const p = staticMode
              ? 1
              : spring({
                  frame: Math.max(0, frame - (8 + idx * 14)),
                  fps,
                  config: { damping: 14, stiffness: 120 },
                });

            return (
              <div
                key={row.index}
                style={{
                  backgroundColor: COLORS.card,
                  border: `1.5px solid ${COLORS.border}`,
                  borderLeft: `6px solid ${row.accent}`,
                  borderRadius: 24,
                  padding: '28px 30px',
                  boxShadow: '0 18px 46px rgba(0, 0, 0, 0.45)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 22,
                  opacity: p,
                  transform: `translateY(${interpolate(p, [0, 1], [26, 0])}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 26,
                    fontWeight: 800,
                    color: row.accent,
                    paddingTop: 4,
                  }}
                >
                  {row.index}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 34,
                      fontWeight: 800,
                      color: COLORS.textPrimary,
                      lineHeight: 1.15,
                    }}
                  >
                    {row.title}
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 24,
                      fontWeight: 500,
                      color: COLORS.textSecondary,
                      lineHeight: 1.35,
                    }}
                  >
                    {row.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <CaptionPill
          badge="Aset Lama Tetap Aman"
          accentColor={COLORS.sky}
          delayFrames={staticMode ? 0 : 12}
          text="Bawa proyek lama, rapikan suara di satu tempat."
        />
      </div>
    </SafeFrame>
  );
};

const Ep7OutroScene: React.FC = () => {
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
            Seaman apa{' '}
            <span style={{ color: COLORS.amber }}>buat dipakai?</span>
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
            Kedengarannya keren semua — tapi apa aja batasannya sekarang? Ini
            catatan jujurnya.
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
            TEMPLATE &amp; AUDIO • LIVEMIX v0.0.1-alpha.7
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
          <span>Baca catatan jujur alpha berikutnya</span>
          <span>→</span>
        </div>
      </div>
    </SafeFrame>
  );
};

export const Episode7MigrationAudio: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Sequence
        name="01 Hook"
        from={EP7_TIMELINE.hook.from}
        durationInFrames={EP7_TIMELINE.hook.durationInFrames}
      >
        <Ep7HookScene />
      </Sequence>

      <Sequence
        name="02 GT Title Compatibility"
        from={EP7_TIMELINE.templates.from}
        durationInFrames={EP7_TIMELINE.templates.durationInFrames}
      >
        <Ep7Slide1TemplatesView />
      </Sequence>

      <Sequence
        name="03 Desktop Audio & Balance"
        from={EP7_TIMELINE.audioMixer.from}
        durationInFrames={EP7_TIMELINE.audioMixer.durationInFrames}
      >
        <Ep7Slide2AudioMixerView />
      </Sequence>

      <Sequence
        name="04 Carousel Summary Card"
        from={EP7_TIMELINE.summary.from}
        durationInFrames={EP7_TIMELINE.summary.durationInFrames}
      >
        <Ep7Slide3SummaryView />
      </Sequence>

      <Sequence
        name="05 Outro / CTA"
        from={EP7_TIMELINE.outro.from}
        durationInFrames={EP7_TIMELINE.outro.durationInFrames}
      >
        <Ep7OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
