import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COLORS, FONTS, SAFE_ZONE } from '../theme';

export interface SafeFrameProps {
  children: React.ReactNode;
  showGuides?: boolean;
  backgroundColor?: string;
}

export const SafeFrame: React.FC<SafeFrameProps> = ({
  children,
  showGuides = false,
  backgroundColor = COLORS.bg,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        fontFamily: FONTS.sans,
        color: COLORS.textPrimary,
        overflow: 'hidden',
      }}
    >
      {/* Subtle broadcast grid ambience */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 15%, rgba(45, 212, 191, 0.08), transparent 45%),
            radial-gradient(circle at 82% 78%, rgba(56, 189, 248, 0.08), transparent 48%),
            linear-gradient(rgba(148, 163, 184, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 100% 100%, 72px 72px, 72px 72px',
          pointerEvents: 'none',
        }}
      />

      {/* Global BETA TEST flag */}
      <div
        style={{
          position: 'absolute',
          top: 82,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          padding: '6px 18px',
          borderRadius: 999,
          backgroundColor: 'rgba(251, 191, 36, 0.16)',
          border: `1.5px solid ${COLORS.amber}`,
          boxShadow: '0 6px 20px rgba(0, 0, 0, 0.35)',
          fontFamily: FONTS.mono,
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: 1.6,
          color: COLORS.amber,
          textTransform: 'uppercase',
          pointerEvents: 'none',
          zIndex: 20,
          whiteSpace: 'nowrap',
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: COLORS.amber,
            boxShadow: `0 0 8px ${COLORS.amber}`,
          }}
        />
        BETA TEST
      </div>

      {/* TikTok Safe Zone container */}
      <AbsoluteFill
        style={{
          paddingTop: SAFE_ZONE.top,
          paddingBottom: SAFE_ZONE.bottom,
          paddingLeft: SAFE_ZONE.horizontal,
          paddingRight: SAFE_ZONE.horizontal,
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
        }}
      >
        {children}
      </AbsoluteFill>

      {showGuides ? (
        <AbsoluteFill
          style={{
            pointerEvents: 'none',
            borderTop: `${SAFE_ZONE.top}px solid rgba(251, 191, 36, 0.12)`,
            borderBottom: `${SAFE_ZONE.bottom}px solid rgba(251, 191, 36, 0.12)`,
            borderLeft: `${SAFE_ZONE.horizontal}px solid rgba(56, 189, 248, 0.08)`,
            borderRight: `${SAFE_ZONE.horizontal}px solid rgba(56, 189, 248, 0.08)`,
            boxSizing: 'border-box',
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
