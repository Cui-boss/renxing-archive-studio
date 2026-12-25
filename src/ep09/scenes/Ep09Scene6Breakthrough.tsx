import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  ColleagueCharacter,
  EmotionRippleWave,
  SeniorZhouCharacter,
  WarmthFloatingMotes,
  WarmthSunbeams,
  XiaolinCharacter,
} from '../components/AronsonStoryPrimitives';

/**
 * Scene 6 (41.07s - 49.15s, global f1232..f1474, local f0..f242):
 * EXACT 41.05s BREAKTHROUGH! STORY-FIRST REVERSAL + GOLDEN COURTYARD CLINK FINALE!
 *  - Phase 6A (local f0..f129, 41.07s - 45.37s, Mode A — crisp 66px bottom subtitle!):
 *      • Beat 6A-1 (f0..f59): Golden Rewind back to the SAME sunlit neighborhood doorway!
 *        Instead of blindly giving 100% every day, Xiaolin smiles calmly and keeps a clear,
 *        warm 70分 boundary -> Neighbor/Friend nods with genuine respect!
 *      • Beat 6A-2 (f60..f129): Same neighborhood porch on a sudden rainy evening! Friend is
 *        stuck carrying heavy grocery bags -> Xiaolin voluntarily steps out with a warm steaming
 *        drink & glowing umbrella -> sincere joy & golden 70→95 warmth wave!
 *  - Phase 6B (local f130..f242, 45.40s - 49.15s, Mode B — 100% hidden bottom sub!):
 *      Golden Hour Sunset Terrace/Courtyard Mug Clink with Xiaolin, Uncle Zhou & Friend +
 *      Sculpted Closing Aphorism: "别在一开始，就把所有的好透支殆尽 / 好关系，是在时间里一点点升温"
 */
