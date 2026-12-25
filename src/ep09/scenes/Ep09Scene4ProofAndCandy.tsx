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

/**
 * Scene 4 (24.87s - 32.97s, global f746..f988, local f0..f242):
 * POST-RAIN SUNLIT NEIGHBORHOOD COURTYARD & STRICT QUIET ELDER'S TANGERINE CANDY!
 * (100% Universal Everyday Story — ZERO office! Mode A — 66px bottom subtitle!)
 *  - Rain is clearing outside a sunlit arched garden pergola & wooden courtyard bench.
 *  - Quiet, usually strict elder Uncle Zhou walks up with his folded umbrella, pauses beside
 *    downcast Xiaolin, nods with rare sincere warmth & places a glowing golden tangerine candy
 *    right beside him on the sunlit bench at 28.55s (local f110)! Warm golden sunlight floods in!
 */
export const Ep09Scene4ProofAndCandy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Uncle Zhou walks calmly from left -> stops beside Xiaolin's courtyard bench around local f76
  const zhouX = interpolate(frame, [0, 76, 200, 242], [350, 796, 796, 740], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const isCandyPlaced = frame >= 110; // Synced 1:1 with tangerine candy Foley at 28.55s!
  const candyPop = spring({
    frame: Math.max(0, frame - 110),
    fps,
    config: { damping: 12, stiffness: 190 },
  });
  const warmFlood = interpolate(frame, [108, 168], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const rainFade = interpolate(frame, [52, 132], [0.50, 0.03], {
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
      <WarmthSunbeams warmth={warmFlood} opacity={0.28 + warmFlood * 0.36} />
      <WarmthFloatingMotes frame={frame} warm={warmFlood > 0.35} count={16} />

      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          {[220, 760, 1300].map((wx, idx) => (
            <clipPath key={idx} id={`ep09-s4-arch-${idx}`}>
              <path d={`M ${wx} 618 L ${wx} 230 A 190 190 0 0 1 ${wx + 380} 230 L ${wx + 380} 618 Z`} />
            </clipPath>
          ))}
        </defs>
        {/* Sunlit Neighborhood Arched Garden Pergola Looking Out Over Post-Rain Courtyard Trees */}
        {[220, 760, 1300].map((wx, idx) => (
          <g key={idx}>
            <g clipPath={`url(#ep09-s4-arch-${idx})`}>
              <path
                d={`M ${wx} 618 L ${wx} 230 A 190 190 0 0 1 ${wx + 380} 230 L ${wx + 380} 618 Z`}
                fill={warmFlood > 0.45 ? '#fffaf0' : '#dce8f4'}
              />
              {/* Post-rain neighborhood greenery cleanly clipped inside arch */}
              <circle cx={wx + 86} cy="552" r="96" fill={warmFlood > 0.45 ? '#9ac284' : '#8fa9be'} opacity="0.72" />
              <circle cx={wx + 240} cy="534" r="112" fill={warmFlood > 0.45 ? '#88b474' : '#829eb5'} opacity="0.72" />
              <circle cx={wx + 356} cy="566" r="80" fill={warmFlood > 0.45 ? '#9ac284' : '#8fa9be'} opacity="0.68" />
              {/* Warm golden sun disc peeking through clearing post-rain clouds */}
              {idx === 1 && (
                <circle
                  cx={wx + 190}
                  cy="244"
                  r={54 + warmFlood * 22}
                  fill="#ffd878"
                  opacity={0.25 + warmFlood * 0.68}
                />
              )}
              {/* Graceful connected hanging garden vine stems from upper arch rim */}
              <g stroke={warmFlood > 0.45 ? '#6e9b5c' : '#6c8aa0'} fill={warmFlood > 0.45 ? '#7ca868' : '#7391a8'}>
                <path d={`M ${wx + 52} 118 Q ${wx + 42} 174 ${wx + 56} 226`} fill="none" strokeWidth="3.5" strokeLinecap="round" />
                <ellipse cx={wx + 40} cy="168" rx="16" ry="9" transform={`rotate(-28 ${wx + 40} 168)`} stroke="none" />
                <ellipse cx={wx + 64} cy="192" rx="15" ry="8.5" transform={`rotate(24 ${wx + 64} 192)`} stroke="none" />
                <ellipse cx={wx + 52} cy="222" rx="13" ry="8" transform={`rotate(-18 ${wx + 52} 222)`} stroke="none" />

                <path d={`M ${wx + 328} 118 Q ${wx + 338} 168 ${wx + 324} 214`} fill="none" strokeWidth="3.5" strokeLinecap="round" />
                <ellipse cx={wx + 340} cy="164" rx="16" ry="9" transform={`rotate(26 ${wx + 340} 164)`} stroke="none" />
                <ellipse cx={wx + 318} cy="190" rx="14" ry="8" transform={`rotate(-24 ${wx + 318} 190)`} stroke="none" />
              </g>
              {/* Fading diagonal post-rain drizzle */}
              {rainFade > 0.05 &&
                [0, 1, 2, 3, 4].map((r) => (
                  <line
                    key={r}
                    x1={wx + 55 + r * 66}
                    y1={190 + ((r * 47 + frame * 5) % 280)}
                    x2={wx + 42 + r * 66}
                    y2={232 + ((r * 47 + frame * 5) % 280)}
                    stroke="#90b0ce"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    opacity={rainFade}
                  />
                ))}
            </g>
            <path
              d={`M ${wx} 618 L ${wx} 230 A 190 190 0 0 1 ${wx + 380} 230 L ${wx + 380} 618 Z`}
              fill="none"
              stroke={warmFlood > 0.45 ? '#d4ab74' : '#9ab0c6'}
              strokeWidth="6"
            />
          </g>
        ))}

        {/* Warm Sunlit Stone Courtyard Walkway Floor */}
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

        {/* Cozy Wooden Courtyard Bench & Small Side Table (ZERO office furniture!) */}
        <g transform="translate(1200, 622)">
          {/* Wooden slat bench backrest */}
          <rect x="-152" y="-36" width="380" height="22" rx="6" fill="#c79960" stroke="#966c3a" strokeWidth="2.8" />
          <rect x="-152" y="-6" width="380" height="22" rx="6" fill="#c79960" stroke="#966c3a" strokeWidth="2.8" />
          {/* Bench seat & sturdy legs */}
          <rect x="-166" y="42" width="408" height="26" rx="8" fill="#dfb47c" stroke="#9e723e" strokeWidth="3.2" />
          <rect x="-140" y="68" width="18" height="148" rx="4" fill="#8b6236" />
          <rect x="200" y="68" width="18" height="148" rx="4" fill="#8b6236" />
        </g>

        {/* XIAOLIN resting on the sunlit courtyard bench */}
        <XiaolinCharacter
          x={1308}
          y={584}
          scale={1.18}
          flipX
          mood={frame >= 116 ? 'touched_bright' : 'hurt_shrunk'}
          frame={frame}
        />

        {/* Small Round Wooden Courtyard Tea Table between Uncle Zhou & Xiaolin */}
        <g transform="translate(1078, 668)">
          <rect x="-12" y="22" width="24" height="132" rx="6" fill="#8c6438" />
          <ellipse cx="0" cy="154" rx="56" ry="12" fill="#8c6438" />
          <rect x="-128" y="0" width="256" height="24" rx="10" fill="#f7e8ce" stroke="#c59960" strokeWidth="3.5" />

          {/* HERO PROP: Luminous Golden Tangerine Candy Placed Right on the Courtyard Table! */}
          {isCandyPlaced && (
            <g transform={`translate(0, -18) scale(${interpolate(candyPop, [0, 1], [0.2, 1.46])})`}>
              <TangerineCandy x={0} y={0} scale={1} glow={1} />
            </g>
          )}
        </g>

        {/* STRICT QUIET ELDER UNCLE ZHOU pausing calmly with folded umbrella -> sincere praise & candy! */}
        <SeniorZhouCharacter
          x={zhouX}
          y={584}
          scale={1.18}
          mood={frame >= 74 ? 'sincere_praise' : 'reserved_walking'}
          frame={frame}
        />

        {/* Radiant Warmth Ripple Flowing From Uncle Zhou's Tangerine Candy Into Xiaolin! */}
        {isCandyPlaced && (
          <EmotionRippleWave
            x1={1078}
            y1={620}
            x2={1260}
            y2={450}
            progress={interpolate(frame, [110, 166], [0, 1], {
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
