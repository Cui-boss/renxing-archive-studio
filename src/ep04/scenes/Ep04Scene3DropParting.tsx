import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BlazingText, cameraShake, ImpactFlash } from '../../components/CinemaVfx';
import { ep04BeatPulse } from '../timeline';
import { MetroArchitectureCanvas } from '../components/MetroArchitectureCanvas';
import {
  MetallicElevatorDoors,
  MetroCommuterSilhouette,
  OverheadPersonToken,
} from '../components/ElevatorPrimitives';

/**
 * Scene 3 (global frames 545..814, local 0..269, 18.15s - 27.13s):
 * THE 18.15s DROP REVERSAL — PURE DIEGETIC TEXT-VISUAL FUSION (Bottom Subtitles 100% HIDDEN!):
 *  - 3A (0..134f):   Overhead Subway/Elevator Moses-Parting Miracle!
 *                    Doors snap open, golden figure strides boldly across the yellow line into the cabin;
 *                    all 16 passengers smoothly yield sideways to carve a radiant golden corridor down the center,
 *                    and the core line ("你敢往前走 / 人群自动为你让路") emerges right INSIDE the cleared aisle!
 *  - 3B (135..269f): Wide Cinematic Frontal Reveal!
 *                    Massive steel doors stand wide open flooding the station floor with amber dawn light;
 *                    monumental typography ("世界，其实是有弹性的") rests cleanly inside the open illuminated portal.
 */
