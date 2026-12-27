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
import { PlatformCompareCard } from '../components/PlatformCompareCard';
import { SafeFrame } from '../components/SafeFrame';
import { ASSETS, COLORS, EP3_TIMELINE, FONTS } from '../theme';

const Ep3TopBar: React.FC<{ rightTag?: string }> = ({
  rightTag = 'MACOS SEGERA HADIR',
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
      RENCANA MACOS • LIVEMIX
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

const Ep3HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgesSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 125 },
  });

  const headlineSpring = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 14, stiffness: 115, mass: 0.9 },
  });

  const sceneExit = interpolate(frame, [106, 120], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: sceneExit }}>
      <SafeFrame backgroundColor={COLORS.bgDeep}>
        <Ep3TopBar rightTag="PENDING SEMENTARA" />

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 32,
          }}
        >
          {/* Animated Windows & Mac badges */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              flexWrap: 'wrap',
              transform: `translateY(${interpolate(badgesSpring, [0, 1], [22, 0])}px)`,
              opacity: badgesSpring,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '12px 22px',
                borderRadius: 16,
                backgroundColor: COLORS.skySoft,
                border: `1.5px solid ${COLORS.sky}`,
                fontFamily: FONTS.mono,
                fontSize: 22,
                fontWeight: 800,
                color: COLORS.sky,
              }}
            >
              WINDOWS
            </div>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 28,
                fontWeight: 800,
                color: COLORS.textMuted,
              }}
            >
              +
            </span>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '12px 22px',
                borderRadius: 16,
                backgroundColor: COLORS.amberSoft,
                border: `1.5px solid ${COLORS.amber}`,
                fontFamily: FONTS.mono,
                fontSize: 22,
                fontWeight: 800,
                color: COLORS.amber,
              }}
            >
              MACOS: SEGERA HADIR
            </div>
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: -1.7,
              color: COLORS.textPrimary,
              transform: `translateY(${interpolate(headlineSpring, [0, 1], [34, 0])}px)`,
              opacity: headlineSpring,
            }}
          >
            Versi <span style={{ color: COLORS.amber }}>macOS</span> di-pending
            dulu — fiturnya nggak bakal dikurangi.
          </h1>

          <p
            style={{
              margin: 0,
              fontSize: 33,
              fontWeight: 500,
              lineHeight: 1.35,
              color: COLORS.textSecondary,
              maxWidth: 820,
              opacity: headlineSpring,
            }}
          >
            Sekarang fokus matangin Windows dulu. Begitu macOS rilis, semua
            fitur utamanya tetap hadir lengkap.
          </p>
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

export interface Ep3Slide1CompareViewProps {
  staticMode?: boolean;
}

export const Ep3Slide1CompareView: React.FC<Ep3Slide1CompareViewProps> = ({
  staticMode = false,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep }}>
      {/* Dimmed full screenshot background */}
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
            'radial-gradient(circle at 50% 42%, rgba(13, 19, 26, 0.72) 0%, rgba(8, 12, 17, 0.94) 100%)',
        }}
      />

      <SafeFrame backgroundColor="transparent">
        <Ep3TopBar rightTag="SLIDE 1 / PERBANDINGAN" />

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 32,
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
              DUKUNGAN PERANGKAT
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
              Bedanya di mana?
            </h2>
          </div>

          <PlatformCompareCard staticMode={staticMode} delayFrames={8} />
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

export interface Ep3Slide2WorkflowViewProps {
  staticMode?: boolean;
}

