import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BlazingText,
  cameraShake,
  GoldenCosmosCanvas,
  ImpactFlash,
  SculptedProfileHead,
} from '../../components/CinemaVfx';
import { ep02BeatPulse } from '../timeline';

const BULLETS = [
  { text: '— 放大自己尴尬', at: 52 },
  { text: '— 高估别人目光', at: 100 },
  { text: '— 台下没人买票', at: 152 },
];

/**
 * Scene 4 (global frames 815..1043, local 0..228, 27.15s - 34.77s) — BENCHMARK 00:17-00:21 STYLE!
 * Towering incandescent golden spotlight prism pedestal + Giant golden profile head on right +
 * Monumental 124px "聚光灯效应" -> 3 fiery 76px molten-gold bullet slams on left!
 */
export const Ep02Scene4LawReveal: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 815 + local;
  const { fps } = useVideoConfig();
  const pulse = ep02BeatPulse(globalFrame);

  const heroTitleIn = spring({ frame: local, fps, config: { damping: 14, stiffness: 155 } });
  const heroTitleOut = interpolate(local, [46, 54], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const shake = cameraShake(local, [
    { at: 0, power: 10, decay: 0.25 },
    { at: 52, power: 8, decay: 0.28 },
    { at: 100, power: 8, decay: 0.28 },
    { at: 152, power: 16, decay: 0.2 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#020203', overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          transform: `translate(${shake.x}px, ${shake.y}px) scale(${1 + pulse * 0.012 + shake.zoom}) rotate(${shake.rot}deg)`,
        }}
      >
        <GoldenCosmosCanvas
          frame={globalFrame}
          warmth={1}
          horizonY={640}
          beams={[
            {
              x: 960,
              topX: 960,
              topW: 160,
              botW: 360,
              floorY: 790,
              color: 'gold',
              intensity: 1.42 + (local >= 152 ? 0.25 : 0),
            },
          ]}
          horizonCrack={local >= 152 ? { y: 785, color: 'gold', intensity: 1.0 } : undefined}
          sparkBurst={
            local >= 152
              ? { x: 960, y: 560, age: local - 152, color: 'gold', count: 125 }
              : undefined
          }
          emberDensity={250}
        />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <linearGradient id="ep02-r4-pedestal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffdfa0" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#261909" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="ep02-r4-prism" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#ffe58c" />
              <stop offset="100%" stopColor="#f5aa28" />
            </linearGradient>
            <filter id="ep02-r4-glow" x="-120%" y="-120%" width="340%" height="340%">
              <feGaussianBlur stdDeviation="24" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Pedestal + Blazing Incandescent Golden Spotlight Cube/Lantern (Benchmark f_008 centerpiece!) */}
          <rect x="876" y="655" width="168" height="130" rx="6" fill="url(#ep02-r4-pedestal)" />
          <g filter="url(#ep02-r4-glow)">
            <rect
              x="900"
              y="475"
              width="120"
              height="180"
              rx="10"
              fill="url(#ep02-r4-prism)"
            />
            <rect
              x="914"
              y="490"
              width="92"
              height="150"
              rx="6"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeOpacity="0.78"
            />
          </g>

          {/* Giant Sculpted Golden Profile Head Facing the Glowing Prism on Right */}
          <SculptedProfileHead
            x={1525}
            y={540}
            scale={1.48}
            facing="left"
            rimColor="#ffd064"
            rimIntensity={1.25}
            uid="s4-head"
          />
        </svg>

        {/* Opening Law Reveal Headline (local 0..53) */}
        {local < 56 && (
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 215,
              display: 'flex',
              justifyContent: 'center',
              opacity: heroTitleIn * heroTitleOut,
              transform: `scale(${0.86 + 0.14 * heroTitleIn})`,
            }}
          >
            <BlazingText text="聚光灯效应" fontSize={132} tone="gold" />
          </div>
        )}

        {/* Benchmark 00:18-00:19 Style: 3 Fiery 76px Molten-Gold Left Bullets! */}
        {local >= 52 && (
          <div
            style={{
              position: 'absolute',
              left: 110,
              top: 255,
              display: 'flex',
              flexDirection: 'column',
              gap: 36,
            }}
          >
            {BULLETS.map((b, idx) => {
              if (local < b.at) return null;
              const p = spring({
                frame: local - b.at,
                fps,
                config: { damping: 14, stiffness: 175 },
              });
              return (
                <div
                  key={idx}
                  style={{
                    opacity: p,
                    transform: `translateX(${(1 - p) * -55}px)`,
                  }}
                >
                  <BlazingText
                    text={b.text}
                    fontSize={76}
                    tone={idx === 2 ? 'cream' : 'gold'}
                  />
                </div>
              );
            })}
          </div>
        )}

        <ImpactFlash frame={local} at={152} color="rgba(255,218,122,0.82)" peakOpacity={0.78} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
