import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { DustParticles, MoonWindowScene } from '../components/AtmospherePrimitives';
import { easeOutCubic } from '../timeline';

/**
 * Scene 8 (global frames 1847 - 1945, 61.55s - 64.83s):
 * Iconic Ep4 Boundary Warning Joke!
 *  - 0..38f: Red danger card "！！！借钱 · 扛大锅 · 提无理要求" erupts with sparks in front of window
 *  - 39..64f (62.85s bonk!): Silhouette bat swings in from bottom-left & knocks the red card spinning off-screen!
 *  - 65..98f: Calm returns with gentle small golden pill: "顺手小忙 · 及时致谢"
 */
export const Scene8Boundary: React.FC = () => {
  const local = useCurrentFrame(); // 0 = global 1847
  const globalFrame = 1847 + local;
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame: local, fps, config: { damping: 14, stiffness: 160 } });
  const hitFrame = 39; // global 1886 = 62.85s bonk SFX!
  const hitT = Math.max(0, local - hitFrame);
  const flyProgress = easeOutCubic(hitT / 22);

  // Red card flies spinning toward top-right after hit!
  const cardX = 960 + flyProgress * 1080;
  const cardY = 395 - flyProgress * 440;
  const cardRot = flyProgress * 38;
  const cardOpacity = interpolate(hitT, [16, 25], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Bat swing from bottom-left (f32 -> f40 -> f55)
  const batSwing = interpolate(local, [32, 39, 52, 64], [-68, 12, -8, -4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const batOpacity = interpolate(local, [30, 35, 92, 98], [0, 1, 1, 0.85], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Impact star burst at f39..f50
  const burstOpacity = interpolate(local, [38, 40, 52], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Gentle safe small favor bubble appears at f64
  const safeIn = spring({
    frame: Math.max(0, local - 64),
    fps,
    config: { damping: 14, stiffness: 145 },
  });

  return (
    <AbsoluteFill>
      <MoonWindowScene frame={globalFrame} mode="front" warmth={0} />

      {/* Crimson ambient hazard glow before knock-away */}
      {local < 44 && (
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(circle at 50% 40%, rgba(255,58,68,0.34) 0%, transparent 62%)',
            opacity: interpolate(local, [0, 8, 38, 44], [0, 1, 1, 0], {
              extrapolateRight: 'clamp',
            }),
          }}
        />
      )}

      {/* Flying red hazard embers */}
      {local < 48 && (
        <DustParticles
          frame={globalFrame}
          count={62}
          color="#ff6248"
          opacity={interpolate(local, [38, 48], [0.78, 0], { extrapolateRight: 'clamp' })}
          speed={2.4}
          bounds={{ x0: 540, x1: 1380, y0: 140, y1: 660 }}
        />
      )}

      {/* Menacing Red Danger Box */}
      {cardOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: cardX,
            top: cardY,
            width: 720,
            padding: '38px 44px',
            borderRadius: 24,
            transform: `translate(-50%, -50%) scale(${0.8 + 0.2 * cardIn}) rotate(${cardRot}deg)`,
            opacity: cardIn * cardOpacity,
            background: 'linear-gradient(155deg, rgba(58,12,18,0.95), rgba(28,8,12,0.97))',
            border: '2.5px solid #ff505c',
            boxShadow:
              '0 0 72px rgba(255, 58, 72, 0.55), inset 0 0 40px rgba(255, 58, 72, 0.2)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 72,
              letterSpacing: '0.32em',
              color: '#ff6670',
              textShadow: '0 0 28px rgba(255,72,86,0.75)',
            }}
          >
            ！ ！ ！
          </div>
          <div
            style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 700,
              fontSize: 34,
              letterSpacing: '0.06em',
              color: '#ffe8ea',
            }}
          >
            借钱 · 扛大锅 · 提无理要求
          </div>
          <div
            style={{
              padding: '6px 20px',
              borderRadius: 14,
              background: 'rgba(255, 80, 92, 0.22)',
              color: '#ff969e',
              fontFamily: 'var(--font-sans)',
              fontSize: 20,
              fontWeight: 500,
            }}
          >
            拒绝拉黑
          </div>
        </div>
      )}

      {/* Comic Impact Spark Starburst */}
      {burstOpacity > 0.01 && (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: burstOpacity }}
        >
          <g transform={`translate(620, 490) scale(${0.6 + (local - 38) * 0.12})`}>
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i / 12) * Math.PI * 2;
              return (
                <line
                  key={i}
                  x1={Math.cos(a) * 28}
                  y1={Math.sin(a) * 28}
                  x2={Math.cos(a) * (95 + (i % 2) * 35)}
                  y2={Math.sin(a) * (95 + (i % 2) * 35)}
                  stroke="#ffe28a"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        </svg>
      )}

      {/* Sleek Silhouette Bat / Paddle on Bottom-Left */}
      {batOpacity > 0.01 && (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: batOpacity }}
        >
          <g transform={`translate(450, 960) rotate(${batSwing})`}>
            <path
              d="M -34 120 L -42 -260 C -44 -325 -18 -360 12 -360 C 42 -360 66 -325 64 -260 L 54 120 Z"
              fill="#111520"
              stroke="#9ec7f0"
              strokeOpacity="0.45"
              strokeWidth="2.5"
            />
          </g>
        </svg>
      )}

      {/* Peaceful Tiny Safe Favor Bubble after Knocking Hazard Away */}
      {local >= 64 && (
        <div
          style={{
            position: 'absolute',
            left: 465,
            top: 525,
            transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * safeIn})`,
            opacity: safeIn,
            padding: '15px 28px',
            borderRadius: 16,
            background: 'linear-gradient(135deg, rgba(48,34,14,0.94), rgba(24,17,8,0.95))',
            border: '1.8px solid #f7c560',
            boxShadow: '0 0 36px rgba(247, 197, 96, 0.45), 0 14px 32px rgba(0,0,0,0.75)',
            fontFamily: 'var(--font-sans)',
            fontSize: 28,
            fontWeight: 700,
            color: '#fff4d8',
            letterSpacing: '0.06em',
            whiteSpace: 'nowrap',
          }}
        >
          顺手小忙 · 及时致谢
        </div>
      )}
    </AbsoluteFill>
  );
};
