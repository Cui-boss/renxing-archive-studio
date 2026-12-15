import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MoonWindowScene } from '../components/AtmospherePrimitives';
import { beatPulse } from '../timeline';

/**
 * Scene 4 (global frames 815 - 1043, 27.15s - 34.77s):
 * Core Law Reveal — 《富兰克林效应》
 *  - 0..60f   (27.15s-29.15s): Calm front window silhouette ("这叫富兰克林效应：")
 *  - 61..115f (29.18s-31.00s): Cold gray bubble "一味讨好付出" shrinks away & fades
 *  - 116..152f (31.02s-32.22s): Bold bubble "请他帮个小忙" with crimson wavy underline
 *  - 153..228f (32.25s-34.77s): Window bursts AMBER GOLD + warm reply cards spiral out!
 */
export const Scene4LawReveal: React.FC = () => {
  const local = useCurrentFrame(); // 0 = global 815
  const globalFrame = 815 + local;
  const { fps } = useVideoConfig();
  const pulse = beatPulse(globalFrame);

  // Burst to warm gold at local 153 (global 968 = 32.25s heavy accent!)
  const warmth = interpolate(local, [152, 162], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Bubble 1: "一味讨好付出" appears at f61, shrinks & vanishes by f114
  const b1In = spring({ frame: Math.max(0, local - 61), fps, config: { damping: 16, stiffness: 130 } });
  const b1Shrink = interpolate(local, [90, 114], [1, 0.2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const b1Opacity = interpolate(local, [61, 68, 98, 114], [0, 1, 0.8, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Bubble 2: "请他帮个小忙" enters at f116, explodes at f153
  const b2In = spring({ frame: Math.max(0, local - 116), fps, config: { damping: 14, stiffness: 150 } });
  const b2WaveWidth = interpolate(local, [126, 146], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const b2Out = interpolate(local, [152, 158], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const burstT = Math.max(0, local - 153);

  return (
    <AbsoluteFill>
      <MoonWindowScene
        frame={globalFrame}
        mode="front"
        warmth={warmth}
        zoom={1.0 + interpolate(local, [0, 228], [0, 0.04]) + pulse * 0.01}
        beatBoost={pulse}
      />

      {/* Bubble 1: Cold "一味讨好付出" shrinking into oblivion */}
      {local >= 60 && local <= 116 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 410,
            transform: `translate(-50%, -50%) scale(${b1In * b1Shrink})`,
            opacity: b1Opacity,
            padding: '18px 42px',
            borderRadius: 16,
            background: 'rgba(18, 25, 38, 0.88)',
            border: '1.5px solid rgba(154, 186, 224, 0.42)',
            boxShadow: '0 16px 40px rgba(0,0,0,0.65)',
            fontFamily: 'var(--font-sans)',
            fontSize: 34,
            fontWeight: 500,
            color: '#c9d7e8',
            letterSpacing: '0.06em',
          }}
        >
          一味讨好付出
        </div>
      )}

      {/* Bubble 2: "请他帮个小忙" with animated crimson wavy underline */}
      {local >= 116 && local <= 160 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 410,
            transform: `translate(-50%, -50%) scale(${0.8 + 0.2 * b2In})`,
            opacity: Math.min(b2In, b2Out),
            padding: '20px 48px',
            borderRadius: 18,
            background: 'rgba(20, 24, 34, 0.94)',
            border: '1.8px solid rgba(255, 198, 102, 0.65)',
            boxShadow: '0 0 42px rgba(255, 178, 72, 0.28), 0 18px 45px rgba(0,0,0,0.75)',
            fontFamily: 'var(--font-sans)',
            fontSize: 38,
            fontWeight: 700,
            color: '#fff6e4',
            letterSpacing: '0.08em',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <span>请他</span>
          <span style={{ position: 'relative', color: '#ff6670', marginLeft: 4 }}>
            帮个小忙
            {/* Iconic Ep4 red wavy underline */}
            <svg
              width="160"
              height="12"
              viewBox="0 0 160 12"
              style={{
                position: 'absolute',
                left: 0,
                bottom: -6,
                width: `${b2WaveWidth}%`,
                overflow: 'hidden',
              }}
            >
              <path
                d="M 0 6 Q 8 1 16 6 T 32 6 T 48 6 T 64 6 T 80 6 T 96 6 T 112 6 T 128 6 T 144 6 T 160 6"
                fill="none"
                stroke="#ff4b57"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </div>
      )}

      {/* Radial Golden Response Burst at f153 (32.25s) */}
      {burstT > 0 && (
        <>
          <AbsoluteFill
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(255,212,112,0.55), transparent 62%)',
              opacity: interpolate(burstT, [0, 5, 22], [0.4, 0.85, 0], {
                extrapolateRight: 'clamp',
              }),
            }}
          />
          {Array.from({ length: 18 }).map((_, i) => {
            const angle = (i / 18) * Math.PI * 2 + 0.22;
            const speed = 13 + (i % 4) * 5;
            const dist = 70 + burstT * speed;
            const x = 960 + Math.cos(angle) * dist * 1.35;
            const y = 390 + Math.sin(angle) * dist * 0.78;
            const scale = 0.55 + Math.min(1, burstT / 22) * (0.55 + (i % 3) * 0.25);
            const alpha = interpolate(burstT, [0, 6, 48, 70], [0, 0.88, 0.7, 0], {
              extrapolateRight: 'clamp',
            });
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: x,
                  top: y,
                  width: 96 + (i % 3) * 32,
                  height: 36,
                  borderRadius: 10,
                  transform: `translate(-50%, -50%) scale(${scale})`,
                  opacity: alpha,
                  background: 'rgba(38, 28, 14, 0.82)',
                  border: '1.2px solid rgba(255, 204, 102, 0.55)',
                  boxShadow: '0 0 18px rgba(255, 192, 74, 0.28)',
                  filter: i % 3 === 0 ? 'blur(2.5px)' : undefined,
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 12px',
                  gap: 6,
                }}
              >
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#f7c259' }} />
                <div
                  style={{
                    flex: 1,
                    height: 5,
                    borderRadius: 3,
                    background: 'rgba(255, 224, 158, 0.5)',
                  }}
                />
              </div>
            );
          })}
        </>
      )}
    </AbsoluteFill>
  );
};
