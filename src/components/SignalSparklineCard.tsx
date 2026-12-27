import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS } from '../theme';

const SPARKLINE_POINTS = [
  42, 40, 38, 44, 41, 39, 43, 62, 78, 86, 98, 124, 148, 132, 118, 92, 68, 52,
  46, 44, 41,
] as const;

export interface SignalSparklineCardProps {
  staticMode?: boolean;
}

export const SignalSparklineCard: React.FC<SignalSparklineCardProps> = ({
  staticMode = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stateIndex = staticMode ? 1 : frame < 68 ? 0 : frame < 138 ? 1 : 2;
  const states = [
    {
      label: 'GOOD',
      sublabel: 'Sinyal lancar',
      bars: 3,
      color: COLORS.teal,
      actual: '4.4 Mbps',
      target: '4.5 Mbps',
    },
    {
      label: 'WEAK',
      sublabel: 'Mulai turun — pantau',
      bars: 2,
      color: COLORS.amber,
      actual: '2.9 Mbps',
      target: '4.5 Mbps',
    },
    {
      label: 'POOR',
      sublabel: 'Turunkan bitrate dulu',
      bars: 1,
      color: '#f87171',
      actual: '1.8 Mbps',
      target: '3.0 Mbps',
    },
  ] as const;

  const current = states[stateIndex];

  const drawProgress = staticMode
    ? 1
    : interpolate(frame, [0, 165], [0.18, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });

  const width = 840;
  const height = 220;
  const stepX = width / (SPARKLINE_POINTS.length - 1);
  const visibleCount = Math.max(2, Math.round(SPARKLINE_POINTS.length * drawProgress));
  const points = SPARKLINE_POINTS.slice(0, visibleCount)
    .map((y, idx) => `${Math.round(idx * stepX)},${y}`)
    .join(' ');

  const areaPoints = `0,${height} ${points} ${Math.round((visibleCount - 1) * stepX)},${height}`;

  const pillSpring = staticMode
    ? 1
    : spring({
        frame: Math.max(0, frame - 26),
        fps,
        config: { damping: 14, stiffness: 120 },
      });

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 22,
      }}
    >
      {/* Signal status & 60s sparkline card */}
      <div
        style={{
          backgroundColor: COLORS.card,
          border: `2px solid ${current.color}`,
          borderRadius: 26,
          padding: '28px 30px',
          boxShadow: '0 22px 60px rgba(0, 0, 0, 0.5)',
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          {/* 3-bar signal meter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 42 }}>
              {[18, 30, 42].map((barHeight, i) => (
                <div
                  key={barHeight}
                  style={{
                    width: 12,
                    height: barHeight,
                    borderRadius: 4,
                    backgroundColor: i < current.bars ? current.color : COLORS.bgDeep,
                    border: `1px solid ${i < current.bars ? current.color : COLORS.border}`,
                    boxShadow: i < current.bars ? `0 0 10px ${current.color}` : 'none',
                  }}
                />
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 28,
                  fontWeight: 900,
                  color: current.color,
                  lineHeight: 1.05,
                }}
              >
                {current.label}
              </span>
              <span
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 20,
                  fontWeight: 600,
                  color: COLORS.textSecondary,
                }}
              >
                {current.sublabel}
              </span>
            </div>
          </div>

          {/* 60s window badge */}
          <div
            style={{
              padding: '8px 16px',
              borderRadius: 999,
              backgroundColor: COLORS.bgDeep,
              border: `1px solid ${COLORS.border}`,
              fontFamily: FONTS.mono,
              fontSize: 17,
              fontWeight: 700,
              color: COLORS.sky,
            }}
          >
            GRAFIK 60 DTK
          </div>
        </div>

        {/* SVG Sparkline */}
        <div
          style={{
            width: '100%',
            backgroundColor: COLORS.bgDeep,
            borderRadius: 18,
            border: `1px solid ${COLORS.border}`,
            padding: '18px 18px 12px',
            boxSizing: 'border-box',
          }}
        >
          <svg
            viewBox={`0 0 ${width} ${height}`}
            style={{ width: '100%', height: 190, display: 'block' }}
          >
            {/* Reference grid lines */}
            {[55, 110, 165].map((y) => (
              <line
                key={y}
                x1={0}
                y1={y}
                x2={width}
                y2={y}
                stroke="rgba(148, 163, 184, 0.16)"
                strokeWidth={2}
                strokeDasharray="8 8"
              />
            ))}

            <polygon points={areaPoints} fill={`${current.color}22`} />
            <polyline
              fill="none"
              stroke={current.color}
              strokeWidth={6}
              strokeLinecap="round"
              strokeLinejoin="round"
              points={points}
            />
          </svg>
        </div>

        {/* Actual vs Target bitrate badges */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 16,
          }}
        >
          <div
            style={{
              backgroundColor: COLORS.bgDeep,
              border: `1.5px solid ${COLORS.border}`,
              borderRadius: 18,
              padding: '16px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 700,
                color: COLORS.textMuted,
              }}
            >
              BITRATE AKTUAL
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 32,
                fontWeight: 900,
                color: current.color,
              }}
            >
              {current.actual}
            </span>
          </div>

          <div
            style={{
              backgroundColor: COLORS.bgDeep,
              border: `1.5px solid ${COLORS.border}`,
              borderRadius: 18,
              padding: '16px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 700,
                color: COLORS.textMuted,
              }}
            >
              TARGET
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 32,
                fontWeight: 900,
                color: COLORS.textPrimary,
              }}
            >
              {current.target}
            </span>
          </div>
        </div>
      </div>

      {/* Live bitrate adjust callout pill */}
      <div
        style={{
          backgroundColor: COLORS.cardElevated,
          border: `1.5px solid ${COLORS.sky}`,
          borderRadius: 20,
          padding: '20px 26px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          opacity: pillSpring,
          transform: `translateY(${interpolate(pillSpring, [0, 1], [18, 0])}px)`,
        }}
      >
        <span
          style={{
            fontFamily: FONTS.sans,
            fontSize: 27,
            fontWeight: 800,
            color: COLORS.textPrimary,
          }}
        >
          Apply &amp; Restart bitrate saat jalan
        </span>
        <span
          style={{
            padding: '8px 16px',
            borderRadius: 999,
            backgroundColor: COLORS.skySoft,
            border: `1px solid ${COLORS.sky}`,
            fontFamily: FONTS.mono,
            fontSize: 16,
            fontWeight: 800,
            color: COLORS.sky,
            whiteSpace: 'nowrap',
          }}
        >
          TANPA STOP LIVE
        </span>
      </div>
    </div>
  );
};
