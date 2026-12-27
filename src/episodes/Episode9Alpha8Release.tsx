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
import { CreditLine } from '../components/CreditLine';
import { ReleaseBeatCard } from '../components/ReleaseBeatCard';
import { SafeFrame } from '../components/SafeFrame';
import { ASSETS, COLORS, EP9_TIMELINE, FONTS } from '../theme';

const Ep9TopBar: React.FC<{ rightTag?: string }> = ({ rightTag = 'ALPHA.8' }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
      marginBottom: 22,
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
        letterSpacing: 1,
        color: COLORS.textPrimary,
      }}
    >
      <BrandIcon size={30} />
      EP. 9 • RILIS BARU • v0.0.1-alpha.8
    </div>

    <div
      style={{
        padding: '9px 14px',
        borderRadius: 999,
        backgroundColor: COLORS.tealSoft,
        border: `1px solid ${COLORS.teal}`,
        fontFamily: FONTS.mono,
        fontSize: 16,
        fontWeight: 700,
        letterSpacing: 0.9,
        color: COLORS.teal,
      }}
    >
      {rightTag}
    </div>
  </div>
);

const Ep9HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 118, mass: 0.9 },
  });

  const bgScale = interpolate(frame, [0, EP9_TIMELINE.hook.durationInFrames], [1.0, 1.12], {
    extrapolateRight: 'clamp',
  });

  const sceneExit = interpolate(frame, [106, 120], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep, opacity: sceneExit }}>
      <AbsoluteFill style={{ opacity: 0.24, transform: `scale(${bgScale})` }}>
        <AssetImg
          src={ASSETS.alpha8Main}
          cropLabel="Tampilan Studio LiveMix v0.0.1-alpha.8"
          cropHint="Screenshot asli alpha.8."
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
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 28,
          }}
        >
          <BrandIcon size={96} shadow />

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
              letterSpacing: 1.1,
              color: COLORS.amber,
              opacity: textSpring,
            }}
          >
            EP. 9 • RILIS BARU • v0.0.1-alpha.8
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 68,
              fontWeight: 900,
              lineHeight: 1.07,
              letterSpacing: -1.9,
              color: COLORS.textPrimary,
              opacity: textSpring,
              transform: `translateY(${interpolate(textSpring, [0, 1], [30, 0])}px)`,
            }}
          >
            Update paling gede:{' '}
            <span style={{ color: COLORS.teal }}>LiveMix v0.0.1-alpha.8.</span>
          </h1>

          <p
            style={{
              margin: 0,
              fontSize: 32,
              fontWeight: 500,
              lineHeight: 1.35,
              color: COLORS.textSecondary,
              maxWidth: 820,
              opacity: textSpring,
            }}
          >
            4 peningkatan utama dalam satu rangkuman cepat biar langsung kebayang
            bedanya.
          </p>
        </div>
      </SafeFrame>
    </AbsoluteFill>
  );
};

export interface Ep9Slide1RemoteTallyViewProps {
  staticMode?: boolean;
}

