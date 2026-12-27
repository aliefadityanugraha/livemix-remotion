import React from 'react';
import {
  AbsoluteFill,
  Easing,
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
import { SafeFrame } from '../components/SafeFrame';
import { TierComparisonCard } from '../components/TierComparisonCard';
import { ASSETS, COLORS, EP2_TIMELINE, FONTS } from '../theme';

const Ep2TopBar: React.FC<{ rightTag?: string }> = ({
  rightTag = 'TANPA KASTA',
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
      TANPA KASTA EDISI • LIVEMIX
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

const HookTiersScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headingSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.9 },
  });

  const sceneExit = interpolate(frame, [106, 120], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: sceneExit }}>
      <SafeFrame backgroundColor={COLORS.bgDeep}>
        <Ep2TopBar rightTag="TANPA KASTA" />

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 34,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              transform: `translateY(${interpolate(headingSpring, [0, 1], [30, 0])}px)`,
              opacity: headingSpring,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: 1.4,
                color: COLORS.sky,
              }}
            >
              OPEN-SOURCE • TANPA KUNCI FITUR
            </div>
            <h1
              style={{
                margin: 0,
                fontSize: 66,
                fontWeight: 900,
                lineHeight: 1.07,
                letterSpacing: -1.8,
                color: COLORS.textPrimary,
              }}
            >
              Nggak ada drama{' '}
              <span style={{ color: COLORS.teal }}>kunci-kuncian</span> edisi.
            </h1>
          </div>

          <TierComparisonCard delayFrames={12} />
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

const CORE_FEATURES = [
  { label: 'Instant Replay hingga 8 kamera', color: COLORS.teal },
  { label: 'MultiCorder / rekam banyak jalur', color: COLORS.sky },
  { label: '8 channel overlay', color: COLORS.amber },
  { label: '4 output + Virtual Cam', color: COLORS.teal },
] as const;

export interface Ep2Slide1FeaturesViewProps {
  staticMode?: boolean;
}

export const Ep2Slide1FeaturesView: React.FC<Ep2Slide1FeaturesViewProps> = ({
  staticMode = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const imgScale = staticMode
    ? 1.0
    : interpolate(frame, [0, EP2_TIMELINE.capabilities.durationInFrames], [1.0, 1.07], {
        easing: Easing.out(Easing.quad),
        extrapolateRight: 'clamp',
      });

  return (
    <SafeFrame>
      <Ep2TopBar rightTag="SLIDE 1 / FITUR INTI" />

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
            LANGSUNG SIAP PRODUKSI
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
            Fitur kelas berat,
            <br />
            langsung kebuka semua.
          </h2>
        </div>

        {/* Cropped input & preview/program tiles */}
        <div
          style={{
            width: '100%',
            aspectRatio: '16 / 10',
            borderRadius: 24,
            backgroundColor: COLORS.card,
            border: `1.5px solid ${COLORS.border}`,
            boxShadow: '0 24px 64px rgba(0, 0, 0, 0.55)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              transform: `scale(${imgScale})`,
              transformOrigin: 'center center',
            }}
          >
            <AssetImg
              src={ASSETS.screenInstantReplay}
              cropLabel="Instant Replay Setup & Panel"
              cropHint="Screenshot asli Instant Replay hingga 8 kamera."
              objectFit="contain"
            />
          </div>
        </div>

        {/* Staggered feature pills */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          {CORE_FEATURES.map((feat, idx) => {
            const p = staticMode
              ? 1
              : spring({
                  frame: Math.max(0, frame - (16 + idx * 18)),
                  fps,
                  config: { damping: 15, stiffness: 125 },
                });

            return (
              <div
                key={feat.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  padding: '18px 24px',
                  borderRadius: 18,
                  backgroundColor: COLORS.card,
                  border: `1.5px solid ${COLORS.border}`,
                  boxShadow: '0 12px 30px rgba(0, 0, 0, 0.35)',
                  opacity: p,
                  transform: `translateX(${interpolate(p, [0, 1], [-28, 0])}px)`,
                }}
              >
                <span
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    backgroundColor: feat.color,
                    boxShadow: `0 0 12px ${feat.color}`,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 30,
                    fontWeight: 700,
                    color: COLORS.textPrimary,
                    lineHeight: 1.2,
                  }}
                >
                  {feat.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </SafeFrame>
  );
};

export interface Ep2Slide2SystemSafeViewProps {
  staticMode?: boolean;
}

export const Ep2Slide2SystemSafeView: React.FC<Ep2Slide2SystemSafeViewProps> = ({
  staticMode = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const barSpring = staticMode
    ? 1
    : spring({
        frame: Math.max(0, frame - 14),
        fps,
        config: { damping: 14, stiffness: 120 },
      });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep }}>
      {/* Soft full screenshot backdrop */}
      <AbsoluteFill style={{ opacity: 0.24 }}>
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
            'linear-gradient(180deg, rgba(13, 19, 26, 0.92) 0%, rgba(13, 19, 26, 0.72) 45%, rgba(8, 12, 17, 0.96) 100%)',
        }}
      />

      <SafeFrame backgroundColor="transparent">
        <Ep2TopBar rightTag="SLIDE 2 / AMAN DI LAPTOP" />

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 34,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: 1.4,
                color: COLORS.sky,
              }}
            >
              RAMAH SISTEM
            </div>
            <h2
              style={{
                margin: 0,
                fontSize: 52,
                fontWeight: 800,
                lineHeight: 1.12,
                letterSpacing: -1.1,
              }}
            >
              Nggak bikin panik
              <br />
              di laptop kerja.
            </h2>
          </div>

          {/* Framed bottom control bar crop */}
          <div
            style={{
              backgroundColor: 'rgba(22, 32, 42, 0.96)',
              border: `2px solid ${COLORS.teal}`,
              borderRadius: 26,
              padding: 22,
              boxShadow:
                '0 24px 68px rgba(0, 0, 0, 0.6), 0 0 36px rgba(45, 212, 191, 0.14)',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              opacity: barSpring,
              transform: `translateY(${interpolate(barSpring, [0, 1], [32, 0])}px) scale(${interpolate(
                barSpring,
                [0, 1],
                [0.96, 1],
              )})`,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                flexWrap: 'wrap',
              }}
            >
              {['Record', 'External', 'Stream', 'MultiCorder', 'Playlist'].map((btn) => (
                <span
                  key={btn}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 999,
                    backgroundColor: COLORS.bgDeep,
                    border: `1px solid ${COLORS.border}`,
                    fontFamily: FONTS.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    color: COLORS.textSecondary,
                  }}
                >
                  {btn}
                </span>
              ))}
            </div>

            <div
              style={{
                width: '100%',
                height: 210,
                borderRadius: 16,
                overflow: 'hidden',
                backgroundColor: COLORS.bgDeep,
              }}
            >
              <AssetImg
                src={ASSETS.screenMulticorder1}
                cropLabel="Bar Kontrol Bawah & Grid Input"
                cropHint="Tombol Record, External, Stream, MultiCorder, dan Playlist."
                objectFit="contain"
              />
            </div>
          </div>

          <CaptionPill
            badge="Lebih Tenang Dipakai"
            accentColor={COLORS.teal}
            delayFrames={staticMode ? 0 : 12}
            text="Nggak utak-atik layanan sistem Windows saat jalan."
          />
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

