import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS } from '../theme';

export interface PlatformCompareCardProps {
  staticMode?: boolean;
  delayFrames?: number;
}

export const PlatformCompareCard: React.FC<PlatformCompareCardProps> = ({
  staticMode = false,
  delayFrames = 10,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftSpring = staticMode
    ? 1
    : spring({
        frame: Math.max(0, frame - delayFrames),
        fps,
        config: { damping: 15, stiffness: 120 },
      });

  const rightSpring = staticMode
    ? 1
    : spring({
        frame: Math.max(0, frame - (delayFrames + 18)),
        fps,
        config: { damping: 14, stiffness: 115 },
      });

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
      }}
    >
      {/* vMix card */}
      <div
        style={{
          backgroundColor: 'rgba(22, 32, 42, 0.92)',
          border: `1.5px solid ${COLORS.border}`,
          borderRadius: 26,
          padding: '32px 34px',
          boxShadow: '0 18px 46px rgba(0, 0, 0, 0.45)',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          opacity: leftSpring,
          transform: `translateX(${interpolate(leftSpring, [0, 1], [-32, 0])}px)`,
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
              fontSize: 36,
              fontWeight: 800,
              color: COLORS.textSecondary,
            }}
          >
            vMix: Fokus Windows
          </span>
          <span
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              backgroundColor: COLORS.bgDeep,
              border: `1px solid ${COLORS.border}`,
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              color: COLORS.textMuted,
            }}
          >
            WINDOWS ONLY
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <span
            style={{
              padding: '10px 18px',
              borderRadius: 14,
              backgroundColor: COLORS.bgDeep,
              border: `1px solid ${COLORS.border}`,
              fontFamily: FONTS.sans,
              fontSize: 22,
              fontWeight: 600,
              color: COLORS.textSecondary,
            }}
          >
            ✓ Windows
          </span>
          <span
            style={{
              padding: '10px 18px',
              borderRadius: 14,
              backgroundColor: 'rgba(148, 163, 184, 0.08)',
              border: `1px dashed ${COLORS.border}`,
              fontFamily: FONTS.sans,
              fontSize: 22,
              fontWeight: 600,
              color: COLORS.textMuted,
              textDecoration: 'line-through',
            }}
          >
            macOS (Segera Hadir)
          </span>
        </div>
      </div>

      {/* LiveMix card */}
      <div
        style={{
          backgroundColor: 'rgba(29, 42, 55, 0.96)',
          border: `2px solid ${COLORS.teal}`,
          borderRadius: 28,
          padding: '36px 34px',
          boxShadow:
            '0 24px 64px rgba(0, 0, 0, 0.55), 0 0 38px rgba(45, 212, 191, 0.16)',
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          opacity: rightSpring,
          transform: `translateX(${interpolate(rightSpring, [0, 1], [32, 0])}px) scale(${interpolate(
            rightSpring,
            [0, 1],
            [0.95, 1],
          )})`,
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
              fontSize: 36,
              fontWeight: 900,
              color: COLORS.textPrimary,
              lineHeight: 1.15,
            }}
          >
            LiveMix: Windows dulu, macOS segera menyusul.
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <span
            style={{
              padding: '10px 20px',
              borderRadius: 14,
              backgroundColor: COLORS.skySoft,
              border: `1.5px solid ${COLORS.sky}`,
              fontFamily: FONTS.sans,
              fontSize: 23,
              fontWeight: 700,
              color: COLORS.sky,
            }}
          >
            ✓ Windows
          </span>
          <span
            style={{
              padding: '10px 20px',
              borderRadius: 14,
              backgroundColor: COLORS.amberSoft,
              border: `1.5px solid ${COLORS.amber}`,
              fontFamily: FONTS.sans,
              fontSize: 23,
              fontWeight: 700,
              color: COLORS.amber,
            }}
          >
            ◷ macOS (segera hadir — fitur sama)
          </span>
        </div>

        <p
          style={{
            margin: 0,
            fontFamily: FONTS.sans,
            fontSize: 24,
            fontWeight: 500,
            color: COLORS.textSecondary,
            lineHeight: 1.38,
          }}
        >
          Versi macOS di-pending sebentar biar rilis Windows matang dulu — nanti
          hadir dengan fitur lengkap tanpa dikurangi.
        </p>
      </div>
    </div>
  );
};
