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
import { TradeOffCard } from '../components/TradeOffCard';
import { ASSETS, COLORS, EP8_TIMELINE, FONTS } from '../theme';

const Ep8TopBar: React.FC<{ rightTag?: string }> = ({
  rightTag = 'STATUS ALPHA',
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
        fontSize: 18,
        fontWeight: 700,
        letterSpacing: 0.9,
        color: COLORS.textPrimary,
      }}
    >
      <BrandIcon size={30} />
      STATUS ALPHA • LIVEMIX
    </div>

    <div
      style={{
        padding: '9px 14px',
        borderRadius: 999,
        backgroundColor: COLORS.amberSoft,
        border: `1px solid ${COLORS.amber}`,
        fontFamily: FONTS.mono,
        fontSize: 16,
        fontWeight: 700,
        letterSpacing: 0.8,
        color: COLORS.amber,
      }}
    >
      {rightTag}
    </div>
  </div>
);

const Ep8HookScene: React.FC = () => {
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
            'radial-gradient(circle at 50% 42%, rgba(13, 19, 26, 0.74) 0%, rgba(8, 12, 17, 0.97) 100%)',
        }}
      />

      <SafeFrame backgroundColor="transparent">
        <Ep8TopBar rightTag="JUJUR" />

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
              backgroundColor: COLORS.amberSoft,
              border: `1.5px solid ${COLORS.amber}`,
              fontFamily: FONTS.mono,
              fontSize: 20,
              fontWeight: 800,
              color: COLORS.amber,
              opacity: textSpring,
            }}
          >
            CATATAN SEBELUM RILIS MATANG
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 70,
              fontWeight: 900,
              lineHeight: 1.07,
              letterSpacing: -1.9,
              color: COLORS.textPrimary,
              opacity: textSpring,
              transform: `translateY(${interpolate(textSpring, [0, 1], [30, 0])}px)`,
            }}
          >
            Jujur aja, ini masih{' '}
            <span style={{ color: COLORS.amber }}>alpha</span>—bukan sulap.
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
            Sebelum langsung dipakai di acara penting, ini daftar jujur apa yang
            masih terus diuji dan disempurnakan.
          </p>
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

const TRADE_OFFS = [
  {
    tag: 'Pengujian',
    title: 'Uji stabilitas 4K60, AMD & laptop hybrid (macOS menyusul)',
    detail: 'Kombinasi perangkat keras berbeda masih terus dites bertahap.',
  },
  {
    tag: 'Audio & Aset',
    title: 'Beberapa jalur audio & template lama belum ada',
    detail: 'Sebagian alur khusus dan koleksi lama masih dalam pengerjaan.',
  },
  {
    tag: 'Grafis',
    title: 'Efek lanjutan masih bertahap.',
    detail: 'Tampilan efek kompleks akan disempurnakan di rilis berikutnya.',
  },
] as const;

export interface Ep8Slide1TradeOffsViewProps {
  staticMode?: boolean;
}

export const Ep8Slide1TradeOffsView: React.FC<Ep8Slide1TradeOffsViewProps> = ({
  staticMode = false,
}) => {
  return (
    <SafeFrame backgroundColor={COLORS.bgDeep}>
      <Ep8TopBar rightTag="SLIDE 1 / CATATAN ALPHA" />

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
            YANG PERLU DIKETAHUI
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
            Transparan soal batas
            <br />
            di versi sekarang.
          </h2>
        </div>

        <TradeOffCard items={TRADE_OFFS} staticMode={staticMode} delayFrames={10} />
      </div>
    </SafeFrame>
  );
};

const BUILD_IN_PUBLIC_PILLS = [
  { label: 'Catatan jujur tiap versi', color: COLORS.teal },
  { label: 'Tes hardware bertahap', color: COLORS.sky },
  { label: 'Terbuka untuk masukan operator', color: COLORS.amber },
] as const;

export interface Ep8Slide2BuildInPublicViewProps {
  staticMode?: boolean;
}

export const Ep8Slide2BuildInPublicView: React.FC<
  Ep8Slide2BuildInPublicViewProps
