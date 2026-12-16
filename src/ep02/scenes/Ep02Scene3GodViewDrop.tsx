import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BlazingText,
  cameraShake,
  GoldenCosmosCanvas,
  ImpactFlash,
  SculptedProfileHead,
  SculptedStandingFigure,
  VolumetricBeamSpec,
} from '../../components/CinemaVfx';
import { EP02_DROP_FRAME, ep02BeatPulse } from '../timeline';

interface PillarPerson {
  x: number;
  floorY: number;
  scale: number;
  delay: number;
  isSelf?: boolean;
  thought?: string;
  thoughtPos?: { x: number; y: number };
}

// 3D perspective depth rows of towering personal spotlight pillars across the glittering sand floor!
const PILLARS: PillarPerson[] = [
  // Far back row
  { x: 220, floorY: 605, scale: 0.44, delay: 8 },
  { x: 540, floorY: 595, scale: 0.42, delay: 14, thought: 'PPT 讲错没', thoughtPos: { x: 560, y: 185 } },
  { x: 960, floorY: 590, scale: 0.44, delay: 18 },
  { x: 1380, floorY: 595, scale: 0.42, delay: 12, thought: '晚上吃什么', thoughtPos: { x: 1350, y: 185 } },
  { x: 1700, floorY: 605, scale: 0.44, delay: 20 },
  // Mid row
  { x: 340, floorY: 695, scale: 0.64, delay: 6, thought: '刘海乱了吗', thoughtPos: { x: 260, y: 340 } },
  { x: 675, floorY: 690, scale: 0.62, delay: 16 },
  { x: 1245, floorY: 690, scale: 0.62, delay: 10 },
  { x: 1580, floorY: 695, scale: 0.64, delay: 22, thought: '老板啥意思', thoughtPos: { x: 1660, y: 340 } },
  // Hero front-center row (YOU in blazing gold + neighbors oblivious under their own beams!)
  { x: 510, floorY: 805, scale: 0.86, delay: 4 },
  { x: 960, floorY: 815, scale: 0.96, delay: 0, isSelf: true },
  { x: 1410, floorY: 805, scale: 0.86, delay: 5, thought: '痘好明显', thoughtPos: { x: 1410, y: 465 } },
];

/**
 * Scene 3 (global frames 545..814, local 0..269, 18.15s - 27.13s) — NUCLEAR BEAT DROP!
 *  - 3A (0..134):   Explosive camera zoom-out into a 3D ocean of 12 towering volumetric
 *                   light columns — EVERY person trapped under THEIR OWN private beam +
 *                   BOLD 50px glowing thoughts floating boldly across the sky!
 *  - 3B (135..269): Blazing molten-gold horizon crack + Giant sculpted golden profile head +
 *                   MONUMENTAL 134px kinetic slam "根本没人看你 / 大家都在演自己"!
 */
