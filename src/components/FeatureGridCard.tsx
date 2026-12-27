import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS } from '../theme';

export interface FeatureGridItem {
  badge: string;
  title: string;
  description: string;
  accent: string;
}

export interface FeatureGridCardProps {
  items: readonly FeatureGridItem[];
  columns?: 1 | 2;
  staticMode?: boolean;
  delayFrames?: number;
}

export const FeatureGridCard: React.FC<FeatureGridCardProps> = ({
  items,
  columns = 1,
  staticMode = false,
  delayFrames = 10,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        width: '100%',
        display: 'grid',
        gridTemplateColumns:
          columns === 2 ? 'repeat(2, minmax(0, 1fr))' : 'minmax(0, 1fr)',
        gap: 18,
      }}
    >
      {items.map((item, idx) => {
        const p = staticMode
          ? 1
          : spring({
              frame: Math.max(0, frame - (delayFrames + idx * 14)),
              fps,
              config: { damping: 14, stiffness: 120 },
            });

        return (
          <div
            key={item.title}
            style={{
              backgroundColor: COLORS.card,
              border: `1.5px solid ${COLORS.border}`,
              borderLeft: `6px solid ${item.accent}`,
              borderRadius: 24,
              padding: '26px 28px',
              boxShadow: '0 18px 46px rgba(0, 0, 0, 0.45)',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              boxSizing: 'border-box',
              opacity: p,
              transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)`,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignSelf: 'flex-start',
                padding: '5px 12px',
                borderRadius: 999,
                backgroundColor: COLORS.bgDeep,
                border: `1px solid ${item.accent}`,
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: 1,
                color: item.accent,
                textTransform: 'uppercase',
              }}
            >
              {item.badge}
            </div>

            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 32,
                fontWeight: 800,
                color: COLORS.textPrimary,
                lineHeight: 1.15,
              }}
            >
              {item.title}
            </div>

            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 23,
                fontWeight: 500,
                color: COLORS.textSecondary,
                lineHeight: 1.36,
              }}
            >
              {item.description}
            </div>
          </div>
        );
      })}
    </div>
  );
};
