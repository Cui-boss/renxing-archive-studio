import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { cameraShake, ImpactFlash } from '../../components/CinemaVfx';
import { ep04BeatPulse } from '../timeline';
import { MetroArchitectureCanvas } from '../components/MetroArchitectureCanvas';

/**
 * Scene 5 (global frames 1044..1395, local 0..351, 34.80s - 46.50s):
 * PSYCHOLOGICAL MECHANISM — Minimalist Physics Field (Bottom Subtitles Active, ZERO competing sentences!):
 *  - Only a subtle 2-char badge ("试探" -> "笃定") anchors the source dot so eyes stay 100% relaxed.
 *  - 5A (0..176f):   Left dim cold orb emits jittery broken dashed ripples toward a rigid array of
 *                    15 vertical cold-steel crowd bars ("Status Quo Wall"). The wall does not budge a millimeter.
 *  - 5B (177..351f): At exact 42.70s accent (local f237 / global f1281), the source condenses into a
 *                    radiant molten-gold core and shoots a razor-straight beam — the rigid wall smoothly
 *                    bends and parts like silk into a warm golden passage!
 */
export const Ep04Scene5Mechanism: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 1044 + local;
  const { fps } = useVideoConfig();
  const pulse = ep04BeatPulse(globalFrame);

  const launchAt = 237; // global f1281 = 42.70s strong beat!
  const isResolute = local >= 177;
  const isLaunched = local >= launchAt;

  const enterP = spring({ frame: local, fps, config: { damping: 18, stiffness: 110 } });
  const chargeP = interpolate(local, [177, launchAt], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const beamP = spring({
    frame: Math.max(0, local - launchAt),
    fps,
    config: { damping: 15, stiffness: 118, mass: 1.05 },
  });
  const yieldP = spring({
    frame: Math.max(0, local - (launchAt + 8)),
    fps,
    config: { damping: 16, stiffness: 92, mass: 1.1 },
  });

  const shake = cameraShake(local, [{ at: launchAt, power: 9, decay: 0.25 }]);

  const sourceX = 360;
  const centerY = 475;
  const wallX = 1220;

  // 15 vertical architectural bars representing the surrounding crowd's default inertia wall
  const barIndices = Array.from({ length: 15 }, (_, i) => i - 7); // -7..+7

  return (
    <AbsoluteFill style={{ backgroundColor: '#020305', overflow: 'hidden', opacity: enterP }}>
      <AbsoluteFill
        style={{
          transform: `translate(${shake.x}px, ${shake.y}px) scale(${1 + shake.zoom + pulse * 0.005})`,
        }}
      >
        <MetroArchitectureCanvas
          frame={globalFrame}
          warmth={isLaunched ? 0.92 : isResolute ? 0.25 + chargeP * 0.45 : 0.04}
          crimsonTint={!isResolute ? 0.16 : 0}
          floorY={null}
          ceilingStrips={false}
          moteCount={42}
          brushedSheen={0.28}
        />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <radialGradient id="s5-coreHalo" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={isResolute ? '#ffe59c' : '#8ac4f4'}
                stopOpacity={isLaunched ? 0.56 : isResolute ? 0.32 + chargeP * 0.24 : 0.2}
              />
              <stop offset="60%" stopColor={isResolute ? '#e89b28' : '#3a6696'} stopOpacity="0.08" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="s5-beam" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fff9e2" stopOpacity="1" />
              <stop offset="55%" stopColor="#ffd46e" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#f2aa36" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="s5-beamAuraV" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffd268" stopOpacity="0" />
              <stop offset="35%" stopColor="#ffd268" stopOpacity="0.18" />
              <stop offset="50%" stopColor="#ffe79e" stopOpacity="0.34" />
              <stop offset="65%" stopColor="#ffd268" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#ffd268" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Subtle Architectural Horizontal Axis */}
          <line
            x1="210"
            y1={centerY}
            x2="1710"
            y2={centerY}
            stroke={isLaunched ? '#ffd670' : '#6c96be'}
            strokeOpacity="0.16"
            strokeWidth="1.5"
            strokeDasharray="8 12"
          />

          {/* 5A: Weak, Jittery Dashed Hesitation Ripples Dying Before Reaching the Wall */}
          {!isResolute &&
            [0, 1, 2].map((wIdx) => {
              const phase = ((local + wIdx * 24) % 72) / 72;
              const rx = sourceX + 52 + phase * 690;
              const wobble = Math.sin(local * 0.24 + wIdx * 2.1) * 18;
              const op = Math.sin(phase * Math.PI) * 0.52;
              return (
                <path
                  key={wIdx}
                  d={`M ${rx} ${centerY - 82 + wobble} Q ${rx + 36} ${centerY + wobble * 0.5} ${rx} ${centerY + 82 + wobble}`}
                  fill="none"
                  stroke="#90b8df"
                  strokeWidth="3"
                  strokeDasharray="10 12"
                  strokeLinecap="round"
                  opacity={op}
                />
              );
            })}

          {/* 5B: Pre-Launch Golden Convergence Ring */}
          {isResolute && !isLaunched && (
            <circle
              cx={sourceX}
              cy={centerY}
              r={155 - chargeP * 112}
              fill="none"
              stroke="#ffd97a"
              strokeWidth="2.6"
              opacity={0.25 + chargeP * 0.65}
            />
          )}

          {/* 5B: Razor-Straight Resolute Golden Beam Piercing Cleanly Through the Crowd Wall! */}
          {isLaunched && (
            <g>
              {/* Soft vertically feathered outer volumetric aura extending cleanly off-screen right */}
              <rect
                x={sourceX}
                y={centerY - 108}
                width={interpolate(beamP, [0, 1], [0, 1600])}
                height="216"
                fill="url(#s5-beamAuraV)"
              />
              {/* Crisp radiant golden core beam */}
              <rect
                x={sourceX}
                y={centerY - 7}
                width={interpolate(beamP, [0, 1], [0, 1580])}
                height="14"
                rx="7"
                fill="url(#s5-beam)"
              />
              <line
                x1={sourceX}
                y1={centerY}
                x2={sourceX + interpolate(beamP, [0, 1], [0, 1580])}
                y2={centerY}
                stroke="#ffffff"
                strokeWidth="3.2"
                strokeOpacity="0.92"
              />
            </g>
          )}

          {/* Right Side: 15-Bar "Crowd Status-Quo Wall" — Frozen Rigid in 5A, Gracefully Parting in 5B! */}
          {barIndices.map((bi) => {
            const baseY = centerY + bi * 38;
            const distFromCenter = Math.abs(bi);
            const sign = bi === 0 ? 1 : Math.sign(bi);
            // Bars near center smoothly part vertically outward & gently curve backward to open a golden passage!
            const proximity = Math.max(0, 1 - distFromCenter / 6.5);
            const partOffsetY =
              bi === 0
                ? -112 * yieldP
                : sign * (108 * proximity + 22) * yieldP;
            const partOffsetX = proximity * 64 * yieldP;
            const barY = baseY + partOffsetY;
            const barX = wallX + partOffsetX;
            const barW = 148 + (distFromCenter % 3) * 26;
            const isWarmBar = isLaunched && proximity > 0.15;

            return (
              <g key={bi} opacity={0.42 + (1 - distFromCenter / 9) * 0.52}>
                <rect
                  x={barX}
                  y={barY - 8}
                  width={barW}
                  height="16"
                  rx="8"
                  fill={isWarmBar ? '#2a1d0a' : '#0f1826'}
                  stroke={isWarmBar ? '#ffd878' : '#7cb2e2'}
                  strokeWidth={isWarmBar ? 2.2 : 1.6}
                  strokeOpacity={isWarmBar ? 0.85 : 0.48}
                />
                {/* Leading edge node facing the incoming signal */}
                <circle
                  cx={barX + 9}
                  cy={barY}
                  r="4.5"
                  fill={isWarmBar ? '#fff3cc' : '#8ac0ee'}
                  opacity={isWarmBar ? 0.95 : 0.65}
                />
              </g>
            );
          })}

          {/* Left Source Core Orb (Hesitant Cold Dim Dot -> Blazing Molten-Gold Core!) */}
          <circle
            cx={sourceX}
            cy={centerY}
            r={isLaunched ? 155 : isResolute ? 95 + chargeP * 55 : 80}
            fill="url(#s5-coreHalo)"
          />
          <circle
            cx={sourceX}
            cy={centerY}
            r={isLaunched ? 34 : isResolute ? 24 + chargeP * 10 : 22 + Math.sin(local * 0.22) * 3}
            fill={isResolute ? '#2c1c07' : '#0b121e'}
            stroke={isResolute ? '#ffe08e' : '#8bc2f0'}
            strokeWidth={isResolute ? 4 : 2.5}
          />
          <circle
            cx={sourceX}
            cy={centerY}
            r={isLaunched ? 13 : isResolute ? 7 + chargeP * 6 : 6}
            fill={isResolute ? '#fff8e2' : '#9ecdf6'}
            opacity={isResolute ? 0.98 : 0.65}
          />
        </svg>

        {/* Minimalist 2-Character State Anchor Directly Beneath Source Orb (ZERO Sentence Conflict!) */}
        <div
          style={{
            position: 'absolute',
            left: sourceX,
            top: centerY + 72,
            transform: 'translateX(-50%)',
            fontFamily: 'var(--font-serif)',
            fontWeight: 900,
            fontSize: 48,
            letterSpacing: '0.18em',
            color: isResolute ? '#ffe192' : '#9ec7ea',
            textShadow: isResolute
              ? '0 0 24px rgba(255,196,72,0.52), 0 4px 16px rgba(0,0,0,0.95)'
              : '0 4px 16px rgba(0,0,0,0.95)',
          }}
        >
          {isResolute ? '笃定' : '试探'}
        </div>

        <ImpactFlash frame={local} at={launchAt} color="rgba(255,224,142,0.7)" peakOpacity={0.62} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
