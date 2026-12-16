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
 * Scene 6 (global frames 1200..1583, local 0..383, 40.00s - 52.77s) — THE ULTIMATE "燃" CLIMAX!
 * Directly inspired by benchmark 00:31-00:41 (f_016 -> f_018):
 *  - Giant sculpted anatomical profile head dominating left/center, gazing at a blazing
 *    floating Golden Spotlight Prism on the right pouring volumetric rays!
 *  - local 0..109:   Colossal 122px icy-white "我好丢人" slams inside the skull; tiny spark forms at crown
 *  - local 110..235: Colossal 98px "全世界都在看我" locks beneath; jagged electric lightning tears down!
 *  - local 236..308: Lightning turns molten gold & surges deep into "全世界都在看我"
 *  - local 309 (50.30s MASSIVE BASS DROP!):
 *      1) "全世界都在看我" PHYSICALLY CRACKS & SHATTERS INTO LEFT/RIGHT HALVES + 145 SPARKS!
 *      2) Profile head rim-light explodes into SCORCHING MOLTEN GOLD!
 *      3) Colossal 116px molten-gold "根本没人在意" blazes underneath!
 */
export const Ep02Scene6Mechanism: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 1200 + local;
  const { fps } = useVideoConfig();
  const pulse = ep02BeatPulse(globalFrame);

  const l1At = 16;
  const l2At = 116;
  const shatterAt = 309; // Exact 50.30s MASSIVE BASS DROP!

  const l1In = spring({ frame: Math.max(0, local - l1At), fps, config: { damping: 14, stiffness: 165 } });
  const l2In = spring({ frame: Math.max(0, local - l2At), fps, config: { damping: 14, stiffness: 165 } });
  const isGold = local >= shatterAt;
  const goldIn = isGold
    ? spring({ frame: local - shatterAt, fps, config: { damping: 12, stiffness: 185 } })
    : 0;

  // Lightning crack descends progressively from top of skull (y=130) through the anxious text!
  const crackProg =
    local < 96
      ? interpolate(local, [45, 96], [0, 0.14], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : local < 236
      ? interpolate(local, [96, 236], [0.14, 0.56], { extrapolateRight: 'clamp' })
      : interpolate(local, [236, shatterAt + 4], [0.56, 1.0], { extrapolateRight: 'clamp' });

  const shatterProg = isGold
    ? interpolate(local, [shatterAt, shatterAt + 24], [0, 1], { extrapolateRight: 'clamp' })
    : 0;

  const warmth = isGold
    ? interpolate(local, [shatterAt, shatterAt + 14], [0.28, 1], { extrapolateRight: 'clamp' })
    : interpolate(local, [236, shatterAt], [0.12, 0.35], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });

  const shake = cameraShake(local, [
    { at: l1At, power: 8, decay: 0.28 },
    { at: l2At, power: 11, decay: 0.25 },
    { at: 240, power: 9, decay: 0.26 },
    { at: shatterAt, power: 22, decay: 0.18 },
  ]);

  const zoom = interpolate(local, [0, 383], [1.0, 1.07]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#020203', overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          transform: `translate(${shake.x}px, ${shake.y}px) scale(${zoom + pulse * 0.015 + shake.zoom}) rotate(${shake.rot}deg)`,
          transformOrigin: '45% 50%',
        }}
      >
        <GoldenCosmosCanvas
          frame={globalFrame}
          warmth={warmth}
          horizonY={840}
          floorGrainIntensity={0.45}
          beams={[
            {
              x: 1510,
              topX: 1620,
              topW: 180,
              botW: 360,
              floorY: 860,
              color: 'gold',
              intensity: isGold ? 1.5 : 1.05,
            },
          ]}
          sparkBurst={
            isGold
              ? { x: 650, y: 450, age: local - shatterAt, color: 'gold', count: 145 }
              : undefined
          }
          emberDensity={300}
        />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <radialGradient id="ep02-r6-prismHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffe694" stopOpacity={isGold ? 0.72 : 0.48} />
              <stop offset="48%" stopColor="#f5a224" stopOpacity={isGold ? 0.28 : 0.16} />
              <stop offset="100%" stopColor="#f5a224" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ep02-r6-prism" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#ffe688" />
              <stop offset="100%" stopColor="#e89218" />
            </linearGradient>
            <filter id="ep02-r6-glow" x="-120%" y="-120%" width="340%" height="340%">
              <feGaussianBlur stdDeviation="20" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Giant Sculpted Profile Head Facing RIGHT Toward the Golden Prism (Benchmark f_016!) */}
          <SculptedProfileHead
            x={690}
            y={540}
            scale={1.85}
            facing="right"
            rimColor={isGold ? '#ffcf62' : local >= 236 ? '#ffe29e' : '#b8dcff'}
            rimIntensity={isGold ? 1.35 : 0.95}
            uid="s6-climax-head"
          />

          {/* Floating Incandescent Golden Prism Relic on Right Pouring Light onto Face */}
          <circle cx="1515" cy="545" r={isGold ? 410 : 310} fill="url(#ep02-r6-prismHalo)" />
          <g
            transform={`translate(1515, ${545 + Math.sin(local * 0.06) * 14}) rotate(-7)`}
            filter="url(#ep02-r6-glow)"
          >
            <rect x="-82" y="-118" width="164" height="236" rx="10" fill="url(#ep02-r6-prism)" />
            <rect
              x="-68"
              y="-104"
              width="136"
              height="208"
              rx="6"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeOpacity="0.82"
            />
          </g>

          {/* Jagged Lightning Bolt Carving Down from Skull Crown Through the Anxious Text! */}
          <LightningBolt
            x1={670}
            y1={120}
            x2={645}
            y2={560}
            progress={crackProg}
            frame={globalFrame}
            color={isGold || local >= 265 ? 'gold' : 'ice'}
            jaggedness={30}
            segments={15}
            thickness={isGold ? 7.5 : 5.5}
            seed={66}
          />
        </svg>

        {/* Monumental In-Skull Typography: "我好丢人" -> "全世界都在看我" (SHATTERED!) -> "根本没人在意" */}
        <div
          style={{
            position: 'absolute',
            left: 205,
            top: 325,
            width: 890,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 28,
          }}
        >
          {/* Top line: "我好丢人" (fades slightly when shattered below) */}
          {local >= l1At && !isGold && (
            <div
              style={{
                opacity: l1In * interpolate(local, [l2At, l2At + 14], [1, 0.88], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
                transform: `scale(${1.15 - 0.15 * l1In})`,
              }}
            >
              <BlazingText text="我好丢人" fontSize={122} tone="ice" />
            </div>
          )}

          {/* Shattering Line: "全世界都在看我" CRACKS & BLASTS APART at local 309! */}
          {local >= l2At && (
            <div
              style={{
                opacity: l2In,
                transform: `scale(${1.12 - 0.12 * l2In})`,
              }}
            >
              <BlazingText
                text="全世界都在看我"
                fontSize={100}
                tone={isGold ? 'ice' : 'cream'}
                shatterProgress={shatterProg}
              />
            </div>
          )}

          {/* Molten Gold Liberation Line Blazing Underneath on MASSIVE BASS HIT! */}
          {isGold && (
            <div
              style={{
                opacity: goldIn,
                transform: `translateY(${(1 - goldIn) * 34}px) scale(${1.22 - 0.22 * goldIn})`,
                marginTop: 8,
              }}
            >
              <BlazingText text="根本没人在意" fontSize={122} tone="gold" />
            </div>
          )}
        </div>

        <ImpactFlash frame={local} at={l2At} color="rgba(162,216,255,0.5)" peakOpacity={0.45} />
        <ImpactFlash frame={local} at={shatterAt} color="rgba(255,222,126,0.92)" peakOpacity={0.92} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
