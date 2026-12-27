import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, FONTS } from '../theme';

const TOTAL_TEMPLATES = 743;
const SUPPORTED_TEMPLATES = 733;
const TARGET_PERCENT = (SUPPORTED_TEMPLATES / TOTAL_TEMPLATES) * 100;

export interface CompatibilityMeterCardProps {
  staticMode?: boolean;
}

export const CompatibilityMeterCard: React.FC<CompatibilityMeterCardProps> = ({
  staticMode = false,
}) => {
  const frame = useCurrentFrame();

  const progress = staticMode
    ? 1
    : interpolate(frame, [10, 120], [0, 1], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });

  const count = Math.round(progress * SUPPORTED_TEMPLATES);
  const percent = (progress * TARGET_PERCENT).toFixed(1);

  return (
    <div
      style={{
        width: '100%',
        backgroundColor: COLORS.card,
        border: `2px solid ${COLORS.teal}`,
        borderRadius: 26,
        padding: '32px 32px',
        boxShadow:
          '0 24px 62px rgba(0, 0, 0, 0.52), 0 0 36px rgba(45, 212, 191, 0.14)',
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        boxSizing: 'border-box',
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
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 1.1,
            color: COLORS.sky,
          }}
        >
          TEMPLATE vMix 28 GT
        </span>
        <span
          style={{
            padding: '6px 14px',
            borderRadius: 999,
            backgroundColor: COLORS.tealSoft,
            border: `1px solid ${COLORS.teal}`,
            fontFamily: FONTS.mono,
            fontSize: 18,
            fontWeight: 800,
            color: COLORS.teal,
          }}
        >
          {percent}%
        </span>
      </div>

      {/* Big counter */}
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: 14,
        }}
      >
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 72,
            fontWeight: 900,
            color: COLORS.teal,
            lineHeight: 1,
          }}
        >
          {count}
        </span>
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 40,
            fontWeight: 700,
            color: COLORS.textMuted,
          }}
        >
          / {TOTAL_TEMPLATES}
        </span>
      </div>

      {/* Animated progress bar */}
      <div
        style={{
          width: '100%',
          height: 24,
          borderRadius: 999,
          backgroundColor: COLORS.bgDeep,
          border: `1px solid ${COLORS.border}`,
          overflow: 'hidden',
          padding: 3,
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            width: `${progress * TARGET_PERCENT}%`,
            height: '100%',
            borderRadius: 999,
            background: `linear-gradient(90deg, ${COLORS.sky}, ${COLORS.teal})`,
            boxShadow: `0 0 18px ${COLORS.teal}88`,
          }}
        />
      </div>

      <p
        style={{
          margin: 0,
          fontFamily: FONTS.sans,
          fontSize: 24,
          fontWeight: 500,
          color: COLORS.textSecondary,
          lineHeight: 1.35,
        }}
      >
        Mayoritas koleksi judul &amp; teks lama langsung kebuka rapi tanpa bikin
        ulang dari nol.
      </p>
    </div>
  );
};