export const Ep9Slide1RemoteTallyView: React.FC<Ep9Slide1RemoteTallyViewProps> = ({
  staticMode = false,
}) => {
  const frame = useCurrentFrame();
  const isOnAir = staticMode ? true : frame >= 75;

  return (
    <SafeFrame backgroundColor={COLORS.bgDeep}>
      <Ep9TopBar rightTag="BEAT 01 / 04" />

      <ReleaseBeatCard
        beatNumber="01"
        tag="REMOTE HP & TALLY"
        title="Scan QR, kontrol dari HP & lampu Tally langsung nyala."
        subtitle="Pindah kamera, atur suara, dan tampilkan judul dari genggaman."
        accentColor={COLORS.teal}
        staticMode={staticMode}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Real Web Controller settings + QR */}
          <div
            style={{
              backgroundColor: COLORS.card,
              border: `1.5px solid ${COLORS.border}`,
              borderRadius: 22,
              padding: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              boxShadow: '0 20px 54px rgba(0, 0, 0, 0.45)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: FONTS.sans, fontSize: 20, fontWeight: 800, color: COLORS.sky }}>
                Web Controller &amp; QR Code (Asli)
              </span>
              <span
                style={{
                  padding: '4px 12px',
                  borderRadius: 999,
                  backgroundColor: COLORS.skySoft,
                  border: `1px solid ${COLORS.sky}`,
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  color: COLORS.sky,
                }}
              >
                SCAN DI HP
              </span>
            </div>
            <div style={{ width: '100%', height: 270, borderRadius: 14, overflow: 'hidden', backgroundColor: COLORS.bgDeep }}>
              <AssetImg
                src={ASSETS.alpha8WebController}
                cropLabel="Web Controller Settings & QR Code"
                objectFit="contain"
              />
            </div>
          </div>

          {/* Real Remote Web Preview */}
          <div
            style={{
              backgroundColor: COLORS.card,
              border: `1.5px solid ${COLORS.border}`,
              borderRadius: 22,
              padding: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              boxShadow: '0 20px 54px rgba(0, 0, 0, 0.45)',
            }}
          >
            <span style={{ fontFamily: FONTS.sans, fontSize: 20, fontWeight: 800, color: COLORS.teal }}>
              Tampilan Remote Browser (Switcher • Audio • Titles • Tally)
            </span>
            <div style={{ width: '100%', height: 240, borderRadius: 14, overflow: 'hidden', backgroundColor: COLORS.bgDeep }}>
              <AssetImg
                src={ASSETS.alpha8RemoteWeb}
                cropLabel="Remote Web Preview"
                objectFit="contain"
              />
            </div>
          </div>

          {/* Live Tally indicator pill */}
          <div
            style={{
              backgroundColor: isOnAir ? COLORS.tallyRedSoft : 'rgba(34, 197, 94, 0.16)',
              border: `2px solid ${isOnAir ? COLORS.tallyRed : COLORS.programGreen}`,
              borderRadius: 20,
              padding: '16px 22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  backgroundColor: isOnAir ? COLORS.tallyRed : COLORS.programGreen,
                  boxShadow: `0 0 16px ${isOnAir ? COLORS.tallyRed : COLORS.programGreen}`,
                }}
              />
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 24,
                  fontWeight: 900,
                  color: isOnAir ? COLORS.tallyRed : COLORS.programGreen,
                }}
              >
                {isOnAir ? 'ON-AIR • TALLY' : 'PREVIEW • SIAP'}
              </span>
            </div>
            <span style={{ fontFamily: FONTS.sans, fontSize: 19, fontWeight: 600, color: COLORS.textSecondary }}>
              {isOnAir ? 'Merah = tayang langsung' : 'Hijau = siap di antrean'}
            </span>
          </div>
        </div>
      </ReleaseBeatCard>
    </SafeFrame>
  );
};

export interface Ep9Slide2RedesignViewProps {
  staticMode?: boolean;
}

export const Ep9Slide2RedesignView: React.FC<Ep9Slide2RedesignViewProps> = ({
  staticMode = false,
}) => {
  return (
    <SafeFrame backgroundColor={COLORS.bgDeep}>
      <Ep9TopBar rightTag="BEAT 02 / 04" />

      <ReleaseBeatCard
        beatNumber="02"
        tag="REDESIGN AUDIO & SETTINGS"
        title="Tampilan audio & pengaturan jauh lebih rapi."
        subtitle="Audio Settings 3 kolom (Pre/Post meter) dan Settings dengan toggle pill modern."
        accentColor={COLORS.sky}
        staticMode={staticMode}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Real Audio Settings */}
          <div
            style={{
              backgroundColor: COLORS.card,
              border: `1.5px solid ${COLORS.teal}`,
              borderRadius: 22,
              padding: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              boxShadow: '0 22px 58px rgba(0, 0, 0, 0.5)',
            }}
          >
            <span style={{ fontFamily: FONTS.sans, fontSize: 20, fontWeight: 800, color: COLORS.teal }}>
              Audio Settings Baru (Asli) — General • EQ • Compressor • Matrix
            </span>
            <div style={{ width: '100%', height: 300, borderRadius: 14, overflow: 'hidden', backgroundColor: COLORS.bgDeep }}>
              <AssetImg
                src={ASSETS.alpha8AudioSettings}
                cropLabel="Audio Settings v0.0.1-alpha.8"
                objectFit="contain"
              />
            </div>
          </div>

          {/* Real Settings */}
          <div
            style={{
              backgroundColor: COLORS.card,
              border: `1.5px solid ${COLORS.sky}`,
              borderRadius: 22,
              padding: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              boxShadow: '0 22px 58px rgba(0, 0, 0, 0.5)',
            }}
          >
            <span style={{ fontFamily: FONTS.sans, fontSize: 20, fontWeight: 800, color: COLORS.sky }}>
              Settings Baru (Asli) — Toggle Pill Modern
            </span>
            <div style={{ width: '100%', height: 290, borderRadius: 14, overflow: 'hidden', backgroundColor: COLORS.bgDeep }}>
              <AssetImg
                src={ASSETS.alpha8Settings}
                cropLabel="Settings v0.0.1-alpha.8"
                objectFit="contain"
              />
            </div>
          </div>
        </div>
      </ReleaseBeatCard>
    </SafeFrame>
  );
};

