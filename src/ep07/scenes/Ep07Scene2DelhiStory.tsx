import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BountySign,
  DaylightMotes,
  GoldCoin,
  GovernorCharacter,
  LittleCobra,
  SandstoneSunbeams,
  VillagerCharacter,
  WoodenCrate,
} from '../components/CobraStoryPrimitives';

/**
 * Scene 2 (6.13s - 16.63s, global f184..f499, local f0..f315):
 * Bright 3-Act Wes-Anderson Sunlit Delhi Market Comedy! (Mode A: pure acting + 66px bottom subtitle)
 *  - Act 2A (f0..f107): Governor startled by cheeky cobras in plaza -> slams Bounty Sign!
 *  - Act 2B (f108..f191): Citizens line up trading snakes for gold coins; Governor smugly sips tea!
 *  - Act 2C (f192..f315): Secret sunny courtyard cobra farm — lightbulb epiphany, eggs hatching & crates stacking!
 */
export const Ep07Scene2DelhiStory: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ================= ACT 2A: f0..f107 =================
  if (frame < 108) {
    const f = frame;
    const signDrop = spring({
      frame: Math.max(0, f - 46),
      fps,
      config: { damping: 12, stiffness: 170 },
    });
    const isStartled = f < 46;

    return (
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, #dfeef9 0%, #f6eedc 48%, #eed9b6 76%, #e3c79b 100%)',
          overflow: 'hidden',
        }}
      >
        <SandstoneSunbeams mode="warm" opacity={0.42} />
        <DaylightMotes frame={frame} count={12} />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          {/* Colonial sandstone arched facade */}
          <rect x="180" y="190" width="1560" height="440" rx="18" fill="#f7ead2" stroke="#d5b88a" strokeWidth="3" />
          {[320, 640, 960, 1280, 1600].map((ax) => (
            <path
              key={ax}
              d={`M ${ax - 95} 630 L ${ax - 95} 360 Q ${ax} 265 ${ax + 95} 360 L ${ax + 95} 630 Z`}
              fill="#ecdbb9"
              stroke="#cfa972"
              strokeWidth="2.5"
            />
          ))}

          {/* Sunlit plaza floor */}
          <rect x="0" y="630" width="1920" height="450" fill="#ebd3ab" />
          <line x1="0" y1="630" x2="1920" y2="630" stroke="#cda46b" strokeWidth="4" />

          {/* Cheeky cobras poking out of sunlit terracotta planters */}
          <g transform="translate(1320, 745)">
            <ellipse cx="0" cy="48" rx="92" ry="26" fill="#639e68" />
            <ellipse cx="48" cy="34" rx="68" ry="24" fill="#74b378" />
            <LittleCobra x={-26} y={24} scale={1.15} mood="peek" frame={f} seed={1} flipX />
            <LittleCobra x={62} y={32} scale={0.98} mood="happy" frame={f} seed={2} flipX />
            <LittleCobra x={145} y={48} scale={0.86} mood="peek" frame={f} seed={3} flipX />
          </g>

          {/* Startled -> Determined Governor */}
          <GovernorCharacter
            x={isStartled ? 620 : 580}
            y={592}
            scale={1.12}
            mood={isStartled ? 'startled' : 'smug'}
            frame={f}
          />

          {/* Heavy Wooden Bounty Sign Slams Down at f46! */}
          {f >= 44 && (
            <g transform={`translate(980, ${interpolate(signDrop, [0, 1], [320, 686])})`}>
              <BountySign x={0} y={0} scale={1.26} />
            </g>
          )}
        </svg>
      </AbsoluteFill>
    );
  }

  // ================= ACT 2B: f108..f191 =================
  if (frame < 192) {
    const f = frame - 108;
    const coinWave = (idx: number) =>
      interpolate(f, [14 + idx * 14, 38 + idx * 14], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      });

    return (
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, #e1f1fb 0%, #faf2e2 48%, #f1ddb8 76%, #e5c89b 100%)',
          overflow: 'hidden',
        }}
      >
        <SandstoneSunbeams mode="golden" opacity={0.44} />
        <DaylightMotes frame={frame} count={14} />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          {/* Clean sunlit boulevard arches — zero cobras in sight! */}
          <rect x="140" y="200" width="1640" height="430" rx="18" fill="#faf0dc" stroke="#d8bb8c" strokeWidth="3" />
          {[340, 740, 1140, 1540].map((ax) => (
            <path
              key={ax}
              d={`M ${ax - 115} 630 L ${ax - 115} 350 Q ${ax} 250 ${ax + 115} 350 L ${ax + 115} 630 Z`}
              fill="#f1e1c1"
              stroke="#d3ae76"
              strokeWidth="2.5"
            />
          ))}
          <rect x="0" y="630" width="1920" height="450" fill="#edd5ac" />
          <line x1="0" y1="630" x2="1920" y2="630" stroke="#cda46b" strokeWidth="4" />

          {/* Clean green bushes (no snakes!) */}
          <ellipse cx="260" cy="656" rx="90" ry="30" fill="#77b57c" />
          <ellipse cx="1660" cy="656" rx="86" ry="28" fill="#77b57c" />

          {/* Sunlit Bounty Exchange Counter in Center */}
          <g transform="translate(880, 620)">
            <rect x="-130" y="-12" width="260" height="190" rx="10" fill="#c79256" stroke="#855829" strokeWidth="3.5" />
            <rect x="-148" y="-26" width="296" height="24" rx="6" fill="#dfb074" stroke="#855829" strokeWidth="3" />
            {/* Stack of gold coins gleaming on counter */}
            <GoldCoin x={-32} y={-44} r={20} label="" shinePhase={f * 0.2} />
            <GoldCoin x={0} y={-48} r={22} label="¥" shinePhase={f * 0.2 + 0.7} />
            <GoldCoin x={34} y={-44} r={20} label="" shinePhase={f * 0.2 + 1.4} />
          </g>

          {/* Villagers trading happily on left */}
          <VillagerCharacter x={540} y={596} scale={1.08} mood="trading" frame={f} />

          {/* Sparkling gold coins arcing from counter to villager */}
          {[0, 1, 2].map((idx) => {
            const p = coinWave(idx);
            if (p <= 0.01) return null;
            return (
              <GoldCoin
                key={idx}
                x={interpolate(p, [0, 1], [860, 646 - idx * 14])}
                y={interpolate(p, [0, 0.5, 1], [568, 430 - idx * 18, 535])}
                r={24}
                label="1"
                shinePhase={f * 0.3 + idx}
              />
            );
          })}

          {/* Smug Governor on right sipping hot tea proudly! */}
          <GovernorCharacter x={1350} y={596} scale={1.1} flipX mood="smug" frame={f} holdingTea />

          {/* Tiny crisp green checkmark halo near clean street */}
          <g transform={`translate(1350, 290) scale(${spring({ frame: Math.max(0, f - 24), fps, config: { damping: 14 } })})`}>
            <circle cx="0" cy="0" r="36" fill="#e6f7ec" stroke="#3aa16c" strokeWidth="4" />
            <path d="M -15 0 L -4 12 L 18 -12" fill="none" stroke="#2d8c5a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      </AbsoluteFill>
    );
  }

  // ================= ACT 2C: f192..f315 (Secret Courtyard Cobra Farm!) =================
  const f = frame - 192;
  const bulbPop = spring({
    frame: Math.max(0, f - 16),
    fps,
    config: { damping: 11, stiffness: 180 },
  });
  const farmPhase = f >= 40;
  const crateScale = (delay: number) =>
    spring({ frame: Math.max(0, f - delay), fps, config: { damping: 12, stiffness: 160 } });

  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, #f8f0dc 0%, #f5e5c6 52%, #ebd0a2 100%)',
        overflow: 'hidden',
      }}
    >
      <SandstoneSunbeams mode="warm" opacity={0.40} />
      <DaylightMotes frame={frame} count={14} />

      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        {/* Cozy enclosed sunlit terracotta courtyard */}
        <rect x="130" y="160" width="1660" height="490" rx="16" fill="#f7ebd4" stroke="#d1ab76" strokeWidth="3.5" />
        {/* Warm sunlit arched courtyard door on far left */}
        <path d="M 210 650 L 210 380 Q 305 300 400 380 L 400 650 Z" fill="#c78a52" stroke="#8e5a2b" strokeWidth="4" />
        <rect x="0" y="650" width="1920" height="430" fill="#e8cd9f" />
        <line x1="0" y1="650" x2="1920" y2="650" stroke="#c89e64" strokeWidth="4" />

        {/* Clever Villager: First staring at coin with lightbulb -> then happily feeding crates! */}
        <VillagerCharacter
          x={farmPhase ? 610 : 880}
          y={606}
          scale={1.12}
          mood={farmPhase ? 'feeding' : 'scheming'}
          frame={f}
        />

        {/* Large Gleaming Coin in palm before farming */}
        {!farmPhase && (
          <GoldCoin
            x={950}
            y={476}
            r={34}
            label="1"
            shinePhase={f * 0.22}
          />
        )}

        {/* Golden Lightbulb Epiphany Above Villager's Head! */}
        {f >= 14 && (
          <g
            transform={`translate(${farmPhase ? 610 : 880}, 288) scale(${bulbPop * (farmPhase ? 0.8 : 1.05)})`}
          >
            <circle cx="0" cy="0" r="54" fill="#ffe699" opacity="0.45" />
            <path
              d="M -22 -4 C -22 -24 22 -24 22 -4 C 22 10 12 16 10 26 L -10 26 C -12 16 -22 10 -22 -4 Z"
              fill="#ffd659"
              stroke="#c97f14"
              strokeWidth="3.5"
            />
            <rect x="-10" y="26" width="20" height="10" rx="3" fill="#9c8a72" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <line
                  key={deg}
                  x1={Math.cos(rad) * 34}
                  y1={Math.sin(rad) * 34 - 4}
                  x2={Math.cos(rad) * 48}
                  y2={Math.sin(rad) * 48 - 4}
                  stroke="#e89a22"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        )}

        {/* Secret Growing Cobra Farm Crates & Hatching Eggs (f40..f123)! */}
        {farmPhase && (
          <g>
            {/* Falling feed pellets from gourd */}
            {[0, 1, 2, 3].map((k) => {
              const dropY = ((f * 6 + k * 24) % 90);
              return (
                <circle
                  key={k}
                  cx={762 + k * 14}
                  cy={595 + dropY}
                  r="4.5"
                  fill="#e5a235"
                  opacity={1 - dropY / 95}
                />
              );
            })}

            {/* Stacked Wooden Crates Popping In One By One */}
            <g transform={`translate(1030, 770) scale(${crateScale(40)})`}>
              <WoodenCrate x={0} y={0} w={174} h={110} open={0.85} />
            </g>
            <g transform={`translate(1245, 770) scale(${crateScale(50)})`}>
              <WoodenCrate x={0} y={0} w={174} h={110} open={0.85} />
            </g>
            <g transform={`translate(1460, 770) scale(${crateScale(60)})`}>
              <WoodenCrate x={0} y={0} w={174} h={110} open={0.85} />
            </g>
            <g transform={`translate(1135, 650) scale(${crateScale(72)})`}>
              <WoodenCrate x={0} y={0} w={166} h={104} open={0.85} />
            </g>
            <g transform={`translate(1355, 650) scale(${crateScale(84)})`}>
              <WoodenCrate x={0} y={0} w={166} h={104} open={0.85} />
            </g>

            {/* Hatching Smiling Baby Cobras Popping Up! */}
            {[
              { x: 1030, y: 716, d: 52, s: 1 },
              { x: 1245, y: 716, d: 64, s: 2 },
              { x: 1460, y: 716, d: 74, s: 3 },
              { x: 1135, y: 598, d: 82, s: 4 },
              { x: 1355, y: 598, d: 92, s: 5 },
            ].map((item, idx) => {
              const p = crateScale(item.d);
              if (p < 0.05) return null;
              return (
                <g key={idx} transform={`translate(0, ${(1 - p) * 44})`} opacity={Math.min(1, p * 1.4)}>
                  <LittleCobra
                    x={item.x}
                    y={item.y}
                    scale={1.06}
                    mood={f < item.d + 18 ? 'hatching' : 'happy'}
                    frame={f}
                    seed={item.s}
                    flipX={idx % 2 === 0}
                  />
                </g>
              );
            })}

            {/* Floating mini golden coin dreams rising over the breeding farm */}
            {f >= 78 && (
              <>
                <GoldCoin x={1135} y={445 - Math.sin(f * 0.14) * 10} r={22} label="¥" shinePhase={f * 0.25} />
                <GoldCoin x={1250} y={400 - Math.cos(f * 0.14) * 10} r={26} label="¥" shinePhase={f * 0.25 + 1} />
                <GoldCoin x={1365} y={445 - Math.sin(f * 0.14 + 1) * 10} r={22} label="¥" shinePhase={f * 0.25 + 2} />
              </>
            )}
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
