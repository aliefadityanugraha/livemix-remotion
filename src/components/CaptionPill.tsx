import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS } from '../theme';

export interface CaptionPillProps {
  text: string;
  badge?: string;
  accentColor?: string;
  delayFrames?: number;
  maxWidth?: number;
}

export const CaptionPill: React.FC<CaptionPillProps> = ({
  text,
  badge,
  accentColor = COLORS.teal,
  delayFrames = 6,
  maxWidth = 952,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.9 },
  });

  const translateY = interpolate(progress, [0, 1], [28, 0]);
  const opacity = interpolate(progress, [0, 0.6, 1], [0, 0.9, 1]);

  return (
    <div
      style={{
        width: '100%',
        maxWidth,
        alignSelf: 'center',
        background: 'rgba(13, 19, 26, 0.88)',
        border: `1.5px solid ${COLORS.border}`,
        boxShadow: `0 18px 48px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06)`,
        borderRadius: 24,
        padding: '22px 28px',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        transform: `translateY(${translateY}px)`,
        opacity,
        boxSizing: 'border-box',
      }}
    >
      {badge ? (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            alignSelf: 'flex-start',
            padding: '5px 12px',
            borderRadius: 999,
            backgroundColor: COLORS.cardElevated,
            border: `1px solid ${accentColor}`,
            fontFamily: FONTS.mono,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 1.1,
            color: accentColor,
            textTransform: 'uppercase',
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: accentColor,
              display: 'inline-block',
            }}
          />
          {badge}
        </div>
      ) : null}

      <p
        style={{
          margin: 0,
          fontFamily: FONTS.sans,
          fontSize: 34,
          fontWeight: 700,
          lineHeight: 1.32,
          letterSpacing: -0.4,
          color: COLORS.textPrimary,
        }}
      >
        {text}
      </p>
    </div>
  );
};
