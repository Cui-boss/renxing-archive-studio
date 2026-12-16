import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BlazingText,
  cameraShake,
  GoldenCosmosCanvas,
  ImpactFlash,
  LightningBolt,
  SculptedProfileHead,
  SculptedStandingFigure,
} from '../../components/CinemaVfx';

/**
 * Scene 2 (global frames 120..544, local 0..424, 4.00s - 18.13s) — HIGH-OCTANE ANXIETY ARC
 * Directly matched to benchmark cinema energy:
 *  - 2A (0..149):   Benchmark f_003 composition! Sculpted standing figure in blazing volumetric
 *                   spotlight + giant foreground profile head shooting electric lightning gaze
 *                   across the glittering 3D particle floor + 122px blazing "全世界都在笑我"!
 *  - 2B (150..299): Benchmark 00:11-00:15 style! 3 Monumental glowing arched light portals
 *                   slashed by blazing white-crimson laser X-beams with spark explosions!
 *  - 2C (300..424): Blazing molten horizon crack + trembling 140px "100% 焦点？" rising into DROP!
 */
export const Ep02Scene2Anxiety: React.FC = () => {
  const local = useCurrentFrame();
  const { fps } = useVideoConfig();

  // =========================================================================
  // SUB-SCENE 2A: Towering Spotlight + Giant Profile Head + Electric Gaze Arc
  // =========================================================================
  if (local < 150) {
    const boltProg = interpolate(local, [12, 46], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const titleHit = 88;
    const titleIn = spring({
      frame: Math.max(0, local - titleHit),
      fps,
      config: { damping: 12, stiffness: 185 },
    });
    const shake = cameraShake(local, [
      { at: 14, power: 6 },
      { at: 46, power: 9 },
      { at: titleHit, power: 15, decay: 0.2 },
    ]);

    return (
      <AbsoluteFill style={{ backgroundColor: '#020203', overflow: 'hidden' }}>
        <AbsoluteFill
          style={{
            transform: `translate(${shake.x}px, ${shake.y}px) scale(${interpolate(local, [0, 149], [1.0, 1.06]) + shake.zoom}) rotate(${shake.rot}deg)`,
          }}
        >
          <GoldenCosmosCanvas
            frame={local}
            warmth={0.38}
            horizonY={590}
            beams={[
              {
                x: 430,
                topX: 430,
                topW: 130,
                botW: 295,
                floorY: 745,
                color: 'gold',
                intensity: 1.35,
              },
            ]}
            sparkBurst={
              local >= titleHit
                ? { x: 960, y: 235, age: local - titleHit, color: 'crimson', count: 85 }
                : undefined
            }
            emberDensity={220}
          />

          <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
            <defs>
              <filter id="ep02-r2a-ring" x="-120%" y="-120%" width="340%" height="340%">
                <feGaussianBlur stdDeviation="7" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Neon-white glowing spotlight trap ring beneath standing figure */}
            <ellipse
              cx="430"
              cy="745"
              rx="104"
              ry="24"
              fill="none"
              stroke="#e8f4ff"
              strokeWidth="4.5"
              filter="url(#ep02-r2a-ring)"
            />

            {/* Realistic full-body standing figure trapped in the blinding beam */}
            <SculptedStandingFigure
              x={430}
              y={742}
              scale={1.08}
              pose="bow"
              rimColor="#ffd678"
              facing="right"
              uid="s2a-fig"
            />

            {/* Crackling electric-blue gaze lightning bolt shooting from giant head across floor to you! */}
            <LightningBolt
              x1={1260}
              y1={748}
              x2={530}
              y2={745}
              progress={boltProg}
              frame={local}
              color="ice"
              jaggedness={20}
              segments={18}
              thickness={5.5}
              seed={7}
            />

            {/* Giant Foreground Sculpted Profile Head with Blazing Piercing Eye-Slit */}
            <SculptedProfileHead
              x={1475}
              y={535}
              scale={1.48}
              facing="left"
              rimColor="#a8d8ff"
              rimIntensity={1.15}
              showEyeSlit
              eyeColor="#ffffff"
              uid="s2a-head"
            />
          </svg>

          {/* Monumental 124px Blazing Anxiety Headline Slamming into Upper Sky */}
          {local >= titleHit && (
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 155,
                display: 'flex',
                justifyContent: 'center',
                transform: `scale(${1.35 - 0.35 * titleIn})`,
                opacity: titleIn,
              }}
            >
              <BlazingText text="全世界都在笑我" fontSize={124} tone="crimson" />
            </div>
          )}

          <ImpactFlash frame={local} at={titleHit} color="rgba(255,96,112,0.58)" peakOpacity={0.62} />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // SUB-SCENE 2B: 3 Monumental Glowing Archways Slashed by Blazing Laser X-Beams!
  // (Directly honoring benchmark 00:11-00:15!)
  // =========================================================================
  if (local < 300) {
    const t = local - 150; // 0..149
    const p1Open = interpolate(t, [0, 14], [0, 1], { extrapolateRight: 'clamp' });
    const x1Hit = 26;
    const x1Prog = interpolate(t, [x1Hit, x1Hit + 9], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    const p2Open = interpolate(t, [44, 58], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const x2Hit = 76;
    const x2Prog = interpolate(t, [x2Hit, x2Hit + 9], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    const p3Open = interpolate(t, [96, 114], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    const shake = cameraShake(t, [
      { at: x1Hit, power: 13, decay: 0.25 },
      { at: x2Hit, power: 14, decay: 0.25 },
      { at: 100, power: 11, decay: 0.22 },
    ]);

    const portals = [
      { cx: 430, label: '绊了一跤', open: p1Open, slash: x1Prog, pose: 'bow' as const },
      { cx: 960, label: '说错句话', open: p2Open, slash: x2Prog, pose: 'stand' as const },
      { cx: 1490, label: '凌晨 03:14', open: p3Open, slash: 0, pose: 'bow' as const },
    ];

    const activeBurst =
      t >= x2Hit && t < x2Hit + 30
        ? { x: 960, y: 515, age: t - x2Hit, color: 'crimson' as const, count: 90 }
        : t >= x1Hit && t < x1Hit + 30
        ? { x: 430, y: 515, age: t - x1Hit, color: 'crimson' as const, count: 90 }
        : undefined;

    return (
      <AbsoluteFill style={{ backgroundColor: '#020203', overflow: 'hidden' }}>
        <AbsoluteFill
          style={{
            transform: `translate(${shake.x}px, ${shake.y}px) scale(${1 + shake.zoom}) rotate(${shake.rot}deg)`,
          }}
        >
          <GoldenCosmosCanvas
            frame={local}
            warmth={0.78}
            horizonY={735}
            beams={portals
              .filter((p) => p.open > 0.05)
              .map((p) => ({
                x: p.cx,
                topX: p.cx,
                topW: 165,
                botW: 255,
                floorY: 790,
                color: p.slash > 0.1 ? 'crimson' : 'gold',
                intensity: p.open * (p.slash > 0.1 ? 0.55 : 1.15),
              }))}
            sparkBurst={activeBurst}
            emberDensity={210}
          />

          <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
            <defs>
              <linearGradient id="ep02-r2b-portal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fff9e2" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#ffcf70" stopOpacity="0.78" />
                <stop offset="100%" stopColor="#e09226" stopOpacity="0.35" />
              </linearGradient>
              <filter id="ep02-r2b-laser" x="-120%" y="-120%" width="340%" height="340%">
                <feGaussianBlur stdDeviation="10" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {portals.map((p, idx) => {
              const archPath = `M ${p.cx - 175} 780 L ${p.cx - 175} 370 A 175 175 0 0 1 ${p.cx + 175} 370 L ${p.cx + 175} 780 Z`;
              const archOutline = `M ${p.cx - 175} 780 L ${p.cx - 175} 370 A 175 175 0 0 1 ${p.cx + 175} 370 L ${p.cx + 175} 780`;

              return (
                <g key={idx}>
                  {/* Glowing Archway Interior */}
                  {p.open > 0.01 && (
                    <path
                      d={archPath}
                      fill="url(#ep02-r2b-portal)"
                      opacity={p.open * (p.slash > 0.1 ? 0.42 : 0.92)}
                    />
                  )}
                  {/* Archway Neon Frame */}
                  <path
                    d={archOutline}
                    fill="none"
                    stroke={p.open > 0.05 ? '#fff3cc' : 'rgba(210,224,244,0.48)'}
                    strokeWidth={p.open > 0.05 ? 4 : 3}
                  />

                  {/* Silhouette inside active archway */}
                  {p.open > 0.1 && (
                    <SculptedStandingFigure
                      x={p.cx}
                      y={776}
                      scale={0.92}
                      pose={p.pose}
                      rimColor="#fff4d2"
                      facing="right"
                      uid={`arch-${idx}`}
                    />
                  )}

                  {/* Blazing White-Crimson Laser X-Slash! */}
                  {p.slash > 0.01 && (
                    <g filter="url(#ep02-r2b-laser)">
                      <line
                        x1={p.cx - 210}
                        y1={230}
                        x2={p.cx - 210 + 420 * p.slash}
                        y2={230 + 575 * p.slash}
                        stroke="#ff5260"
                        strokeWidth="16"
                        strokeLinecap="round"
                        opacity="0.72"
                      />
                      <line
                        x1={p.cx - 210}
                        y1={230}
                        x2={p.cx - 210 + 420 * p.slash}
                        y2={230 + 575 * p.slash}
                        stroke="#ffffff"
                        strokeWidth="7"
                        strokeLinecap="round"
                      />
                      <line
                        x1={p.cx + 210}
                        y1={230}
                        x2={p.cx + 210 - 420 * p.slash}
                        y2={230 + 575 * p.slash}
                        stroke="#ff5260"
                        strokeWidth="16"
                        strokeLinecap="round"
                        opacity="0.72"
                      />
                      <line
                        x1={p.cx + 210}
                        y1={230}
                        x2={p.cx + 210 - 420 * p.slash}
                        y2={230 + 575 * p.slash}
                        stroke="#ffffff"
                        strokeWidth="7"
                        strokeLinecap="round"
                      />
                    </g>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Bold 54px Floating Portal Labels Above Each Archway */}
          {portals.map((p, idx) =>
            p.open > 0.08 ? (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  left: p.cx,
                  top: 138,
                  transform: 'translate(-50%, -50%)',
                  opacity: p.open,
                }}
              >
                <BlazingText
                  text={p.label}
                  fontSize={56}
                  tone={p.slash > 0.1 ? 'crimson' : 'gold'}
                />
              </div>
            ) : null
          )}

          <ImpactFlash frame={t} at={x1Hit} color="rgba(255,96,110,0.65)" peakOpacity={0.6} />
          <ImpactFlash frame={t} at={x2Hit} color="rgba(255,96,110,0.65)" peakOpacity={0.62} />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // SUB-SCENE 2C: Blazing Horizon Crack + Colossal "100% 焦点？" Riser into DROP!
  // =========================================================================
  const t = local - 300; // 0..124
  const tension = interpolate(t, [0, 118], [0, 1], { extrapolateRight: 'clamp' });
  const tremX = Math.sin(t * 2.9) * tension * 7;
  const tremY = Math.cos(t * 3.5) * tension * 5;
  const pullBack = interpolate(t, [96, 124], [1.0, 0.84], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#020203', overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          transform: `translate(${tremX}px, ${tremY}px) scale(${pullBack})`,
          transformOrigin: '50% 60%',
        }}
      >
        <GoldenCosmosCanvas
          frame={local}
          warmth={0.2 + tension * 0.55}
          horizonY={600}
          beams={[
            {
              x: 960,
              topX: 960,
              topW: 120 + tension * 60,
              botW: 360 - tension * 65,
              floorY: 770,
              color: 'white',
              intensity: 1.15 + tension * 0.45,
            },
          ]}
          horizonCrack={{
            y: 770,
            color: tension > 0.65 ? 'gold' : 'ice',
            intensity: 0.45 + tension * 0.9,
          }}
          emberDensity={280}
        />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <ellipse
            cx="960"
            cy="770"
            rx={210 - tension * 40}
            ry={44 - tension * 8}
            fill="none"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeOpacity={0.75}
          />
          <SculptedStandingFigure
            x={960}
            y={766}
            scale={1.16}
            pose="bow"
            rimColor="#ffffff"
            facing="right"
            uid="s2c-fig"
          />
        </svg>

        {/* Colossal Trembling "100% 焦点？" */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 175,
            display: 'flex',
            justifyContent: 'center',
            transform: `scale(${0.92 + tension * 0.16})`,
          }}
        >
          <BlazingText text="100% 焦点？" fontSize={142} tone="ice" />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
