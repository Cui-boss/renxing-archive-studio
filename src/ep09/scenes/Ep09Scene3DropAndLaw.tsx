import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  AronsonWarmthCrest,
  WarmthFloatingMotes,
  WarmthSunbeams,
} from '../components/AronsonStoryPrimitives';
import { EP09_DROP_FRAME, ep09BeatPulse } from '../timeline';

/**
 * Scene 3 (16.67s - 24.83s, global f500..f745, local f0..f245):
 *  - Phase 3A (local f0..f127, EXACT 16.65s DROP! Mode A — 66px bottom subtitle!):
 *      Clean sunlit split-panel psychological warmth gradient curves:
 *      Left: 100分 -> 80分 (-20 crimson cliff plunge)  vs  Right: 60分 -> 85分 (+25 honey-gold climb!)
 *      Minimal crisp numerals ONLY so viewers effortlessly watch the curve + read the single bottom subtitle.
 *  - Phase 3B (local f128..f245, Mode B — 100% hidden bottom subtitle!):
 *      Monumental Bright Sunlit Law Naming: 《阿伦森效应 · ARONSON EFFECT》
 */
export const Ep09Scene3DropAndLaw: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isLawReveal = frame >= 128;
  const beat = ep09BeatPulse(EP09_DROP_FRAME + frame);

  // =========================================================================
  // PHASE 3A (local f0..f127): EXACT DROP — -20 RED CLIFF vs +25 GOLD CLIMB
  // =========================================================================
  if (!isLawReveal) {
    const impactShake = frame < 8 ? Math.sin(frame * 2.5) * (8 - frame) * 1.4 : 0;
    const leftCurveDraw = interpolate(frame, [10, 56], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
    const rightCurveDraw = interpolate(frame, [42, 92], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
    const leftBadgePop = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 13, stiffness: 190 } });
    const rightBadgePop = spring({ frame: Math.max(0, frame - 76), fps, config: { damping: 13, stiffness: 190 } });

    return (
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(90deg, #e5eef7 0%, #eff4fa 49.6%, #fdf5e4 50.4%, #f7e6c4 100%)',
          transform: `translateY(${impactShake}px)`,
          overflow: 'hidden',
        }}
      >
        {/* Subtle center vertical editorial divider */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 96,
            bottom: 180,
            width: 3,
            marginLeft: -1.5,
            background: 'linear-gradient(180deg, transparent 0%, rgba(164,132,90,0.45) 18%, rgba(164,132,90,0.45) 82%, transparent 100%)',
          }}
        />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          {/* LEFT PANEL: HIGH START -> SUDDEN DROP (100分 -> 80分, -20!) */}
          <g transform="translate(110, 140)">
            {/* Crisp white translucent chart panel */}
            <rect
              x="0"
              y="0"
              width="780"
              height="680"
              rx="32"
              fill="rgba(255, 255, 255, 0.78)"
              stroke="#aec3d9"
              strokeWidth="3"
            />

            {/* Minimal top label (4 chars ONLY — zero sentence clutter!) */}
            <rect x="260" y="34" width="260" height="58" rx="29" fill="#fdeaea" stroke="#d95858" strokeWidth="2.4" />
            <text
              x="390"
              y="74"
              textAnchor="middle"
              fontFamily="var(--font-sans)"
              fontWeight="900"
              fontSize="32"
              fill="#c43434"
            >
              高开低走
            </text>

            {/* Horizontal subtle reference grid */}
            {[220, 350, 480, 580].map((gy, i) => (
              <line key={i} x1="88" y1={gy} x2="692" y2={gy} stroke="#cbd8e6" strokeWidth="2" strokeDasharray="8 8" />
            ))}

            {/* 100 -> 100 -> 100 -> SUDDEN PLUNGE TO 80! */}
            <path
              d="M 110 220 L 430 220 C 488 220 512 224 548 310 L 642 468"
              fill="none"
              stroke="#d43a3a"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={100}
              strokeDashoffset={100 * (1 - leftCurveDraw)}
            />

            {/* Start point 100分 */}
            <circle cx="110" cy="220" r="14" fill="#fffdf8" stroke="#c83838" strokeWidth="5" />
            <text x="110" y="184" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="900" fontSize="42" fill="#41556b">
              100分
            </text>

            {/* End point 80分 + Giant -20 Crimson Cliff Badge */}
            {leftCurveDraw > 0.78 && (
              <g transform={`translate(642, 468) scale(${interpolate(leftBadgePop, [0, 1], [0.6, 1])})`}>
                <circle cx="0" cy="0" r={22 + beat * 5} fill="#e04a4a" opacity="0.22" />
                <circle cx="0" cy="0" r="14" fill="#d43a3a" stroke="#ffffff" strokeWidth="4" />
                <text x="-8" y="64" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="900" fontSize="46" fill="#c43030">
                  80分
                </text>
              </g>
            )}

            {/* Giant Delta Stamp "-20" */}
            <g
              transform={`translate(390, 566) scale(${interpolate(leftBadgePop, [0, 1], [0.72, 1])})`}
              opacity={leftBadgePop}
            >
              <rect x="-152" y="-44" width="304" height="86" rx="22" fill="#c93636" />
              <text
                x="0"
                y="18"
                textAnchor="middle"
                fontFamily="Georgia, serif"
                fontWeight="900"
                fontSize="58"
                fill="#ffffff"
              >
                落差 -20
              </text>
            </g>
          </g>

          {/* RIGHT PANEL: CALM START -> WARM RISE (60分 -> 85分, +25!) */}
          <g transform="translate(1030, 140)">
            <rect
              x="0"
              y="0"
              width="780"
              height="680"
              rx="32"
              fill="rgba(255, 253, 246, 0.88)"
              stroke="#df9d3f"
              strokeWidth="3.5"
            />

            {/* Minimal top label (4 chars ONLY!) */}
            <rect x="260" y="34" width="260" height="58" rx="29" fill="#fef0cf" stroke="#dc8b22" strokeWidth="2.4" />
            <text
              x="390"
              y="74"
              textAnchor="middle"
              fontFamily="var(--font-sans)"
              fontWeight="900"
              fontSize="32"
              fill="#b8600a"
            >
              先抑后扬
            </text>

            {[220, 350, 480, 580].map((gy, i) => (
              <line key={i} x1="88" y1={gy} x2="692" y2={gy} stroke="#e9d8ba" strokeWidth="2" strokeDasharray="8 8" />
            ))}

            {/* 60 -> 60 -> SMOOTH WARM CLIMB TO 85! */}
            <path
              d="M 110 470 L 340 462 C 420 458 492 384 642 224"
              fill="none"
              stroke="#de8618"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={100}
              strokeDashoffset={100 * (1 - rightCurveDraw)}
            />

            {/* Start point 60分 */}
            <circle cx="110" cy="470" r="14" fill="#fffdf8" stroke="#c88226" strokeWidth="5" />
            <text x="110" y="528" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="900" fontSize="42" fill="#7a6244">
              60分
            </text>

            {/* End point 85分 + Warm Sunburst Glow */}
            {rightCurveDraw > 0.78 && (
              <g transform={`translate(642, 224) scale(${interpolate(rightBadgePop, [0, 1], [0.6, 1])})`}>
                <circle cx="0" cy="0" r={30 + beat * 8} fill="#f2b238" opacity="0.28" />
                <circle cx="0" cy="0" r="15" fill="#de8618" stroke="#fffdf8" strokeWidth="4" />
                <text x="-6" y="-34" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="900" fontSize="46" fill="#be640a">
                  85分
                </text>
              </g>
            )}

            {/* Giant Delta Stamp "+25" */}
            <g
              transform={`translate(390, 566) scale(${interpolate(rightBadgePop, [0, 1], [0.72, 1])})`}
              opacity={rightBadgePop}
            >
              <rect x="-152" y="-44" width="304" height="86" rx="22" fill="#d98118" />
              <text
                x="0"
                y="18"
                textAnchor="middle"
                fontFamily="Georgia, serif"
                fontWeight="900"
                fontSize="58"
                fill="#ffffff"
              >
                增量 +25
              </text>
            </g>
          </g>
        </svg>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // PHASE 3B (local f128..f245): MONUMENTAL BRIGHT LAW NAMING (Mode B — 0 sub!)
  // =========================================================================
  const fLaw = frame - 128;
  const titleIn = spring({ frame: fLaw, fps, config: { damping: 14, stiffness: 150 } });
  const subIn = spring({ frame: Math.max(0, fLaw - 14), fps, config: { damping: 15, stiffness: 145 } });
  const proofIn = spring({ frame: Math.max(0, fLaw - 46), fps, config: { damping: 14, stiffness: 165 } });
  const ruleW = interpolate(fLaw, [10, 32], [0, 740], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 88% 80% at 50% 42%, #fffcf4 0%, #f7ebd4 60%, #ead5ae 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <WarmthSunbeams warmth={1} opacity={0.48} />
      <WarmthFloatingMotes frame={frame} warm count={18} />

      <div
        style={{
          marginBottom: 22,
          transform: `scale(${interpolate(titleIn, [0, 1], [0.82, 1])})`,
          opacity: titleIn,
        }}
      >
        <AronsonWarmthCrest size={128} />
      </div>

      <div
        style={{
          padding: '10px 34px',
          borderRadius: 999,
          background: 'rgba(216, 134, 30, 0.14)',
          border: '1.5px solid rgba(210, 132, 32, 0.44)',
          fontFamily: 'var(--font-sans)',
          fontWeight: 700,
          fontSize: 30,
          letterSpacing: '0.24em',
          color: '#b6620c',
          marginBottom: 20,
          opacity: titleIn,
        }}
      >
        社会心理学经典定律
      </div>

      <div
        style={{
          fontFamily: 'var(--font-serif)',
          fontWeight: 900,
          fontSize: 136,
          letterSpacing: '0.16em',
          color: '#231911',
          lineHeight: 1.08,
          transform: `scale(${interpolate(titleIn, [0, 1], [1.1, 1])})`,
          opacity: titleIn,
        }}
      >
        阿伦森效应
      </div>

      <div
        style={{
          marginTop: 12,
          fontFamily: 'Georgia, serif',
          fontWeight: 700,
          fontSize: 28,
          letterSpacing: '0.28em',
          color: '#b46a16',
          opacity: titleIn,
        }}
      >
        ARONSON EFFECT
      </div>

      <div
        style={{
          width: ruleW,
          height: 4,
          borderRadius: 99,
          background: 'linear-gradient(90deg, transparent 0%, #d8861e 20%, #d8861e 80%, transparent 100%)',
          marginTop: 28,
          marginBottom: 26,
        }}
      />

      <div
        style={{
          fontFamily: 'var(--font-serif)',
          fontWeight: 900,
          fontSize: 52,
          letterSpacing: '0.08em',
          color: '#2f2319',
          opacity: subIn,
          transform: `translateY(${(1 - subIn) * 18}px)`,
        }}
      >
        好感随<span style={{ color: '#c8680e' }}>递增</span>而升温，因
        <span style={{ color: '#c83434' }}>递减</span>而瞬间结冰
      </div>

      {/* Concise 1-line verified 1965 classic experiment proof pill (cleanly replaces bloated 6s bar-chart slide!) */}
      <div
        style={{
          marginTop: 34,
          padding: '16px 46px',
          borderRadius: 999,
          background: 'rgba(255, 253, 248, 0.94)',
          border: '2.5px solid #d9973c',
          boxShadow: '0 14px 36px rgba(154, 102, 30, 0.14)',
          fontFamily: 'var(--font-sans)',
          fontWeight: 800,
          fontSize: 34,
          letterSpacing: '0.06em',
          color: '#34261a',
          opacity: proofIn,
          transform: `translateY(${(1 - proofIn) * 18}px)`,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
        }}
      >
        <span style={{ color: '#9c6218', fontFamily: 'Georgia, serif', fontWeight: 900 }}>1965 经典实验</span>
        <span>
          先冷后暖 <strong style={{ color: '#c4620a', fontFamily: 'Georgia, serif' }}>+7.67</strong> 最高
        </span>
        <span style={{ color: '#c9a672' }}>｜</span>
        <span>
          先暖后冷 <strong style={{ color: '#c83232', fontFamily: 'Georgia, serif' }}>+0.87</strong> 垫底
        </span>
      </div>
    </AbsoluteFill>
  );
};
