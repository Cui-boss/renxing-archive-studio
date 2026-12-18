import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BlazingText } from '../../components/CinemaVfx';
import { MetroArchitectureCanvas } from '../components/MetroArchitectureCanvas';
import { MetallicElevatorDoors, MetroCommuterSilhouette } from '../components/ElevatorPrimitives';

/**
 * Scene 8 (global frames 1935..2069, local 0..134, 64.50s - 69.00s):
 * A24-GRADE POETIC CLOSING TABLEAU (ZERO bottom subtitle, ONE monumental two-line closing aphorism!):
 *  - Symmetrical wide-open brushed-steel portal flooded with warm golden morning corridor light.
 *  - A poised silhouette strides calmly forward into the radiant passage while side silhouettes stand respectfully clear.
 *  - Crowning the open dark-gold architectural sky above the doorway rests the single quiet closing truth:
 *      "你若笃定向前"
 *      "世界自会为你让路"
 */
export const Ep04Scene8Finale: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 1935 + local;
  const { fps } = useVideoConfig();

  const openP = spring({ frame: local, fps, config: { damping: 18, stiffness: 90 } });
  const titleP = spring({
    frame: Math.max(0, local - 24),
    fps,
    config: { damping: 18, stiffness: 100 },
  });
  const slowPush = interpolate(local, [0, 134], [1.0, 1.036]);
  const walkScale = interpolate(local, [0, 134], [1.24, 1.08]);
  const walkY = interpolate(local, [0, 134], [915, 855]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#020305', overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `scale(${slowPush})`, transformOrigin: '50% 62%' }}>
        <MetroArchitectureCanvas
          frame={globalFrame}
          warmth={0.98}
          floorY={845}
          doorSpill={{ width: 920 * (0.4 + 0.6 * openP), intensity: 0.96, color: 'gold' }}
          showPlatformLine={true}
          ceilingStrips={true}
          moteCount={56}
          brushedSheen={0.44}
        />

        {/* Wide Open Golden Portal & Poised Figure Stepping Into Dawn Light */}
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <radialGradient id="s8-corridorDawn" cx="50%" cy="62%" r="54%">
              <stop offset="0%" stopColor="#fff8e2" stopOpacity="0.82" />
              <stop offset="32%" stopColor="#ffd36b" stopOpacity="0.38" />
              <stop offset="72%" stopColor="#c47818" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>

          <MetallicElevatorDoors
            openRatio={0.42 + 0.58 * openP}
            doorLeftX={460}
            doorRightX={1460}
            doorTopY={418}
            doorBottomY={845}
            tone="gold"
            floorNumber={null}
            seamGlow={0.9}
            uid="s8"
          >
            {/* Radiant Golden Morning Horizon Deep Inside the Open Corridor */}
            <ellipse cx="960" cy="680" rx="460" ry="260" fill="url(#s8-corridorDawn)" />

            {/* Subtle Perspective Golden Corridor Floor Lines Leading Into Light */}
            <line x1="760" y1="845" x2="900" y2="660" stroke="#ffe398" strokeOpacity="0.36" strokeWidth="2" />
            <line x1="1160" y1="845" x2="1020" y2="660" stroke="#ffe398" strokeOpacity="0.36" strokeWidth="2" />

            {/* Side Silhouettes Calmly Yielded Along Outer Margins */}
            <MetroCommuterSilhouette
              x={575}
              y={836}
              scale={0.94}
              pose="crowd"
              rimColor="#f2ca74"
              rimOpacity={0.52}
              fillColor="#0b0907"
              opacity={0.7}
              uid="s8-l"
            />
            <MetroCommuterSilhouette
              x={1345}
              y={836}
              scale={0.94}
              pose="crowd"
              rimColor="#f2ca74"
              rimOpacity={0.52}
              fillColor="#0b0907"
              opacity={0.7}
              uid="s8-r"
            />
          </MetallicElevatorDoors>

          {/* Poised Protagonist Walking Calmly & Resolutely Into the Golden Passage */}
          <MetroCommuterSilhouette
            x={960}
            y={walkY}
            scale={walkScale}
            pose="stride"
            rimColor="#ffe49e"
            rimOpacity={0.96}
            fillColor="#060504"
            uid="s8-hero"
          />
        </svg>

        {/* ONE Monumental Two-Line Closing Aphorism Crowning the Open Architectural Sky */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 96,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
            opacity: titleP,
            transform: `translateY(${(1 - titleP) * 20}px)`,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: 60,
              letterSpacing: '0.16em',
              color: '#fff6e4',
              textShadow: '0 4px 24px rgba(0,0,0,0.95)',
            }}
          >
            你若笃定向前
          </div>
          <BlazingText text="世界自会为你让路" fontSize={106} tone="gold" />
          <div
            style={{
              width: interpolate(local, [28, 72], [0, 520], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              height: 2,
              marginTop: 8,
              background:
                'linear-gradient(90deg, transparent, #f4c660 25%, #fff4d4 50%, #f4c660 75%, transparent)',
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