export const Ep3Slide2WorkflowView: React.FC<Ep3Slide2WorkflowViewProps> = ({
  staticMode = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const topSpring = staticMode
    ? 1
    : spring({
        frame: Math.max(0, frame - 4),
        fps,
        config: { damping: 15, stiffness: 120 },
      });

  const bottomSpring = staticMode
    ? 1
    : spring({
        frame: Math.max(0, frame - 20),
        fps,
        config: { damping: 15, stiffness: 120 },
      });

  const drift = staticMode
    ? 1
    : interpolate(frame, [0, EP3_TIMELINE.workflow.durationInFrames], [1.0, 1.05], {
        easing: Easing.out(Easing.quad),
        extrapolateRight: 'clamp',
      });

  return (
    <SafeFrame>
      <Ep3TopBar rightTag="SLIDE 2 / ALUR KERJA TIM" />

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 24,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 1.4,
              color: COLORS.teal,
            }}
          >
            TAMPILAN KONSISTEN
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
            Ganti laptop, nggak perlu
            <br />
            belajar ulang dari nol.
          </h2>
        </div>

        {/* Workspace crop: Preview/Program + top bar */}
        <div
          style={{
            width: '100%',
            backgroundColor: COLORS.card,
            border: `1.5px solid ${COLORS.border}`,
            borderRadius: 22,
            padding: 16,
            boxShadow: '0 20px 54px rgba(0, 0, 0, 0.5)',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            boxSizing: 'border-box',
            opacity: topSpring,
            transform: `translateY(${interpolate(topSpring, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: '50%',
                  backgroundColor: COLORS.sky,
                  boxShadow: `0 0 10px ${COLORS.sky}`,
                }}
              />
              <span
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 22,
                  fontWeight: 800,
                  color: COLORS.textPrimary,
                }}
              >
                Layar Kerja Sama
              </span>
            </div>
            <span
              style={{
                padding: '5px 12px',
                borderRadius: 999,
                backgroundColor: COLORS.skySoft,
                border: `1px solid ${COLORS.sky}`,
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                color: COLORS.sky,
              }}
            >
              WINDOWS → MACOS
            </span>
          </div>

          <div
            style={{
              width: '100%',
              height: 270,
              borderRadius: 14,
              overflow: 'hidden',
              backgroundColor: COLORS.bgDeep,
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                transform: `scale(${drift})`,
                transformOrigin: 'center center',
              }}
            >
              <AssetImg
                src={ASSETS.ep3Workspace}
                cropLabel="Crop Workspace Preview/Program"
                cropHint="Fokus layar atas: bar menu, Preview kiri, dan Program kanan."
                objectFit="cover"
              />
            </div>
          </div>
        </div>

        {/* Inputs & switcher crop */}
        <div
          style={{
            width: '100%',
            backgroundColor: COLORS.card,
            border: `1.5px solid ${COLORS.border}`,
            borderRadius: 22,
            padding: 16,
            boxShadow: '0 20px 54px rgba(0, 0, 0, 0.5)',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            boxSizing: 'border-box',
            opacity: bottomSpring,
            transform: `translateY(${interpolate(bottomSpring, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: '50%',
                  backgroundColor: COLORS.teal,
                  boxShadow: `0 0 10px ${COLORS.teal}`,
                }}
              />
              <span
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 22,
                  fontWeight: 800,
                  color: COLORS.textPrimary,
                }}
              >
                Kontrol Akrab
              </span>
            </div>
            <span
              style={{
                padding: '5px 12px',
                borderRadius: 999,
                backgroundColor: COLORS.tealSoft,
                border: `1px solid ${COLORS.teal}`,
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                color: COLORS.teal,
              }}
            >
              CEPAT DIPAKAI TIM
            </span>
          </div>

          <div
            style={{
              width: '100%',
              height: 290,
              borderRadius: 14,
              overflow: 'hidden',
              backgroundColor: COLORS.bgDeep,
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                transform: `scale(${drift})`,
                transformOrigin: 'center center',
              }}
            >
              <AssetImg
                src={ASSETS.ep3Inputs}
                cropLabel="Crop Input Tiles & Switcher"
                cropHint="Fokus pada deretan kotak input kamera, teks, dan kontrol pindah."
                objectFit="cover"
              />
            </div>
          </div>
        </div>

        <CaptionPill
          badge="Kolaborasi Tim"
          accentColor={COLORS.teal}
          delayFrames={staticMode ? 0 : 10}
          text="Satu alur kerja untuk tim beda laptop."
        />
      </div>
    </SafeFrame>
  );
};

export interface Ep3Slide3AlphaNoteViewProps {
  staticMode?: boolean;
}

