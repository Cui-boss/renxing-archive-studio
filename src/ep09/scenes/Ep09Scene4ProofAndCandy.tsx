import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  EmotionRippleWave,
  SeniorZhouCharacter,
  TangerineCandy,
  WarmthFloatingMotes,
  WarmthSunbeams,
  XiaolinCharacter,
} from '../components/AronsonStoryPrimitives';

const EXP_BARS = [
  {
    label: '先冷后暖',
    sub: '先贬后褒',
    score: '+7.67',
    pct: 0.94,
    barFill: 'linear-gradient(90deg, #e79624 0%, #f5be48 100%)',
    border: '#d47c12',
    textColor: '#a85808',
    badge: '最高好感',
    badgeBg: '#fdeac2',
    delay: 14,
  },
  {
    label: '全程满分',
    sub: '一直夸奖',
    score: '+6.42',
    pct: 0.78,
    barFill: 'linear-gradient(90deg, #c9b28d 0%, #dfd0b4 100%)',
    border: '#b59d78',
    textColor: '#5c4b37',
    badge: '',
    badgeBg: '',
    delay: 36,
  },
  {
    label: '一直冷淡',
    sub: '全程批评',
    score: '+2.52',
    pct: 0.34,
    barFill: 'linear-gradient(90deg, #8ea4bc 0%, #acc0d6 100%)',
    border: '#768ea8',
    textColor: '#3f546b',
    badge: '',
    badgeBg: '',
    delay: 56,
  },
  {
    label: '先暖后冷',
    sub: '高开低走',
    score: '+0.87',
    pct: 0.14,
    barFill: 'linear-gradient(90deg, #cf3a3a 0%, #e56464 100%)',
    border: '#bd2b2b',
    textColor: '#b82828',
    badge: '垫底招恨',
    badgeBg: '#fde8e8',
    delay: 76,
  },
];

/**
 * Scene 4 (24.87s - 36.20s, global f746..f1086, local f0..f340):
 *  - Phase 4A (local f0..f163, 24.87s - 30.30s, Mode B — 100% hidden bottom sub!):
 *      Classic 1965 Aronson & Linder Gain-Loss Experiment 4-Bar Architectural Chart
 *      (+7.67 vs +6.42 vs +2.52 vs +0.87) with integrated editorial punchline!
 *  - Phase 4B (local f164..f340, 30.33s - 36.20s, Mode A — 66px bottom sub!):
 *      Post-Rain Sunlit Arched-Window Hallway! Senior Zhou walks past downcast Xiaolin,
 *      pauses right on the 32.95s accent (local f243!), nods sincerely & places a glowing
 *      golden tangerine candy right on Xiaolin's desk! Warm golden sunlight swells across the room!
 */
