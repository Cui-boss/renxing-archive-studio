import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  DaylightMotes,
  GoldCoin,
  SandstoneSunbeams,
  VillagerCharacter,
  WoodenCrate,
} from '../components/CobraStoryPrimitives';

/**
 * Scene 7 (59.50s - 67.57s, global f1785..f2027, local f0..f242):
 * Serene Golden-Hour Sunlit Courtyard Archway Finale & Closing Aphorism!
 * STRICT Mode B (文画一体 — bottom subtitle 100% HIDDEN!)
 *  - Beat 1 (f0..f172): "好心的规则，若没防住人性，就会变成最荒诞的陷阱。"
 *  - Beat 2 (f173..f242, synced to 65.25s warm bass resolution!): Sunbeam blooms warmly ->
 *    "看懂奖励流向，你就看懂了一半人心。"
 */
export const Ep07Scene7Finale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const line1 = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 16, stiffness: 110 } });
  const line2 = spring({ frame: Math.max(0, frame - 34), fps, config: { damping: 16, stiffness: 110 } });
  const resolutionBloom = spring({
    frame: Math.max(0, frame - 172),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const gentleZoom = interpolate(frame, [0, 242], [1, 1.035], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 90% 80% at 50% 34%, #fffaf0 0%, #f8ebd2 56%, #ebd2a4 100%)',
        overflow: 'hidden',
      }}
    >
      <SandstoneSunbeams mode="golden" opacity={0.48 + resolutionBloom * 0.16} />
      <DaylightMotes frame={1785 + frame} count={20} />

      {/* Architectural Sunlit Courtyard Archway & Calm Symbolic Props */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${gentleZoom})`,
          transformOrigin: '50% 60%',
        }}
      >
        <defs>
          <radialGradient id="ep07-finale-sun" cx="50%" cy="40%" r="52%">
            <stop offset="0%" stopColor="#fff7d4" stopOpacity={0.78 + resolutionBloom * 0.2} />
            <stop offset="55%" stopColor="#ffd98a" stopOpacity={0.28 + resolutionBloom * 0.16} />
            <stop offset="100%" stopColor="#ffd98a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Radiant Morning Horizon Glow Through Center Archway */}
        <circle cx="960" cy="480" r="460" fill="url(#ep07-finale-sun)" />

        {/* Wide Framing Sandstone Courtyard Archway */}
        <path
          d="M 0 0 L 1920 0 L 1920 1080 L 0 1080 Z M 200 920 L 200 310 Q 960 10 1720 310 L 1720 920 Z"
          fill="#f2dfc0"
          fillRule="evenodd"
        />
        <path
          d="M 200 920 L 200 310 Q 960 10 1720 310 L 1720 920"
          fill="none"
          stroke="#d1a668"
          strokeWidth="6"
        />

        {/* Peaceful sunlit courtyard parapet floor */}
        <rect x="0" y="885" width="1920" height="195" fill="#e5c899" />
        <line x1="0" y1="885" x2="1920" y2="885" stroke="#c89e62" strokeWidth="4" />

        {/* Closed Old Wooden Crate Quietly At Rest on Right + Sprouting Olive Leaf + Balanced Coin */}
        <WoodenCrate x={1510} y={842} w={156} h={96} open={0} />
        {/* Delicate sprouting green olive branch */}
        <path d="M 1510 786 Q 1521 742 1547 722" fill="none" stroke="#3a8a63" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="1539" cy="744" rx="14" ry="7" fill="#52ad7e" transform="rotate(-24, 1539, 744)" />
        <ellipse cx="1555" cy="722" rx="13" ry="6.5" fill="#63bd8d" transform="rotate(-38, 1555, 722)" />
        <ellipse cx="1509" cy="756" rx="12" ry="6" fill="#469970" transform="rotate(28, 1509, 756)" />
        {/* Single calm balanced coin resting beside the sprout */}
        <GoldCoin x={1467} y={766} r={22} label="1" shinePhase={frame * 0.06} />

        {/* Warm Full-Anatomy Illustrated Character Standing Peacefully on Left Clear of Text Pill */}
        <VillagerCharacter x={345} y={744} scale={0.68} mood="trading" frame={frame} />
      </svg>

      {/* Monumental Centered Editorial Closing Aphorism (Wide clearance from archway & standing figure!) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingBottom: 255,
          paddingLeft: 180,
          paddingRight: 180,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 700,
            fontSize: 54,
            letterSpacing: '0.09em',
            color: '#4a3828',
            lineHeight: 1.5,
            opacity: line1,
            transform: `translateY(${(1 - line1) * 20}px)`,
          }}
        >
          好心的规则，若没防住人性，
        </div>

        <div
          style={{
            marginTop: 14,
            fontFamily: 'var(--font-serif)',
            fontWeight: 900,
            fontSize: 68,
            letterSpacing: '0.09em',
            color: '#241911',
            lineHeight: 1.35,
            opacity: line2,
            transform: `translateY(${(1 - line2) * 20}px)`,
          }}
        >
          就会变成最荒诞的
          <span style={{ color: '#c73838' }}>陷阱</span>。
        </div>

        {/* Hairline brass divider */}
        <div
          style={{
            width: interpolate(resolutionBloom, [0, 1], [0, 360]),
            height: 2.5,
            marginTop: 28,
            marginBottom: 26,
            background: 'linear-gradient(90deg, transparent, #d48c28, transparent)',
            opacity: resolutionBloom,
          }}
        />

        {/* 65.25s Resolution Closing Line */}
        <div
          style={{
            padding: '16px 44px',
            borderRadius: 18,
            background: 'rgba(255, 252, 244, 0.92)',
            border: '2px solid rgba(212, 140, 40, 0.45)',
            boxShadow: '0 14px 40px rgba(138, 94, 34, 0.14)',
            fontFamily: 'var(--font-serif)',
            fontWeight: 900,
            fontSize: 52,
            letterSpacing: '0.08em',
            color: '#b55e0d',
            opacity: resolutionBloom,
            transform: `translateY(${(1 - resolutionBloom) * 18}px)`,
          }}
        >
          看懂奖励流向，你就看懂了一半人心。
        </div>
      </div>
    </AbsoluteFill>
  );
};
