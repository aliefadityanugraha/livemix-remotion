import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS } from '../theme';

const TIERS = ['Basic', 'HD', '4K', 'Pro'] as const;

export interface TierComparisonCardProps {
  staticMode?: boolean;
  delayFrames?: number;
}

export const TierComparisonCard: React.FC<TierComparisonCardProps> = ({
  staticMode = false,
  delayFrames = 14,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - delayFrames);

  // Animate tier pills appearing, crossing out, then converging into the unified card
  const strikeProgress = staticMode
    ? 1
    : interpolate(localFrame, [22, 46], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });

  const unifiedProgress = staticMode
    ? 1
    : spring({
        frame: Math.max(0, localFrame - 42),
        fps,
        config: { damping: 14, stiffness: 115, mass: 0.9 },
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
      {/* Muted tier pills (crossed out) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: 14,
        }}
      >
        {TIERS.map((tier, index) => {
          const pillIn = staticMode
            ? 1
            : spring({
                frame: Math.max(0, localFrame - index * 5),
                fps,
                config: { damping: 15, stiffness: 140 },
              });

          return (
            <div
              key={tier}
              style={{
                position: 'relative',
                padding: '20px 10px',
                borderRadius: 18,
                backgroundColor: COLORS.card,
                border: `1.5px solid ${COLORS.border}`,
                textAlign: 'center',
                opacity: pillIn * interpolate(strikeProgress, [0, 1], [1, 0.52]),
                transform: `translateY(${interpolate(pillIn, [0, 1], [22, 0])}px) scale(${interpolate(
                  strikeProgress,
                  [0, 1],
                  [1, 0.94],
                )})`,
                overflow: 'hidden',
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 28,
                  fontWeight: 800,
                  color: COLORS.textMuted,
                  letterSpacing: 0.6,
                }}
              >
                {tier}
              </span>

              {/* Animated diagonal strike-through */}
              <div
                style={{
                  position: 'absolute',
                  left: '12%',
                  top: '50%',
                  width: `${strikeProgress * 76}%`,
                  height: 4,
                  borderRadius: 999,
                  backgroundColor: COLORS.amber,
                  transform: 'translateY(-50%) rotate(-12deg)',
                  boxShadow: '0 0 8px rgba(251, 191, 36, 0.45)',
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Unified unlocked card */}
      <div
        style={{
          backgroundColor: COLORS.cardElevated,
          border: `2px solid ${COLORS.teal}`,
          borderRadius: 28,
          padding: '34px 32px',
          boxShadow: `0 22px 60px rgba(0, 0, 0, 0.5), 0 0 36px rgba(45, 212, 191, 0.16)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 14,
          opacity: unifiedProgress,
          transform: `translateY(${interpolate(unifiedProgress, [0, 1], [28, 0])}px) scale(${interpolate(
            unifiedProgress,
            [0, 1],
            [0.92, 1],
          )})`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: COLORS.tealSoft,
            border: `1.5px solid ${COLORS.teal}`,
            fontFamily: FONTS.mono,
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: 1.1,
            color: COLORS.teal,
            textTransform: 'uppercase',
          }}
        >
          Termasuk semua di LiveMix
        </div>

        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 48,
            fontWeight: 900,
            letterSpacing: -1.1,
            color: COLORS.textPrimary,
            lineHeight: 1.1,
          }}
        >
          Semua Fitur Terbuka
        </div>

        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 26,
            fontWeight: 500,
            color: COLORS.textSecondary,
            lineHeight: 1.35,
            maxWidth: 740,
          }}
        >
          Satu aplikasi utuh tanpa batas versi atau biaya upgrade mendadak.
        </div>
      </div>
    </div>
  );
};