export const Ep09Scene4ProofAndCandy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isCandyScene = frame >= 164;

  // =========================================================================
  // PHASE 4A (local f0..f163): 1965 CLASSIC EXPERIMENT 4-BAR PROOF (Mode B!)
  // =========================================================================
  if (!isCandyScene) {
    const cardIn = spring({ frame, fps, config: { damping: 15, stiffness: 150 } });
    const takeawayIn = spring({ frame: Math.max(0, frame - 106), fps, config: { damping: 14, stiffness: 165 } });

    return (
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 90% 82% at 50% 42%, #fffcf4 0%, #f5ebd7 65%, #e8d5b2 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        <WarmthSunbeams warmth={1} opacity={0.38} />
        <WarmthFloatingMotes frame={frame} warm count={12} />

        <div
          style={{
            width: 1580,
            height: 820,
            borderRadius: 34,
            background: '#fffdf8',
            border: '3px solid #d9973c',
            boxShadow: '0 28px 80px rgba(140, 96, 36, 0.16), 0 0 0 10px rgba(242, 206, 138, 0.22)',
            padding: '44px 66px 42px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            opacity: cardIn,
            transform: `scale(${interpolate(cardIn, [0, 1], [0.94, 1])})`,
          }}
        >
          {/* Header Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <div
                style={{
                  padding: '8px 24px',
                  borderRadius: 14,
                  background: '#241c15',
                  fontFamily: 'Georgia, serif',
                  fontWeight: 900,
                  fontSize: 32,
                  color: '#f8d284',
                  letterSpacing: '0.08em',
                }}
              >
                1965
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 900,
                  fontSize: 50,
                  letterSpacing: '0.08em',
                  color: '#231a12',
                }}
              >
                经典得失吸引力实验
              </div>
            </div>

            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: 28,
                color: '#8f714d',
                letterSpacing: '0.08em',
              }}
            >
              好感均值（满分 +10）
            </div>
          </div>

          {/* 4 Animated Horizontal Editorial Bars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24, marginTop: 14 }}>
            {EXP_BARS.map((item) => {
              const barProg = interpolate(frame, [item.delay, item.delay + 28], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.out(Easing.cubic),
              });
              const rowIn = spring({
                frame: Math.max(0, frame - item.delay + 4),
                fps,
                config: { damping: 16, stiffness: 160 },
              });
              return (
                <div
                  key={item.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 28,
                    opacity: rowIn,
                    transform: `translateX(${(1 - rowIn) * -28}px)`,
                  }}
                >
                  {/* Left Group Label */}
                  <div style={{ width: 230, flexShrink: 0 }}>
                    <div
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontWeight: 900,
                        fontSize: 40,
                        color: item.textColor,
                        lineHeight: 1.15,
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 600,
                        fontSize: 24,
                        color: '#8a7864',
                        marginTop: 2,
                      }}
                    >
                      {item.sub}
                    </div>
                  </div>

                  {/* Bar Track */}
                  <div
                    style={{
                      flex: 1,
                      height: 68,
                      borderRadius: 18,
                      background: '#f5efe3',
                      border: '1.5px solid rgba(196, 166, 122, 0.32)',
                      padding: 6,
                      display: 'flex',
                      alignItems: 'center',
                      position: 'relative',
                    }}
                  >
                    <div
                      style={{
                        width: `${Math.max(6, item.pct * barProg * 100)}%`,
                        height: '100%',
                        borderRadius: 13,
                        background: item.barFill,
                        border: `2px solid ${item.border}`,
                        boxShadow:
                          item.score === '+7.67'
                            ? '0 8px 24px rgba(226, 140, 22, 0.30)'
                            : 'none',
                      }}
                    />

                    {/* Optional Highlight Pill inside right space */}
                    {item.badge && barProg > 0.75 && (
                      <div
                        style={{
                          position: 'absolute',
                          right: 18,
                          padding: '6px 20px',
                          borderRadius: 999,
                          background: item.badgeBg,
                          border: `1.5px solid ${item.border}`,
                          fontFamily: 'var(--font-sans)',
                          fontWeight: 700,
                          fontSize: 26,
                          color: item.textColor,
                        }}
                      >
                        {item.badge}
                      </div>
                    )}
                  </div>

                  {/* Numeric Score Right Column */}
                  <div
                    style={{
                      width: 170,
                      textAlign: 'right',
                      fontFamily: 'Georgia, serif',
                      fontWeight: 900,
                      fontSize: 52,
                      color: item.textColor,
                      flexShrink: 0,
                    }}
                  >
                    {item.score}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Integrated Editorial Takeaway Strip (Mode B — zero bottom subtitle!) */}
          <div
            style={{
              marginTop: 14,
              padding: '22px 38px',
              borderRadius: 20,
              background: 'linear-gradient(135deg, #fff5f5 0%, #fef4e4 100%)',
              border: '2px solid #df9b7a',
              textAlign: 'center',
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 44,
              letterSpacing: '0.06em',
              color: '#2a1e15',
              opacity: takeawayIn,
              transform: `translateY(${(1 - takeawayIn) * 20}px)`,
            }}
          >
            先好后坏（<span style={{ color: '#c83232' }}>+0.87</span>），竟比一直冷漠（
            <span style={{ color: '#45607a' }}>+2.52</span>）更招人恨
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // PHASE 4B (local f164..f340): POST-RAIN SUNLIT CORRIDOR & TANGERINE CANDY!
  // Exact 32.95s accent = global f989 = local f243 (fC = 79)!
  // =========================================================================
  const fC = frame - 164;
  // Senior Zhou walks calmly from left -> stops beside Xiaolin's window desk around fC=52
  const zhouX = interpolate(fC, [0, 56, 134, 176], [340, 742, 742, 650], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const isCandyPlaced = fC >= 76; // Right on 32.95s accent!
  const candyPop = spring({
    frame: Math.max(0, fC - 76),
    fps,
    config: { damping: 12, stiffness: 190 },
  });
  const warmFlood = interpolate(fC, [76, 128], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const rainFade = interpolate(fC, [42, 108], [0.52, 0.04], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${
          warmFlood > 0.45 ? '#fff8e8' : '#e6eff7'
        } 0%, ${warmFlood > 0.45 ? '#f9ebd0' : '#eef3f7'} 60%, ${
          warmFlood > 0.45 ? '#eed8b0' : '#dde6ee'
        } 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* Golden afternoon sunbeams blooming dramatically when the tangerine candy lands! */}
      <WarmthSunbeams warmth={warmFlood} opacity={0.28 + warmFlood * 0.34} />
      <WarmthFloatingMotes frame={frame} warm={warmFlood > 0.35} count={16} />

      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Tall Arched Corridor Windows Looking Out Over Post-Rain Clearing Sky */}
        {[240, 770, 1300].map((wx, idx) => (
          <g key={idx}>
            <path
              d={`M ${wx} 590 L ${wx} 230 A 180 180 0 0 1 ${wx + 360} 230 L ${wx + 360} 590 Z`}
              fill={warmFlood > 0.45 ? '#fffaf0' : '#dce8f4'}
              stroke={warmFlood > 0.45 ? '#d4ab74' : '#9ab0c6'}
              strokeWidth="6"
            />
            {/* Warm golden sun disc peeking through clearing post-rain clouds */}
            {idx === 1 && (
              <circle
                cx={wx + 180}
                cy="255"
                r={52 + warmFlood * 18}
                fill="#ffd878"
                opacity={0.25 + warmFlood * 0.65}
              />
            )}
            {/* Subtle fading diagonal raindrop streaks on glass */}
            {rainFade > 0.06 &&
              [0, 1, 2, 3, 4].map((r) => (
                <line
                  key={r}
                  x1={wx + 55 + r * 62}
                  y1={190 + ((r * 47 + frame * 5) % 280)}
                  x2={wx + 42 + r * 62}
                  y2={232 + ((r * 47 + frame * 5) % 280)}
                  stroke="#90b0ce"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  opacity={rainFade}
                />
              ))}
            <line
              x1={wx}
              y1="400"
              x2={wx + 360}
              y2="400"
              stroke={warmFlood > 0.45 ? '#d4ab74' : '#9ab0c6'}
              strokeWidth="5"
            />
          </g>
        ))}

        {/* Warm Sunlit Hallway Floor */}
        <rect
          x="0"
          y="742"
          width="1920"
          height="338"
          fill={warmFlood > 0.45 ? '#ebd5b1' : '#d5e0ea'}
        />
        <line
          x1="0"
          y1="742"
          x2="1920"
          y2="742"
          stroke={warmFlood > 0.45 ? '#c8a36c' : '#9db1c4'}
          strokeWidth="4"
        />

        {/* XIAOLIN drawn BEHIND right side of his sunlit window desk for true 3D room depth! */}
        <XiaolinCharacter
          x={1296}
          y={584}
          scale={1.18}
          flipX
          mood={fC >= 82 ? 'touched_bright' : 'hurt_shrunk'}
          frame={frame}
        />

        {/* Xiaolin's Sunlit Window Desk (foreground of Xiaolin, beside Senior Zhou's aisle) */}
        <g transform="translate(1150, 648)">
          <rect x="-244" y="24" width="488" height="86" rx="6" fill="#ebd5b1" opacity="0.92" />
          <rect x="-240" y="24" width="16" height="196" rx="4" fill="#a87e4f" />
          <rect x="224" y="24" width="16" height="196" rx="4" fill="#a87e4f" />
          <rect
            x="-270"
            y="0"
            width="540"
            height="28"
            rx="8"
            fill="#f7e8ce"
            stroke="#c59960"
            strokeWidth="3.5"
          />
          {/* Neatly reviewed cream project folder placed by Senior Zhou */}
          {fC >= 46 && (
            <g transform="translate(-142, -16)">
              <rect x="-54" y="-8" width="108" height="22" rx="4" fill="#e6d3b2" stroke="#aa8858" strokeWidth="2.2" />
              <circle cx="32" cy="3" r="6" fill="#3a9868" />
            </g>
          )}
          {/* HERO PROP: Luminous Golden Tangerine Candy Placed Right Beside Xiaolin's Hand! */}
          {isCandyPlaced && (
            <g transform={`translate(-18, -18) scale(${interpolate(candyPop, [0, 1], [0.2, 1.38])})`}>
              <TangerineCandy x={0} y={0} scale={1} glow={1} />
            </g>
          )}
        </g>

        {/* SENIOR MENTOR LAO ZHOU walking cleanly in foreground aisle to place the candy! */}
        <SeniorZhouCharacter
          x={zhouX}
          y={584}
          scale={1.18}
          mood={fC >= 52 ? 'sincere_praise' : 'reserved_walking'}
          frame={frame}
        />

        {/* Radiant Warmth Ripple Flowing From Senior Zhou's Tangerine Candy Into Xiaolin! */}
        {isCandyPlaced && (
          <EmotionRippleWave
            x1={884}
            y1={556}
            x2={1256}
            y2={450}
            progress={interpolate(fC, [76, 126], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            })}
            variant="warmth"
            frame={frame}
          />
        )}
      </svg>
    </AbsoluteFill>
  );
};
