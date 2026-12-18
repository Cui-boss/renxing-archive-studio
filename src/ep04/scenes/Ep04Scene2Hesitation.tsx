import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MetroArchitectureCanvas } from '../components/MetroArchitectureCanvas';
import {
  MetallicElevatorDoors,
  MetroCommuterSilhouette,
  OverheadPersonToken,
} from '../components/ElevatorPrimitives';

/**
 * Scene 2 (global frames 120..544, local 0..424, 4.00s - 18.13s):
 * PURE CINEMA VISUAL STORYTELLING — ZERO on-screen text cards or competing labels!
 * The audience relaxes completely: watches crisp physical acting while reading ONLY the single bottom subtitle.
 *  - 2A (0..149f):   Front architectural elevator doors slide open on a packed cold-blue cabin.
 *                    Foreground commuter leans forward tentatively, hesitates, steps back — doors shut coldly.
 *  - 2B (150..299f): Crisp Top-Down Subway Platform view. Yellow safety line across center.
 *                    Hesitant outsider emits faint trembling gray ripples; 16 interior passengers remain frozen stone.
 *  - 2C (300..424f): Intimate Door Seam Close-Up + Riser into 18.15s Drop.
 *                    The outsider squares shoulders, lifts chin, and a blazing golden light ignites along the seam!
 */