export const Ep02Scene3GodViewDrop: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = EP02_DROP_FRAME + local;
  const { fps } = useVideoConfig();
  const pulse = ep02BeatPulse(globalFrame);

  // =========================================================================
  // SUB-SCENE 3A: 3D Ocean of Towering Personal Spotlight Columns!
  // =========================================================================
  if (local < 135) {
    const zoomOutP = spring({
      frame: local,
      fps,
      config: { damping: 16, stiffness: 76, mass: 1.0 },
    });
    const camScale = interpolate(zoomOutP, [0, 1], [2.15, 1.0]);
    const shake = cameraShake(local, [
      { at: 0, power: 18, decay: 0.2 },
      { at: 27, power: 6, decay: 0.3 },
      { at: 54, power: 6, decay: 0.3 },
    ]);

    const beams: VolumetricBeamSpec[] = PILLARS.filter((p) => local >= p.delay).map((p) => ({
      x: p.x,
      topX: p.x,
      topW: 72 * p.scale,
      botW: 168 * p.scale,
      floorY: p.floorY,
      color: p.isSelf ? 'gold' : 'ice',
      intensity: (p.isSelf ? 1.38 : 0.92) * Math.min(1, (local - p.delay) / 8 + 0.25),
    }));

    return (
      <AbsoluteFill style={{ backgroundColor: '#020203', overflow: 'hidden' }}>
        <AbsoluteFill
          style={{
            transform: `translate(${shake.x}px, ${shake.y}px) scale(${camScale + pulse * 0.014 + shake.zoom}) rotate(${shake.rot}deg)`,
            transformOrigin: '50% 62%',
          }}
        >
          <GoldenCosmosCanvas
            frame={globalFrame}
            warmth={0.48}
            horizonY={565}
            beams={beams}
            sparkBurst={{ x: 960, y: 680, age: local, color: 'gold', count: 115 }}
            emberDensity={260}
          />

          <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
            {PILLARS.map((p, idx) => {
              if (local < p.delay) return null;
              const appear = spring({ frame: local - p.delay, fps, config: { damping: 14, stiffness: 155 } });
              return (
                <g key={idx} opacity={appear}>
                  <ellipse
                    cx={p.x}
                    cy={p.floorY}
                    rx={82 * p.scale}
                    ry={19 * p.scale}
                    fill="none"
                    stroke={p.isSelf ? '#ffd778' : '#a8d8ff'}
                    strokeWidth={p.isSelf ? 3.5 : 2.2}
                    strokeOpacity={0.8}
                  />
                  <SculptedStandingFigure
                    x={p.x}
                    y={p.floorY - 2}
                    scale={p.scale}
                    pose={p.isSelf ? 'stand' : 'bow'}
                    rimColor={p.isSelf ? '#ffd778' : '#b2dcff'}
                    facing={p.x < 960 ? 'right' : 'left'}
                    uid={`drop-${idx}`}
                  />
                </g>
              );
            })}
          </svg>

          {/* BOLD 50px Glowing Self-Absorbed Thoughts Floating Above Focal Pillars (Zero tiny UI!) */}
          {PILLARS.map((p, idx) => {
            if (!p.thought) return null;
            const dt = local - (p.delay + 14);
            if (dt < 0) return null;
            const pop = spring({ frame: dt, fps, config: { damping: 13, stiffness: 175 } });
            return (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  left: p.thoughtPos ? p.thoughtPos.x : p.x,
                  top: p.thoughtPos ? p.thoughtPos.y : p.floorY - 290 * p.scale - 72,
                  transform: `translate(-50%, -50%) scale(${0.65 + 0.35 * pop})`,
                  opacity: pop,
                }}
              >
                <BlazingText text={p.thought} fontSize={48} tone="ice" />
              </div>
            );
          })}

          <ImpactFlash frame={local} at={0} color="rgba(255,232,162,0.88)" peakOpacity={0.88} />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // SUB-SCENE 3B: Molten Gold Horizon Crack + 134px Kinetic Truth Slams!
  // =========================================================================
  const t = local - 135;
  const l1 = spring({ frame: Math.max(0, t - 2), fps, config: { damping: 13, stiffness: 175 } });
  const l2 = spring({ frame: Math.max(0, t - 36), fps, config: { damping: 13, stiffness: 175 } });
  const shake = cameraShake(t, [
    { at: 2, power: 15, decay: 0.22 },
    { at: 36, power: 14, decay: 0.22 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#020203', overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          transform: `translate(${shake.x}px, ${shake.y}px) scale(${1 + pulse * 0.015 + shake.zoom}) rotate(${shake.rot}deg)`,
        }}
      >
        <GoldenCosmosCanvas
          frame={globalFrame}
          warmth={1}
          horizonY={655}
          beams={[
            {
              x: 495,
              topX: 495,
              topW: 210,
              botW: 440,
              floorY: 745,
              color: 'gold',
              intensity: 1.38,
            },
          ]}
          horizonCrack={{ y: 745, color: 'gold', intensity: 1.15 }}
          sparkBurst={
            t >= 36
              ? { x: 1120, y: 545, age: t - 36, color: 'gold', count: 105 }
              : { x: 1120, y: 365, age: t, color: 'gold', count: 110 }
          }
          emberDensity={280}
        />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          {/* Giant Sculpted Golden Profile Head on Left */}
          <SculptedProfileHead
            x={365}
            y={555}
            scale={1.48}
            facing="right"
            rimColor="#ffd062"
            rimIntensity={1.2}
            uid="s3b-head"
          />
        </svg>

        {/* Right MONUMENTAL 134px Molten-Gold Headlines (Bottom subtitle HIDDEN!) */}
        <div
          style={{
            position: 'absolute',
            left: 710,
            right: 75,
            top: 280,
            display: 'flex',
            flexDirection: 'column',
            gap: 44,
          }}
        >
          <div
            style={{
              opacity: l1,
              transform: `translateY(${(1 - l1) * 40}px) scale(${1.18 - 0.18 * l1})`,
            }}
          >
            <BlazingText text="根本没人看你" fontSize={134} tone="gold" />
          </div>
          {t >= 36 && (
            <div
              style={{
                opacity: l2,
                transform: `translateY(${(1 - l2) * 40}px) scale(${1.18 - 0.18 * l2})`,
              }}
            >
              <BlazingText text="大家都在演自己" fontSize={114} tone="cream" />
            </div>
          )}
        </div>

        <ImpactFlash frame={t} at={2} color="rgba(255,212,112,0.72)" peakOpacity={0.72} />
        <ImpactFlash frame={t} at={36} color="rgba(255,212,112,0.68)" peakOpacity={0.62} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
