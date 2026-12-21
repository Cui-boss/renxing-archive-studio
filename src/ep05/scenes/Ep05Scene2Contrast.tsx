import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AtelierCanvas } from '../components/AtelierCanvas';
import { GearSocket, PrecisionGear, SealedMonolith } from '../components/ClockworkPrimitives';

/**
 * Scene 2 (global frames 184..499, local 0..315, 6.13s - 16.63s):
 * PURE VISUAL ACTING & MECHANICAL METAPHOR (Mode A: ZERO on-screen sentence cards! Bottom 66px subtitles only!)
 *  - 2A (local 0..151):   Cold Slate Table — Immaculate 100% Sealed Cube presented -> inspected with
 *                         cold red caliper flaw lines -> bluntly pushed back into shadow.
 *  - 2B (local 152..315): Lonely Plucked Guitar Breakdown — Overhead Obsidian Swiss Clockwork Matrix
 *                         (6 dormant interlocking steel gears frozen around ONE glowing empty center socket).
 *                         The missing 10% golden master gear descends millimeter by millimeter above the axle,
 *                         building visceral anticipation right into the 16.65s Trap Drop!
 */
export const Ep05Scene2Contrast: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 184 + local;
  const { fps } = useVideoConfig();

  // =========================================================================
  // SUB-SCENE 2A (local 0..151): Sealed 100% Perfect Monolith Coldly Rejected
  // =========================================================================
  if (local < 152) {
    const slideIn = spring({ frame: local, fps, config: { damping: 18, stiffness: 88 } });
    // Rejection pushback starts at local f72 (global f256 = 8.53s)
    const pushBack = spring({
      frame: Math.max(0, local - 72),
      fps,
      config: { damping: 16, stiffness: 115 },
    });

    const boxX = interpolate(slideIn, [0, 1], [680, 960]) - pushBack * 290;
    const rejectP = interpolate(local, [62, 86], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    // Subtle red drafting caliper inspection lines probing the sealed cube (local 34..78)
    const scanOpacity = interpolate(local, [30, 44, 72, 92], [0, 0.78, 0.78, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const scanY = interpolate(local, [34, 72], [350, 620], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    const fadeOut = interpolate(local, [144, 151], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <AbsoluteFill style={{ backgroundColor: '#030406', overflow: 'hidden', opacity: fadeOut }}>
        <AtelierCanvas
          frame={globalFrame}
          warmth={0.1}
          gridOpacity={0.28}
          lampIntensity={0.72}
          lampX={boxX}
          tableY={725}
          moteCount={34}
        />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <linearGradient id="s2a-scanBeam" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ff5868" stopOpacity="0" />
              <stop offset="25%" stopColor="#ff5868" stopOpacity="0.82" />
              <stop offset="50%" stopColor="#ffbac2" stopOpacity="0.95" />
              <stop offset="75%" stopColor="#ff5868" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#ff5868" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Indifferent distant silhouette seated across the conference table (right side, cold rim) */}
          <g opacity={0.55}>
            <path
              d="M 1520 725 C 1528 605 1565 555 1626 538 L 1640 512 C 1622 492 1618 456 1626 426 C 1636 392 1672 380 1698 394 C 1722 408 1730 444 1722 478 L 1710 512 L 1726 538 C 1785 555 1825 605 1835 725 Z"
              fill="#070a10"
            />
            <path
              d="M 1524 685 C 1532 602 1566 555 1626 538 L 1640 512 C 1622 492 1618 456 1626 426 C 1636 392 1672 380 1698 394"
              fill="none"
              stroke="#6b93be"
              strokeOpacity="0.52"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>

          {/* Sealed 100% Matte-Steel Monolith */}
          <SealedMonolith
            x={boxX}
            y={555}
            scale={1.24}
            tiltDeg={-pushBack * 3.2}
            rejectProgress={rejectP}
            show100Tag={true}
            uid="s2a-box"
          />

          {/* Cold Critic Inspection Laser Line & Minimal Corner Bracket Reticle */}
          {scanOpacity > 0.01 && (
            <g opacity={scanOpacity}>
              <line x1={boxX - 250} y1={scanY} x2={boxX + 250} y2={scanY} stroke="url(#s2a-scanBeam)" strokeWidth="3" />
              {/* Crisp red target corners */}
              <path d={`M ${boxX - 230} 370 L ${boxX - 230} 342 L ${boxX - 202} 342`} fill="none" stroke="#ff6674" strokeWidth="2.6" />
              <path d={`M ${boxX + 230} 370 L ${boxX + 230} 342 L ${boxX + 202} 342`} fill="none" stroke="#ff6674" strokeWidth="2.6" />
              <path d={`M ${boxX - 230} 670 L ${boxX - 230} 698 L ${boxX - 202} 698`} fill="none" stroke="#ff6674" strokeWidth="2.6" />
              <path d={`M ${boxX + 230} 670 L ${boxX + 230} 698 L ${boxX + 202} 698`} fill="none" stroke="#ff6674" strokeWidth="2.6" />
            </g>
          )}
        </svg>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // SUB-SCENE 2B (local 152..315): Overhead Dormant Clockwork Matrix + Missing 10% Golden Gear!
  // =========================================================================
  const t = local - 152; // 0..163
  const fadeIn = interpolate(t, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
  const zoomIn = interpolate(t, [0, 163], [0.96, 1.07]);
  const socketPulse = 0.5 + 0.5 * Math.sin(t * 0.14);

  // Surrounding 6 dormant gears are frozen solid, waiting for the central golden master gear!
  // Subtle micro-twitch at t=75 as the golden gear nears alignment
  const hoverGearAppear = interpolate(t, [48, 72], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Master golden gear descends steadily from y=170 down to y=448 (hovering just 22px above socket at y=470!)
  const hoverGearY = interpolate(t, [52, 150, 163], [160, 444, 452], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const hoverGearScale = interpolate(t, [52, 155], [1.22, 1.04], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Subtle rotating alignment ticks right before Drop!
  const alignRot = interpolate(t, [52, 163], [-28, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Dormant steel clockwork layout surrounding center socket (960, 470, r=112) with exact meshing clearance!
  const dormantGears = [
    { x: 762, y: 356, r: 122, teeth: 16, spokes: 5, rot: 12 },
    { x: 1158, y: 356, r: 122, teeth: 16, spokes: 5, rot: -8 },
    { x: 762, y: 584, r: 122, teeth: 16, spokes: 5, rot: 20 },
    { x: 1158, y: 584, r: 122, teeth: 16, spokes: 5, rot: 4 },
    { x: 564, y: 470, r: 108, teeth: 14, spokes: 5, rot: 15 },
    { x: 1356, y: 470, r: 108, teeth: 14, spokes: 5, rot: -15 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: '#030406', overflow: 'hidden', opacity: fadeIn }}>
      <AbsoluteFill style={{ transform: `scale(${zoomIn})`, transformOrigin: '50% 44%' }}>
        <AtelierCanvas
          frame={globalFrame}
          warmth={interpolate(t, [40, 163], [0.16, 0.56], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })}
          gridOpacity={0.32}
          lampIntensity={0.78}
          lampX={960}
          tableY={null}
          moteCount={42}
        />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          {/* Precision Outer Horology Ring Framing the Clockwork */}
          <circle
            cx={960}
            cy={470}
            r={395}
            fill="none"
            stroke="#6e92ba"
            strokeOpacity="0.22"
            strokeWidth="1.6"
            strokeDasharray="6 10"
          />
          <circle
            cx={960}
            cy={470}
            r={418}
            fill="none"
            stroke="#e8b856"
            strokeOpacity={0.14 + 0.16 * socketPulse}
            strokeWidth="1.2"
          />

          {/* 6 Interlocking Dormant Cold-Steel Gears (Frozen completely still!) */}
          {dormantGears.map((g, idx) => (
            <PrecisionGear
              key={idx}
              x={g.x}
              y={g.y}
              outerR={g.r}
              teeth={g.teeth}
              spokes={g.spokes}
              rotation={g.rot}
              tone="cold"
              opacity={0.92}
              uid={`s2b-d-${idx}`}
            />
          ))}

          {/* Empty Luminous Center Bearing Socket (the deliberate 10% void!) */}
          <GearSocket
            x={960}
            y={470}
            radius={116}
            pulse={socketPulse}
            rotation={t * 0.45}
            uid="s2b-sock"
          />

          {/* Vertical Golden Alignment Laser Guide connecting hovering gear to center axle */}
          {hoverGearAppear > 0.02 && (
            <line
              x1={960}
              y1={hoverGearY + 20}
              x2={960}
              y2={470}
              stroke="#ffd874"
              strokeOpacity={0.62 * hoverGearAppear}
              strokeWidth="2"
              strokeDasharray="6 6"
            />
          )}

          {/* Missing 10% Radiant Golden Master Gear Descending into Place */}
          {hoverGearAppear > 0.01 && (
            <g transform={`translate(960, ${hoverGearY.toFixed(1)}) scale(${hoverGearScale.toFixed(3)})`}>
              <PrecisionGear
                x={0}
                y={0}
                outerR={112}
                teeth={14}
                spokes={5}
                rotation={alignRot}
                tone="litGold"
                glowOpacity={0.85 + 0.15 * socketPulse}
                opacity={hoverGearAppear}
                uid="s2b-master"
              />
            </g>
          )}
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
