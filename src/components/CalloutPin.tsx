import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS } from '../theme';

export interface CalloutPinProps {
  label: string;
  sublabel?: string;
  xPercent: number;
  yPercent: number;
  accentColor?: string;
  align?: 'left' | 'right' | 'center';
  delayFrames?: number;
}

export const CalloutPin: React.FC<CalloutPinProps> = ({
  label,
  sublabel,
  xPercent,
  yPercent,
  accentColor = COLORS.teal,
  align = 'center',
  delayFrames = 12,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entry = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.8 },
  });

  const pulse = (Math.sin((frame / fps) * Math.PI * 2.2) + 1) / 2;
  const ringScale = interpolate(pulse, [0, 1], [1, 1.85]);
  const ringOpacity = interpolate(pulse, [0, 1], [0.65, 0]);
  const translateX =
    align === 'left' ? '-15%' : align === 'right' ? '-85%' : '-50%';

  return (
    <div
      style={{
        position: 'absolute',
        left: `${xPercent}%`,
        top: `${yPercent}%`,
        transform: `translate(${translateX}, -50%) scale(${interpolate(
          entry,
          [0, 1],
          [0.72, 1],
        )})`,
        opacity: entry,
        display: 'flex',
        flexDirection: 'column',
        alignItems:
          align === 'left'
            ? 'flex-start'
            : align === 'right'
              ? 'flex-end'
              : 'center',
        gap: 10,
        pointerEvents: 'none',
        zIndex: 10,
      }}
    >
      {/* Label pill */}
      <div
        style={{
          backgroundColor: 'rgba(13, 19, 26, 0.92)',
          border: `2px solid ${accentColor}`,
          borderRadius: 14,
          padding: '8px 16px',
          boxShadow: `0 10px 28px rgba(0, 0, 0, 0.5)`,
          whiteSpace: 'nowrap',
        }}
      >
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 0.3,
            color: COLORS.textPrimary,
            lineHeight: 1.15,
          }}
        >
          {label}
        </div>
        {sublabel ? (
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 16,
              fontWeight: 600,
              color: accentColor,
              marginTop: 2,
            }}
          >
            {sublabel}
          </div>
        ) : null}
      </div>

      {/* Pulsing beacon dot */}
      <div
        style={{
          position: 'relative',
          width: 22,
          height: 22,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span
          style={{
            position: 'absolute',
            width: 22,
            height: 22,
            borderRadius: '50%',
            border: `2.5px solid ${accentColor}`,
            transform: `scale(${ringScale})`,
            opacity: ringOpacity,
          }}
        />
        <span
          style={{
            width: 14,
            height: 14,
            borderRadius: '50%',
            backgroundColor: accentColor,
            boxShadow: `0 0 12px ${accentColor}`,
          }}
        />
      </div>
    </div>
  );
};
