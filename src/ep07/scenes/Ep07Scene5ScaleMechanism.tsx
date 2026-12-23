import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { DaylightMotes, GoldCoin, SandstoneSunbeams } from '../components/CobraStoryPrimitives';

/**
 * Scene 5 (41.07s - 49.97s, global f1232..f1499, local f0..f267):
 * Underlying Mechanism — Precision Sunlit Brass & Coral Incentive Balance Scale!
 * STRICT Mode B (文画一体 — bottom subtitle 100% HIDDEN!)
 *  - Beat 5A (f0..f132): Gold coins drop onto left pan ("奖励「救火」") -> beam tips down & launches coral flames ("问题翻倍")!
 *  - Beat 5B (f133..f267): Pivot insight locks cleanly in warm breathing daylight space!
 */
export const Ep07Scene5ScaleMechanism: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isBeatB = frame >= 133;
  const fB = Math.max(0, frame - 133);

  // 3 coins drop sequentially onto left pan at f30, f62, f94
  const coinDrop = (delay: number) =>
    spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 12, stiffness: 150 } });

  const c1 = coinDrop(28);
  const c2 = coinDrop(58);
  const c3 = coinDrop(88);

  // Beam tilts further left-down with each coin dropped, then locks level on Beat B!
  const tiltDeg = isBeatB
    ? interpolate(fB, [0, 22], [-15, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      })
    : -(c1 * 5.2 + c2 * 5.0 + c3 * 4.8);

  const tiltRad = (tiltDeg * Math.PI) / 180;
  const armLen = 360;
  const fulcrumY = 468;
  const lx = 960 - Math.cos(tiltRad) * armLen;
  const ly = fulcrumY - Math.sin(tiltRad) * armLen;
  const rx = 960 + Math.cos(tiltRad) * armLen;
  const ry = fulcrumY + Math.sin(tiltRad) * armLen;

  const headlineIn = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const beatBIn = spring({ frame: fB, fps, config: { damping: 14, stiffness: 130 } });

  return (
    <AbsoluteFill
      style={{
        background: isBeatB
          ? 'radial-gradient(ellipse 84% 78% at 50% 45%, #fffbf2 0%, #f5ebd7 64%, #e9d7b5 100%)'
          : 'radial-gradient(ellipse 84% 78% at 50% 45%, #fcfaf5 0%, #f2ece0 64%, #e4d8c4 100%)',
        overflow: 'hidden',
      }}
    >
      <SandstoneSunbeams mode={isBeatB ? 'golden' : 'warm'} opacity={0.38} />
      <DaylightMotes frame={1232 + frame} count={14} />

      {/* Top Single-Focus Editorial Statement (48px+ bold Songti, ZERO bottom sub!) */}
      <div
        style={{
          position: 'absolute',
          top: 90,
          left: 100,
          right: 100,
          textAlign: 'center',
          fontFamily: 'var(--font-serif)',
          fontWeight: 900,
          fontSize: 60,
          letterSpacing: '0.08em',
          color: '#251c14',
          opacity: isBeatB ? beatBIn : headlineIn,
          transform: `translateY(${(1 - (isBeatB ? beatBIn : headlineIn)) * 18}px)`,
        }}
      >
        {isBeatB ? '只要解决麻烦比预防麻烦更划算' : '人永远不会按你的初衷行动'}
      </div>

      {/* Centered Precision Sunlit Brass & Coral Balance Scale */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Subtle geometric drafting circle behind fulcrum */}
        <circle cx="960" cy={fulcrumY} r="228" fill="none" stroke="#cfa468" strokeWidth="2" strokeDasharray="8 8" opacity="0.34" />

        {/* Brass Base Pedestal & Upright Column */}
        <path d="M 854 684 L 1066 684 L 1044 652 L 876 652 Z" fill="#b87e2d" stroke="#7c5016" strokeWidth="3" />
        <rect x="944" y={fulcrumY - 4} width="32" height={656 - fulcrumY} rx="6" fill="#d49a42" stroke="#7c5016" strokeWidth="3" />

        {/* Tilting Brass Beam */}
        <g transform={`translate(960, ${fulcrumY}) rotate(${tiltDeg})`}>
          <rect x={-armLen - 18} y="-12" width={(armLen + 18) * 2} height="24" rx="10" fill="#d99f44" stroke="#7c5016" strokeWidth="3" />
          <circle cx={-armLen} cy="0" r="10" fill="#fff3d2" stroke="#7c5016" strokeWidth="3" />
          <circle cx={armLen} cy="0" r="10" fill="#fff3d2" stroke="#7c5016" strokeWidth="3" />
        </g>

        {/* Center Pivot Hub */}
        <circle cx="960" cy={fulcrumY} r="30" fill="#fff7e2" stroke="#9e6518" strokeWidth="5" />
        <circle cx="960" cy={fulcrumY} r="12" fill="#d99226" />

        {/* LEFT PAN: "奖励「救火」" + Dropping Gold Coins */}
        <g transform={`translate(${lx}, ${ly})`}>
          <line x1="0" y1="0" x2="-86" y2="96" stroke="#9e6d2c" strokeWidth="3.5" />
          <line x1="0" y1="0" x2="86" y2="96" stroke="#9e6d2c" strokeWidth="3.5" />
          <path d="M -108 96 L 108 96 C 94 130 -94 130 -108 96 Z" fill="#eab754" stroke="#8c5b19" strokeWidth="3.5" />

          {/* Stacked Gold Coins Dropping In */}
          {c1 > 0.02 && (
            <GoldCoin x={-36} y={interpolate(c1, [0, 1], [-110, 74])} r={25} label="¥" />
          )}
          {c2 > 0.02 && (
            <GoldCoin x={30} y={interpolate(c2, [0, 1], [-120, 74])} r={25} label="¥" />
          )}
          {c3 > 0.02 && (
            <GoldCoin x={-2} y={interpolate(c3, [0, 1], [-140, 32])} r={27} label="¥" />
          )}

          {/* Crisp Pan Label Pill */}
          <rect x="-124" y="142" width="248" height="54" rx="14" fill="#fffaf0" stroke="#d48c28" strokeWidth="3" />
          <text x="0" y="180" textAnchor="middle" fontFamily="var(--font-serif)" fontWeight="900" fontSize="32" fill="#a85c0c">
            奖励「救火」
          </text>
        </g>

        {/* RIGHT PAN: "问题翻倍" + Popping Coral Warning Flames! */}
        <g transform={`translate(${rx}, ${ry})`}>
          <line x1="0" y1="0" x2="-86" y2="96" stroke="#9e6d2c" strokeWidth="3.5" />
          <line x1="0" y1="0" x2="86" y2="96" stroke="#9e6d2c" strokeWidth="3.5" />
          <path d="M -108 96 L 108 96 C 94 130 -94 130 -108 96 Z" fill="#f08278" stroke="#a63632" strokeWidth="3.5" />

          {/* Coral Problem Flames Multiplying Upward With Every Coin Dropped! */}
          {[
            { p: c1, dx: -44, dy: 44, s: 0.96 },
            { p: c2, dx: 42, dy: 42, s: 1.02 },
            { p: c3, dx: 0, dy: 8, s: 1.18 },
          ].map((fl, idx) => {
            if (fl.p <= 0.05) return null;
            const flick = Math.sin(frame * 0.25 + idx * 1.8) * 5;
            return (
              <g key={idx} transform={`translate(${fl.dx}, ${fl.dy + flick}) scale(${fl.p * fl.s})`}>
                <path
                  d="M 0 -46 C 18 -26 26 -8 18 14 C 12 28 -12 28 -18 14 C -26 -8 -14 -24 0 -46 Z"
                  fill="#e04844"
                  stroke="#a82626"
                  strokeWidth="2.5"
                />
                <path
                  d="M 0 -22 C 9 -10 12 2 8 12 C 4 18 -4 18 -8 12 C -12 2 -8 -10 0 -22 Z"
                  fill="#ffcb69"
                />
              </g>
            );
          })}

          <rect x="-110" y="142" width="220" height="54" rx="14" fill="#fff5f4" stroke="#d44242" strokeWidth="3" />
          <text x="0" y="180" textAnchor="middle" fontFamily="var(--font-serif)" fontWeight="900" fontSize="32" fill="#c73232">
            问题翻倍
          </text>
        </g>
      </svg>

      {/* Bottom Punchline Built Directly Into Composition (ZERO Bottom Subtitle Pill!) */}
      <div
        style={{
          position: 'absolute',
          bottom: 72,
          left: 100,
          right: 100,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            padding: '18px 52px',
            borderRadius: 20,
            background: isBeatB ? 'rgba(255, 245, 244, 0.94)' : 'rgba(255, 250, 238, 0.94)',
            border: isBeatB ? '2.5px solid #d44242' : '2.5px solid #d48c28',
            boxShadow: '0 14px 36px rgba(120, 82, 32, 0.12)',
            fontFamily: 'var(--font-serif)',
            fontWeight: 900,
            fontSize: 64,
            letterSpacing: '0.08em',
            color: isBeatB ? '#c73232' : '#c46a10',
            opacity: isBeatB ? beatBIn : interpolate(frame, [20, 38], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          }}
        >
          {isBeatB ? '麻烦就永远解决不完' : '只会按你的奖励机制行动'}
        </div>
      </div>
    </AbsoluteFill>
  );
};
