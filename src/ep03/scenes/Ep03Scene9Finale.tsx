import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BlazingText } from '../../components/CinemaVfx';
import { AbyssalWaterCanvas } from '../components/AbyssalWaterCanvas';
import {
  AbyssalHumanSilhouette,
  IronChainLine,
  WeatheredIronAnchor,
} from '../components/AnchorPrimitives';

/**
 * Scene 9 (global frames 1946..2069, local 0..123, 64.85s - 69.00s):
 * A24-Grade Poetic Closing Tableau — SPLIT SEA-LEVEL / SEABED CROSS-SECTION (ZERO jitter, ZERO flash spam!):
 *  - Upper 60%: Expansive serene dark-gold dawn sky & mirror horizon. On a dark shoreline ledge
 *    on the right stands a poised upright human silhouette facing the vast golden morning light.
 *  - Lower 40%: Calm translucent deep-sea cutaway beneath the waterline — resting peacefully and
 *    powerlessly on the dark seabed far left lies the colossal weathered iron anchor & severed chain,
 *    left behind in the past forever.
 *  - Crown typography (106px molten-gold Songti): "别用余生，为过去买单" with quiet editorial breathing room.
 */
export const Ep03Scene9Finale: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 1946 + local;
  const { fps } = useVideoConfig();

  const titleP = spring({ frame: Math.max(0, local - 4), fps, config: { damping: 18, stiffness: 105 } });
  const slowDriftScale = interpolate(local, [0, 123], [1.0, 1.032]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#020408', overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `scale(${slowDriftScale})`, transformOrigin: '50% 56%' }}>
        <AbyssalWaterCanvas
          frame={globalFrame}
          warmth={0.95}
          surfaceY={645}
          underwaterRays={0.18}
          bubbleCount={28}
          bubbleSpeed={0.35}
          bubbleOpacity={0.26}
          dawnSun={{ x: 960, y: 635, radius: 145, intensity: 0.92 }}
          seabedY={875}
        />

        {/* Split Sea-Level / Seabed Cross-Section Artwork */}
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <linearGradient id="ep03-cliff" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#171410" />
              <stop offset="45%" stopColor="#090a0e" />
              <stop offset="100%" stopColor="#030407" />
            </linearGradient>
            <linearGradient id="ep03-seabed" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#070a10" />
              <stop offset="100%" stopColor="#020306" />
            </linearGradient>
          </defs>

          {/* Subtle dark ocean floor contour underneath left seabed */}
          <path
            d="M 0 890 Q 380 865 760 905 Q 1120 945 1480 885 L 1920 845 L 1920 1080 L 0 1080 Z"
            fill="url(#ep03-seabed)"
            opacity="0.92"
          />

          {/* Abandoned Heavy Iron Anchor & Severed Chain Resting Silently on Far-Left Seabed */}
          <g opacity="0.82">
            <IronChainLine
              x1={355}
              y1={832}
              x2={530}
              y2={872}
              linkLength={26}
              thickness={5}
              rimColor="#789ac0"
              rimOpacity={0.58}
              frame={globalFrame}
            />
            <WeatheredIronAnchor
              x={332}
              y={835}
              scale={0.8}
              rotation={-62}
              rimColor="#84a8cf"
              rimOpacity={0.64}
              uid="s9-rest"
            />
          </g>

          {/* Sleek Dark Shoreline Promontory on Right above Waterline */}
          <path
            d="M 1180 658 C 1255 642 1355 636 1495 638 L 1920 634 L 1920 1080 L 1165 1080 C 1175 880 1168 745 1180 658 Z"
            fill="url(#ep03-cliff)"
          />
          <path
            d="M 1182 658 C 1255 642 1355 636 1495 638 L 1920 634"
            fill="none"
            stroke="#ffd578"
            strokeOpacity="0.48"
            strokeWidth="2.2"
          />

          {/* Poised Liberated Human Silhouette Standing Lightly on Right Shore Facing Dawn */}
          <AbyssalHumanSilhouette
            x={1375}
            y={640}
            scale={1.06}
            pose="shore"
            rimColor="#ffd67c"
            rimOpacity={0.92}
            frame={globalFrame}
            uid="s9-shore"
          />
        </svg>

        {/* Sculptural Crown Closing Aphorism Floating in Serene Dawn Sky */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 148,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 22,
            opacity: titleP,
            transform: `translateY(${(1 - titleP) * 24}px)`,
          }}
        >
          <BlazingText text="别用余生，为过去买单" fontSize={106} tone="gold" />
          <div
            style={{
              width: interpolate(local, [10, 52], [0, 520], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              height: 2,
              background:
                'linear-gradient(90deg, transparent, #f4c660 25%, #fff4d4 50%, #f4c660 75%, transparent)',
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
