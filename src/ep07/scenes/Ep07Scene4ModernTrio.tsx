import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  DaylightMotes,
  GoldCoin,
  ManagerCharacter,
  ProgrammerCharacter,
  SandstoneSunbeams,
} from '../components/CobraStoryPrimitives';
import {
  CouplePartnerA,
  CouplePartnerB,
  HomeParentCharacter,
  PlayfulKidCharacter,
} from '../components/ModernCastPrimitives';

/**
 * Scene 4 (24.87s - 41.03s, global f746..f1231, local f0..f485):
 * Contemporary Everyday 3-Act Comedy! (Mode A: pure character acting + 66px bottom subtitle)
 *  - Act 4A (f0..f163): Sunlit Office — Manager hangs "修1Bug 奖100"; Programmer creates Bug -> fixes -> coins pop!
 *  - Act 4B (f164..f327): Sunlit Living Room — Kid cries -> Parent hands candy -> Clock hits 3:00 -> scheduled cry!
 *  - Act 4C (f328..f485): Sunlit Dining Table — Partner pouts in cold war -> Gift boxes pile up x1..x4!
 */
export const Ep07Scene4ModernTrio: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ================= ACT 4A: OFFICE BUG-FIX BONUS (f0..f163) =================
  if (frame < 164) {
    const f = frame;
    const boardDrop = spring({ frame: Math.max(0, f - 8), fps, config: { damping: 14, stiffness: 150 } });
    const bugCreated = f >= 72 && f < 106;
    const bugFixed = f >= 106;

    return (
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, #e7f2f8 0%, #f7f4ec 58%, #e8dfd0 100%)',
          overflow: 'hidden',
        }}
      >
        <SandstoneSunbeams mode="warm" opacity={0.36} />
        <DaylightMotes frame={746 + frame} count={12} />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          {/* Bright sunlit office back window */}
          <rect x="120" y="135" width="760" height="470" rx="16" fill="#eef6fc" stroke="#cad8e4" strokeWidth="5" />
          <line x1="500" y1="135" x2="500" y2="605" stroke="#cad8e4" strokeWidth="4" />
          <line x1="120" y1="370" x2="880" y2="370" stroke="#cad8e4" strokeWidth="4" />

          {/* Clean hardwood floor */}
          <rect x="0" y="655" width="1920" height="425" fill="#e9dac3" />
          <line x1="0" y1="655" x2="1920" y2="655" stroke="#ccb899" strokeWidth="3.5" />

          {/* Minimal Wall Rule Board ("修 1 Bug 奖 ¥100") */}
          <g transform={`translate(1290, 265) scale(${0.7 + 0.3 * boardDrop})`}>
            <rect x="-250" y="-76" width="500" height="152" rx="18" fill="#fffdf7" stroke="#d48c2c" strokeWidth="5" />
            <circle cx="-218" cy="-46" r="7" fill="#d48c2c" />
            <circle cx="218" cy="-46" r="7" fill="#d48c2c" />
            <text
              x="0"
              y="14"
              textAnchor="middle"
              fontFamily="var(--font-serif)"
              fontWeight="900"
              fontSize="48"
              fill="#2b2016"
            >
              修 1 Bug · 奖 ¥100
            </text>
          </g>

          {/* Clueless Proud Manager on Left */}
          <ManagerCharacter x={470} y={606} scale={1.08} mood="proud" />

          {/* Seated Programmer at Bright Oak Desk */}
          <ProgrammerCharacter x={1090} y={635} scale={1.06} mood="scheming" seated frame={f} />

          {/* Office Oak Desk & Wide Bright Monitor */}
          <g transform="translate(1280, 680)">
            {/* Desk legs */}
            <rect x="-320" y="20" width="22" height="165" rx="5" fill="#9c7348" />
            <rect x="298" y="20" width="22" height="165" rx="5" fill="#9c7348" />
            {/* Desk top */}
            <rect x="-348" y="0" width="696" height="28" rx="8" fill="#d8a870" stroke="#9c7348" strokeWidth="3" />

            {/* Wide Bright Monitor */}
            <rect x="-26" y="-204" width="276" height="172" rx="14" fill="#2c3540" stroke="#1e242c" strokeWidth="4" />
            <rect
              x="-14"
              y="-192"
              width="252"
              height="148"
              rx="8"
              fill={bugCreated ? '#fff0ef' : bugFixed ? '#edf9f2' : '#f4f8fc'}
            />
            <rect x="92" y="-32" width="40" height="32" fill="#8b96a3" />
            <rect x="64" y="-6" width="96" height="10" rx="4" fill="#6f7a87" />

            {/* Screen Code Lines + Dynamic Status Badge */}
            <rect x="8" y="-170" width="120" height="10" rx="4" fill="#9db2c7" />
            <rect x="8" y="-148" width="176" height="10" rx="4" fill="#b7c8d9" />
            <rect x="8" y="-126" width="142" height="10" rx="4" fill="#9db2c7" />

            {bugCreated && (
              <g transform="translate(112, -84)">
                <rect x="-92" y="-26" width="184" height="52" rx="12" fill="#dc4444" />
                <text x="0" y="10" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="900" fontSize="30" fill="#ffffff">
                  BUG +1
                </text>
              </g>
            )}
            {bugFixed && (
              <g transform="translate(112, -84)">
                <rect x="-92" y="-26" width="184" height="52" rx="12" fill="#2f9e66" />
                <text x="0" y="10" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="900" fontSize="29" fill="#ffffff">
                  FIXED ✓
                </text>
              </g>
            )}

            {/* Ceramic Coffee Mug on Right of Desk Catching Bouncing Coins! */}
            <g transform="translate(284, -42)">
              <rect x="-24" y="0" width="48" height="42" rx="8" fill="#fffaf0" stroke="#c49b6c" strokeWidth="3" />
              <path d="M 24 8 C 38 8 38 30 24 30" fill="none" stroke="#c49b6c" strokeWidth="4" />
            </g>

            {/* 3 Gleaming ¥100 Coins Bouncing Out of Screen Into Mug! */}
            {bugFixed &&
              [0, 1, 2].map((idx) => {
                const p = interpolate(f, [108 + idx * 8, 134 + idx * 8], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                  easing: Easing.out(Easing.cubic),
                });
                if (p <= 0.01) return null;
                return (
                  <GoldCoin
                    key={idx}
                    x={interpolate(p, [0, 1], [116, 284])}
                    y={interpolate(p, [0, 0.5, 1], [-108, -238 - idx * 24, -52 - idx * 10])}
                    r={22}
                    label="¥"
                    shinePhase={f * 0.28 + idx}
                  />
                );
              })}
          </g>
        </svg>
      </AbsoluteFill>
    );
  }

  // ================= ACT 4B: LIVING ROOM CANDY-FOR-CRYING (f164..f327) =================
  if (frame < 328) {
    const f = frame - 164;
    const isNextDay = f >= 80;
    const clockSpin = interpolate(f, [72, 92], [0, 360], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    });
    const kidMood =
      !isNextDay ? 'crying' : f < 108 ? 'sneaky' : 'crying';
    const parentX = !isNextDay
      ? interpolate(f, [14, 46], [1420, 1140], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) })
      : interpolate(f, [110, 144], [1440, 1140], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });

    return (
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, #eff4f0 0%, #f8f2e6 58%, #eadcc6 100%)',
          overflow: 'hidden',
        }}
      >
        <SandstoneSunbeams mode={isNextDay ? 'cool' : 'warm'} opacity={0.36} />
        <DaylightMotes frame={746 + frame} cool={isNextDay} count={12} />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          {/* Cozy Living Room Wall & Floor */}
          <rect x="0" y="650" width="1920" height="430" fill="#e9d8be" />
          <line x1="0" y1="650" x2="1920" y2="650" stroke="#cbb696" strokeWidth="3.5" />
          {/* Soft Round Cream Rug */}
          <ellipse cx="860" cy="792" rx="460" ry="72" fill="#faf4e8" stroke="#decbb0" strokeWidth="4" />

          {/* Sunlit Wall Window on Left */}
          <rect x="160" y="150" width="380" height="360" rx="16" fill="#edf6fc" stroke="#d4c3aa" strokeWidth="6" />
          <line x1="350" y1="150" x2="350" y2="510" stroke="#d4c3aa" strokeWidth="4" />
          <line x1="160" y1="330" x2="540" y2="330" stroke="#d4c3aa" strokeWidth="4" />

          {/* Big Round Wall Clock in Upper Center (spins to 3:00 on next-day beat!) */}
          <g transform={`translate(960, 260) scale(${isNextDay && f < 104 ? 1.12 : 1})`}>
            <circle cx="0" cy="0" r="84" fill="#fffdf8" stroke={isNextDay ? '#d44848' : '#b89464'} strokeWidth="8" />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
              const r = (deg * Math.PI) / 180;
              return (
                <line
                  key={deg}
                  x1={Math.cos(r) * 62}
                  y1={Math.sin(r) * 62}
                  x2={Math.cos(r) * 72}
                  y2={Math.sin(r) * 72}
                  stroke="#7d674d"
                  strokeWidth={deg % 90 === 0 ? 4.5 : 2.5}
                />
              );
            })}
            {/* Hour hand (points to 3) & spinning minute hand */}
            <line x1="0" y1="0" x2="42" y2="0" stroke="#2d2219" strokeWidth="7" strokeLinecap="round" />
            <g transform={`rotate(${clockSpin})`}>
              <line x1="0" y1="0" x2="0" y2="-56" stroke="#d44848" strokeWidth="5" strokeLinecap="round" />
            </g>
            <circle cx="0" cy="0" r="7" fill="#2d2219" />
          </g>

          {/* Cozy Sofa in Background Right */}
          <g transform="translate(1480, 560)">
            <rect x="-180" y="-44" width="360" height="128" rx="26" fill="#c7b299" stroke="#a69076" strokeWidth="3" />
            <rect x="-195" y="24" width="390" height="72" rx="18" fill="#d9c6af" stroke="#a69076" strokeWidth="3" />
          </g>

          {/* Kid on Rug: Crying -> Sneaky Clock Glance -> Scheduled Fake Cry! */}
          <PlayfulKidCharacter
            x={760}
            y={kidMood === 'crying' ? 730 : 648}
            scale={1.12}
            mood={kidMood}
            frame={f}
          />

          {/* Exhausted Parent Hurrying Over With Swirl Lollipop */}
          <HomeParentCharacter
            x={parentX}
            y={604}
            scale={1.08}
            flipX
            mood="tired"
            holdingCandy
          />
        </svg>
      </AbsoluteFill>
    );
  }

  // ================= ACT 4C: DINING TABLE COLD WAR FOR GIFTS (f328..f485) =================
  const f = frame - 328;
  const giftCount = f < 38 ? 0 : f < 66 ? 1 : f < 94 ? 2 : f < 122 ? 3 : 4;
  const partnerBX = interpolate(f, [18, 52], [1560, 1280], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, #e1ecf5 0%, #f4efe8 56%, #e7d9c6 100%)',
        overflow: 'hidden',
      }}
    >
      <SandstoneSunbeams mode="cool" opacity={0.40} />
      <DaylightMotes frame={746 + frame} cool count={12} />

      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        {/* Overhead dining pendant lamp */}
        <line x1="960" y1="0" x2="960" y2="140" stroke="#7c6852" strokeWidth="4" />
        <path d="M 880 205 C 880 148 920 138 960 138 C 1000 138 1040 148 1040 205 Z" fill="#f3dfc0" stroke="#b89362" strokeWidth="3.5" />

        {/* Wall + Floor */}
        <rect x="0" y="665" width="1920" height="415" fill="#e6d6c0" />
        <line x1="0" y1="665" x2="1920" y2="665" stroke="#c8b398" strokeWidth="3.5" />

        {/* Subtle Cool Steel-Blue Cold-War Aura Ring Behind Pouting Partner A */}
        <circle cx="590" cy="495" r={155 + Math.sin(f * 0.12) * 8} fill="#bcd6ee" opacity="0.28" />

        {/* Seated Pouting Partner A on Left */}
        <CouplePartnerA x={590} y={626} scale={1.12} pouting />

        {/* Anxious Partner B Rushing In With Ribboned Gift Box */}
        <CouplePartnerB x={partnerBX} y={606} scale={1.08} />

        {/* Warm Oak Dining Table Foreground */}
        <g transform="translate(880, 682)">
          <rect x="-420" y="0" width="840" height="30" rx="8" fill="#cfa06a" stroke="#966c3e" strokeWidth="3" />
          <rect x="-370" y="30" width="24" height="145" rx="5" fill="#966c3e" />
          <rect x="346" y="30" width="24" height="145" rx="5" fill="#966c3e" />

          {/* Smartphone slammed face-down on table near Partner A */}
          <rect x="-250" y="-12" width="76" height="12" rx="4" fill="#323b47" />

          {/* Growing Stack of Ribboned Gift Boxes Multiplying Center Table (x1 -> x4)! */}
          {Array.from({ length: giftCount }).map((_, idx) => {
            const boxPop = spring({
              frame: Math.max(0, f - (38 + idx * 28)),
              fps,
              config: { damping: 12, stiffness: 170 },
            });
            const colors = ['#f5b858', '#f29b7e', '#8ec4b0', '#f7cb6a'];
            const ribbons = ['#d94a4a', '#c96f24', '#d94a4a', '#2b7e5b'];
            const by = -32 - idx * 54;
            const bx = (idx % 2 === 0 ? -6 : 8);
            return (
              <g
                key={idx}
                transform={`translate(${bx}, ${by}) scale(${boxPop})`}
              >
                <rect x="-54" y="-26" width="108" height="52" rx="8" fill={colors[idx]} stroke="#8c5f2b" strokeWidth="2.8" />
                <rect x="-10" y="-26" width="20" height="52" fill={ribbons[idx]} />
                <rect x="-54" y="-6" width="108" height="12" fill={ribbons[idx]} />
                <path d="M 0 -26 C -18 -46 -34 -32 -6 -26 C 22 -32 18 -46 0 -26 Z" fill={ribbons[idx]} />
              </g>
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
