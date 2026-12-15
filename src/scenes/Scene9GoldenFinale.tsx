import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { DustParticles, MoonWindowScene } from '../components/AtmospherePrimitives';
import { beatPulse } from '../timeline';

/**
 * Scene 9 (global frames 1946 - 2070, 64.85s - 69.00s):
 * Grand Warm Amber Moonlight Finale!
 * Side silhouette bathed in golden light + blurred warm chat echoes + embossed Songti closing aphorism.
 */
export const Scene9GoldenFinale: React.FC = () => {
  const local = useCurrentFrame(); // 0 = global 1946
  const globalFrame = 1946 + local;
  const { fps } = useVideoConfig();
  const pulse = beatPulse(globalFrame);

  const l1 = spring({ frame: local, fps, config: { damping: 16, stiffness: 115 } });
  const l2 = spring({
    frame: Math.max(0, local - 18),
    fps,
    config: { damping: 16, stiffness: 115 },
  });

  return (
    <AbsoluteFill>
      <MoonWindowScene
        frame={globalFrame}
        mode="side"
        warmth={1}
        zoom={interpolate(local, [0, 124], [1.0, 1.035]) + pulse * 0.008}
        beatBoost={pulse}
        phoneGlow={1}
      />

      {/* Serene floating background warm message pill silhouettes */}
      {Array.from({ length: 14 }).map((_, i) => {
        const bx = 920 + ((i * 211) % 860);
        const by = 180 + ((i * 139) % 640) - local * (0.2 + (i % 3) * 0.12);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: bx,
              top: by,
              width: 96 + (i % 3) * 38,
              height: 30,
              borderRadius: 10,
              background: 'rgba(255, 200, 96, 0.08)',
              border: '1px solid rgba(255, 206, 114, 0.18)',
              opacity: interpolate(local, [0, 24], [0, 0.72], { extrapolateRight: 'clamp' }),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
            }}
          >
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'rgba(255,214,132,0.5)' }} />
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'rgba(255,214,132,0.5)' }} />
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'rgba(255,214,132,0.5)' }} />
          </div>
        );
      })}

      <DustParticles frame={globalFrame} count={68} color="#ffd67c" opacity={0.62} speed={0.55} />

      {/* Monumental Golden Closing Aphorism on Right */}
      <div
        style={{
          position: 'absolute',
          left: 880,
          right: 110,
          top: 330,
          display: 'flex',
          flexDirection: 'column',
          gap: 32,
          fontFamily: 'var(--font-serif)',
          fontWeight: 900,
        }}
      >
        <div
          style={{
            fontSize: 94,
            letterSpacing: '0.1em',
            color: '#f9c257',
            opacity: l1,
            transform: `translateY(${(1 - l1) * 26}px)`,
            textShadow:
              '0 0 48px rgba(255, 186, 62, 0.65), 0 5px 18px rgba(0,0,0,0.92)',
          }}
        >
          破冰别硬讨好
        </div>

        <div
          style={{
            fontSize: 54,
            fontWeight: 700,
            letterSpacing: '0.09em',
            color: '#fff3d6',
            opacity: l2,
            transform: `translateY(${(1 - l2) * 22}px)`,
            textShadow:
              '0 0 32px rgba(255, 198, 92, 0.45), 0 4px 16px rgba(0,0,0,0.92)',
            whiteSpace: 'pre',
          }}
        >
          请他帮个小忙   关系自己升温
        </div>

        {/* Minimal golden signature rule */}
        <div
          style={{
            width: interpolate(local, [24, 58], [0, 320], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            height: 2,
            marginTop: 12,
            background:
              'linear-gradient(90deg, #f8c156 0%, rgba(248,193,86,0.25) 75%, transparent 100%)',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
