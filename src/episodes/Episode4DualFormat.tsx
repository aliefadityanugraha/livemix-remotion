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
import { ASSETS, COLORS, EP4_TIMELINE, FONTS } from '../theme';

const Ep4TopBar: React.FC<{ rightTag?: string }> = ({
  rightTag = 'DUAL FORMAT',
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
      DUAL FORMAT 16:9 &amp; 9:16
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

const Ep4HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const framesSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const textSpring = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 14, stiffness: 115, mass: 0.9 },
  });

  const sceneExit = interpolate(frame, [106, 120], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep, opacity: sceneExit }}>
      {/* Dimmed background screenshot */}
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
            'radial-gradient(circle at 50% 44%, rgba(13, 19, 26, 0.72) 0%, rgba(8, 12, 17, 0.96) 100%)',
        }}
      />

      <SafeFrame backgroundColor="transparent">
        <Ep4TopBar rightTag="16:9 + 9:16" />

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 36,
          }}
        >
          {/* Animated 16:9 + 9:16 frames */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 28,
              opacity: framesSpring,
              transform: `scale(${interpolate(framesSpring, [0, 1], [0.9, 1])})`,
            }}
          >
            <div
              style={{
                width: 470,
                height: 265,
                borderRadius: 24,
                backgroundColor: 'rgba(22, 32, 42, 0.92)',
                border: `2.5px solid ${COLORS.sky}`,
                boxShadow:
                  '0 20px 54px rgba(0, 0, 0, 0.5), 0 0 32px rgba(56, 189, 248, 0.16)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 44,
                  fontWeight: 900,
                  color: COLORS.sky,
                }}
              >
                16:9
              </span>
              <span
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 24,
                  fontWeight: 700,
                  color: COLORS.textSecondary,
                }}
              >
                YouTube • Landscape
              </span>
            </div>

            <div
              style={{
                width: 195,
                height: 345,
                borderRadius: 24,
                backgroundColor: 'rgba(22, 32, 42, 0.92)',
                border: `2.5px solid ${COLORS.teal}`,
                boxShadow:
                  '0 20px 54px rgba(0, 0, 0, 0.5), 0 0 32px rgba(45, 212, 191, 0.18)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 42,
                  fontWeight: 900,
                  color: COLORS.teal,
                }}
              >
                9:16
              </span>
              <span
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 20,
                  fontWeight: 700,
                  color: COLORS.textSecondary,
                  textAlign: 'center',
                  lineHeight: 1.25,
                }}
              >
                TikTok
                <br />
                Portrait
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              opacity: textSpring,
              transform: `translateY(${interpolate(textSpring, [0, 1], [28, 0])}px)`,
            }}
          >
            <h1
              style={{
                margin: 0,
                fontSize: 70,
                fontWeight: 900,
                lineHeight: 1.06,
                letterSpacing: -1.9,
                color: COLORS.textPrimary,
              }}
            >
              Sekali live, pas di{' '}
              <span style={{ color: COLORS.sky }}>YouTube</span> &amp;{' '}
              <span style={{ color: COLORS.teal }}>TikTok</span>.
            </h1>

            <p
              style={{
                margin: 0,
                fontSize: 32,
                fontWeight: 500,
                lineHeight: 1.35,
                color: COLORS.textSecondary,
              }}
            >
              Nggak perlu dua aplikasi terpisah buat siaran mendatar dan tegak.
            </p>
          </div>
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

export interface Ep4Slide1ModesViewProps {
  staticMode?: boolean;
}