export const Ep09Scene6Breakthrough: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isFinale = frame >= 130;

  // =========================================================================
  // PHASE 6A (local f0..f129): GOLDEN REWIND DOORWAY BOUNDARY -> TIMELY HELP!
  // =========================================================================
  if (!isFinale) {
    const isTimelyHelp = frame >= 60;
    const rewindFlash = interpolate(frame, [0, 14], [0.76, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const boundaryPop = spring({
      frame: Math.max(0, frame - 8),
      fps,
      config: { damping: 14, stiffness: 170 },
    });
    const fHelp = Math.max(0, frame - 60);
    const helpStep = spring({
      frame: fHelp,
      fps,
      config: { damping: 15, stiffness: 145 },
    });
    const warmthWave = interpolate(fHelp, [18, 56], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });

    return (
      <AbsoluteFill
        style={{
          background: isTimelyHelp
            ? 'linear-gradient(180deg, #fff4df 0%, #f8e2ba 58%, #ebc98e 100%)'
            : 'linear-gradient(180deg, #fffaf0 0%, #f8edd6 58%, #eddab6 100%)',
          overflow: 'hidden',
        }}
      >
        <WarmthSunbeams warmth={1} opacity={isTimelyHelp ? 0.56 : 0.46} />
        <WarmthFloatingMotes frame={frame} warm count={18} />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          {/* Sunlit Residential Apartment Hallway / Porch Backdrop (Continuity with Scene 2!) */}
          <rect x="0" y="580" width="1920" height="168" fill={isTimelyHelp ? '#edd6ad' : '#f1e4cb'} />
          <line x1="0" y1="580" x2="1920" y2="580" stroke="#d4b686" strokeWidth="4" />

          {/* Tall Neighborhood Window on Left (Cleanly Clipped Treetops & Dusk Rain!) */}
          <defs>
            <clipPath id="ep09-s6-win-clip">
              <rect x="0" y="0" width="420" height="432" rx="14" />
            </clipPath>
          </defs>
          <g transform="translate(136, 114)">
            <g clipPath="url(#ep09-s6-win-clip)">
              <rect x="0" y="0" width="420" height="432" fill={isTimelyHelp ? '#f9e9c8' : '#fffdf4'} />
              <circle cx="96" cy="364" r="78" fill="#a8c892" />
              <circle cx="206" cy="342" r="94" fill="#94ba7c" />
              <circle cx="326" cy="370" r="76" fill="#a8c892" />
              {isTimelyHelp &&
                [0, 1, 2, 3, 4, 5].map((r) => (
                  <line
                    key={r}
                    x1={46 + r * 66}
                    y1={36 + ((r * 54 + frame * 7) % 310)}
                    x2={30 + r * 66}
                    y2={86 + ((r * 54 + frame * 7) % 310)}
                    stroke="#c98e3a"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    opacity="0.52"
                  />
                ))}
            </g>
            <rect x="0" y="0" width="420" height="432" rx="16" fill="none" stroke="#d4b380" strokeWidth="8" />
            <line x1="210" y1="0" x2="210" y2="432" stroke="#d4b380" strokeWidth="6" />
            <line x1="0" y1="220" x2="420" y2="220" stroke="#d4b380" strokeWidth="6" />
          </g>

          {/* Apartment 302 Wooden Door on Right */}
          <g transform="translate(1260, 134)">
            <rect x="0" y="0" width="350" height="614" rx="14" fill="#c69a66" stroke="#966c3e" strokeWidth="5" />
            <rect x="18" y="18" width="314" height="596" rx="8" fill="#dfc096" />
            <rect x="46" y="54" width="258" height="218" rx="8" fill="none" stroke="#b88e5c" strokeWidth="4" />
            <rect x="46" y="306" width="258" height="248" rx="8" fill="none" stroke="#b88e5c" strokeWidth="4" />
            <rect x="114" y="92" width="122" height="48" rx="10" fill="#fffdf8" stroke="#9e7b52" strokeWidth="2.8" />
            <text x="175" y="126" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="900" fontSize="28" fill="#4d3a28">
              302室
            </text>
            <circle cx="56" cy="316" r="10" fill="#d49c42" stroke="#8f6320" strokeWidth="2.4" />
          </g>

          {/* Hallway Floor */}
          <rect x="0" y="742" width="1920" height="338" fill={isTimelyHelp ? '#e5c896' : '#ebd6b2'} />
          <line x1="0" y1="742" x2="1920" y2="742" stroke="#c8a572" strokeWidth="4" />

          {/* BEAT 6A-1 (f0..f59): CALM WARM 70分 BOUNDARY -> RESPECTFUL NOD! */}
          {!isTimelyHelp && (
            <g>
              <XiaolinCharacter x={690} y={584} scale={1.18} mood="calm_boundary" frame={frame} />

              {/* Golden 70分 Healthy Boundary Arc */}
              <g opacity={boundaryPop}>
                <path
                  d="M 960 326 Q 988 530 960 735"
                  fill="none"
                  stroke="#e09222"
                  strokeWidth="6"
                  strokeDasharray="14 10"
                  strokeLinecap="round"
                />
                <rect x="892" y="242" width="136" height="56" rx="28" fill="#fffaf0" stroke="#dc8b22" strokeWidth="3" />
                <text
                  x="960"
                  y="282"
                  textAnchor="middle"
                  fontFamily="Georgia, serif"
                  fontWeight="900"
                  fontSize="34"
                  fill="#be640a"
                >
                  70分
                </text>
              </g>

              <ColleagueCharacter
                x={interpolate(frame, [0, 24, 58], [1160, 1185, 1225], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })}
                y={584}
                scale={1.16}
                flipX
                variant="sage"
                mood={frame >= 24 ? 'respectful_nod' : 'bored_take'}
                frame={frame}
              />

              {frame >= 26 && (
                <EmotionRippleWave
                  x1={836}
                  y1={470}
                  x2={1144}
                  y2={445}
                  progress={interpolate(frame, [26, 54], [0, 1], { extrapolateRight: 'clamp' })}
                  variant="warmth"
                  frame={frame}
                />
              )}
            </g>
          )}

          {/* BEAT 6A-2 (f60..f129): RAINY EVENING VOLUNTARY HELP -> SINCERE GRATITUDE 70->95! */}
          {isTimelyHelp && (
            <g>
              {/* Xiaolin proactively stepping forward holding steaming hot drink! */}
              <XiaolinCharacter
                x={interpolate(helpStep, [0, 1], [630, 816])}
                y={584}
                scale={1.18}
                mood="helping_warm"
                frame={frame}
              />

              {/* Neighbor/Friend caught in sudden rain with heavy grocery bags -> genuinely moved! */}
              <ColleagueCharacter
                x={1248}
                y={584}
                scale={1.18}
                flipX
                variant="sage"
                mood={fHelp >= 20 ? 'touched_grateful' : 'stressed_late'}
                frame={frame}
              />

              {/* Heavy Kraft Grocery Bag resting at Friend's feet (clear everyday visual cue!) */}
              <g transform="translate(1352, 744)">
                <rect x="-34" y="-58" width="68" height="66" rx="8" fill="#d9aa6a" stroke="#9e7138" strokeWidth="3" />
                <path d="M -16 -58 C -16 -78 16 -78 16 -58" fill="none" stroke="#9e7138" strokeWidth="4" />
                <ellipse cx="-12" cy="-64" rx="14" ry="9" fill="#7aa668" />
                <circle cx="14" cy="-62" r="10" fill="#e87a3c" />
              </g>

              {fHelp >= 18 && (
                <g>
                  <EmotionRippleWave
                    x1={978}
                    y1={536}
                    x2={1168}
                    y2={446}
                    progress={warmthWave}
                    variant="warmth"
                    frame={frame}
                  />
                  <g
                    transform={`translate(1062, ${interpolate(warmthWave, [0, 1], [344, 286])})`}
                    opacity={warmthWave}
                  >
                    <rect x="-92" y="-32" width="184" height="62" rx="31" fill="#fffdf6" stroke="#de891c" strokeWidth="3.2" />
                    <text
                      x="0"
                      y="13"
                      textAnchor="middle"
                      fontFamily="Georgia, serif"
                      fontWeight="900"
                      fontSize="38"
                      fill="#c4620a"
                    >
                      70→95
                    </text>
                  </g>
                </g>
              )}
            </g>
          )}
        </svg>

        {rewindFlash > 0.01 && (
          <AbsoluteFill
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(255, 232, 168, 0.92) 0%, rgba(255, 248, 224, 0.4) 65%, transparent 100%)',
              opacity: rewindFlash,
              pointerEvents: 'none',
            }}
          />
        )}
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // PHASE 6B (local f130..f242): SUNSET TERRACE MUG CLINK & CLOSING APHORISM!
  // =========================================================================
  const fFin = frame - 130;
  const castIn = spring({ frame: fFin, fps, config: { damping: 16, stiffness: 130 } });
  const line1In = spring({ frame: Math.max(0, fFin - 8), fps, config: { damping: 15, stiffness: 150 } });
  const line2In = spring({ frame: Math.max(0, fFin - 32), fps, config: { damping: 14, stiffness: 145 } });
  const clinkSpark = interpolate(fFin, [26, 42, 66], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const resolutionGlow = interpolate(fFin, [64, 96], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, #fff8e8 0%, #fcebd0 46%, #f4d6a8 78%, #e8c084 100%)',
        overflow: 'hidden',
      }}
    >
      <WarmthSunbeams warmth={1} opacity={0.48 + resolutionGlow * 0.16} />
      <WarmthFloatingMotes frame={frame} warm count={22} />

      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="ep09-finale-sun-v2" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff7d6" stopOpacity="0.92" />
            <stop offset="50%" stopColor="#ffd175" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#f5a938" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="960" cy="640" r={380 + resolutionGlow * 50} fill="url(#ep09-finale-sun-v2)" />

        <g fill="#fff8eb" opacity="0.65">
          <ellipse cx="300" cy="490" rx="180" ry="38" />
          <ellipse cx="420" cy="480" rx="120" ry="30" />
          <ellipse cx="1600" cy="470" rx="190" ry="40" />
          <ellipse cx="1480" cy="486" rx="130" ry="28" />
        </g>

        <path
          d="M 0 820 L 0 710 L 140 710 L 140 660 L 250 660 L 250 725 L 420 725 L 420 680 L 560 680 L 560 735 L 1360 735 L 1360 675 L 1520 675 L 1520 720 L 1720 720 L 1720 665 L 1920 665 L 1920 820 Z"
          fill="#e2bc86"
          opacity="0.48"
        />

        <rect x="0" y="838" width="1920" height="242" fill="#e6c490" />

        <g opacity="0.88">
          <rect x="0" y="758" width="1920" height="16" fill="#be8c4d" />
          <rect x="0" y="774" width="1920" height="64" fill="#d9b27a" opacity="0.34" />
          {[160, 420, 680, 960, 1240, 1500, 1760].map((px) => (
            <rect key={px} x={px} y="774" width="12" height="64" fill="#b88648" opacity="0.65" />
          ))}
        </g>

        {/* Three Warm Smiling Friends / Elder Clinking Mugs at Golden Sunset! */}
        <g transform={`translate(0, ${interpolate(castIn, [0, 1], [42, 0])})`} opacity={castIn}>
          <SeniorZhouCharacter x={668} y={718} scale={1.12} mood="warm_toast" frame={frame} />
          <XiaolinCharacter x={950} y={714} scale={1.16} mood="relaxed_toast" frame={frame} />
          <ColleagueCharacter x={1282} y={718} scale={1.12} flipX variant="sage" mood="relaxed_toast" frame={frame} />

          {clinkSpark > 0.02 && (
            <g transform="translate(1118, 590)" opacity={clinkSpark}>
              {[0, 1, 2, 3, 4, 5].map((k) => {
                const ang = (k / 6) * Math.PI * 2;
                return (
                  <line
                    key={k}
                    x1={Math.cos(ang) * 14}
                    y1={Math.sin(ang) * 14}
                    x2={Math.cos(ang) * (32 + clinkSpark * 16)}
                    y2={Math.sin(ang) * (32 + clinkSpark * 16)}
                    stroke="#f29b1e"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                );
              })}
            </g>
          )}
        </g>
      </svg>

      {/* Upper Generous Sky Area: Sculpted Closing Aphorism (Mode B — zero bottom sub!) */}
      <div
        style={{
          position: 'absolute',
          top: 132,
          left: 120,
          right: 120,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 700,
            fontSize: 52,
            letterSpacing: '0.12em',
            color: '#4e3c2b',
            opacity: line1In,
            transform: `translateY(${(1 - line1In) * 20}px)`,
            marginBottom: 22,
          }}
        >
          别在一开始，就把所有的好透支殆尽
        </div>

        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 900,
            fontSize: 88,
            letterSpacing: '0.10em',
            color: '#23180f',
            lineHeight: 1.18,
            opacity: line2In,
            transform: `scale(${interpolate(resolutionGlow, [0, 1], [1, 1.03])}) translateY(${(1 - line2In) * 24}px)`,
            textShadow: `0 12px 36px rgba(214, 134, 24, ${0.14 + resolutionGlow * 0.22})`,
          }}
        >
          好关系，是在时间里
          <span style={{ color: '#c4620a' }}>一点点升温</span>
        </div>

        <div
          style={{
            width: interpolate(line2In, [0, 1], [0, 560]),
            height: 4,
            borderRadius: 99,
            background: 'linear-gradient(90deg, transparent 0%, #d88318 20%, #d88318 80%, transparent 100%)',
            marginTop: 26,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