export const Ep04Scene3DropParting: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 545 + local;
  const { fps } = useVideoConfig();
  const pulse = ep04BeatPulse(globalFrame);

  // =========================================================================
  // SUB-SCENE 3A (0..134f): DROP! Confident Stride -> Crowd Parts into Golden Corridor
  // =========================================================================
  if (local < 135) {
    const doorSnap = spring({ frame: local, fps, config: { damping: 14, stiffness: 165 } });
    // Confident walker strides steadily from y=820 across yellow line deep into carriage (y=265)
    const walkProg = spring({
      frame: Math.max(0, local - 4),
      fps,
      config: { damping: 20, stiffness: 52, mass: 1.1 },
    });
    const heroY = interpolate(walkProg, [0, 1], [815, 250]);

    const shake = cameraShake(local, [{ at: 0, power: 11, decay: 0.25 }]);

    // Same 16 interior passengers — now dynamically repelled sideways as hero advances!
    const baseCrowd = [
      // Back row (y ~ 215)
      { x: 560, y: 215, side: -1, shift: 75 },
      { x: 700, y: 208, side: -1, shift: 135 },
      { x: 840, y: 218, side: -1, shift: 215 },
      { x: 960, y: 205, side: 1, shift: 285 },
      { x: 1080, y: 218, side: 1, shift: 215 },
      { x: 1220, y: 208, side: 1, shift: 135 },
      { x: 1360, y: 215, side: 1, shift: 75 },
      // Middle row (y ~ 342)
      { x: 630, y: 342, side: -1, shift: 115 },
      { x: 780, y: 334, side: -1, shift: 210 },
      { x: 960, y: 345, side: -1, shift: 320 },
      { x: 1140, y: 334, side: 1, shift: 210 },
      { x: 1290, y: 342, side: 1, shift: 115 },
      // Front doorway row (y ~ 470) — parts FIRST right as hero crosses yellow line!
      { x: 735, y: 472, side: -1, shift: 205 },
      { x: 882, y: 466, side: -1, shift: 295 },
      { x: 1038, y: 466, side: 1, shift: 295 },
      { x: 1185, y: 472, side: 1, shift: 205 },
    ];

    // Diegetic corridor headlines emerge INSIDE the freshly cleared center aisle!
    const line1P = spring({
      frame: Math.max(0, local - 46),
      fps,
      config: { damping: 16, stiffness: 130 },
    });
    const line2P = spring({
      frame: Math.max(0, local - 74),
      fps,
      config: { damping: 15, stiffness: 140 },
    });

    const corridorGlowW = interpolate(walkProg, [0, 1], [80, 560]);

    return (
      <AbsoluteFill style={{ backgroundColor: '#020305', overflow: 'hidden' }}>
        <AbsoluteFill
          style={{
            transform: `translate(${shake.x}px, ${shake.y}px) scale(${1 + shake.zoom + pulse * 0.008})`,
          }}
        >
          <MetroArchitectureCanvas
            frame={globalFrame}
            warmth={interpolate(local, [0, 38], [0.22, 0.94], { extrapolateRight: 'clamp' })}
            floorY={null}
            ceilingStrips={false}
            moteCount={46}
            brushedSheen={0.22}
          />

          <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
            <defs>
              <linearGradient id="s3a-aisleGlow" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#ffd46e" stopOpacity="0" />
                <stop offset="18%" stopColor="#ffd46e" stopOpacity="0.16" />
                <stop offset="50%" stopColor="#ffeaac" stopOpacity="0.24" />
                <stop offset="82%" stopColor="#ffd46e" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#ffd46e" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="s3a-trailFade" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#ffe294" stopOpacity="0.52" />
                <stop offset="32%" stopColor="#ffe294" stopOpacity="0.06" />
                <stop offset="68%" stopColor="#ffe294" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#fff5d4" stopOpacity="0.68" />
              </linearGradient>
            </defs>

            {/* Subway Carriage Interior Outline */}
            <rect
              x="360"
              y="108"
              width="1200"
              height="680"
              rx="18"
              fill="#0b0d12"
              stroke="#e5b858"
              strokeOpacity="0.34"
              strokeWidth="2"
            />

            {/* Feathered Golden Parted Corridor Path Carved Directly Through Center (ZERO harsh edges!) */}
            <rect
              x={960 - corridorGlowW * 0.65}
              y="112"
              width={corridorGlowW * 1.3}
              height="672"
              fill="url(#s3a-aisleGlow)"
            />

            {/* Screen Doors Snapping Wide Open at y = 788 */}
            <rect
              x={360 - doorSnap * 90}
              y="780"
              width="245"
              height="18"
              rx="4"
              fill="#221b10"
              stroke="#f4c762"
              strokeOpacity="0.7"
              strokeWidth="1.8"
            />
            <rect
              x={1315 + doorSnap * 90}
              y="780"
              width="245"
              height="18"
              rx="4"
              fill="#221b10"
              stroke="#f4c762"
              strokeOpacity="0.7"
              strokeWidth="1.8"
            />

            {/* Yellow Platform Safety Line (Cleanly Crossed!) */}
            <line
              x1="280"
              y1="836"
              x2="1640"
              y2="836"
              stroke="#f6c758"
              strokeWidth="6"
              strokeOpacity="0.78"
              strokeDasharray="28 14"
            />

            {/* Subtle Golden Stride Trail — fades smoothly behind typography so it NEVER cuts through letters! */}
            <line
              x1="960"
              y1="876"
              x2="960"
              y2={heroY + 32}
              stroke="url(#s3a-trailFade)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* All 16 Crowd Members Smoothly Parting Sideways as the Golden Walker Advances! */}
            {baseCrowd.map((p, idx) => {
              // Each row parts smoothly right as the walker approaches within 250px
              const triggerDist = (p.y + 240 - heroY) / 280;
              const yieldAmt = Math.max(0, Math.min(1, triggerDist));
              const smoothYield = yieldAmt * yieldAmt * (3 - 2 * yieldAmt);
              const px = p.x + p.side * p.shift * smoothYield;
              const py = p.y - smoothYield * 16;
              const rot = p.side < 0 ? 180 - smoothYield * 75 : 180 + smoothYield * 75;
              return (
                <OverheadPersonToken
                  key={idx}
                  x={px}
                  y={py}
                  rotation={rot}
                  scale={1.08}
                  tone={smoothYield > 0.35 ? 'yielding' : 'cold'}
                  opacity={0.78 + smoothYield * 0.16}
                  uid={`s3a-p-${idx}`}
                />
              );
            })}

            {/* Resolute Golden Walker Standing Confidently at the Head of the Cleared Corridor */}
            <OverheadPersonToken
              x={960}
              y={heroY}
              rotation={0}
              scale={1.34}
              tone="gold"
              glow={1.0}
              uid="s3a-hero"
            />
          </svg>

          {/* DIEGETIC CORRIDOR TYPOGRAPHY — Lives Inside the Cleared Golden Aisle (ZERO Bottom Subtitle!) */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 405,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 24,
              pointerEvents: 'none',
            }}
          >
            {local >= 46 && (
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 900,
                  fontSize: 64,
                  letterSpacing: '0.14em',
                  color: '#fff7e8',
                  textShadow: '0 4px 26px rgba(0,0,0,0.98), 0 0 22px rgba(255,220,140,0.35)',
                  opacity: line1P,
                  transform: `translateY(${(1 - line1P) * 24}px)`,
                }}
              >
                你敢往前走
              </div>
            )}

            {local >= 74 && (
              <div
                style={{
                  opacity: line2P,
                  transform: `scale(${0.92 + 0.08 * line2P}) translateY(${(1 - line2P) * 20}px)`,
                }}
              >
                <BlazingText text="人群自动为你让路" fontSize={92} tone="gold" />
              </div>
            )}
          </div>

          <ImpactFlash frame={local} at={0} color="rgba(255,222,138,0.72)" peakOpacity={0.68} />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // SUB-SCENE 3B (135..269f): Frontal Wide Golden Open Portal — "世界，其实是有弹性的"
  // =========================================================================
  const t = local - 135; // 0..134
  const openWide = spring({ frame: t, fps, config: { damping: 16, stiffness: 105 } });
  const titleP = spring({ frame: Math.max(0, t - 2), fps, config: { damping: 16, stiffness: 125 } });
  const subP = spring({ frame: Math.max(0, t - 46), fps, config: { damping: 18, stiffness: 115 } });
  const shake = cameraShake(t, [{ at: 2, power: 8, decay: 0.28 }]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#020305', overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          transform: `translate(${shake.x}px, ${shake.y}px) scale(${1 + shake.zoom + pulse * 0.006})`,
        }}
      >
        <MetroArchitectureCanvas
          frame={globalFrame}
          warmth={0.96}
          floorY={800}
          doorSpill={{ width: 960 * openWide, intensity: 0.92, color: 'gold' }}
          showPlatformLine={true}
          ceilingStrips={true}
          moteCount={56}
          brushedSheen={0.48}
        />

        {/* Wide Open Illuminated Steel Doors Framing the Center Typography! */}
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <MetallicElevatorDoors
            openRatio={0.35 + 0.65 * openWide}
            doorLeftX={360}
            doorRightX={1560}
            doorTopY={155}
            doorBottomY={800}
            tone="gold"
            floorNumber="UP"
            seamGlow={0.85}
            uid="s3b"
          >
            {/* Subtle standing commuters stepped politely aside along far-left and far-right margins — well clear of text! */}
            <MetroCommuterSilhouette
              x={432}
              y={792}
              scale={0.88}
              pose="crowd"
              rimColor="#f2ca74"
              rimOpacity={0.56}
              fillColor="#0b0907"
              opacity={0.72}
              uid="s3b-l1"
            />
            <MetroCommuterSilhouette
              x={1488}
              y={792}
              scale={0.88}
              pose="crowd"
              rimColor="#f2ca74"
              rimOpacity={0.56}
              fillColor="#0b0907"
              opacity={0.72}
              uid="s3b-r1"
            />
          </MetallicElevatorDoors>
        </svg>

        {/* DIEGETIC CENTER HEADLINE — Centered Cleanly Inside Upper-Middle Open Portal (Zero Overlap!) */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 292,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 34,
          }}
        >
          <div
            style={{
              opacity: titleP,
              transform: `scale(${0.92 + 0.08 * titleP})`,
            }}
          >
            <BlazingText text="世界，其实是有弹性的" fontSize={100} tone="gold" />
          </div>

          <div
            style={{
              width: interpolate(t, [14, 52], [0, 560], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              height: 2,
              background:
                'linear-gradient(90deg, transparent, #f5c864 22%, #fff5d6 50%, #f5c864 78%, transparent)',
            }}
          />

          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: 54,
              letterSpacing: '0.1em',
              color: '#fff6e4',
              textShadow: '0 4px 24px rgba(0,0,0,0.96)',
              opacity: subP,
              transform: `translateY(${(1 - subP) * 20}px)`,
            }}
          >
            许多看着封死的局   一推就开了
          </div>
        </div>

        <ImpactFlash frame={t} at={2} color="rgba(255,224,148,0.58)" peakOpacity={0.48} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
