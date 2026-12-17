import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AbyssalWaterCanvas } from '../components/AbyssalWaterCanvas';

/**
 * Scene 8 (global frames 1847..1945, local 0..98, 61.55s - 64.83s):
 * Sober Intellectual Boundary — Clean Architectural Dual Contrast (ZERO loud laser slashes):
 *  - Left muted cold-slate panel:  "半途而废" — 一点困难就逃避
 *  - Center vertical luminous golden hairline dividing illusion from wisdom
 *  - Right luminous dark-gold panel: "顶级清醒" — 看清方向错了仍果断撤离
 */
export const Ep03Scene8Boundary: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 1847 + local;
  const { fps } = useVideoConfig();

  const leftP = spring({ frame: local, fps, config: { damping: 16, stiffness: 130 } });
  const rightP = spring({
    frame: Math.max(0, local - 28),
    fps,
    config: { damping: 15, stiffness: 135 },
  });
  const dividerH = interpolate(local, [12, 42], [0, 540], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#020408', overflow: 'hidden' }}>
      <AbyssalWaterCanvas
        frame={globalFrame}
        warmth={interpolate(local, [0, 55], [0.22, 0.72], { extrapolateRight: 'clamp' })}
        surfaceY={null}
        underwaterRays={0.32}
        bubbleCount={36}
        bubbleSpeed={0.5}
        bubbleOpacity={0.26}
      />

      {/* Slender Vertical Golden Light Axis separating Left vs Right */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 495 - dividerH / 2,
          width: 2,
          height: dividerH,
          transform: 'translateX(-50%)',
          background:
            'linear-gradient(180deg, transparent 0%, #f6ca6c 25%, #fff5d6 50%, #f6ca6c 75%, transparent 100%)',
          boxShadow: '0 0 24px rgba(246, 202, 108, 0.65)',
        }}
      />

      {/* Left Muted Panel: 半途而废 */}
      <div
        style={{
          position: 'absolute',
          left: 155,
          top: 235,
          width: 715,
          height: 520,
          borderRadius: 20,
          background: 'linear-gradient(160deg, rgba(16, 22, 32, 0.88) 0%, rgba(8, 11, 16, 0.94) 100%)',
          border: '1.8px solid rgba(140, 174, 212, 0.36)',
          boxShadow: '0 26px 64px rgba(0,0,0,0.85)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '44px 48px',
          textAlign: 'center',
          opacity: leftP * (local >= 28 ? 0.62 : 1),
          transform: `translateX(${(1 - leftP) * -36}px)`,
        }}
      >
        <div
          style={{
            width: 76,
            height: 76,
            borderRadius: 999,
            border: '2px solid rgba(255, 112, 124, 0.62)',
            background: 'rgba(255, 82, 96, 0.10)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-sans)',
            fontSize: 42,
            fontWeight: 700,
            color: '#ff7a86',
            marginBottom: 32,
          }}
        >
          ×
        </div>
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 900,
            fontSize: 72,
            letterSpacing: '0.1em',
            color: '#c4d2e0',
            marginBottom: 24,
          }}
        >
          半途而废
        </div>
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 700,
            fontSize: 44,
            lineHeight: 1.45,
            color: '#93a6bc',
            letterSpacing: '0.06em',
          }}
        >
          遇到一点困难就逃避
        </div>
      </div>

      {/* Right Radiant Dark-Gold Panel: 顶级清醒 */}
      <div
        style={{
          position: 'absolute',
          right: 155,
          top: 235,
          width: 715,
          height: 520,
          borderRadius: 20,
          background: 'linear-gradient(160deg, rgba(46, 32, 12, 0.92) 0%, rgba(14, 10, 6, 0.96) 100%)',
          border: '2.4px solid rgba(248, 204, 104, 0.78)',
          boxShadow:
            '0 28px 72px rgba(0,0,0,0.88), 0 0 65px rgba(246, 190, 70, 0.24), inset 0 0 42px rgba(255,212,112,0.10)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '44px 48px',
          textAlign: 'center',
          opacity: rightP,
          transform: `translateX(${(1 - rightP) * 36}px) scale(${0.95 + 0.05 * rightP})`,
        }}
      >
        <div
          style={{
            width: 76,
            height: 76,
            borderRadius: 999,
            border: '2.2px solid rgba(255, 214, 114, 0.85)',
            background: 'rgba(255, 204, 88, 0.16)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-sans)',
            fontSize: 42,
            fontWeight: 700,
            color: '#ffd978',
            marginBottom: 32,
          }}
        >
          ✓
        </div>
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 900,
            fontSize: 76,
            letterSpacing: '0.1em',
            color: '#ffe296',
            textShadow: '0 0 28px rgba(255,198,82,0.45)',
            marginBottom: 24,
          }}
        >
          顶级清醒
        </div>
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 700,
            fontSize: 44,
            lineHeight: 1.45,
            color: '#fff6e4',
            letterSpacing: '0.06em',
          }}
        >
          看清方向错了仍果断撤离
        </div>
      </div>
    </AbsoluteFill>
  );
};
