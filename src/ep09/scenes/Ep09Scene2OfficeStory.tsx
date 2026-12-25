import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  ColleagueCharacter,
  EmotionRippleWave,
  HotSoyMilkCup,
  WarmthFloatingMotes,
  WarmthSunbeams,
  XiaolinCharacter,
} from '../components/AronsonStoryPrimitives';

/**
 * Scene 2 (6.13s - 16.63s, global f184..f499, local f0..f315):
 * SUNLIT NEIGHBORHOOD APARTMENT DOORWAY STORY (9/10 UNIVERSAL — ZERO OFFICE!)
 * "99 Days Bringing Hot Breakfast to Neighbor/Friend vs Day 100 Fever Empty-Handed!"
 * (Mode A — Pure character storytelling + minimal 3-char day counter ONLY + 66px bottom subtitle!)
 */
export const Ep09Scene2OfficeStory: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isDay100 = frame >= 162;

  // Phase 2A progression (Days 1 -> 15 -> 30 -> 60 -> 99)
  const dayNum = isDay100
    ? 100
    : frame < 44
    ? 1
    : frame < 76
    ? 15
    : frame < 108
    ? 30
    : frame < 134
    ? 60
    : 99;

  const xiaolinWalkIn = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  // On Day 1-15 neighbors smile warmly; by Day 30-99 they check phones & take it for granted
  const isTakenForGranted = !isDay100 && frame >= 76;

  // Phase 2B progression (Day 100 fever shock)
  const fB = Math.max(0, frame - 162);
  const feverEnter = spring({
    frame: fB,
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const rippleProgress1 = interpolate(fB, [48, 92], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const rippleProgress2 = interpolate(fB, [74, 118], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const shrinkScale = isDay100
    ? interpolate(fB, [68, 124], [1, 0.93], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;

  const dayPop = isDay100
    ? spring({ frame: fB, fps, config: { damping: 12, stiffness: 200 } })
    : 1;

  return (
    <AbsoluteFill
      style={{
        background: isDay100
          ? 'linear-gradient(180deg, #e2ecf6 0%, #eaf1f8 58%, #dce5ee 100%)'
          : 'linear-gradient(180deg, #fff9ec 0%, #f9efda 58%, #efe0c2 100%)',
        overflow: 'hidden',
      }}
    >
      <WarmthSunbeams warmth={isDay100 ? 0.1 : 1} opacity={isDay100 ? 0.32 : 0.44} />
      <WarmthFloatingMotes frame={frame} warm={!isDay100} count={14} />

      {/* SUNLIT RESIDENTIAL APARTMENT HALLWAY & HOME DOORWAY (100% Everyday Life!) */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0 }}
      >
        {/* Warm Residential Plaster Wall Wainscoting */}
        <rect
          x="0"
          y="580"
          width="1920"
          height="168"
          fill={isDay100 ? '#dce5ef' : '#f1e4cb'}
        />
        <line
          x1="0"
          y1="580"
          x2="1920"
          y2="580"
          stroke={isDay100 ? '#b2c3d6' : '#d6bc90'}
          strokeWidth="4"
        />

        {/* Tall Sunlit Residential Stairwell Window on Left (Cleanly Clipped Treetops!) */}
        <defs>
          <clipPath id="ep09-s2-win-clip">
            <rect x="0" y="0" width="420" height="432" rx="14" />
          </clipPath>
        </defs>
        <g transform="translate(136, 114)">
          <g clipPath="url(#ep09-s2-win-clip)">
            <rect
              x="0"
              y="0"
              width="420"
              height="432"
              fill={isDay100 ? '#d8e6f4' : '#fffdf4'}
            />
            <circle cx="96" cy="364" r="78" fill={isDay100 ? '#9fb5c9' : '#b2cf9c'} />
            <circle cx="206" cy="342" r="94" fill={isDay100 ? '#8fa8be' : '#9ac182'} />
            <circle cx="326" cy="370" r="76" fill={isDay100 ? '#9fb5c9' : '#b2cf9c'} />
            <ellipse cx="140" cy="116" rx="68" ry="22" fill="#ffffff" opacity="0.82" />
            <ellipse cx="304" cy="148" rx="54" ry="18" fill="#ffffff" opacity="0.72" />
          </g>
          <rect
            x="0"
            y="0"
            width="420"
            height="432"
            rx="16"
            fill="none"
            stroke={isDay100 ? '#9ab1c9' : '#d4b380'}
            strokeWidth="8"
          />
          <line x1="210" y1="0" x2="210" y2="432" stroke={isDay100 ? '#9ab1c9' : '#d4b380'} strokeWidth="6" />
          <line x1="0" y1="220" x2="420" y2="220" stroke={isDay100 ? '#9ab1c9' : '#d4b380'} strokeWidth="6" />
        </g>

        {/* Neighbor's Warm Wooden Home Door ("302室") + Warm Entryway Wall Sconce on Right! */}
        <g transform="translate(1152, 134)">
          {/* Door frame */}
          <rect
            x="0"
            y="0"
            width="360"
            height="614"
            rx="14"
            fill={isDay100 ? '#9aaec2' : '#c69a66'}
            stroke={isDay100 ? '#748aa0' : '#966c3e'}
            strokeWidth="5"
          />
          {/* Warm oak wood door panels */}
          <rect
            x="18"
            y="18"
            width="324"
            height="596"
            rx="8"
            fill={isDay100 ? '#b7c7d7' : '#dfc096'}
          />
          <rect
            x="48"
            y="54"
            width="264"
            height="218"
            rx="8"
            fill="none"
            stroke={isDay100 ? '#8ea3b8' : '#b88e5c'}
            strokeWidth="4"
          />
          <rect
            x="48"
            y="306"
            width="264"
            height="248"
            rx="8"
            fill="none"
            stroke={isDay100 ? '#8ea3b8' : '#b88e5c'}
            strokeWidth="4"
          />
          {/* Crisp Apartment Number Plate "302室" */}
          <rect x="118" y="92" width="124" height="48" rx="10" fill="#fffdf8" stroke="#9e7b52" strokeWidth="2.8" />
          <text
            x="180"
            y="126"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontWeight="900"
            fontSize="28"
            fill="#4d3a28"
          >
            302室
          </text>
          {/* Brass door handle */}
          <circle cx="58" cy="316" r="10" fill="#d49c42" stroke="#8f6320" strokeWidth="2.4" />
        </g>

        {/* Cozy Residential Wall Lamp & Framed Welcome Wreath Beside Door */}
        <g transform="translate(1598, 250)">
          <rect x="-18" y="-12" width="36" height="48" rx="10" fill="#fff9e8" stroke={isDay100 ? '#8da3b8' : '#d49a42'} strokeWidth="3" />
          <rect x="-8" y="36" width="16" height="24" rx="4" fill="#8b6b4a" />
        </g>
        {/* Warm Residential Hallway Floor + Woven Welcome Mat */}
        <rect
          x="0"
          y="742"
          width="1920"
          height="338"
          fill={isDay100 ? '#d3dee9' : '#ead7b7'}
        />
        <line
          x1="0"
          y1="742"
          x2="1920"
          y2="742"
          stroke={isDay100 ? '#9eb2c6' : '#c9a977'}
          strokeWidth="4"
        />
        {/* Cozy Woven Doormat under 302 Door */}
        <polygon
          points="1160,756 1506,756 1544,826 1122,826"
          fill={isDay100 ? '#b2c2d4' : '#d6b07c'}
          stroke={isDay100 ? '#889db2' : '#ab8350'}
          strokeWidth="3"
        />

        {/* Decorative Potted Olive / Fern Plant by Left Window */}
        <g transform="translate(154, 626)">
          <rect x="-28" y="48" width="56" height="68" rx="10" fill={isDay100 ? '#8598ad' : '#c98850'} />
          <line x1="0" y1="48" x2="0" y2="-40" stroke="#5b785c" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="-26" cy="-16" rx="28" ry="16" fill={isDay100 ? '#708e88' : '#7ba672'} transform="rotate(-28 -26 -16)" />
          <ellipse cx="28" cy="-24" rx="30" ry="17" fill={isDay100 ? '#65827c' : '#6c9864'} transform="rotate(24 28 -24)" />
          <ellipse cx="0" cy="-54" rx="26" ry="18" fill={isDay100 ? '#789892' : '#86b27d'} />
        </g>

        {/* NEIGHBOR / FRIEND A & B standing cleanly outside Apartment 302 Doorway */}
        <ColleagueCharacter
          x={1172}
          y={584}
          scale={1.16}
          flipX
          variant="sage"
          mood={
            isDay100
              ? 'frowning_whisper'
              : isTakenForGranted
              ? 'bored_take'
              : 'grateful_wave'
          }
          frame={frame}
        />

        <ColleagueCharacter
          x={1476}
          y={584}
          scale={1.14}
          flipX
          variant="slate"
          mood={
            isDay100
              ? 'frowning_whisper'
              : isTakenForGranted
              ? 'bored_take'
              : 'grateful_wave'
          }
          frame={frame}
        />

        {/* Small Wooden Entryway Side Bench holding Delivered Hot Soy-Milk Breakfast (ZERO office desk!) */}
        <g transform="translate(972, 668)">
          <rect x="-112" y="24" width="16" height="148" rx="4" fill={isDay100 ? '#7e93a8' : '#9c7448'} />
          <rect x="96" y="24" width="16" height="148" rx="4" fill={isDay100 ? '#7e93a8' : '#9c7448'} />
          <rect
            x="-132"
            y="0"
            width="264"
            height="26"
            rx="8"
            fill={isDay100 ? '#eef4fa' : '#f6e5c6'}
            stroke={isDay100 ? '#9ab0c4' : '#be925b'}
            strokeWidth="3.5"
          />
          {!isDay100 ? (
            <g>
              {frame >= 26 && <HotSoyMilkCup x={-48} y={-28} scale={1.0} frame={frame} steaming />}
              {frame >= 62 && <HotSoyMilkCup x={46} y={-28} scale={0.96} frame={frame + 10} steaming />}
            </g>
          ) : (
            <g transform="translate(0, -28)">
              {/* Stark hollow dashed cup silhouette emphasizing "WHERE IS MY BREAKFAST?!" */}
              <path
                d="M -22 -22 L 22 -22 L 16 26 L -16 26 Z"
                fill="rgba(214, 72, 72, 0.08)"
                stroke="#d64545"
                strokeWidth="3.2"
                strokeDasharray="7 6"
              />
              <text
                x="0"
                y="10"
                textAnchor="middle"
                fontFamily="Georgia, serif"
                fontWeight="900"
                fontSize="28"
                fill="#c83838"
              >
                ?
              </text>
            </g>
          )}
        </g>

        {/* PROTAGONIST XIAOLIN (Warm oatmeal knit sweater walking up the sunlit hallway!) */}
        <XiaolinCharacter
          x={
            isDay100
              ? interpolate(feverEnter, [0, 1], [410, 628])
              : interpolate(xiaolinWalkIn, [0, 1], [390, 660])
          }
          y={584}
          scale={1.18 * shrinkScale}
          mood={
            isDay100
              ? fB > 72
                ? 'hurt_shrunk'
                : 'fever_apologetic'
              : 'cheerful_giving'
          }
          frame={frame}
        />

        {/* Warm Appreciation Spark (Days 1-15!) */}
        {!isDay100 && frame >= 24 && frame < 76 && (
          <EmotionRippleWave
            x1={780}
            y1={500}
            x2={1060}
            y2={455}
            progress={interpolate(frame, [24, 62], [0, 1], { extrapolateRight: 'clamp' })}
            variant="warmth"
            frame={frame}
          />
        )}

        {/* Sharp Coral-Red Backlash Murmur Waves on Day 100 */}
        {isDay100 && (
          <g>
            <EmotionRippleWave
              x1={1418}
              y1={368}
              x2={1236}
              y2={372}
              progress={rippleProgress1}
              variant="chill"
              frame={frame}
            />
            <EmotionRippleWave
              x1={1094}
              y1={392}
              x2={706}
              y2={430}
              progress={rippleProgress2}
              variant="chill"
              frame={frame}
            />
          </g>
        )}
      </svg>

      {/* Ultra-Clean Minimal Top-Center Day Counter Badge */}
      <div
        style={{
          position: 'absolute',
          top: 96,
          left: '50%',
          transform: `translateX(-50%) scale(${interpolate(dayPop, [0, 1], [1.18, 1])})`,
          padding: '12px 42px',
          borderRadius: 999,
          background: isDay100
            ? 'rgba(255, 242, 242, 0.94)'
            : 'rgba(255, 251, 242, 0.92)',
          border: isDay100 ? '3px solid #d44242' : '2.5px solid #dc9738',
          boxShadow: isDay100
            ? '0 14px 36px rgba(196, 48, 48, 0.18)'
            : '0 12px 32px rgba(168, 114, 34, 0.14)',
          display: 'flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <span
          style={{
            width: 14,
            height: 14,
            borderRadius: '50%',
            background: isDay100 ? '#d43a3a' : '#e08b1e',
          }}
        />
        <span
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 900,
            fontSize: 44,
            letterSpacing: '0.12em',
            color: isDay100 ? '#c42e2e' : '#2a1f15',
          }}
        >
          第 {dayNum} 天
        </span>
      </div>
    </AbsoluteFill>
  );
};