const Ep9ReselectCleanScene: React.FC = () => {
  const frame = useCurrentFrame();
  const switched = frame >= 72;

  return (
    <SafeFrame backgroundColor={COLORS.bgDeep}>
      <Ep9TopBar rightTag="BEAT 03 / 04" />

      <ReleaseBeatCard
        beatNumber="03"
        tag="GANTI KAMERA & STARTUP BERSIH"
        title="Kamera putus? Ganti sumber tanpa hapus input."
        subtitle="Semua pengaturan layar tetap utuh, tinggal pilih kamera aktif."
        accentColor={COLORS.amber}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Animated Reselect Source dropdown card */}
          <div
            style={{
              backgroundColor: COLORS.card,
              border: `2px solid ${switched ? COLORS.teal : COLORS.tallyRed}`,
              borderRadius: 24,
              padding: '28px 30px',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              boxShadow: '0 22px 58px rgba(0, 0, 0, 0.5)',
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
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  fontWeight: 800,
                  color: COLORS.textSecondary,
                }}
              >
                RESELECT SOURCE • CAM 2
              </span>
              <span
                style={{
                  padding: '6px 14px',
                  borderRadius: 999,
                  backgroundColor: switched ? COLORS.tealSoft : COLORS.tallyRedSoft,
                  border: `1px solid ${switched ? COLORS.teal : COLORS.tallyRed}`,
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  color: switched ? COLORS.teal : COLORS.tallyRed,
                }}
              >
                {switched ? 'TERHUBUNG' : 'TERPUTUS'}
              </span>
            </div>

            {/* Dropdown rows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div
                style={{
                  padding: '18px 22px',
                  borderRadius: 16,
                  backgroundColor: COLORS.bgDeep,
                  border: `1.5px solid ${!switched ? COLORS.tallyRed : COLORS.border}`,
                  fontFamily: FONTS.sans,
                  fontSize: 26,
                  fontWeight: 700,
                  color: !switched ? COLORS.tallyRed : COLORS.textMuted,
                  textDecoration: switched ? 'line-through' : 'none',
                }}
              >
                ✕ Webcam Lama (Terputus)
              </div>

              <div
                style={{
                  padding: '18px 22px',
                  borderRadius: 16,
                  backgroundColor: switched ? COLORS.tealSoft : COLORS.bgDeep,
                  border: `2px solid ${switched ? COLORS.teal : COLORS.border}`,
                  fontFamily: FONTS.sans,
                  fontSize: 26,
                  fontWeight: 800,
                  color: switched ? COLORS.teal : COLORS.textSecondary,
                }}
              >
                ✓ Kamera Utama (Aktif)
              </div>
            </div>

            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 22,
                fontWeight: 500,
                color: COLORS.textSecondary,
              }}
            >
              Input tidak dihapus — posisi overlay dan warna tetap aman.
            </span>
          </div>

          {/* Clean startup real screenshot */}
          <div
            style={{
              backgroundColor: COLORS.card,
              border: `1.5px solid ${COLORS.teal}`,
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
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 22,
                  fontWeight: 800,
                  color: COLORS.textPrimary,
                }}
              >
                Startup bersih (1 input kosong)
              </span>
              <span
                style={{
                  padding: '5px 12px',
                  borderRadius: 999,
                  backgroundColor: COLORS.tealSoft,
                  border: `1px solid ${COLORS.teal}`,
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  color: COLORS.teal,
                }}
              >
                ASLI ALPHA.8
              </span>
            </div>
            <div style={{ width: '100%', height: 245, borderRadius: 14, overflow: 'hidden', backgroundColor: COLORS.bgDeep }}>
              <AssetImg
                src={ASSETS.alpha8Main}
                cropLabel="Startup Bersih — 1 Input Blank"
                objectFit="contain"
              />
            </div>
          </div>
        </div>
      </ReleaseBeatCard>
    </SafeFrame>
  );
};

const INSTALLER_ITEMS = [
  'LiveMix',
  'Alat Rekam (FFmpeg)',
  'Virtual Cam',
  'Template',
] as const;

export interface Ep9Slide3InstallerViewProps {
  staticMode?: boolean;
}

