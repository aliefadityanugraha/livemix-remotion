import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS } from '../theme';

export interface TradeOffItem {
  tag: string;
  title: string;
  detail: string;
}

export interface TradeOffCardProps {
  items: readonly TradeOffItem[];
  staticMode?: boolean;
  delayFrames?: number;
}

export const TradeOffCard: React.FC<TradeOffCardProps> = ({
  items,
  staticMode = false,
  delayFrames = 10,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
      }}
    >
      {items.map((item, idx) => {
        const p = staticMode
          ? 1
          : spring({
              frame: Math.max(0, frame - (delayFrames + idx * 16)),
              fps,
              config: { damping: 14, stiffness: 120 },
            });

        return (
          <div
            key={item.title}
            style={{
              backgroundColor: COLORS.card,
              border: `1.5px solid ${COLORS.amber}`,
              borderLeft: `7px solid ${COLORS.amber}`,
              borderRadius: 24,
              padding: '26px 28px',
              boxShadow:
                '0 18px 46px rgba(0, 0, 0, 0.45), 0 0 24px rgba(251, 191, 36, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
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
                backgroundColor: COLORS.amberSoft,
                border: `1px solid ${COLORS.amber}`,
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: 1,
                color: COLORS.amber,
                textTransform: 'uppercase',
              }}
            >
              {item.tag}
            </div>

            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 31,
                fontWeight: 800,
                color: COLORS.textPrimary,
                lineHeight: 1.18,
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
                lineHeight: 1.35,
              }}
            >
              {item.detail}
            </div>
          </div>
        );
      })}
    </div>
  );
};
