import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BountySign,
  DaylightMotes,
  GoldCoin,
  LittleCobra,
  SandstoneSunbeams,
  VillagerCharacter,
  WoodenCrate,
} from '../components/CobraStoryPrimitives';

/**
 * Scene 0 (0.00s - 2.80s, f0..f83):
 * Bright 2.8s Wes-Anderson Market Hook! (Mode A: pure acting + 66px bottom subtitle)
 *  - f0..f40: Sunny bazaar bounty sign ("抓 1 条蛇 = 1 金币") + villager gleaming with fresh gold coin
 *  - f40..f83: Camera smoothly glides right past the sandstone garden wall, revealing a hilarious row
 *    of wooden crates packed with happy baby cobras popping out waiting for lunch!
 */
export const Ep07Scene0Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const signPop = spring({ frame, fps, config: { damping: 13, stiffness: 150 } });
  const coinArc = interpolate(frame, [20, 44], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Smooth cinematic camera glide right (0 -> -640px across our wide 2560px panoramic bazaar!)
  const panX = interpolate(frame, [38, 72], [0, -640], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, #e5f1fa 0%, #f6efe0 46%, #f0dec0 76%, #e4ca9f 100%)',
        overflow: 'hidden',
      }}
    >
      <SandstoneSunbeams mode="warm" opacity={0.44} />
      <DaylightMotes frame={frame} count={14} />

      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0 }}
      >
        <g transform={`translate(${panX}, 0)`}>
          {/* Distant sunlit sandstone bazaar arches */}
          <path
            d="M 80 620 L 80 320 Q 200 220 320 320 L 320 620 Z"
            fill="#f2dfc0"
            stroke="#d9be94"
            strokeWidth="3"
          />
          <path
            d="M 380 620 L 380 320 Q 500 220 620 320 L 620 620 Z"
            fill="#f5e6cc"
            stroke="#d9be94"
            strokeWidth="3"
          />
          <path
            d="M 680 620 L 680 320 Q 800 220 920 320 L 920 620 Z"
            fill="#f2dfc0"
            stroke="#d9be94"
            strokeWidth="3"
          />
          {/* Courtyard palm silhouette on right */}
          <path
            d="M 2220 640 Q 2235 440 2260 280"
            fill="none"
            stroke="#a88156"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d="M 2260 280 Q 2140 230 2070 300 M 2260 280 Q 2200 180 2120 200 M 2260 280 Q 2360 190 2450 250 M 2260 280 Q 2370 280 2440 350"
            fill="none"
            stroke="#5ea076"
            strokeWidth="18"
            strokeLinecap="round"
          />

          {/* Warm sunlit plaza ground */}
          <rect x="-100" y="620" width="2800" height="480" fill="#edd5ac" />
          <line x1="-100" y1="620" x2="2700" y2="620" stroke="#cfa972" strokeWidth="4" />

          {/* LEFT STAGE: Bounty Sign & Happy Villager Catching Gold Coin */}
          <g transform={`translate(510, 694) scale(${0.65 + 0.35 * signPop})`}>
            <BountySign x={0} y={0} scale={1.15} />
          </g>

          <VillagerCharacter x={950} y={606} scale={1.06} mood="trading" frame={frame} />

          {/* Gleaming gold coins arcing smoothly into villager's outstretched palm */}
          {coinArc > 0.02 && (
            <>
              <GoldCoin
                x={interpolate(coinArc, [0, 1], [670, 1068])}
                y={interpolate(coinArc, [0, 0.5, 1], [590, 445, 540])}
                r={28}
                label="1"
                shinePhase={frame * 0.25}
              />
              <GoldCoin
                x={interpolate(coinArc, [0, 1], [690, 1106])}
                y={interpolate(coinArc, [0, 0.5, 1], [610, 480, 562])}
                r={22}
                label="1"
                shinePhase={frame * 0.25 + 1.2}
              />
            </>
          )}

          {/* Dividing Terracotta Courtyard Wall */}
          <g transform="translate(1320, 0)">
            <rect x="0" y="290" width="52" height="560" rx="6" fill="#d99b66" stroke="#a66c3c" strokeWidth="3.5" />
            <rect x="-12" y="274" width="76" height="24" rx="5" fill="#e5b07e" stroke="#a66c3c" strokeWidth="3" />
          </g>

          {/* RIGHT REVEAL (Hidden Behind Wall!): Secret Sunny Cobra Nursery! */}
          <g transform="translate(1520, 0)">
            {/* Back courtyard wall */}
            <rect x="-140" y="340" width="1120" height="280" fill="#f7e7cc" stroke="#d8b98a" strokeWidth="3" />

            {/* Row of Wooden Crates */}
            <WoodenCrate x={150} y={765} w={164} h={108} open={0.85} />
            <WoodenCrate x={375} y={765} w={164} h={108} open={0.85} />
            <WoodenCrate x={600} y={765} w={164} h={108} open={0.85} />
            <WoodenCrate x={265} y={645} w={154} h={100} open={0.85} />
            <WoodenCrate x={490} y={645} w={154} h={100} open={0.85} />

            {/* Cheerful cheeky baby cobras popping up from the open crates! */}
            {[
              { x: 150, y: 716, delay: 48, seed: 1 },
              { x: 375, y: 716, delay: 54, seed: 2 },
              { x: 600, y: 716, delay: 60, seed: 3 },
              { x: 265, y: 598, delay: 56, seed: 4 },
              { x: 490, y: 598, delay: 64, seed: 5 },
            ].map((c, idx) => {
              const pop = spring({
                frame: Math.max(0, frame - c.delay),
                fps,
                config: { damping: 11, stiffness: 170 },
              });
              return (
                <g
                  key={idx}
                  transform={`translate(0, ${(1 - pop) * 56})`}
                  opacity={Math.min(1, pop * 1.4)}
                >
                  <LittleCobra
                    x={c.x}
                    y={c.y}
                    scale={1.06}
                    mood="happy"
                    frame={frame}
                    seed={c.seed}
                    flipX={idx % 2 === 1}
                  />
                </g>
              );
            })}
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
