import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS } from '../theme';

export interface ReleaseBeatCardProps {
  beatNumber: string;
  tag: string;
  title: string;
  subtitle?: string;
  accentColor?: string;
  staticMode?: boolean;
  delayFrames?: number;
  children: React.ReactNode;
}

export const ReleaseBeatCard: React.FC<ReleaseBeatCardProps> = ({
  beatNumber,
  tag,
  title,
  subtitle,
  accentColor = COLORS.teal,
  staticMode = false,
  delayFrames = 4,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = staticMode
    ? 1
    : spring({
        frame: Math.max(0, frame - delayFrames),
        fps,
        config: { damping: 15, stiffness: 125 },
      });

  const bodySpring = staticMode
    ? 1
    : spring({
        frame: Math.max(0, frame - (delayFrames + 10)),
        fps,
        config: { damping: 14, stiffness: 115 },
      });

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 24,
        width: '100%',
      }}
    >
      {/* Beat heading */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          opacity: headerSpring,
          transform: `translateY(${interpolate(headerSpring, [0, 1], [22, 0])}px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span
            style={{
              padding: '6px 14px',
              borderRadius: 10,
              backgroundColor: accentColor,
              color: COLORS.bgDeep,
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 900,
              letterSpacing: 0.8,
            }}
          >
            {beatNumber}
          </span>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 19,
              fontWeight: 700,
              letterSpacing: 1.3,
              color: accentColor,
              textTransform: 'uppercase',
            }}
          >
            {tag}
          </span>
        </div>

        <h2
          style={{
            margin: 0,
            fontSize: 48,
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: -1.1,
            color: COLORS.textPrimary,
          }}
        >
          {title}
        </h2>

        {subtitle ? (
          <p
            style={{
              margin: 0,
              fontSize: 25,
              fontWeight: 500,
              lineHeight: 1.35,
              color: COLORS.textSecondary,
            }}
          >
            {subtitle}
          </p>
        ) : null}
      </div>

      {/* Beat body content */}
      <div
        style={{
          width: '100%',
          opacity: bodySpring,
          transform: `translateY(${interpolate(bodySpring, [0, 1], [26, 0])}px)`,
        }}
      >
        {children}
      </div>
    </div>
  );
};
