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
 * SUNLIT OFFICE STORY — "99 Days of Bringing Hot Breakfast vs Day 100 Fever Empty-Handed"
 * (Mode A — Pure character storytelling + minimal 3-char calendar badge ONLY + 66px bottom subtitle!)
 *  - Phase 2A (local f0..f161): Warm sunlit wood & cream office. Xiaolin happily delivers steaming
 *    soy-milk breakfast cups across Day 1 -> Day 30 -> Day 99. Colleagues shift from cheerful wave
 *    to casual distracted take-for-granted posture!
 *  - Phase 2B (local f162..f315): Crisp cool daylight slate-blue shift! Day 100 fever empty-handed;
 *    hollow dashed cup spot on desk; colleagues immediately frown, cross arms & whisper coral ripples!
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

  // On Day 1-15 colleagues smile & wave warmly; by Day 30-99 they become bored & take it for granted
  const isTakenForGranted = !isDay100 && frame >= 76;

  // Phase 2B progression (Day 100 shock)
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

  // Subtle counter bump when day changes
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

      {/* Architectural Sunlit Modern Office Background + Characters (Clean SVG Stage) */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0 }}
      >
        {/* Tall Sunlit Floor-to-Ceiling Office Windows */}
        <g opacity={isDay100 ? 0.85 : 0.95}>
          {[220, 620, 1020, 1420].map((wx, idx) => (
            <g key={idx}>
              <rect
                x={wx}
                y="96"
                width="310"
                height="490"
                rx="10"
                fill={isDay100 ? '#d8e6f4' : '#fffdf4'}
                stroke={isDay100 ? '#9ab1c9' : '#d6b98b'}
                strokeWidth="5"
              />
              {/* Soft distant skyline silhouettes outside window */}
              <rect
                x={wx + 24}
                y="380"
                width="68"
                height="200"
                fill={isDay100 ? '#bfd3e8' : '#f4e3c1'}
              />
              <rect
                x={wx + 114}
                y="320"
                width="82"
                height="260"
                fill={isDay100 ? '#b2c8df' : '#edd5aa'}
              />
              <rect
                x={wx + 214}
                y="410"
                width="70"
                height="170"
                fill={isDay100 ? '#bfd3e8' : '#f4e3c1'}
              />
              {/* Horizontal window transom */}
              <line
                x1={wx}
                y1="330"
                x2={wx + 310}
                y2="330"
                stroke={isDay100 ? '#9ab1c9' : '#d6b98b'}
                strokeWidth="5"
              />
            </g>
          ))}
        </g>

        {/* Warm Wood Floor / Baseboard */}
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

        {/* Decorative Indoor Fiddle-Leaf Potted Plant on Far Left */}
        <g transform="translate(150, 626)">
          <rect x="-26" y="48" width="52" height="66" rx="8" fill={isDay100 ? '#8598ad' : '#c98850'} />
          <line x1="0" y1="48" x2="0" y2="-38" stroke="#5b785c" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="-26" cy="-16" rx="28" ry="16" fill={isDay100 ? '#708e88' : '#7ba672'} transform="rotate(-28 -26 -16)" />
          <ellipse cx="28" cy="-24" rx="30" ry="17" fill={isDay100 ? '#65827c' : '#6c9864'} transform="rotate(24 28 -24)" />
          <ellipse cx="0" cy="-54" rx="26" ry="18" fill={isDay100 ? '#789892' : '#86b27d'} />
        </g>

        {/* COLLEAGUE A & B drawn BEHIND the office desk for natural 3D room depth! */}
        <ColleagueCharacter
          x={1156}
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
          x={1470}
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

        {/* Shared Office Desk in foreground of colleagues (clean 3D depth, monitors tucked aside!) */}
        <g transform="translate(1260, 646)">
          {/* Desk modesty panel & legs */}
          <rect x="-288" y="24" width="576" height="92" rx="6" fill={isDay100 ? '#dce6f0' : '#edd9b8'} opacity="0.92" />
          <rect x="-270" y="24" width="16" height="196" rx="4" fill={isDay100 ? '#7e93a8' : '#a97f50'} />
          <rect x="254" y="24" width="16" height="196" rx="4" fill={isDay100 ? '#7e93a8' : '#a97f50'} />
          {/* Desk surface */}
          <rect
            x="-310"
            y="0"
            width="620"
            height="28"
            rx="8"
            fill={isDay100 ? '#eef4fa' : '#f7e7cc'}
            stroke={isDay100 ? '#9ab0c4' : '#c49860'}
            strokeWidth="3.5"
          />
          {/* Sleek Office Monitors tucked neatly beside each colleague so torsos stay crystal clear */}
          <rect x="-12" y="-92" width="118" height="74" rx="10" fill="#3a4552" stroke="#252d36" strokeWidth="3" />
          <rect x="-4" y="-84" width="102" height="58" rx="6" fill={isDay100 ? '#c4d6e8' : '#eef5fa'} />
          <rect x="40" y="-18" width="14" height="18" fill="#4f5c6b" />
          <rect x="18" y="-4" width="58" height="6" rx="3" fill="#4f5c6b" />

          {/* Breakfast Cups Delivered on Desk (Phase 2A) OR Hollow Missing Dashed Cup Spot (Phase 2B)! */}
          {!isDay100 ? (
            <g>
              {frame >= 26 && <HotSoyMilkCup x={-224} y={-28} scale={1.0} frame={frame} steaming />}
              {frame >= 62 && <HotSoyMilkCup x={144} y={-28} scale={0.96} frame={frame + 10} steaming />}
            </g>
          ) : (
            <g transform="translate(-224, -28)">
              {/* Stark hollow dashed cup silhouette emphasizing "WHERE IS MY FREE BREAKFAST?!" */}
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

        {/* PROTAGONIST XIAOLIN (Warm oatmeal sweater, standing cleanly in open left foreground aisle) */}
        <XiaolinCharacter
          x={
            isDay100
              ? interpolate(feverEnter, [0, 1], [420, 620])
              : interpolate(xiaolinWalkIn, [0, 1], [410, 668])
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

        {/* Warm Appreciation Spark (only on early Days 1-15!) */}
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

        {/* Sharp Coral-Red Backlash Murmur Waves on Day 100 (cleanly routed with zero face crossing!) */}
        {isDay100 && (
          <g>
            {/* Colleague B whispering gossip directly to Colleague A */}
            <EmotionRippleWave
              x1={1412}
              y1={368}
              x2={1224}
              y2={372}
              progress={rippleProgress1}
              variant="chill"
              frame={frame}
            />
            {/* Colleague A projecting sharp complaint wave toward Xiaolin */}
            <EmotionRippleWave
              x1={1084}
              y1={392}
              x2={702}
              y2={430}
              progress={rippleProgress2}
              variant="chill"
              frame={frame}
            />
          </g>
        )}
      </svg>

      {/* Ultra-Clean Minimal Top-Center Calendar Counter Badge (ONLY 3-4 chars, zero sentence clutter!) */}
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
