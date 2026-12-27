import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { COLORS, FONTS } from '../theme';

const FRAMING_MODES = ['Fill', 'Fit', 'Top-Third'] as const;
const SAFE_GUIDES = ['TikTok Live', 'IG Reels', 'YT Shorts'] as const;

export interface VerticalSafeZonePreviewProps {
  staticMode?: boolean;
}

export const VerticalSafeZonePreview: React.FC<VerticalSafeZonePreviewProps> = ({
  staticMode = false,
}) => {
  const frame = useCurrentFrame();

  const activeModeIndex = staticMode ? 2 : Math.floor(frame / 65) % FRAMING_MODES.length;
  const activeMode = FRAMING_MODES[activeModeIndex];

  const subjectScale =
    activeMode === 'Fill' ? 1.28 : activeMode === 'Fit' ? 0.86 : 1.04;
  const subjectTop =
    activeMode === 'Top-Third' ? '18%' : activeMode === 'Fit' ? '34%' : '26%';
  const subjectRotate = staticMode
    ? 0
    : interpolate(Math.sin(frame / 28), [-1, 1], [-1.5, 1.5]);

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '320px minmax(0, 1fr)',
        gap: 24,
        alignItems: 'stretch',
        width: '100%',
      }}
    >
      {/* 9:16 portrait canvas preview */}
      <div
        style={{
          position: 'relative',
          width: 320,
          height: 520,
          borderRadius: 26,
          backgroundColor: COLORS.bgDeep,
          border: `2.5px solid ${COLORS.teal}`,
          boxShadow: '0 22px 58px rgba(0, 0, 0, 0.55)',
          overflow: 'hidden',
          boxSizing: 'border-box',
        }}
      >
        {/* Framing subject mock */}
        <div
          style={{
            position: 'absolute',
            left: '10%',
            right: '10%',
            top: subjectTop,
            height: activeMode === 'Fit' ? '30%' : '42%',
            borderRadius: 16,
            background:
              'linear-gradient(135deg, rgba(45, 212, 191, 0.28), rgba(56, 189, 248, 0.22))',
            border: `1.5px solid ${COLORS.sky}`,
            transform: `scale(${subjectScale}) rotate(${subjectRotate}deg)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: COLORS.textPrimary,
            fontFamily: FONTS.mono,
            fontSize: 18,
            fontWeight: 800,
          }}
        >
          {activeMode.toUpperCase()}
        </div>

        {/* Overlay slot 1 (top) */}
        <div
          style={{
            position: 'absolute',
            top: 46,
            left: 20,
            padding: '5px 12px',
            borderRadius: 8,
            backgroundColor: 'rgba(13, 19, 26, 0.9)',
            border: `1px solid ${COLORS.teal}`,
            fontFamily: FONTS.mono,
            fontSize: 13,
            fontWeight: 700,
            color: COLORS.teal,
          }}
        >
          OVERLAY 1
        </div>

        {/* Overlay slot 2 (bottom-safe) */}
        <div
          style={{
            position: 'absolute',
            bottom: 108,
            left: 20,
            right: 20,
            padding: '7px 12px',
            borderRadius: 10,
            backgroundColor: 'rgba(13, 19, 26, 0.9)',
            border: `1px solid ${COLORS.amber}`,
            fontFamily: FONTS.mono,
            fontSize: 13,
            fontWeight: 700,
            color: COLORS.amber,
            textAlign: 'center',
          }}
        >
          OVERLAY 2 • TEKS AMAN
        </div>

        {/* Safe-zone dashed borders */}
        <div
          style={{
            position: 'absolute',
            top: 34,
            bottom: 92,
            left: 14,
            right: 14,
            borderRadius: 14,
            border: `1.5px dashed rgba(251, 191, 36, 0.75)`,
            pointerEvents: 'none',
          }}
        />

        {/* Top & bottom masked UI zones */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 34,
            backgroundColor: 'rgba(251, 191, 36, 0.14)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONTS.mono,
            fontSize: 11,
            fontWeight: 700,
            color: COLORS.amber,
          }}
        >
          AREA UI ATAS
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 92,
            backgroundColor: 'rgba(251, 191, 36, 0.14)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONTS.mono,
            fontSize: 12,
            fontWeight: 700,
            color: COLORS.amber,
            textAlign: 'center',
            padding: '0 10px',
          }}
        >
          AREA KOMENTAR &amp; TOMBOL
        </div>
      </div>

      {/* Controls & Safe-Zone legend */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div
          style={{
            backgroundColor: COLORS.card,
            border: `1.5px solid ${COLORS.border}`,
            borderRadius: 22,
            padding: '20px 22px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 17,
              fontWeight: 700,
              color: COLORS.teal,
              letterSpacing: 1,
            }}
          >
            MODE FRAMING
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {FRAMING_MODES.map((mode, idx) => {
              const active = idx === activeModeIndex;
              return (
                <span
                  key={mode}
                  style={{
                    padding: '9px 16px',
                    borderRadius: 12,
                    backgroundColor: active ? COLORS.tealSoft : COLORS.bgDeep,
                    border: `1.5px solid ${active ? COLORS.teal : COLORS.border}`,
                    fontFamily: FONTS.mono,
                    fontSize: 19,
                    fontWeight: 700,
                    color: active ? COLORS.teal : COLORS.textSecondary,
                  }}
                >
                  {mode}
                </span>
              );
            })}
          </div>
        </div>

        <div
          style={{
            backgroundColor: COLORS.card,
            border: `1.5px solid ${COLORS.border}`,
            borderRadius: 22,
            padding: '20px 22px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 17,
              fontWeight: 700,
              color: COLORS.sky,
              letterSpacing: 1,
            }}
          >
            ATUR POSISI &amp; OVERLAY
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              fontFamily: FONTS.sans,
              fontSize: 22,
              fontWeight: 600,
              color: COLORS.textPrimary,
            }}
          >
            <span>• Putar (rotation) &amp; geser crop</span>
            <span>• 2 slot overlay khusus vertikal</span>
          </div>
        </div>

        <div
          style={{
            backgroundColor: COLORS.card,
            border: `1.5px solid ${COLORS.border}`,
            borderRadius: 22,
            padding: '20px 22px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 17,
              fontWeight: 700,
              color: COLORS.amber,
              letterSpacing: 1,
            }}
          >
            GARIS AREA AMAN
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {SAFE_GUIDES.map((guide) => (
              <span
                key={guide}
                style={{
                  padding: '7px 14px',
                  borderRadius: 999,
                  backgroundColor: COLORS.amberSoft,
                  border: `1px solid ${COLORS.amber}`,
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  color: COLORS.amber,
                }}
              >
                {guide}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
