import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BlazingText,
  cameraShake,
  GoldenCosmosCanvas,
  ImpactFlash,
  LightningBolt,
  SculptedProfileHead,
} from '../../components/CinemaVfx';
import { ep02BeatPulse } from '../timeline';

/**
 * Scene 9 (global frames 1946..2069, local 0..123, 64.85s - 69.00s) — BENCHMARK 00:42-00:45 FINALE!
 * Twin facing sculpted golden profile silhouettes flanking a towering molten-gold light pillar
 * & blazing golden pedestal over a sea of 2,000 glittering golden sand grains +
 * Monumental 112px crown aphorism "人生没有那么多观众" paired with crisp 66px bottom subtitle!
 */
export const Ep02Scene9Finale: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 1946 + local;
  const { fps } = useVideoConfig();
  const pulse = ep02BeatPulse(globalFrame);

  const l1 = spring({ frame: local, fps, config: { damping: 14, stiffness: 135 } });
  const shake = cameraShake(local, [{ at: 0, power: 13, decay: 0.24 }]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#020203', overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          transform: `translate(${shake.x}px, ${shake.y}px) scale(${interpolate(local, [0, 123], [1.0, 1.045]) + pulse * 0.012 + shake.zoom}) rotate(${shake.rot}deg)`,
        }}
      >
        <GoldenCosmosCanvas
          frame={globalFrame}
          warmth={1}
          horizonY={655}
          beams={[
            {
              x: 960,
              topX: 960,
              topW: 220,
              botW: 520,
              floorY: 810,
              color: 'gold',
              intensity: 1.5,
            },
          ]}
          horizonCrack={{ y: 810, color: 'gold', intensity: 0.92 }}
          sparkBurst={{ x: 960, y: 540, age: local, color: 'gold', count: 120 }}
          emberDensity={320}
        />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <linearGradient id="ep02-r9-ped" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffe49e" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#261706" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="ep02-r9-core" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#ffe588" />
              <stop offset="100%" stopColor="#eb961c" />
            </linearGradient>
            <filter id="ep02-r9-glow" x="-120%" y="-120%" width="340%" height="340%">
              <feGaussianBlur stdDeviation="24" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Towering Central Golden Energy Spire & Incandescent Pedestal */}
          <LightningBolt
            x1={960}
            y1={280}
            x2={960}
            y2={530}
            progress={1}
            frame={globalFrame}
            color="gold"
            jaggedness={20}
            segments={10}
            thickness={6}
            seed={99}
          />
          <rect x="892" y="695" width="136" height="115" rx="6" fill="url(#ep02-r9-ped)" />
          <g filter="url(#ep02-r9-glow)">
            <rect x="908" y="535" width="104" height="160" rx="10" fill="url(#ep02-r9-core)" />
          </g>

          {/* Left & Right Giant Facing Sculpted Golden Silhouettes (Benchmark 00:43 symmetry!) */}
          <SculptedProfileHead
            x={255}
            y={640}
            scale={1.42}
            facing="right"
            rimColor="#ffd062"
            rimIntensity={1.25}
            uid="s9-left"
          />
          <SculptedProfileHead
            x={1665}
            y={640}
            scale={1.42}
            facing="left"
            rimColor="#ffd062"
            rimIntensity={1.25}
            uid="s9-right"
          />
        </svg>

        {/* Monumental Top-Center Molten-Gold Closing Crown Headline */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 155,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
            opacity: l1,
            transform: `translateY(${(1 - l1) * 32}px) scale(${1.12 - 0.12 * l1})`,
          }}
        >
          <BlazingText text="人生没有那么多观众" fontSize={114} tone="gold" />
          <div
            style={{
              width: interpolate(local, [12, 48], [0, 520], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              height: 2.5,
              background:
                'linear-gradient(90deg, transparent, #ffd56e 25%, #fff6d4 50%, #ffd56e 75%, transparent)',
            }}
          />
        </div>

        <ImpactFlash frame={local} at={0} color="rgba(255,224,132,0.78)" peakOpacity={0.75} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
