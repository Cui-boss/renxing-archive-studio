import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BlazingText,
  cameraShake,
  GoldenCosmosCanvas,
  ImpactFlash,
  LightningBolt,
} from '../../components/CinemaVfx';
import { easeOutCubic } from '../../timeline';

/**
 * Scene 8 (global frames 1847..1945, local 0..98, 61.55s - 64.83s):
 * High-Octane Boundary Laser Slash!
 * Giant crimson hazard card ("公共外放 · 摆烂没底线 · 影响他人") gets cleaved & blasted
 * off-screen at local 39 (62.85s) by a blazing golden diagonal energy slash + 120 sparks!
 */
export const Ep02Scene8Boundary: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 1847 + local;
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame: local, fps, config: { damping: 14, stiffness: 165 } });
  const hitFrame = 39;
  const hitT = Math.max(0, local - hitFrame);
  const flyP = easeOutCubic(hitT / 20);

  const slashProg = interpolate(local, [hitFrame - 3, hitFrame + 4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const slashFade = interpolate(local, [hitFrame + 6, hitFrame + 16], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const safeIn = spring({
    frame: Math.max(0, local - 58),
    fps,
    config: { damping: 13, stiffness: 165 },
  });

  const shake = cameraShake(local, [
    { at: 0, power: 8, decay: 0.26 },
    { at: hitFrame, power: 20, decay: 0.2 },
    { at: 58, power: 9, decay: 0.26 },
  ]);

  const cardOpacity = interpolate(hitT, [14, 22], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#020203', overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          transform: `translate(${shake.x}px, ${shake.y}px) scale(${1 + shake.zoom}) rotate(${shake.rot}deg)`,
        }}
      >
        <GoldenCosmosCanvas
          frame={globalFrame}
          warmth={local >= hitFrame ? 0.95 : 0.1}
          horizonY={680}
          beams={[
            {
              x: 960,
              topX: 960,
              topW: 210,
              botW: 440,
              floorY: 800,
              color: local >= hitFrame ? 'gold' : 'crimson',
              intensity: 1.25,
            },
          ]}
          sparkBurst={
            local >= hitFrame
              ? { x: 960, y: 430, age: local - hitFrame, color: 'gold', count: 125 }
              : undefined
          }
          emberDensity={240}
        />

        {/* Giant Crimson Hazard Slab Cleaved & Blasted Apart on Impact! */}
        {cardOpacity > 0.01 && (
          <div
            style={{
              position: 'absolute',
              left: 960 + flyP * 1120,
              top: 430 - flyP * 420,
              width: 1120,
              padding: '44px 52px',
              borderRadius: 24,
              transform: `translate(-50%, -50%) scale(${0.84 + 0.16 * cardIn}) rotate(${flyP * 42}deg)`,
              opacity: cardIn * cardOpacity,
              background: 'linear-gradient(155deg, rgba(68,12,18,0.95), rgba(28,6,10,0.97))',
              border: '3px solid #ff5260',
              boxShadow:
                '0 0 90px rgba(255, 56, 74, 0.62), inset 0 0 46px rgba(255, 62, 78, 0.24)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 22,
            }}
          >
            <BlazingText text="！ ！ ！" fontSize={78} tone="crimson" />
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 900,
                fontSize: 52,
                letterSpacing: '0.06em',
                color: '#fff0f2',
                whiteSpace: 'nowrap',
              }}
            >
              公共外放 · 摆烂没底线 · 影响他人
            </div>
            <div
              style={{
                padding: '8px 28px',
                borderRadius: 14,
                background: 'rgba(255, 76, 92, 0.25)',
                border: '1.5px solid rgba(255, 118, 128, 0.55)',
                color: '#ff9ea6',
                fontFamily: 'var(--font-sans)',
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              这叫真社死
            </div>
          </div>
        )}

        {/* Blazing Diagonal Golden Energy Slash Across Screen at local 39! */}
        {slashProg > 0.01 && slashFade > 0.01 && (
          <svg
            width="1920"
            height="1080"
            viewBox="0 0 1920 1080"
            style={{ position: 'absolute', inset: 0, opacity: slashFade }}
          >
            <LightningBolt
              x1={320}
              y1={760}
              x2={1600}
              y2={140}
              progress={slashProg}
              frame={globalFrame}
              color="gold"
              jaggedness={22}
              segments={14}
              thickness={10}
              seed={88}
            />
          </svg>
        )}

        {/* Radiant Molten-Gold Safe Boundary Banner after Cleaving the Hazard! */}
        {local >= 58 && (
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 455,
              transform: `translate(-50%, -50%) scale(${0.76 + 0.24 * safeIn})`,
              opacity: safeIn,
              padding: '28px 64px',
              borderRadius: 22,
              background: 'linear-gradient(135deg, rgba(64,42,10,0.92), rgba(24,16,5,0.96))',
              border: '2.5px solid #ffd570',
              boxShadow: '0 0 72px rgba(255, 198, 78, 0.52), 0 22px 48px rgba(0,0,0,0.85)',
            }}
          >
            <BlazingText text="守住边界 · 放心做自己" fontSize={68} tone="gold" />
          </div>
        )}

        <ImpactFlash frame={local} at={hitFrame} color="rgba(255,222,126,0.9)" peakOpacity={0.9} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