export const Ep3Slide3AlphaNoteView: React.FC<Ep3Slide3AlphaNoteViewProps> = ({
  staticMode = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = staticMode
    ? 1
    : spring({
        frame: Math.max(0, frame - 6),
        fps,
        config: { damping: 14, stiffness: 115 },
      });

  return (
    <SafeFrame backgroundColor={COLORS.bgDeep}>
      <Ep3TopBar rightTag="SLIDE 3 / CATATAN ALPHA" />

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: '100%',
            backgroundColor: COLORS.card,
            border: `2px solid ${COLORS.amber}`,
            borderRadius: 32,
            padding: '50px 42px',
            boxShadow:
              '0 28px 80px rgba(0, 0, 0, 0.55), 0 0 42px rgba(251, 191, 36, 0.14)',
            display: 'flex',
            flexDirection: 'column',
            gap: 26,
            boxSizing: 'border-box',
            opacity: cardSpring,
            transform: `scale(${interpolate(cardSpring, [0, 1], [0.93, 1])})`,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              alignSelf: 'flex-start',
              gap: 10,
              padding: '10px 20px',
              borderRadius: 999,
              backgroundColor: COLORS.amberSoft,
              border: `1.5px solid ${COLORS.amber}`,
              fontFamily: FONTS.mono,
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: 1.4,
              color: COLORS.amber,
            }}
          >
            CATATAN JUJUR
          </div>

          <h2
            style={{
              margin: 0,
              fontSize: 48,
              fontWeight: 900,
              lineHeight: 1.18,
              letterSpacing: -1.1,
              color: COLORS.textPrimary,
            }}
          >
            Versi macOS di-pending sementara — nanti menyusul dengan fitur yang
            sama, nggak ada yang dikurangi.
          </h2>

          <div
            style={{
              height: 2,
              width: '100%',
              backgroundColor: COLORS.border,
            }}
          />

          <p
            style={{
              margin: 0,
              fontSize: 28,
              fontWeight: 500,
              lineHeight: 1.4,
              color: COLORS.textSecondary,
            }}
          >
            Saat ini pengembangan dipusatkan di Windows agar lebih stabil dan
            cepat siap dipakai.
          </p>
        </div>
      </div>
    </SafeFrame>
  );
};

const Ep3OutroScene: React.FC = () => {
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
              fontSize: 60,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: -1.5,
              color: COLORS.textPrimary,
            }}
          >
            Satu acara,{' '}
            <span style={{ color: COLORS.teal }}>dua arah layar?</span>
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
            Gimana caranya live YouTube 16:9 dan TikTok 9:16 bareng tanpa bikin
            dua proyek?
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
            RENCANA MACOS • LIVEMIX v0.0.1-alpha.7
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
          <span>Lihat cara live dua format berikutnya</span>
          <span>→</span>
        </div>
      </div>
    </SafeFrame>
  );
};

export const Episode3CrossPlatform: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Sequence
        name="01 Hook"
        from={EP3_TIMELINE.hook.from}
        durationInFrames={EP3_TIMELINE.hook.durationInFrames}
      >
        <Ep3HookScene />
      </Sequence>

      <Sequence
        name="02 Platform Comparison"
        from={EP3_TIMELINE.compare.from}
        durationInFrames={EP3_TIMELINE.compare.durationInFrames}
      >
        <Ep3Slide1CompareView />
      </Sequence>

      <Sequence
        name="03 Team Workflow Slide"
        from={EP3_TIMELINE.workflow.from}
        durationInFrames={EP3_TIMELINE.workflow.durationInFrames}
      >
        <Ep3Slide2WorkflowView />
      </Sequence>

      <Sequence
        name="04 Honest Alpha Note"
        from={EP3_TIMELINE.alphaNote.from}
        durationInFrames={EP3_TIMELINE.alphaNote.durationInFrames}
      >
        <Ep3Slide3AlphaNoteView />
      </Sequence>

      <Sequence
        name="05 Outro / CTA"
        from={EP3_TIMELINE.outro.from}
        durationInFrames={EP3_TIMELINE.outro.durationInFrames}
      >
        <Ep3OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