export const Ep4Slide1ModesView: React.FC<Ep4Slide1ModesViewProps> = ({
  staticMode = false,
}) => {
  const frame = useCurrentFrame();
  const zoom = staticMode
    ? 1
    : interpolate(frame, [0, 210], [1, 1.04], { extrapolateRight: 'clamp' });

  return (
    <SafeFrame>
      <Ep4TopBar rightTag="SLIDE 1 / EDITOR VERTIKAL" />

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 22,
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
            PILIH ARAH &amp; ATUR POSISI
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
            Mode Both &amp; Editor Vertikal
            <br />
            lengkap garis area aman.
          </h2>
        </div>

        {/* Real Output mode Both (16:9 + 9:16) */}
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
                fontSize: 20,
                fontWeight: 800,
                color: COLORS.sky,
              }}
            >
              Output Mode Both (Asli)
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                color: COLORS.textSecondary,
                backgroundColor: COLORS.bgDeep,
                padding: '4px 12px',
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
              height: 290,
              borderRadius: 14,
              overflow: 'hidden',
              backgroundColor: COLORS.bgDeep,
            }}
          >
            <AssetImg
              src={ASSETS.screenVertical1}
              cropLabel="Output Mode Both 16:9 & 9:16"
              cropHint="Screenshot asli tampilan 16:9 dan 9:16 berdampingan."
              objectFit="contain"
            />
          </div>
        </div>

        {/* Real Vertical Layout Editor (9:16) */}
        <div
          style={{
            backgroundColor: COLORS.card,
            border: `2px solid ${COLORS.teal}`,
            borderRadius: 22,
            padding: 14,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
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
                fontSize: 20,
                fontWeight: 800,
                color: COLORS.teal,
              }}
            >
              Vertical Layout Editor (9:16)
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                color: COLORS.amber,
                backgroundColor: COLORS.amberSoft,
                padding: '4px 12px',
                borderRadius: 999,
                border: `1px solid ${COLORS.amber}`,
              }}
            >
              TIKTOK LIVE SAFE ZONE
            </span>
          </div>

          <div
            style={{
              width: '100%',
              height: 410,
              borderRadius: 14,
              overflow: 'hidden',
              backgroundColor: COLORS.bgDeep,
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                transform: `scale(${zoom})`,
                transformOrigin: 'center center',
              }}
            >
              <AssetImg
                src={ASSETS.screenVerticalEditor}
                cropLabel="Vertical Layout Editor (9:16)"
                cropHint="Fill, Fit, Top-Third, rotasi 270°, dan Safe Zones TikTok Live."
                objectFit="contain"
              />
            </div>
          </div>
        </div>
      </div>
    </SafeFrame>
  );
};

export interface Ep4Slide2SafeZoneViewProps {
  staticMode?: boolean;
}

