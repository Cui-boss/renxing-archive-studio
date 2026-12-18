import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BlazingText } from '../../components/CinemaVfx';
import { MetroArchitectureCanvas } from '../components/MetroArchitectureCanvas';

/**
 * Scene 7 (global frames 1750..1934, local 0..184, 58.33s - 64.47s):
 * SOBER BOUNDARY — Ultra-Clean Editorial Split (ZERO heavy card boxes, ZERO bottom subtitle!):
 *  - Left muted slate side gracefully dims once right golden side ignites:
 *      × 蛮横硬挤 / 无视他人的自我中心
 *  - Center razor-thin glowing golden architectural axis
 *  - Right radiant molten-gold side takes full spotlight at 60.4s (local f62):
 *      ✓ 笃定入场 / 目标清晰 · 不卑不亢
 */
export const Ep04Scene7Boundary: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 1750 + local;
  const { fps } = useVideoConfig();

  const leftP = spring({ frame: Math.max(0, local - 4), fps, config: { damping: 16, stiffness: 120 } });
  const rightStart = 62; // global f1812 = 60.40s accent!
  const rightP = spring({
    frame: Math.max(0, local - rightStart),
    fps,
    config: { damping: 15, stiffness: 130 },
  });
  const axisH = interpolate(local, [10, 48], [0, 560], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const leftDim =
    local >= rightStart
      ? interpolate(local, [rightStart, rightStart + 24], [1, 0.4], { extrapolateRight: 'clamp' })
      : 1;

  return (
    <AbsoluteFill style={{ backgroundColor: '#020305', overflow: 'hidden' }}>
      <MetroArchitectureCanvas
        frame={globalFrame}
        warmth={interpolate(local, [rightStart - 10, rightStart + 35], [0.14, 0.88], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })}
        floorY={null}
        ceilingStrips={false}
        moteCount={34}
        brushedSheen={0.34}
      />

      {/* Slender Center Golden Architectural Divider */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 540 - axisH / 2,
          width: 2,
          height: axisH,
          transform: 'translateX(-50%)',
          background:
            'linear-gradient(180deg, transparent 0%, #f4c864 24%, #fff6da 50%, #f4c864 76%, transparent 100%)',
          boxShadow: '0 0 24px rgba(244,200,100,0.65)',
        }}
      />

      {/* Left Muted Open-Space Column: × 蛮横硬挤 */}
      <div
        style={{
          position: 'absolute',
          left: 110,
          width: 780,
          top: 0,
          bottom: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          opacity: leftP * leftDim,
          transform: `translateX(${(1 - leftP) * -28}px)`,
        }}
      >
        <div
          style={{
            width: 82,
            height: 82,
            borderRadius: 999,
            border: '2px solid rgba(255, 108, 120, 0.58)',
            background: 'rgba(255, 82, 96, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-sans)',
            fontSize: 44,
            fontWeight: 700,
            color: '#ff7a86',
            marginBottom: 38,
          }}
        >
          ×
        </div>
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 900,
            fontSize: 82,
            letterSpacing: '0.12em',
            color: '#c6d4e2',
            marginBottom: 28,
          }}
        >
          蛮横硬挤
        </div>
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 700,
            fontSize: 46,
            letterSpacing: '0.08em',
            color: '#8da2b8',
          }}
        >
          无视他人的自我中心
        </div>
      </div>

      {/* Right Radiant Open-Space Column: ✓ 笃定入场 */}
      {local >= rightStart && (
        <div
          style={{
            position: 'absolute',
            right: 110,
            width: 780,
            top: 0,
            bottom: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            opacity: rightP,
            transform: `translateX(${(1 - rightP) * 28}px) scale(${0.95 + 0.05 * rightP})`,
          }}
        >
          <div
            style={{
              width: 82,
              height: 82,
              borderRadius: 999,
              border: '2.4px solid rgba(255, 214, 114, 0.88)',
              background: 'rgba(255, 204, 88, 0.14)',
              boxShadow: '0 0 36px rgba(255,196,72,0.32)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-sans)',
              fontSize: 44,
              fontWeight: 700,
              color: '#ffdd82',
              marginBottom: 38,
            }}
          >
            ✓
          </div>
          <BlazingText text="笃定入场" fontSize={88} tone="gold" style={{ marginBottom: 28 }} />
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: 48,
              letterSpacing: '0.1em',
              color: '#fff6e4',
              textShadow: '0 4px 20px rgba(0,0,0,0.9)',
            }}
          >
            目标清晰 · 不卑不亢
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
