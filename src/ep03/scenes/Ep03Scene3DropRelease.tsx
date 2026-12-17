import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BlazingText, cameraShake, ImpactFlash } from '../../components/CinemaVfx';
import { easeOutCubic } from '../../timeline';
import { AbyssalWaterCanvas } from '../components/AbyssalWaterCanvas';
import {
  AbyssalHumanSilhouette,
  IronChainLine,
  WeatheredIronAnchor,
} from '../components/AnchorPrimitives';
import { ep03BeatPulse } from '../timeline';

/**
 * Scene 3 (global frames 545..814, local 0..269, 18.15s - 27.13s):
 *  - 3A (0..134):   DROP! One clean horizontal luminous gold slice severs the iron chain.
 *                   The massive rusted anchor plummets into dark abyssal depths while the
 *                   liberated silhouette rises smoothly into warm golden sunlight & bubbles!
 *  - 3B (135..269): Surfacing water ripples across calm dark-gold sea + monumental 2-beat headline:
 *                   "过去的已经沉了" / "别再搭上未来" (bottom subtitle hidden for pure single focus!).
 */
export const Ep03Scene3DropRelease: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 545 + local;
  const { fps } = useVideoConfig();
  const pulse = ep03BeatPulse(globalFrame);

  // =========================================================================
  // SUB-SCENE 3A (0..134f): Razor Golden Chain Sever + Anchor Drops + Ascent!
  // =========================================================================
  if (local < 135) {
    const severT = easeOutCubic(local / 24);
    const ascentT = easeOutCubic(local / 128);
    const warmth = interpolate(local, [0, 28, 125], [0.18, 0.72, 1.0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    // Anchor accelerates smoothly down out of frame into black abyss
    const anchorFall = Math.pow(local / 72, 2.05) * 620;
    const anchorY = 670 + anchorFall;
    const anchorOpacity = interpolate(local, [52, 108], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    // Liberated human silhouette floats effortlessly upward toward golden waterline
    const humanY = interpolate(ascentT, [0, 1], [545, 290]);
    const surfaceY = interpolate(local, [0, 134], [95, 220]);

    // Single surgical horizontal cut-line flare at f0..f20 (zero lightning spam!)
    const cutOpacity = interpolate(local, [0, 3, 22], [0, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const cutHalfW = interpolate(local, [0, 12], [120, 960], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    const shake = cameraShake(local, [{ at: 0, power: 13, decay: 0.24 }]);

    return (
      <AbsoluteFill style={{ backgroundColor: '#020408', overflow: 'hidden' }}>
        <AbsoluteFill
          style={{
            transform: `translate(${shake.x}px, ${shake.y}px) scale(${1 + shake.zoom + pulse * 0.008})`,
          }}
        >
          <AbyssalWaterCanvas
            frame={globalFrame}
            warmth={warmth}
            crimsonTint={interpolate(local, [0, 18], [0.45, 0], { extrapolateRight: 'clamp' })}
            surfaceY={surfaceY}
            underwaterRays={1.25}
            bubbleCount={155}
            bubbleSpeed={2.15}
            bubbleOpacity={0.85}
          />

          <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
            <defs>
              <radialGradient id="ep03-cutGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fff8de" stopOpacity="0.95" />
                <stop offset="45%" stopColor="#ffc857" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#ffc857" stopOpacity="0" />
              </radialGradient>
              <filter id="ep03-bladeBlur" x="-120%" y="-120%" width="340%" height="340%">
                <feGaussianBlur stdDeviation="8" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Falling severed lower chain & massive rusted iron anchor sinking into abyss */}
            {anchorOpacity > 0.01 && (
              <g opacity={anchorOpacity}>
                <IronChainLine
                  x1={960}
                  y1={535 + anchorFall * 0.92}
                  x2={960}
                  y2={anchorY - 95}
                  linkLength={34}
                  thickness={6.5}
                  rimColor="#8498ad"
                  rimOpacity={0.48}
                  frame={globalFrame}
                />
                <WeatheredIronAnchor
                  x={960}
                  y={anchorY}
                  scale={1.06}
                  rotation={severT * 14}
                  rimColor="#859bb0"
                  rimOpacity={0.55}
                  uid="s3a-fall"
                />
              </g>
            )}

            {/* Two tiny severed iron ring halves spinning cleanly apart on snap */}
            {local < 46 && (
              <g opacity={interpolate(local, [0, 44], [0.95, 0])}>
                <path
                  d="M -18 -10 A 18 18 0 0 1 18 -10"
                  transform={`translate(${960 - severT * 115}, ${512 - severT * 42}) rotate(${-severT * 65})`}
                  fill="none"
                  stroke="#ffe29a"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <path
                  d="M -18 10 A 18 18 0 0 0 18 10"
                  transform={`translate(${960 + severT * 125}, ${522 + severT * 58}) rotate(${severT * 78})`}
                  fill="none"
                  stroke="#ffe29a"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* Liberated human silhouette rising gracefully into golden sunbeam */}
            <AbyssalHumanSilhouette
              x={960}
              y={humanY}
              scale={1.14}
              pose="ascending"
              rimColor="#ffd982"
              rimOpacity={0.95}
              frame={globalFrame}
              uid="s3a-asc"
            />

            {/* Single surgical horizontal golden sever blade flare (clean, minimal, iconic!) */}
            {cutOpacity > 0.01 && (
              <g opacity={cutOpacity}>
                <ellipse cx="960" cy="518" rx={cutHalfW * 0.45} ry="34" fill="url(#ep03-cutGlow)" />
                <line
                  x1={960 - cutHalfW}
                  y1={518}
                  x2={960 + cutHalfW}
                  y2={518}
                  stroke="#ffd470"
                  strokeWidth="8"
                  filter="url(#ep03-bladeBlur)"
                />
                <line
                  x1={960 - cutHalfW}
                  y1={518}
                  x2={960 + cutHalfW}
                  y2={518}
                  stroke="#ffffff"
                  strokeWidth="2.8"
                />
              </g>
            )}
          </svg>

          <ImpactFlash frame={local} at={0} color="rgba(255,226,148,0.82)" peakOpacity={0.76} />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // SUB-SCENE 3B (135..269f): Surfacing Golden Water Ripples + Monumental 2-Beat Headline
  // =========================================================================
  const t = local - 135; // 0..134
  const line1P = spring({ frame: t, fps, config: { damping: 15, stiffness: 145 } });
  const line2Start = 42; // hits exact 24.05s beat!
  const line2P = spring({
    frame: Math.max(0, t - line2Start),
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  const shake = cameraShake(t, [
    { at: 0, power: 9, decay: 0.25 },
    { at: line2Start, power: 9, decay: 0.25 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#020408', overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          transform: `translate(${shake.x}px, ${shake.y}px) scale(${1 + shake.zoom + pulse * 0.008})`,
        }}
      >
        <AbyssalWaterCanvas
          frame={globalFrame}
          warmth={0.96}
          surfaceY={695}
          underwaterRays={0.18}
          bubbleCount={42}
          bubbleSpeed={0.65}
          bubbleOpacity={0.32}
          dawnSun={{ x: 960, y: 710, radius: 118, intensity: 0.62 }}
          waterRipple={{ x: 960, y: 760, age: t, intensity: 1.05 }}
        />

        {/* Monumental Two-Beat Songti Centerpiece Cleanly Above Waterline (Zero Glare Washout!) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            paddingBottom: 285,
            gap: 26,
          }}
        >
          <div
            style={{
              opacity: line1P,
              transform: `translateY(${(1 - line1P) * 34}px) scale(${0.92 + 0.08 * line1P})`,
            }}
          >
            <BlazingText text="过去的已经沉了" fontSize={118} tone="cream" />
          </div>

          {/* Slender golden water-horizon hairline divider */}
          <div
            style={{
              width: interpolate(t, [10, 48], [0, 620], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              height: 2,
              background:
                'linear-gradient(90deg, transparent, #f5c864 25%, #fff5d6 50%, #f5c864 75%, transparent)',
            }}
          />

          {t >= line2Start && (
            <div
              style={{
                opacity: line2P,
                transform: `translateY(${(1 - line2P) * 36}px) scale(${1.08 - 0.08 * line2P})`,
              }}
            >
              <BlazingText text="别再搭上未来" fontSize={128} tone="gold" />
            </div>
          )}
        </div>

        <ImpactFlash frame={t} at={0} color="rgba(255,222,140,0.52)" peakOpacity={0.48} />
        <ImpactFlash frame={t} at={line2Start} color="rgba(255,214,116,0.58)" peakOpacity={0.54} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
