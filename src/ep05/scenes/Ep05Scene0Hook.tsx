import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { cameraShake } from '../../components/CinemaVfx';
import { AtelierCanvas } from '../components/AtelierCanvas';
import { SealedMonolith } from '../components/ClockworkPrimitives';

/**
 * Scene 0 (global frames 0..82, 0.00s - 2.75s):
 * 2.7-SECOND PAIN-POINT VISUAL HOOK (Mode A: Pure visual drama + 66px bottom hook subtitle!)
 * A pristine, sealed 100%-complete cold steel monolith glides onto the dark slate workbench,
 * only to be bluntly shoved back by an indifferent rejection sweep with a crimson flash.
 */
export const Ep05Scene0Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Box slides proudly into center (0..22f), pauses briefly, then gets shoved coldly back left (36..72f)
  const enterP = spring({ frame, fps, config: { damping: 18, stiffness: 110 } });
  const pushBackP = spring({
    frame: Math.max(0, frame - 37),
    fps,
    config: { damping: 15, stiffness: 145 },
  });

  const boxX = interpolate(enterP, [0, 1], [620, 960]) - pushBackP * 310;
  const tiltDeg = -pushBackP * 4.5;
  const rejectP = interpolate(frame, [36, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Cold rejection pressure sweep line from right edge
  const sweepX = interpolate(pushBackP, [0, 1], [1560, 1020]);
  const sweepOpacity = interpolate(frame, [32, 42, 68, 78], [0, 0.85, 0.45, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const shake = cameraShake(frame, [{ at: 38, power: 7, decay: 0.28 }]);
  const sceneOut = interpolate(frame, [76, 82], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#030406', overflow: 'hidden', opacity: sceneOut }}>
      <AbsoluteFill
        style={{
          transform: `translate(${shake.x}px, ${shake.y}px) scale(${1 + shake.zoom})`,
        }}
      >
        <AtelierCanvas
          frame={frame}
          warmth={0.08}
          gridOpacity={0.26}
          lampIntensity={0.68}
          lampX={boxX}
          tableY={720}
          moteCount={32}
        />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <linearGradient id="s0-streak" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0%" stopColor="#ff4c5c" stopOpacity="0" />
              <stop offset="65%" stopColor="#ff5e6e" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#ffb8c0" stopOpacity="0.95" />
            </linearGradient>
            <radialGradient id="s0-redAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ff4656" stopOpacity={0.28 * rejectP} />
              <stop offset="100%" stopColor="#ff4656" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Cold crimson rejection ambient aura */}
          <ellipse cx={boxX} cy={550} rx={340} ry={220} fill="url(#s0-redAura)" />

          {/* Indifferent distant silhouette seated on far right */}
          <g opacity={0.48}>
            <path
              d="M 1550 720 C 1558 602 1595 552 1656 535 L 1670 509 C 1652 489 1648 453 1656 423 C 1666 389 1702 377 1728 391 C 1752 405 1760 441 1752 475 L 1740 509 L 1756 535 C 1815 552 1855 602 1865 720 Z"
              fill="#070a10"
            />
            <path
              d="M 1554 680 C 1562 599 1596 552 1656 535 L 1670 509 C 1652 489 1648 453 1656 423 C 1666 389 1702 377 1728 391"
              fill="none"
              stroke="#ff7884"
              strokeOpacity={0.25 + rejectP * 0.45}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>

          {/* Sleek curved kinetic push-back speed arcs (ZERO boxy rectangle!) */}
          {sweepOpacity > 0.01 && (
            <g opacity={sweepOpacity}>
              <path
                d={`M ${sweepX + 420} 470 Q ${sweepX + 210} 458 ${sweepX} 472`}
                fill="none"
                stroke="url(#s0-streak)"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d={`M ${sweepX + 480} 540 Q ${sweepX + 230} 532 ${sweepX - 36} 542`}
                fill="none"
                stroke="url(#s0-streak)"
                strokeWidth="4.4"
                strokeLinecap="round"
              />
              <path
                d={`M ${sweepX + 390} 612 Q ${sweepX + 190} 618 ${sweepX + 12} 610`}
                fill="none"
                stroke="url(#s0-streak)"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              {/* Subtle chevron dismissal impact arc */}
              <path
                d={`M ${sweepX - 18} 445 Q ${sweepX - 58} 540 ${sweepX - 18} 635`}
                fill="none"
                stroke="#ff9aa4"
                strokeOpacity="0.72"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* Sealed 100% Matte-Steel Monolith being coldly slid back */}
          <SealedMonolith
            x={boxX}
            y={565}
            scale={1.22}
            tiltDeg={tiltDeg}
            rejectProgress={rejectP}
            show100Tag={true}
            uid="s0-box"
          />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