> = ({ staticMode = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <SafeFrame>
      <Ep8TopBar rightTag="SLIDE 2 / BUILD IN PUBLIC" />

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
              color: COLORS.sky,
            }}
          >
            KENAPA DIBUKA SEJAK AWAL?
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
            Supaya berkembang bareng
            <br />
            kebutuhan nyata di lapangan.
          </h2>
        </div>

        {/* Full-studio recap crop with header strip */}
        <div
          style={{
            backgroundColor: COLORS.card,
            border: `1.5px solid ${COLORS.border}`,
            borderRadius: 22,
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            boxShadow: '0 22px 58px rgba(0, 0, 0, 0.52)',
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
            Ringkasan Tampilan Studio LiveMix
          </span>
          <div
            style={{
              width: '100%',
              aspectRatio: '1919 / 1032',
              borderRadius: 14,
              overflow: 'hidden',
              backgroundColor: COLORS.bgDeep,
            }}
          >
            <AssetImg
              src={ASSETS.ep8Recap}
              cropLabel="Crop Full-Studio Recap"
              cropHint="Ikhtisar penuh LiveMix v0.0.1-alpha.7 dengan lapisan gelap tipis."
              objectFit="cover"
            />
          </div>
        </div>

        {/* Staggered pills */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {BUILD_IN_PUBLIC_PILLS.map((pill, idx) => {
            const p = staticMode
              ? 1
              : spring({
                  frame: Math.max(0, frame - (14 + idx * 16)),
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
                  opacity: p,
                  transform: `translateX(${interpolate(p, [0, 1], [-24, 0])}px)`,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 29,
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

const SERIES_SUMMARY_ROWS = [
  {
    index: '01',
    title: 'Alternatif open-source vMix',
    desc: 'Semua fitur langsung terbuka tanpa sekat edisi.',
    accent: COLORS.teal,
  },
  {
    index: '02',
    title: 'Dual format & alat bantu lengkap',
    desc: 'Siap 16:9 & 9:16, monitor sinyal, teleprompter, dan audio rapi.',
    accent: COLORS.sky,
  },
  {
    index: '03',
    title: 'Tumbuh bareng komunitas',
    desc: 'Catatan terbuka dan terus diuji berdasarkan kebutuhan kreator.',
    accent: COLORS.amber,
  },
] as const;

export interface Ep8Slide3FinaleViewProps {
  staticMode?: boolean;
}

export const Ep8Slide3FinaleView: React.FC<Ep8Slide3FinaleViewProps> = ({
  staticMode = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <SafeFrame backgroundColor={COLORS.bgDeep}>
      <Ep8TopBar rightTag="SLIDE 3 / RANGKUMAN SERI 1" />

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
            RANGKUMAN SERI 1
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
            8 episode mengenal
            <br />
            LiveMix lebih dekat.
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {SERIES_SUMMARY_ROWS.map((row, idx) => {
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
                  padding: '26px 28px',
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
                      fontSize: 33,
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
          badge="Terima Kasih Sudah Ikuti"
          accentColor={COLORS.amber}
          delayFrames={staticMode ? 0 : 12}
          text="Beri tahu kami alat & alur kerja yang paling kamu butuhkan."
        />
      </div>
    </SafeFrame>
  );
};

const Ep8OutroScene: React.FC = () => {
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
            border: `2px solid ${COLORS.teal}`,
            borderRadius: 32,
            padding: '54px 44px',
            width: '100%',
            boxSizing: 'border-box',
            boxShadow:
              '0 28px 80px rgba(0, 0, 0, 0.55), 0 0 42px rgba(45, 212, 191, 0.14)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
            transform: `scale(${interpolate(cardSpring, [0, 1], [0.92, 1])})`,
            opacity: cardSpring,
          }}
        >
          <BrandIcon size={96} shadow />

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 22px',
              borderRadius: 999,
              backgroundColor: COLORS.tealSoft,
              border: `1.5px solid ${COLORS.teal}`,
              fontFamily: FONTS.mono,
              fontSize: 21,
              fontWeight: 800,
              letterSpacing: 1.5,
              color: COLORS.teal,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                backgroundColor: COLORS.teal,
              }}
            />
            SERI 1 SELESAI
          </div>

          <h2
            style={{
              margin: 0,
              fontSize: 58,
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: -1.4,
              color: COLORS.textPrimary,
            }}
          >
            Follow buat update{' '}
            <span style={{ color: COLORS.teal }}>rilis berikutnya</span>
          </h2>

          <p
            style={{
              margin: 0,
              fontSize: 33,
              fontWeight: 600,
              lineHeight: 1.38,
              color: COLORS.textSecondary,
              maxWidth: 760,
            }}
          >
            Tulis di komentar: laptop, kamera, atau alur siaran apa yang pengen
            kamu uji bareng LiveMix?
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
            LIVEMIX • v0.0.1-alpha.7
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
            backgroundColor: COLORS.amberSoft,
            border: `1.5px solid ${COLORS.amber}`,
            color: COLORS.amber,
            fontFamily: FONTS.sans,
            fontSize: 27,
            fontWeight: 700,
            transform: `translateY(${interpolate(ctaSpring, [0, 1], [20, 0])}px)`,
            opacity: ctaSpring,
          }}
        >
          <span>Komen target perangkat kamu di bawah</span>
          <span>↓</span>
        </div>
      </div>
    </SafeFrame>
  );
};

export const Episode8HonestAlpha: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Sequence
        name="01 Hook"
        from={EP8_TIMELINE.hook.from}
        durationInFrames={EP8_TIMELINE.hook.durationInFrames}
      >
        <Ep8HookScene />
      </Sequence>

      <Sequence
        name="02 Honest Trade-Offs"
        from={EP8_TIMELINE.tradeOffs.from}
        durationInFrames={EP8_TIMELINE.tradeOffs.durationInFrames}
      >
        <Ep8Slide1TradeOffsView />
      </Sequence>

      <Sequence
        name="03 Why Build in Public"
        from={EP8_TIMELINE.buildInPublic.from}
        durationInFrames={EP8_TIMELINE.buildInPublic.durationInFrames}
      >
        <Ep8Slide2BuildInPublicView />
      </Sequence>

      <Sequence
        name="04 Series Summary Card"
        from={EP8_TIMELINE.seriesSummary.from}
        durationInFrames={EP8_TIMELINE.seriesSummary.durationInFrames}
      >
        <Ep8Slide3FinaleView />
      </Sequence>

      <Sequence
        name="05 Outro / CTA"
        from={EP8_TIMELINE.outro.from}
        durationInFrames={EP8_TIMELINE.outro.durationInFrames}
      >
        <Ep8OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
