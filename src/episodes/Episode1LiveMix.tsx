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
import { CalloutPin } from '../components/CalloutPin';
import { CaptionPill } from '../components/CaptionPill';
import { CreditLine } from '../components/CreditLine';
import { SafeFrame } from '../components/SafeFrame';
import { ASSETS, COLORS, FONTS, TIMELINE } from '../theme';

const TopBadgeBar: React.FC<{ label: string; rightTag?: string }> = ({
  label,
  rightTag = 'KENALAN LIVEMIX',
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
      marginBottom: 26,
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
        fontSize: 20,
        fontWeight: 700,
        letterSpacing: 1.2,
        color: COLORS.textPrimary,
      }}
    >
      <BrandIcon size={30} />
      {label}
    </div>

    <div
      style={{
        padding: '9px 16px',
        borderRadius: 999,
        backgroundColor: COLORS.amberSoft,
        border: `1px solid ${COLORS.amber}`,
        fontFamily: FONTS.mono,
        fontSize: 18,
        fontWeight: 700,
        letterSpacing: 1,
        color: COLORS.amber,
      }}
    >
      {rightTag}
    </div>
  </div>
);

const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.9 },
  });

  const subSpring = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 16, stiffness: 110 },
  });

  const bgScale = interpolate(frame, [0, TIMELINE.hook.durationInFrames], [1.02, 1.16], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: 'clamp',
  });

  const bgOpacity = interpolate(frame, [0, 24, 90], [0.22, 0.42, 0.56], {
    extrapolateRight: 'clamp',
  });

  const sceneExit = interpolate(frame, [76, 90], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep, opacity: sceneExit }}>
      {/* Zooming background screenshot with subtle vignette */}
      <AbsoluteFill
        style={{
          transform: `scale(${bgScale})`,
          opacity: bgOpacity,
        }}
      >
        <AssetImg
          src={ASSETS.full}
          cropLabel="Tampilan Penuh LiveMix v0.0.1-alpha.7"
          cropHint="Letakkan screenshot di public/assets/image_97dd13.jpg"
          objectFit="cover"
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 44%, rgba(13, 19, 26, 0.35) 0%, rgba(8, 12, 17, 0.88) 72%, rgba(8, 12, 17, 0.98) 100%)`,
        }}
      />

      <SafeFrame backgroundColor="transparent">
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'flex-start',
            gap: 28,
          }}
        >
          <BrandIcon size={108} shadow />

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 22px',
              borderRadius: 999,
              backgroundColor: 'rgba(22, 32, 42, 0.92)',
              border: `1.5px solid ${COLORS.amber}`,
              fontFamily: FONTS.mono,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 1.4,
              color: COLORS.amber,
              transform: `translateY(${interpolate(titleSpring, [0, 1], [18, 0])}px)`,
              opacity: titleSpring,
            }}
          >
            <span
              style={{
                width: 11,
                height: 11,
                borderRadius: '50%',
                backgroundColor: COLORS.amber,
                boxShadow: `0 0 12px ${COLORS.amber}`,
              }}
            />
            LIVEMIX • v0.0.1-alpha.7
          </div>

          <h1
            style={{
              margin: 0,
              fontFamily: FONTS.sans,
              fontSize: 84,
              fontWeight: 900,
              lineHeight: 1.04,
              letterSpacing: -2.2,
              color: COLORS.textPrimary,
              transform: `translateY(${interpolate(titleSpring, [0, 1], [42, 0])}px) scale(${interpolate(
                titleSpring,
                [0, 1],
                [0.94, 1],
              )})`,
              opacity: titleSpring,
            }}
          >
            Alternatif{' '}
            <span style={{ color: COLORS.teal }}>open-source</span> vMix
          </h1>

          <p
            style={{
              margin: 0,
              fontFamily: FONTS.sans,
              fontSize: 38,
              fontWeight: 600,
              lineHeight: 1.32,
              color: COLORS.textSecondary,
              maxWidth: 840,
              transform: `translateY(${interpolate(subSpring, [0, 1], [28, 0])}px)`,
              opacity: subSpring,
            }}
          >
            Tanpa lisensi berbayar. Semua kontrol penting langsung siap dipakai
            di satu layar.
          </p>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              marginTop: 8,
              padding: '12px 20px',
              borderRadius: 16,
              backgroundColor: COLORS.tealSoft,
              border: `1px solid ${COLORS.teal}`,
              color: COLORS.teal,
              fontFamily: FONTS.sans,
              fontSize: 24,
              fontWeight: 700,
              opacity: subSpring,
            }}
          >
            <span>Lagi tahap awal</span>
            <span style={{ color: COLORS.textMuted }}>•</span>
            <span style={{ color: COLORS.sky }}>Yuk kenalan dulu</span>
          </div>
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

export interface Slide1OverviewViewProps {
  staticMode?: boolean;
}

export const Slide1OverviewView: React.FC<Slide1OverviewViewProps> = ({
  staticMode = false,
}) => {
  const frame = useCurrentFrame();

  const imgScale = staticMode
    ? 1.0
    : interpolate(frame, [0, TIMELINE.overview.durationInFrames], [1.0, 1.08], {
        easing: Easing.inOut(Easing.quad),
        extrapolateRight: 'clamp',
      });

  const panX = staticMode
    ? 0
    : interpolate(frame, [0, 90, 180], [0, -14, 10], {
        easing: Easing.inOut(Easing.quad),
        extrapolateRight: 'clamp',
      });

  return (
    <SafeFrame>
      <TopBadgeBar label="LIVEMIX • v0.0.1-alpha.7" rightTag="SLIDE 1 / OVERVIEW" />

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
            gap: 10,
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
            SATU LAYAR STUDIO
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
            Preview di kiri,
            <br />
            Program di kanan.
          </h2>
        </div>

        {/* Full UI frame with callout pins */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '1919 / 1032',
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
              transform: `scale(${imgScale}) translateX(${panX}px)`,
              transformOrigin: 'center center',
            }}
          >
            <AssetImg
              src={ASSETS.full}
              cropLabel="Full UI LiveMix v0.0.1-alpha.7"
              cropHint="Area Preview (kiri), transisi (tengah), Program (kanan), dan panel input di bawah."
              objectFit="cover"
            />
          </div>

          {/* Callout Pins */}
          <CalloutPin
            label="Preview"
            sublabel="Cek kamera dulu"
            xPercent={24}
            yPercent={27}
            accentColor={COLORS.previewOrange}
            align="center"
            delayFrames={staticMode ? 0 : 14}
          />
          <CalloutPin
            label="Program"
            sublabel="Yang sedang tayang"
            xPercent={77}
            yPercent={27}
            accentColor={COLORS.programGreen}
            align="center"
            delayFrames={staticMode ? 0 : 28}
          />
        </div>

        <CaptionPill
          badge="Tampilan Utama"
          accentColor={COLORS.teal}
          delayFrames={staticMode ? 0 : 8}
          text="Pantau kamera di kiri, tayang di kanan — semua di satu layar."
        />
      </div>
    </SafeFrame>
  );
};

export interface Slide2SwitcherViewProps {
  staticMode?: boolean;
}

export const Slide2SwitcherView: React.FC<Slide2SwitcherViewProps> = ({
  staticMode = false,
}) => {
  const frame = useCurrentFrame();

  const panY = staticMode
    ? 0
    : interpolate(frame, [0, 90, 180], [18, -8, 4], {
        easing: Easing.inOut(Easing.cubic),
        extrapolateRight: 'clamp',
      });

  const zoom = staticMode
    ? 1.0
    : interpolate(frame, [0, 180], [1.02, 1.09], {
        easing: Easing.out(Easing.quad),
        extrapolateRight: 'clamp',
      });

  const highlightOpacity = staticMode
    ? 1
    : interpolate(frame, [16, 36, 150, 178], [0, 1, 1, 0.7], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });

  const activeBox = staticMode ? 0 : Math.floor(frame / 45) % 2;

  return (
    <SafeFrame>
      <TopBadgeBar label="LIVEMIX • v0.0.1-alpha.7" rightTag="SLIDE 2 / SWITCHER" />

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
              color: COLORS.teal,
            }}
          >
            PINDAH SUMBER &amp; TRANSISI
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
            Satu klik buat ganti
            <br />
            kamera &amp; gaya pindah.
          </h2>
        </div>

        {/* Transition chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {['Cut', 'Fade', 'Merge', 'Wipe', 'CubeZoom', 'FTB'].map((item, idx) => (
            <div
              key={item}
              style={{
                padding: '10px 18px',
                borderRadius: 12,
                backgroundColor:
                  idx === (staticMode ? 1 : Math.floor(frame / 28) % 6)
                    ? COLORS.tealSoft
                    : COLORS.card,
                border: `1.5px solid ${
                  idx === (staticMode ? 1 : Math.floor(frame / 28) % 6)
                    ? COLORS.teal
                    : COLORS.border
                }`,
                fontFamily: FONTS.mono,
                fontSize: 20,
                fontWeight: 700,
                color:
                  idx === (staticMode ? 1 : Math.floor(frame / 28) % 6)
                    ? COLORS.teal
                    : COLORS.textSecondary,
              }}
            >
              {item}
            </div>
          ))}
        </div>

        {/* Switcher cropped image with animated highlight boxes */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '1362 / 908',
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
              transform: `scale(${zoom}) translateY(${panY}px)`,
              transformOrigin: 'center center',
            }}
          >
            <AssetImg
              src={ASSETS.switcher}
              cropLabel="Crop Switcher & Daftar Input"
              cropHint="Fokus pada tombol transisi (Cut, Fade, Merge, Wipe, CubeZoom, FTB) dan kotak kamera/teks."
              objectFit="cover"
            />
          </div>

          {/* Highlight box: Transitions */}
          <div
            style={{
              position: 'absolute',
              left: '64.5%',
              top: '1.5%',
              width: '11.8%',
              height: '45.5%',
              borderRadius: 16,
              border: `3.5px solid ${COLORS.sky}`,
              boxShadow: `0 0 0 4px rgba(56, 189, 248, 0.18), 0 0 28px rgba(56, 189, 248, 0.35)`,
              opacity: highlightOpacity * (activeBox === 0 ? 1 : 0.4),
              pointerEvents: 'none',
            }}
          >
            <span
              style={{
                position: 'absolute',
                top: -36,
                left: '50%',
                transform: 'translateX(-50%)',
                backgroundColor: COLORS.sky,
                color: COLORS.bgDeep,
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 800,
                padding: '4px 12px',
                borderRadius: 8,
                whiteSpace: 'nowrap',
              }}
            >
              TRANSISI
            </span>
          </div>

          {/* Highlight box: Input Tiles */}
          <div
            style={{
              position: 'absolute',
              left: '3%',
              top: '54%',
              width: '94%',
              height: '41%',
              borderRadius: 16,
              border: `3.5px solid ${COLORS.teal}`,
              boxShadow: `0 0 0 4px rgba(45, 212, 191, 0.18), 0 0 28px rgba(45, 212, 191, 0.35)`,
              opacity: highlightOpacity * (activeBox === 1 ? 1 : 0.4),
              pointerEvents: 'none',
            }}
          >
            <span
              style={{
                position: 'absolute',
                top: -36,
                left: 16,
                backgroundColor: COLORS.teal,
                color: COLORS.bgDeep,
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 800,
                padding: '4px 12px',
                borderRadius: 8,
                whiteSpace: 'nowrap',
              }}
            >
              KOTAK KAMERA &amp; TEKS
            </span>
          </div>
        </div>

        <CaptionPill
          badge="Switcher & Input"
          accentColor={COLORS.sky}
          delayFrames={staticMode ? 0 : 8}
          text="Ganti kamera, teks, dan transisi tanpa ribet."
        />
      </div>
    </SafeFrame>
  );
};

export interface Slide3OutputsViewProps {
  staticMode?: boolean;
}

export const Slide3OutputsView: React.FC<Slide3OutputsViewProps> = ({
  staticMode = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const topCard = staticMode
    ? 1
    : spring({
        frame: Math.max(0, frame - 4),
        fps,
        config: { damping: 16, stiffness: 115 },
      });

  const bottomCard = staticMode
    ? 1
    : spring({
        frame: Math.max(0, frame - 18),
        fps,
        config: { damping: 16, stiffness: 115 },
      });

  return (
    <SafeFrame>
      <TopBadgeBar
        label="LIVEMIX • v0.0.1-alpha.7"
        rightTag="SLIDE 3 & 4 / FORMAT & AUDIO"
      />

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 26,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 1.4,
              color: COLORS.amber,
            }}
          >
            MULTI-ARAH &amp; AUDIO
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
            Format layar &amp; suara
            <br />
            langsung siap atur.
          </h2>
        </div>

        {/* Stacked card 1: Outputs & Layout */}
        <div
          style={{
            backgroundColor: COLORS.card,
            border: `1.5px solid ${COLORS.border}`,
            borderRadius: 24,
            padding: 18,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            boxShadow: '0 18px 46px rgba(0, 0, 0, 0.45)',
            transform: `translateY(${interpolate(topCard, [0, 1], [32, 0])}px)`,
            opacity: topCard,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 24,
                fontWeight: 800,
                color: COLORS.sky,
              }}
            >
              Pilihan Arah &amp; Tombol Tayang
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 700,
                color: COLORS.textSecondary,
                backgroundColor: COLORS.bgDeep,
                padding: '5px 12px',
                borderRadius: 999,
                border: `1px solid ${COLORS.border}`,
              }}
            >
              16:9 • 9:16 • Both
            </span>
          </div>

          <div
            style={{
              width: '100%',
              height: 300,
              borderRadius: 16,
              overflow: 'hidden',
              backgroundColor: COLORS.bgDeep,
            }}
          >
            <AssetImg
              src={ASSETS.outputs}
              cropLabel="Crop Layout 16:9 / 9:16 / Both & Kontrol Bawah"
              cropHint="Gabungan kontrol arah di kanan atas dan tombol Record, Stream, MultiCorder."
              objectFit="contain"
            />
          </div>
        </div>

        {/* Stacked card 2: Audio Mixer */}
        <div
          style={{
            backgroundColor: COLORS.card,
            border: `1.5px solid ${COLORS.border}`,
            borderRadius: 24,
            padding: 18,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            boxShadow: '0 18px 46px rgba(0, 0, 0, 0.45)',
            transform: `translateY(${interpolate(bottomCard, [0, 1], [32, 0])}px)`,
            opacity: bottomCard,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 24,
                fontWeight: 800,
                color: COLORS.teal,
              }}
            >
              Audio Mixer &amp; Master Volume
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 700,
                color: COLORS.teal,
                backgroundColor: COLORS.tealSoft,
                padding: '5px 12px',
                borderRadius: 999,
                border: `1px solid ${COLORS.teal}`,
              }}
            >
              MASTER
            </span>
          </div>

          <div
            style={{
              width: '100%',
              height: 300,
              borderRadius: 16,
              overflow: 'hidden',
              backgroundColor: COLORS.bgDeep,
            }}
          >
            <AssetImg
              src={ASSETS.audio}
              cropLabel="Crop Audio Mixer & Meter Master"
              cropHint="Fokus panel kanan bawah untuk atur level suara dan pantau bar volume."
              objectFit="contain"
            />
          </div>
        </div>

        <CaptionPill
          badge="Siap Live & Rekam"
          accentColor={COLORS.amber}
          delayFrames={staticMode ? 0 : 12}
          text="Siap buat arah 16:9 & 9:16 plus kontrol suara."
        />
      </div>
    </SafeFrame>
  );
};

const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 110, mass: 0.9 },
  });

  const ctaSpring = spring({
    frame: Math.max(0, frame - 20),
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
            padding: '56px 46px',
            width: '100%',
            boxSizing: 'border-box',
            boxShadow: '0 28px 80px rgba(0, 0, 0, 0.55)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 26,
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
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: -1.6,
              color: COLORS.textPrimary,
            }}
          >
            Gratis{' '}
            <span style={{ color: COLORS.teal }}>semua fitur?</span>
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
            Beneran nggak ada kasta Basic, HD, 4K, atau Pro? Cek kenyataannya
            di video berikutnya.
          </p>

          <div
            style={{
              width: 120,
              height: 4,
              borderRadius: 999,
              background: `linear-gradient(90deg, ${COLORS.teal}, ${COLORS.sky})`,
              marginTop: 8,
            }}
          />

          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 22,
              fontWeight: 700,
              color: COLORS.textMuted,
              letterSpacing: 1,
            }}
          >
            LIVEMIX • v0.0.1-alpha.7
          </div>

          <CreditLine />
        </div>

        {/* Subtle follow prompt */}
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
          <span>Lanjut bahas &ldquo;Tanpa Kasta Edisi&rdquo;</span>
          <span>→</span>
        </div>
      </div>
    </SafeFrame>
  );
};

export const Episode1LiveMix: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Sequence
        name="01 Hook"
        from={TIMELINE.hook.from}
        durationInFrames={TIMELINE.hook.durationInFrames}
      >
        <HookScene />
      </Sequence>

      <Sequence
        name="02 UI Overview (Slide 1)"
        from={TIMELINE.overview.from}
        durationInFrames={TIMELINE.overview.durationInFrames}
      >
        <Slide1OverviewView />
      </Sequence>

      <Sequence
        name="03 Switcher & Inputs (Slide 2)"
        from={TIMELINE.switcher.from}
        durationInFrames={TIMELINE.switcher.durationInFrames}
      >
        <Slide2SwitcherView />
      </Sequence>

      <Sequence
        name="04 Dual Format & Audio (Slide 3 & 4)"
        from={TIMELINE.outputsAudio.from}
        durationInFrames={TIMELINE.outputsAudio.durationInFrames}
      >
        <Slide3OutputsView />
      </Sequence>

      <Sequence
        name="05 Outro / CTA"
        from={TIMELINE.outro.from}
        durationInFrames={TIMELINE.outro.durationInFrames}
      >
        <OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