const SUMMARY_ROWS = [
  {
    index: '01',
    title: 'Tanpa sekat edisi',
    desc: 'Semua fitur langsung siap dipakai tanpa beli tingkat lisensi.',
    accent: COLORS.teal,
  },
  {
    index: '02',
    title: 'Siap untuk produksi berat',
    desc: 'Replay, rekam banyak jalur, overlay, dan 4 output dalam satu tempat.',
    accent: COLORS.sky,
  },
  {
    index: '03',
    title: 'Lebih tenang di laptop kerja',
    desc: 'Jalan rapi tanpa mengganggu layanan sistem Windows.',
    accent: COLORS.amber,
  },
] as const;

export interface Ep2Slide3SummaryViewProps {
  staticMode?: boolean;
}

export const Ep2Slide3SummaryView: React.FC<Ep2Slide3SummaryViewProps> = ({
  staticMode = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <SafeFrame backgroundColor={COLORS.bgDeep}>
      <Ep2TopBar rightTag="SLIDE 3 / RINGKASAN" />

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
              color: COLORS.amber,
            }}
          >
            RINGKASAN TANPA KASTA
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
            Kenapa LiveMix
            <br />
            terasa lebih lega?
          </h2>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          {SUMMARY_ROWS.map((row, idx) => {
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
      </div>
    </SafeFrame>
  );
};

const Ep2OutroScene: React.FC = () => {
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
              fontSize: 62,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: -1.6,
              color: COLORS.textPrimary,
            }}
          >
            Nggak cuma di{' '}
            <span style={{ color: COLORS.teal }}>Windows.</span>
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
            Pengguna Mac? Tenang — versinya di-pending sebentar dan bakal hadir
            dengan fitur yang sama, nggak dikurangi.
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
            TANPA KASTA EDISI • LIVEMIX v0.0.1-alpha.7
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
          <span>Cek rencana versi macOS berikutnya</span>
          <span>→</span>
        </div>
      </div>
    </SafeFrame>
  );
};

export const Episode2NoTiers: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Sequence
        name="01 Hook & Tier Contrast"
        from={EP2_TIMELINE.hookTiers.from}
        durationInFrames={EP2_TIMELINE.hookTiers.durationInFrames}
      >
        <HookTiersScene />
      </Sequence>

      <Sequence
        name="02 Core Capabilities"
        from={EP2_TIMELINE.capabilities.from}
        durationInFrames={EP2_TIMELINE.capabilities.durationInFrames}
      >
        <Ep2Slide1FeaturesView />
      </Sequence>

      <Sequence
        name="03 System-Friendly Note"
        from={EP2_TIMELINE.systemFriendly.from}
        durationInFrames={EP2_TIMELINE.systemFriendly.durationInFrames}
      >
        <Ep2Slide2SystemSafeView />
      </Sequence>

      <Sequence
        name="04 Carousel Summary Card"
        from={EP2_TIMELINE.summary.from}
        durationInFrames={EP2_TIMELINE.summary.durationInFrames}
      >
        <Ep2Slide3SummaryView />
      </Sequence>

      <Sequence
        name="05 Outro / CTA"
        from={EP2_TIMELINE.outro.from}
        durationInFrames={EP2_TIMELINE.outro.durationInFrames}
      >
        <Ep2OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