export const Ep9Slide3InstallerView: React.FC<Ep9Slide3InstallerViewProps> = ({
  staticMode = false,
}) => {
  return (
    <SafeFrame backgroundColor={COLORS.bgDeep}>
      <Ep9TopBar rightTag="BEAT 04 / 04" />

      <ReleaseBeatCard
        beatNumber="04"
        tag="TEMPLATE & INSTALLER 1-KLIK"
        title="Template bawaan & installer sekali klik."
        subtitle="Nggak perlu repot pasang banyak komponen terpisah."
        accentColor={COLORS.teal}
        staticMode={staticMode}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Real built-in title templates gallery */}
          <div
            style={{
              backgroundColor: COLORS.card,
              border: `1.5px solid ${COLORS.teal}`,
              borderRadius: 22,
              padding: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              boxShadow: '0 20px 54px rgba(0, 0, 0, 0.45)',
            }}
          >
            <span style={{ fontFamily: FONTS.sans, fontSize: 20, fontWeight: 800, color: COLORS.teal }}>
              Galeri Template Judul Bawaan (Asli)
            </span>
            <div style={{ width: '100%', height: 340, borderRadius: 14, overflow: 'hidden', backgroundColor: COLORS.bgDeep }}>
              <AssetImg
                src={ASSETS.alpha8Title}
                cropLabel="Add Input — Title Templates"
                objectFit="contain"
              />
            </div>
          </div>

          {/* LiveMix-Setup.exe bundle card */}
          <div
            style={{
              backgroundColor: COLORS.cardElevated,
              border: `2px solid ${COLORS.sky}`,
              borderRadius: 24,
              padding: '26px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              boxShadow: '0 22px 58px rgba(0, 0, 0, 0.5)',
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
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 24,
                  fontWeight: 900,
                  color: COLORS.sky,
                }}
              >
                LiveMix-Setup.exe
              </span>
              <span
                style={{
                  padding: '6px 14px',
                  borderRadius: 999,
                  backgroundColor: COLORS.skySoft,
                  border: `1px solid ${COLORS.sky}`,
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  color: COLORS.sky,
                }}
              >
                1-KLIK
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: 12,
              }}
            >
              {INSTALLER_ITEMS.map((item) => (
                <div
                  key={item}
                  style={{
                    padding: '14px 16px',
                    borderRadius: 14,
                    backgroundColor: COLORS.bgDeep,
                    border: `1px solid ${COLORS.border}`,
                    fontFamily: FONTS.sans,
                    fontSize: 22,
                    fontWeight: 700,
                    color: COLORS.textPrimary,
                  }}
                >
                  ✓ {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </ReleaseBeatCard>
    </SafeFrame>
  );
};

const Ep9OutroScene: React.FC = () => {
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
              letterSpacing: 1.4,
              color: COLORS.teal,
            }}
          >
            LIVEMIX v0.0.1-alpha.8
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
            Gratis &amp; <span style={{ color: COLORS.teal }}>Open-Source</span>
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
            Fitur baru mana yang paling pengen kamu coba duluan? Tulis di
            komentar ya!
          </p>

          <div
            style={{
              width: 120,
              height: 4,
              borderRadius: 999,
              background: `linear-gradient(90deg, ${COLORS.teal}, ${COLORS.sky})`,
              marginTop: 4,
            }}
          />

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
          <span>Komen fitur yang mau dites berikutnya</span>
          <span>↓</span>
        </div>
      </div>
    </SafeFrame>
  );
};

export const Episode9Alpha8Release: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Sequence
        name="01 Hook"
        from={EP9_TIMELINE.hook.from}
        durationInFrames={EP9_TIMELINE.hook.durationInFrames}
      >
        <Ep9HookScene />
      </Sequence>

      <Sequence
        name="02 Beat 1: Remote HP & Tally Light"
        from={EP9_TIMELINE.remoteTally.from}
        durationInFrames={EP9_TIMELINE.remoteTally.durationInFrames}
      >
        <Ep9Slide1RemoteTallyView />
      </Sequence>

      <Sequence
        name="03 Beat 2: Redesign Audio & Settings"
        from={EP9_TIMELINE.redesignAudio.from}
        durationInFrames={EP9_TIMELINE.redesignAudio.durationInFrames}
      >
        <Ep9Slide2RedesignView />
      </Sequence>

      <Sequence
        name="04 Beat 3: Reselect Source & Clean Startup"
        from={EP9_TIMELINE.reselectClean.from}
        durationInFrames={EP9_TIMELINE.reselectClean.durationInFrames}
      >
        <Ep9ReselectCleanScene />
      </Sequence>

      <Sequence
        name="05 Beat 4: Title Templates & 1-Click Installer"
        from={EP9_TIMELINE.templatesInstaller.from}
        durationInFrames={EP9_TIMELINE.templatesInstaller.durationInFrames}
      >
        <Ep9Slide3InstallerView />
      </Sequence>

      <Sequence
        name="06 Outro / CTA"
        from={EP9_TIMELINE.outro.from}
        durationInFrames={EP9_TIMELINE.outro.durationInFrames}
      >
        <Ep9OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
