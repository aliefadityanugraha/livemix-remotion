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
import { SafeFrame } from '../components/SafeFrame';
import { SignalSparklineCard } from '../components/SignalSparklineCard';
import { ASSETS, COLORS, EP5_TIMELINE, FONTS } from '../theme';

const Ep5TopBar: React.FC<{ rightTag?: string }> = ({
  rightTag = 'SINYAL & RECONNECT',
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
      SINYAL &amp; RECONNECT • LIVEMIX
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

const Ep5HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 14, stiffness: 115, mass: 0.9 },
  });

  const activeBars = frame < 36 ? 3 : frame < 70 ? 2 : frame < 94 ? 1 : 3;
  const barColor =
    activeBars === 3 ? COLORS.teal : activeBars === 2 ? COLORS.amber : '#f87171';

  const sceneExit = interpolate(frame, [106, 120], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep, opacity: sceneExit }}>
      <AbsoluteFill style={{ opacity: 0.2 }}>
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
        <Ep5TopBar rightTag="SINYAL AMAN" />

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 34,
          }}
        >
          {/* Animated 3-bar signal badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              alignSelf: 'flex-start',
              gap: 20,
              padding: '22px 30px',
              borderRadius: 24,
              backgroundColor: COLORS.card,
              border: `2px solid ${barColor}`,
              boxShadow: `0 18px 46px rgba(0, 0, 0, 0.5), 0 0 28px ${barColor}33`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 64 }}>
              {[26, 44, 64].map((h, i) => (
                <div
                  key={h}
                  style={{
                    width: 18,
                    height: h,
                    borderRadius: 6,
                    backgroundColor: i < activeBars ? barColor : COLORS.bgDeep,
                    border: `1.5px solid ${i < activeBars ? barColor : COLORS.border}`,
                    boxShadow: i < activeBars ? `0 0 12px ${barColor}` : 'none',
                  }}
                />
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 24,
                  fontWeight: 900,
                  color: barColor,
                }}
              >
                {activeBars === 3
                  ? 'SINYAL STABIL'
                  : activeBars === 2
                    ? 'MULAI DROP'
                    : 'PULIH OTOMATIS'}
              </span>
              <span
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 20,
                  fontWeight: 600,
                  color: COLORS.textSecondary,
                }}
              >
                Pantau langsung dari layar LiveMix
              </span>
            </div>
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
            Sinyal drop?{' '}
            <span style={{ color: COLORS.teal }}>Nggak langsung mati total.</span>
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
            Ada indikator sinyal, grafik 60 detik, dan sistem nyambung ulang
            otomatis biar operator tetap tenang.
          </p>
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

export interface Ep5Slide1SignalViewProps {
  staticMode?: boolean;
}

export const Ep5Slide1SignalView: React.FC<Ep5Slide1SignalViewProps> = ({
  staticMode = false,
}) => {
  return (
    <SafeFrame>
      <Ep5TopBar rightTag="SLIDE 1 / MONITOR SINYAL" />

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
              color: COLORS.teal,
            }}
          >
            PANTAU &amp; SESUAIKAN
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
            Cek kesehatan jaringan
            <br />
            tanpa menebak-nebak.
          </h2>
        </div>

        <SignalSparklineCard staticMode={staticMode} />
      </div>
    </SafeFrame>
  );
};

const RECONNECT_STEPS = [
  { step: '1', time: '2 dtk', desc: 'Coba sambung cepat pertama' },
  { step: '2', time: '5 dtk', desc: 'Kalau masih putus, coba lagi' },
  { step: '3', time: 'tiap 10 dtk', desc: 'Terus coba sampai balik normal' },
] as const;

export interface Ep5Slide2ReconnectViewProps {
  staticMode?: boolean;
}

export const Ep5Slide2ReconnectView: React.FC<Ep5Slide2ReconnectViewProps> = ({
  staticMode = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeStep = staticMode ? 2 : Math.min(2, Math.floor(frame / 55));

  return (
    <SafeFrame backgroundColor={COLORS.bgDeep}>
      <Ep5TopBar rightTag="SLIDE 2 / RECONNECT" />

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
            NYAMBUNG ULANG OTOMATIS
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
            Koneksi putus? LiveMix
            <br />
            coba masuk lagi sendiri.
          </h2>
        </div>

        {/* Bottom status/stream bar crop with header strip */}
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
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 21,
                fontWeight: 800,
                color: COLORS.teal,
              }}
            >
              Bar Status &amp; Stream Bawah
            </span>
            <span
              style={{
                padding: '4px 12px',
                borderRadius: 999,
                backgroundColor: COLORS.tealSoft,
                border: `1px solid ${COLORS.teal}`,
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                color: COLORS.teal,
              }}
            >
              WINDOWS READY
            </span>
          </div>

          <div
            style={{
              width: '100%',
              height: 150,
              borderRadius: 14,
              overflow: 'hidden',
              backgroundColor: COLORS.bgDeep,
            }}
          >
            <AssetImg
              src={ASSETS.ep5StatusBar}
              cropLabel="Crop Bar Status & Stream"
              cropHint="Pantauan status rekam, stream, dan kondisi jalan di bawah layar."
              objectFit="contain"
            />
          </div>
        </div>

        {/* Animated reconnect cadence timeline */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          {RECONNECT_STEPS.map((item, idx) => {
            const p = staticMode
              ? 1
              : spring({
                  frame: Math.max(0, frame - (12 + idx * 18)),
                  fps,
                  config: { damping: 14, stiffness: 120 },
                });
            const isHighlighted = idx <= activeStep;

            return (
              <div
                key={item.step}
                style={{
                  backgroundColor: isHighlighted ? COLORS.cardElevated : COLORS.card,
                  border: `1.5px solid ${isHighlighted ? COLORS.teal : COLORS.border}`,
                  borderRadius: 20,
                  padding: '20px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 18,
                  opacity: p,
                  transform: `translateX(${interpolate(p, [0, 1], [-24, 0])}px)`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      backgroundColor: isHighlighted ? COLORS.tealSoft : COLORS.bgDeep,
                      border: `1.5px solid ${isHighlighted ? COLORS.teal : COLORS.border}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: FONTS.mono,
                      fontSize: 22,
                      fontWeight: 900,
                      color: isHighlighted ? COLORS.teal : COLORS.textMuted,
                    }}
                  >
                    {item.step}
                  </div>
                  <span
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 26,
                      fontWeight: 700,
                      color: COLORS.textPrimary,
                    }}
                  >
                    {item.desc}
                  </span>
                </div>

                <span
                  style={{
                    padding: '8px 16px',
                    borderRadius: 12,
                    backgroundColor: isHighlighted ? COLORS.amberSoft : COLORS.bgDeep,
                    border: `1px solid ${isHighlighted ? COLORS.amber : COLORS.border}`,
                    fontFamily: FONTS.mono,
                    fontSize: 20,
                    fontWeight: 800,
                    color: isHighlighted ? COLORS.amber : COLORS.textMuted,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.time}
                </span>
              </div>
            );
          })}
        </div>

        <CaptionPill
          badge="Catatan Platform"
          accentColor={COLORS.teal}
          delayFrames={staticMode ? 0 : 14}
          text="Siap rekam & stream di Windows."
        />
      </div>
    </SafeFrame>
  );
};

const EP5_SUMMARY_ROWS = [
  {
    index: '01',
    title: 'Pantau sinyal & grafik 60 dtk',
    desc: 'Langsung kelihatan saat koneksi lancar, melemah, atau turun drastis.',
    accent: COLORS.teal,
  },
  {
    index: '02',
    title: 'Ubah bitrate sambil live',
    desc: 'Cukup sesuaikan dan jalankan ulang bitrate tanpa memutus siaran.',
    accent: COLORS.sky,
  },
  {
    index: '03',
    title: 'Nyambung ulang otomatis',
    desc: 'Mencoba masuk kembali bertahap di 2 dtk, 5 dtk, lalu tiap 10 dtk.',
    accent: COLORS.amber,
  },
] as const;

export interface Ep5Slide3SummaryViewProps {
  staticMode?: boolean;
}

export const Ep5Slide3SummaryView: React.FC<Ep5Slide3SummaryViewProps> = ({
  staticMode = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <SafeFrame backgroundColor={COLORS.bgDeep}>
      <Ep5TopBar rightTag="SLIDE 3 / RINGKASAN" />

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
            RINGKASAN JARINGAN &amp; RECONNECT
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
            Anti panik saat
            <br />
            jaringan naik-turun.
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {EP5_SUMMARY_ROWS.map((row, idx) => {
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

const Ep5OutroScene: React.FC = () => {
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
            Ada alat bantu{' '}
            <span style={{ color: COLORS.teal }}>kru juga?</span>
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
            Sinyal udah aman. Sekarang intip fitur yang bikin host baca naskah
            &amp; kru kontrol dari HP.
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
            SINYAL &amp; RECONNECT • LIVEMIX v0.0.1-alpha.7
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
          <span>Intip fitur studio ringkas berikutnya</span>
          <span>→</span>
        </div>
      </div>
    </SafeFrame>
  );
};

export const Episode5NetworkMonitor: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Sequence
        name="01 Hook"
        from={EP5_TIMELINE.hook.from}
        durationInFrames={EP5_TIMELINE.hook.durationInFrames}
      >
        <Ep5HookScene />
      </Sequence>

      <Sequence
        name="02 Signal Monitor & Live Bitrate"
        from={EP5_TIMELINE.signalMonitor.from}
        durationInFrames={EP5_TIMELINE.signalMonitor.durationInFrames}
      >
        <Ep5Slide1SignalView />
      </Sequence>

      <Sequence
        name="03 Auto-Reconnect & Ready-to-Use"
        from={EP5_TIMELINE.reconnect.from}
        durationInFrames={EP5_TIMELINE.reconnect.durationInFrames}
      >
        <Ep5Slide2ReconnectView />
      </Sequence>

      <Sequence
        name="04 Carousel Summary Card"
        from={EP5_TIMELINE.summary.from}
        durationInFrames={EP5_TIMELINE.summary.durationInFrames}
      >
        <Ep5Slide3SummaryView />
      </Sequence>

      <Sequence
        name="05 Outro / CTA"
        from={EP5_TIMELINE.outro.from}
        durationInFrames={EP5_TIMELINE.outro.durationInFrames}
      >
        <Ep5OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