export const Ep04Scene2Hesitation: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 120 + local;
  const { fps } = useVideoConfig();

  // =========================================================================
  // SUB-SCENE 2A (0..149f): Elevator Opens -> Packed Crowd -> Hesitant Step Back -> Doors Shut
  // =========================================================================
  if (local < 150) {
    const fadeIn = interpolate(local, [0, 12], [0, 1], { extrapolateRight: 'clamp' });

    // Door opens smoothly (f8..f34), stays open while commuter hesitates, then coldly closes (f112..f142)
    const openIn = interpolate(local, [8, 34], [0, 0.92], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const closeOut = interpolate(local, [112, 142], [0.92, 0.04], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const openRatio = local < 112 ? openIn : closeOut;

    // Foreground hesitant commuter: creeps forward toward threshold (f38..f68), pauses nervously, recoils back (f82..f112)
    const creep = interpolate(local, [36, 68, 84, 114], [0, 48, 44, -26], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const zoom = interpolate(local, [0, 149], [1.0, 1.04]);

    // Dense immovable crowd tightly packed inside the cabin
    const cabinCrowd = [
      { x: 645, y: 760, s: 1.06, op: 0.72 },
      { x: 745, y: 746, s: 1.02, op: 0.65 },
      { x: 855, y: 752, s: 1.05, op: 0.7 },
      { x: 960, y: 742, s: 1.03, op: 0.68 },
      { x: 1065, y: 752, s: 1.05, op: 0.7 },
      { x: 1175, y: 746, s: 1.02, op: 0.65 },
      { x: 1275, y: 760, s: 1.06, op: 0.72 },
      // Front row right at threshold (forming a cold wall)
      { x: 695, y: 785, s: 1.15, op: 0.94 },
      { x: 825, y: 788, s: 1.18, op: 0.96 },
      { x: 960, y: 786, s: 1.18, op: 0.98 },
      { x: 1095, y: 788, s: 1.18, op: 0.96 },
      { x: 1225, y: 785, s: 1.15, op: 0.94 },
    ];

    return (
      <AbsoluteFill style={{ backgroundColor: '#020305', overflow: 'hidden', opacity: fadeIn }}>
        <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: '50% 48%' }}>
          <MetroArchitectureCanvas
            frame={globalFrame}
            warmth={0.02}
            crimsonTint={interpolate(local, [78, 138], [0, 0.24], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })}
            floorY={790}
            doorSpill={{
              width: openRatio * 780,
              intensity: openRatio * 0.72,
              color: local > 90 ? 'crimson' : 'cold',
            }}
            showPlatformLine={true}
            moteCount={36}
            brushedSheen={0.58}
          />

          <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
            <MetallicElevatorDoors
              openRatio={openRatio}
              doorLeftX={520}
              doorRightX={1400}
              doorTopY={168}
              doorBottomY={790}
              tone={local > 95 ? 'crimson' : 'cold'}
              floorNumber="12"
              seamGlow={0.3}
              uid="s2a"
            >
              {/* Packed cold crowd standing completely frozen inside */}
              {cabinCrowd.map((p, idx) => (
                <MetroCommuterSilhouette
                  key={idx}
                  x={p.x}
                  y={p.y}
                  scale={p.s}
                  pose="crowd"
                  rimColor={local > 95 ? '#d47882' : '#7eb7e6'}
                  rimOpacity={0.58}
                  fillColor="#060a12"
                  opacity={p.op}
                  uid={`s2a-c-${idx}`}
                />
              ))}
            </MetallicElevatorDoors>

            {/* Foreground Hesitant Outsider standing off-center left, leaning in & pulling back */}
            <MetroCommuterSilhouette
              x={440 + creep}
              y={868}
              scale={1.36}
              pose="hesitate"
              facing="right"
              rimColor={local > 84 ? '#ff7a86' : '#a8d4fa'}
              rimOpacity={0.86}
              fillColor="#05070b"
              uid="s2a-hero"
            />
          </svg>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // SUB-SCENE 2B (150..299f): Overhead Architectural Subway View — Frozen Immovable Crowd
  // =========================================================================
  if (local < 300) {
    const t = local - 150; // 0..149
    const enter = spring({ frame: t, fps, config: { damping: 18, stiffness: 110 } });

    // Subtle nervous shifting of hesitant commuter outside the yellow platform line
    const heroX = 960 + Math.sin(t * 0.085) * 42;
    const heroY = 742 + Math.sin(t * 0.06) * 10;

    // 16 interior passengers standing strictly immovable inside the carriage (above y=575)
    const passengers = [
      // Back rows
      { x: 560, y: 215, rot: 176 },
      { x: 700, y: 208, rot: 184 },
      { x: 840, y: 218, rot: 178 },
      { x: 960, y: 205, rot: 180 },
      { x: 1080, y: 218, rot: 182 },
      { x: 1220, y: 208, rot: 175 },
      { x: 1360, y: 215, rot: 185 },
      // Middle dense cluster
      { x: 630, y: 342, rot: 178 },
      { x: 780, y: 334, rot: 182 },
      { x: 960, y: 345, rot: 180 },
      { x: 1140, y: 334, rot: 178 },
      { x: 1290, y: 342, rot: 184 },
      // Front doorway wall — completely blocking entry!
      { x: 735, y: 472, rot: 182 },
      { x: 882, y: 466, rot: 180 },
      { x: 1038, y: 466, rot: 180 },
      { x: 1185, y: 472, rot: 178 },
    ];

    const ripplePhase1 = (t % 58) / 58;
    const ripplePhase2 = ((t + 29) % 58) / 58;

    return (
      <AbsoluteFill style={{ backgroundColor: '#020305', overflow: 'hidden', opacity: enter }}>
        <MetroArchitectureCanvas
          frame={globalFrame}
          warmth={0}
          crimsonTint={interpolate(t, [0, 149], [0.1, 0.34])}
          floorY={null}
          ceilingStrips={false}
          moteCount={26}
          brushedSheen={0.18}
        />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          {/* Subway Carriage Interior Floor Zone */}
          <rect
            x="410"
            y="110"
            width="1100"
            height="462"
            rx="16"
            fill="#090e18"
            stroke="#5a88b8"
            strokeOpacity="0.32"
            strokeWidth="2"
          />

          {/* Subtle carriage aisle rails */}
          <line x1="450" y1="278" x2="1470" y2="278" stroke="#6aa0d8" strokeOpacity="0.1" strokeWidth="1.5" />
          <line x1="450" y1="406" x2="1470" y2="406" stroke="#6aa0d8" strokeOpacity="0.1" strokeWidth="1.5" />

          {/* Open Screen-Door Jambs at y = 572 */}
          <rect x="410" y="564" width="245" height="18" rx="4" fill="#18202c" stroke="#6898c8" strokeOpacity="0.5" strokeWidth="1.5" />
          <rect x="1265" y="564" width="245" height="18" rx="4" fill="#18202c" stroke="#6898c8" strokeOpacity="0.5" strokeWidth="1.5" />

          {/* Iconic Yellow Platform Safety Line (y = 626) */}
          <line
            x1="310"
            y1="626"
            x2="1610"
            y2="626"
            stroke="#eab949"
            strokeWidth="6"
            strokeOpacity="0.72"
            strokeDasharray="28 14"
          />

          {/* Cold Rigid Psychological Barrier Line across doorway */}
          <line
            x1="670"
            y1="540"
            x2="1250"
            y2="540"
            stroke="#ff6874"
            strokeWidth="3"
            strokeOpacity={0.28 + Math.sin(t * 0.14) * 0.12}
            strokeDasharray="10 10"
          />

          {/* Frozen Immovable Interior Passengers (Zero movement!) */}
          {passengers.map((p, idx) => (
            <OverheadPersonToken
              key={idx}
              x={p.x}
              y={p.y}
              rotation={p.rot}
              scale={1.12}
              tone="cold"
              opacity={0.92}
              uid={`s2b-p-${idx}`}
            />
          ))}

          {/* Weak, Uncertain Dashed Ripples Radiating From Hesitant Outsider */}
          <circle
            cx={heroX}
            cy={heroY}
            r={44 + ripplePhase1 * 110}
            fill="none"
            stroke="#8cb6df"
            strokeWidth="2"
            strokeDasharray="7 9"
            opacity={(1 - ripplePhase1) * 0.45}
          />
          <circle
            cx={heroX}
            cy={heroY}
            r={44 + ripplePhase2 * 110}
            fill="none"
            stroke="#ff7a86"
            strokeWidth="1.8"
            strokeDasharray="6 10"
            opacity={(1 - ripplePhase2) * 0.35}
          />

          {/* Hesitant Outsider pacing nervously behind the yellow line */}
          <OverheadPersonToken
            x={heroX}
            y={heroY}
            rotation={Math.sin(t * 0.085) * 14}
            scale={1.22}
            tone="crimson"
            glow={0.35}
            uid="s2b-hero"
          />
        </svg>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // SUB-SCENE 2C (300..424f): Door Seam Close-Up -> Posture Straightens -> Golden Riser!
  // =========================================================================
  const t = local - 300; // 0..124
  const tension = interpolate(t, [0, 124], [0, 1]);
  const zoom = interpolate(t, [0, 124], [1.0, 1.14]);
  const goldIgnite = interpolate(t, [52, 124], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const seamCrack = interpolate(t, [92, 124], [2, 22], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#020305', overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: '50% 48%' }}>
        <MetroArchitectureCanvas
          frame={globalFrame}
          warmth={goldIgnite * 0.78}
          crimsonTint={(1 - goldIgnite) * 0.25}
          floorY={820}
          doorSpill={
            goldIgnite > 0.05
              ? { width: 40 + goldIgnite * 220, intensity: goldIgnite * 0.92, color: 'gold' }
              : null
          }
          ceilingStrips={true}
          moteCount={42}
          brushedSheen={0.72}
        />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <radialGradient id="s2c-seamHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffe59e" stopOpacity={0.12 + goldIgnite * 0.56} />
              <stop offset="50%" stopColor="#f0a832" stopOpacity={0.04 + goldIgnite * 0.22} />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="s2c-doorL" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#080b10" />
              <stop offset="78%" stopColor="#121822" />
              <stop offset="100%" stopColor="#1e2633" />
            </linearGradient>
            <linearGradient id="s2c-doorR" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0%" stopColor="#080b10" />
              <stop offset="78%" stopColor="#121822" />
              <stop offset="100%" stopColor="#1e2633" />
            </linearGradient>
          </defs>

          {/* Giant Tightly Framed Brushed-Steel Doors About to Part */}
          <rect x="0" y="0" width={960 - seamCrack / 2} height="820" fill="url(#s2c-doorL)" />
          <rect x={960 + seamCrack / 2} y="0" width={960 - seamCrack / 2} height="820" fill="url(#s2c-doorR)" />

          {/* Glowing Vertical Golden Crack Gathering Force Right Through Center */}
          <ellipse cx="960" cy="440" rx={140 + goldIgnite * 240} ry={340 + goldIgnite * 120} fill="url(#s2c-seamHalo)" />
          <rect
            x={960 - seamCrack / 2}
            y="0"
            width={seamCrack}
            height="820"
            fill={goldIgnite > 0.2 ? '#ffdf8c' : '#85bcf0'}
            opacity={0.35 + goldIgnite * 0.65}
          />
          <line
            x1="960"
            y1="0"
            x2="960"
            y2="820"
            stroke="#ffffff"
            strokeWidth={1.5 + goldIgnite * 3}
            opacity={0.25 + goldIgnite * 0.75}
          />

          {/* Centered Hero Silhouette Facing the Seam — Spine Straightens, Rim Ignites Molten Gold! */}
          <MetroCommuterSilhouette
            x={960}
            y={868 - tension * 18}
            scale={1.48}
            pose={t < 58 ? 'hesitate' : 'stand'}
            rimColor={goldIgnite > 0.25 ? '#ffd670' : '#8ac4f4'}
            rimOpacity={0.62 + goldIgnite * 0.36}
            fillColor="#040508"
            uid="s2c-hero"
          />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