export const Ep4Slide2SafeZoneView: React.FC<Ep4Slide2SafeZoneViewProps> = ({
  staticMode = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const barSpring = staticMode
    ? 1
    : spring({
        frame: Math.max(0, frame - 8),
        fps,
        config: { damping: 14, stiffness: 120 },
      });

  const countdownVal = staticMode
    ? '3'
    : frame < 70
      ? '3'
      : frame < 120
        ? '2'
        : '1';

  const slot1On = staticMode ? true : frame < 140 || frame > 175;
  const slot2On = staticMode ? true : true;

  return (
    <SafeFrame backgroundColor={COLORS.bgDeep}>
      <Ep4TopBar rightTag="SLIDE 2 / KONTROL SLOT" />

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
            ANTI SALAH PENCET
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
            Matikan slot tanpa hapus
            <br />
            tujuan siaran.
          </h2>
        </div>

        {/* Bottom Stream / Record / MultiCorder crop */}
        <div
          style={{
            backgroundColor: COLORS.card,
            border: `1.5px solid ${COLORS.border}`,
            borderRadius: 24,
            padding: 18,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            boxShadow: '0 20px 54px rgba(0, 0, 0, 0.5)',
            opacity: barSpring,
            transform: `translateY(${interpolate(barSpring, [0, 1], [24, 0])}px)`,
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
            MultiCorder &amp; Kontrol Jalur Output
          </span>
          <div
            style={{
              width: '100%',
              height: 310,
              borderRadius: 14,
              overflow: 'hidden',
              backgroundColor: COLORS.bgDeep,
            }}
          >
            <AssetImg
              src={ASSETS.screenMulticorder2}
              cropLabel="Dialog MultiCorder Asli"
              cropHint="Pengaturan rekam banyak jalur output sekaligus."
              objectFit="contain"
            />
          </div>
        </div>

        {/* Per-slot toggle pills */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 16,
          }}
        >
          <div
            style={{
              backgroundColor: COLORS.card,
              border: `1.5px solid ${slot1On ? COLORS.teal : COLORS.border}`,
              borderRadius: 22,
              padding: '22px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 700,
                color: slot1On ? COLORS.teal : COLORS.textMuted,
              }}
            >
              SLOT 1 • 16:9
            </span>
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 28,
                fontWeight: 800,
                color: COLORS.textPrimary,
              }}
            >
              {slot1On ? 'AKTIF' : 'JEDA'}
            </span>
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 19,
                color: COLORS.textSecondary,
              }}
            >
              URL &amp; kunci tetap tersimpan
            </span>
          </div>

          <div
            style={{
              backgroundColor: COLORS.card,
              border: `1.5px solid ${slot2On ? COLORS.sky : COLORS.border}`,
              borderRadius: 22,
              padding: '22px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 700,
                color: slot2On ? COLORS.sky : COLORS.textMuted,
              }}
            >
              SLOT 2 • 9:16
            </span>
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 28,
                fontWeight: 800,
                color: COLORS.textPrimary,
              }}
            >
              AKTIF
            </span>
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 19,
                color: COLORS.textSecondary,
              }}
            >
              Siap tayang sendiri
            </span>
          </div>
        </div>

        {/* 3-2-1 Countdown badge */}
        <div
          style={{
            backgroundColor: COLORS.cardElevated,
            border: `2px solid ${COLORS.amber}`,
            borderRadius: 24,
            padding: '24px 28px',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            boxShadow: '0 18px 46px rgba(0, 0, 0, 0.45)',
          }}
        >
          <div
            style={{
              width: 82,
              height: 82,
              borderRadius: 22,
              backgroundColor: COLORS.amberSoft,
              border: `2px solid ${COLORS.amber}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONTS.mono,
              fontSize: 46,
              fontWeight: 900,
              color: COLORS.amber,
              flexShrink: 0,
            }}
          >
            {countdownVal}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 28,
                fontWeight: 800,
                color: COLORS.textPrimary,
              }}
            >
              Hitung mundur 3-2-1
            </span>
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 22,
                color: COLORS.textSecondary,
              }}
            >
              Klik lagi untuk batal sebelum siaran benar-benar jalan.
            </span>
          </div>
        </div>
      </div>
    </SafeFrame>
  );
};

const EP4_SUMMARY_ROWS = [
  {
    index: '01',
    title: '16:9 & 9:16 independen',
    desc: 'Atur siaran mendatar dan tegak secara terpisah tanpa saling ganggu.',
    accent: COLORS.teal,
  },
  {
    index: '02',
    title: 'Editor vertikal terpisah',
    desc: 'Ada pilihan Fill, Fit, Top-Third, putar, crop, overlay, dan garis area aman.',
    accent: COLORS.sky,
  },
  {
    index: '03',
    title: 'Kontrol slot anti salah pencet',
    desc: 'Data tujuan tetap aman & tersedia hitung mundur 3-2-1 untuk batal.',
    accent: COLORS.amber,
  },
] as const;

export interface Ep4Slide3SummaryViewProps {
  staticMode?: boolean;
}

export const Ep4Slide3SummaryView: React.FC<Ep4Slide3SummaryViewProps> = ({
  staticMode = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <SafeFrame backgroundColor={COLORS.bgDeep}>
      <Ep4TopBar rightTag="SLIDE 3 / RINGKASAN" />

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
            RINGKASAN DUAL FORMAT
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
            Siaran dua arah
            <br />
            tanpa ribet.
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {EP4_SUMMARY_ROWS.map((row, idx) => {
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
          badge="Dual Format"
          accentColor={COLORS.sky}
          delayFrames={staticMode ? 0 : 12}
          text="Satu persiapan buat layar mendatar dan tegak sekaligus."
        />
      </div>
    </SafeFrame>
  );
};

const Ep4OutroScene: React.FC = () => {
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
            Kalau sinyal{' '}
            <span style={{ color: COLORS.teal }}>tiba-tiba drop?</span>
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
            Udah siap dua arah layar — tapi gimana kalau internet mendadak putus
            pas lagi live?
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
            DUAL FORMAT • LIVEMIX v0.0.1-alpha.7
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
          <span>Cek sistem anti panik berikutnya</span>
          <span>→</span>
        </div>
      </div>
    </SafeFrame>
  );
};

export const Episode4DualFormat: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Sequence
        name="01 Hook"
        from={EP4_TIMELINE.hook.from}
        durationInFrames={EP4_TIMELINE.hook.durationInFrames}
      >
        <Ep4HookScene />
      </Sequence>

      <Sequence
        name="02 Vertical Editor & Safe Zones"
        from={EP4_TIMELINE.verticalEditor.from}
        durationInFrames={EP4_TIMELINE.verticalEditor.durationInFrames}
      >
        <Ep4Slide1ModesView />
      </Sequence>

      <Sequence
        name="03 Slot Controls & Countdown"
        from={EP4_TIMELINE.slotControls.from}
        durationInFrames={EP4_TIMELINE.slotControls.durationInFrames}
      >
        <Ep4Slide2SafeZoneView />
      </Sequence>

      <Sequence
        name="04 Carousel Summary Card"
        from={EP4_TIMELINE.summary.from}
        durationInFrames={EP4_TIMELINE.summary.durationInFrames}
      >
        <Ep4Slide3SummaryView />
      </Sequence>

      <Sequence
        name="05 Outro / CTA"
        from={EP4_TIMELINE.outro.from}
        durationInFrames={EP4_TIMELINE.outro.durationInFrames}
      >
        <Ep4OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
