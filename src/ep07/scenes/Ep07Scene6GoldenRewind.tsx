import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  DaylightMotes,
  ManagerCharacter,
  ProgrammerCharacter,
  SandstoneSunbeams,
} from '../components/CobraStoryPrimitives';
import { HomeParentCharacter, PlayfulKidCharacter } from '../components/ModernCastPrimitives';

/**
 * Scene 6 (50.00s - 59.47s, global f1500..f1784, local f0..f284):
 * Bright Golden Rewind — Flip the Incentive! (Mode A: pure character acting + 66px bottom subtitle)
 *  - Act 6A (f0..f141): Warm golden rewind shimmer -> Home Living Room: Kid calmly tidies blocks -> Parent kneels for joyful High-Five + gold star!
 *  - Act 6B (f142..f284): Warm Honey-Gold Office: Rule board flips cleanly to "零故障平稳运行奖" -> "0 BUG · 100% 稳定" -> joyful team High-Five!
 */
export const Ep07Scene6GoldenRewind: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Golden rewind ripple sweep at f0..f18
  const rewindSweep = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // ================= ACT 6A: HOME COOPERATIVE PRAISE (f0..f141) =================
  if (frame < 142) {
    const f = frame;
    const isHighFive = f >= 68;
    const burst = spring({
      frame: Math.max(0, f - 70),
      fps,
      config: { damping: 11, stiffness: 170 },
    });

    return (
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, #fff8e6 0%, #fae9c5 56%, #f0d39d 100%)',
          overflow: 'hidden',
        }}
      >
        <SandstoneSunbeams mode="golden" opacity={0.52} />
        <DaylightMotes frame={1500 + frame} count={18} />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          {/* Warm Honey-Gold Living Room Window & Floor */}
          <rect x="180" y="135" width="440" height="390" rx="18" fill="#fff7dd" stroke="#d8ab66" strokeWidth="6" />
          <line x1="400" y1="135" x2="400" y2="525" stroke="#d8ab66" strokeWidth="4" />
          <line x1="180" y1="330" x2="620" y2="330" stroke="#d8ab66" strokeWidth="4" />

          <rect x="0" y="655" width="1920" height="425" fill="#edd1a1" />
          <line x1="0" y1="655" x2="1920" y2="655" stroke="#d1a662" strokeWidth="3.5" />
          <ellipse cx="960" cy="798" rx="490" ry="74" fill="#fff7e6" stroke="#e2be84" strokeWidth="4" />

          {/* Woven Toy Basket with Neatly Packed Colorful Blocks */}
          <g transform="translate(620, 760)">
            <path d="M -78 -36 L 78 -36 L 62 34 L -62 34 Z" fill="#d9a15c" stroke="#99682c" strokeWidth="3.5" />
            <line x1="-70" y1="-10" x2="70" y2="-10" stroke="#b57d3a" strokeWidth="3" />
            <line x1="-64" y1="14" x2="64" y2="14" stroke="#b57d3a" strokeWidth="3" />
            {/* Blocks neatly nestled inside */}
            <rect x="-46" y="-62" width="34" height="30" rx="5" fill="#5da684" stroke="#2d6e50" strokeWidth="2.4" />
            <rect x="-6" y="-68" width="34" height="34" rx="5" fill="#f3be4e" stroke="#b87a14" strokeWidth="2.4" />
            <rect x="26" y="-56" width="30" height="26" rx="5" fill="#eb826c" stroke="#b54732" strokeWidth="2.4" />
          </g>

          {/* Calm Happy Kid -> Joyful High-Five! */}
          <PlayfulKidCharacter
            x={isHighFive ? 840 : 780}
            y={648}
            scale={1.12}
            mood={isHighFive ? 'highfive' : 'tidying'}
            frame={f}
          />

          {/* Warm Kneeling Parent High-Fiving at Eye Level! */}
          <HomeParentCharacter
            x={isHighFive ? 1085 : 1140}
            y={680}
            scale={1.1}
            flipX
            mood="warm"
            kneeling
          />

          {/* Radiant Golden High-Five Starburst Right Where Palms Meet! */}
          {isHighFive && (
            <g transform={`translate(954, 514) scale(${burst})`}>
              <circle cx="0" cy="0" r="56" fill="#ffe694" opacity="0.52" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <line
                    key={deg}
                    x1={Math.cos(rad) * 28}
                    y1={Math.sin(rad) * 28}
                    x2={Math.cos(rad) * 58}
                    y2={Math.sin(rad) * 58}
                    stroke="#e8941e"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                );
              })}
              {/* Gleaming Golden Star Reward Floating Gently Above! */}
              <path
                d="M 0 -132 L 12 -102 L 44 -100 L 18 -80 L 26 -48 L 0 -66 L -26 -48 L -18 -80 L -44 -100 L -12 -102 Z"
                fill="#ffcf4d"
                stroke="#c97d10"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
            </g>
          )}
        </svg>

        {/* Golden Rewind Sweep Curtain (f0..f18) */}
        {rewindSweep < 0.99 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at 50% 50%, rgba(255, 232, 162, 0.72), rgba(255, 248, 224, 0.25))',
              opacity: 1 - rewindSweep,
              pointerEvents: 'none',
            }}
          />
        )}
      </AbsoluteFill>
    );
  }

  // ================= ACT 6B: OFFICE ZERO-BUG STABILITY AWARD (f142..f284) =================
  const f = frame - 142;
  // Crisp horizontal board flip at f8..f28!
  const flipPhase = interpolate(f, [6, 26], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const showNewRule = flipPhase >= 0.5;
  const boardScaleX = Math.max(0.06, Math.abs(Math.cos(flipPhase * Math.PI)));
  const highFiveBurst = spring({
    frame: Math.max(0, f - 72),
    fps,
    config: { damping: 11, stiffness: 170 },
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, #fff9ea 0%, #f9ebd0 56%, #eed5a6 100%)',
        overflow: 'hidden',
      }}
    >
      <SandstoneSunbeams mode="golden" opacity={0.52} />
      <DaylightMotes frame={1500 + frame} count={18} />

      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        {/* Sunlit Office Wide Window */}
        <rect x="130" y="135" width="680" height="475" rx="16" fill="#fff8e2" stroke="#d8b376" strokeWidth="5" />
        <line x1="470" y1="135" x2="470" y2="610" stroke="#d8b376" strokeWidth="4" />
        <line x1="130" y1="372" x2="810" y2="372" stroke="#d8b376" strokeWidth="4" />

        <rect x="0" y="655" width="1920" height="425" fill="#ebd3a7" />
        <line x1="0" y1="655" x2="1920" y2="655" stroke="#cda466" strokeWidth="3.5" />

        {/* Flipping Rule Board Top Center-Right: Coral Old Rule -> Radiant Gold "零故障平稳运行奖"! */}
        <g transform={`translate(1190, 236) scale(${boardScaleX}, 1)`}>
          <rect
            x="-310"
            y="-74"
            width="620"
            height="148"
            rx="20"
            fill={showNewRule ? '#fffaf0' : '#fff2f0'}
            stroke={showNewRule ? '#d48c24' : '#d44444'}
            strokeWidth="5"
          />
          <text
            x="0"
            y="16"
            textAnchor="middle"
            fontFamily="var(--font-serif)"
            fontWeight="900"
            fontSize="50"
            fill={showNewRule ? '#b86410' : '#c43434'}
          >
            {showNewRule ? '零故障 · 平稳运行奖' : '修 1 Bug · 奖 ¥100'}
          </text>
        </g>

        {/* Clean Emerald Status Monitor on Far Right Desk */}
        <g transform="translate(1540, 685)">
          <rect x="-150" y="0" width="300" height="24" rx="7" fill="#d8a870" stroke="#9c7348" strokeWidth="3" />
          <rect x="-130" y="24" width="20" height="150" rx="5" fill="#9c7348" />
          <rect x="110" y="24" width="20" height="150" rx="5" fill="#9c7348" />
          <rect x="-126" y="-176" width="252" height="150" rx="14" fill="#2c3540" />
          <rect x="-114" y="-164" width="228" height="126" rx="8" fill="#e8f9ef" />
          <rect x="-16" y="-26" width="32" height="26" fill="#8b96a3" />
          <text x="0" y="-108" textAnchor="middle" fontFamily="var(--font-sans)" fontWeight="900" fontSize="34" fill="#228552">
            0 BUG
          </text>
          <text x="0" y="-66" textAnchor="middle" fontFamily="var(--font-sans)" fontWeight="700" fontSize="28" fill="#2d7a58">
            100% 稳定 ✓
          </text>
        </g>

        {/* Joyful Manager & Programmer Meeting Center-Left for Crisp High-Five! */}
        <ManagerCharacter x={756} y={606} scale={1.12} mood="happy" />
        <ProgrammerCharacter x={1028} y={606} scale={1.12} flipX mood="happy" frame={f} />

        {/* Radiant Golden High-Five Sparkle Burst */}
        {f >= 70 && (
          <g transform={`translate(892, 424) scale(${highFiveBurst})`}>
            <circle cx="0" cy="0" r="62" fill="#ffe28a" opacity="0.54" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <line
                  key={deg}
                  x1={Math.cos(rad) * 30}
                  y1={Math.sin(rad) * 30}
                  x2={Math.cos(rad) * 66}
                  y2={Math.sin(rad) * 66}
                  stroke="#e38d1a"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
