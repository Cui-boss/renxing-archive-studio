import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  ColleagueCharacter,
  SeniorZhouCharacter,
  WarmthFloatingMotes,
  WarmthSunbeams,
  XiaolinCharacter,
} from '../components/AronsonStoryPrimitives';

/**
 * Scene 7 (59.50s - 67.57s, global f1785..f2027, local f0..f242):
 * GOLDEN HOUR TERRACE MUG CLINK & SCULPTED CLOSING APHORISM! (Mode B — 100% hidden bottom sub!)
 *  - Sunlit apricot golden-hour balcony: Xiaolin, Senior Zhou & smiling Colleague comfortably clink
 *    warm ceramic mugs side-by-side (poised, relaxed, unforced warmth!).
 *  - Exact 65.25s warm bass resolution = global f1958 = local f173!
 *  - Upper cream sky frames the monumental Songti aphorism cleanly with zero visual crowding.
 */
export const Ep09Scene7Finale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const castIn = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const line1In = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 15, stiffness: 145 } });
  // Line 2 blooms softly around 61.8s (local f70) and receives warm golden radiance lift at 65.25s (local f173)!
  const line2In = spring({ frame: Math.max(0, frame - 70), fps, config: { damping: 14, stiffness: 140 } });
  const resolutionGlow = interpolate(frame, [168, 186], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const clinkSpark = interpolate(frame, [44, 62, 84], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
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
          <radialGradient id="ep09-finale-sun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff7d6" stopOpacity="0.92" />
            <stop offset="50%" stopColor="#ffd175" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#f5a938" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Warm Low Sunset Halo Behind Horizon */}
        <circle cx="960" cy="640" r={380 + resolutionGlow * 50} fill="url(#ep09-finale-sun)" />

        {/* Soft Distant Golden Clouds */}
        <g fill="#fff8eb" opacity="0.65">
          <ellipse cx="300" cy="490" rx="180" ry="38" />
          <ellipse cx="420" cy="480" rx="120" ry="30" />
          <ellipse cx="1600" cy="470" rx="190" ry="40" />
          <ellipse cx="1480" cy="486" rx="130" ry="28" />
        </g>

        {/* Distant Soft Warm City Ridge */}
        <path
          d="M 0 820 L 0 710 L 140 710 L 140 660 L 250 660 L 250 725 L 420 725 L 420 680 L 560 680 L 560 735 L 1360 735 L 1360 675 L 1520 675 L 1520 720 L 1720 720 L 1720 665 L 1920 665 L 1920 820 Z"
          fill="#e2bc86"
          opacity="0.48"
        />

        {/* Sunlit Terrace Floor */}
        <rect x="0" y="838" width="1920" height="242" fill="#e6c490" />

        {/* Architectural Wooden Terrace Handrail BEHIND the friends overlooking the sunset skyline! */}
        <g opacity="0.88">
          <rect x="0" y="758" width="1920" height="16" fill="#be8c4d" />
          <rect x="0" y="774" width="1920" height="64" fill="#d9b27a" opacity="0.34" />
          {[160, 420, 680, 960, 1240, 1500, 1760].map((px) => (
            <rect key={px} x={px} y="774" width="12" height="64" fill="#b88648" opacity="0.65" />
          ))}
        </g>

        {/* Three Warm Smiling Friends Standing Comfortably on the Terrace Clinking Mugs! */}
        <g
          transform={`translate(0, ${interpolate(castIn, [0, 1], [48, 0])})`}
          opacity={castIn}
        >
          {/* Left: Senior Mentor Lao Zhou */}
          <SeniorZhouCharacter
            x={668}
            y={718}
            scale={1.12}
            mood="warm_toast"
            frame={frame}
          />
          {/* Center: Xiaolin */}
          <XiaolinCharacter
            x={950}
            y={714}
            scale={1.16}
            mood="relaxed_toast"
            frame={frame}
          />
          {/* Right: Smiling Colleague */}
          <ColleagueCharacter
            x={1282}
            y={718}
            scale={1.12}
            flipX
            variant="sage"
            mood="relaxed_toast"
            frame={frame}
          />

          {/* Subtle Golden Clink Sparkle When Mugs Touch! */}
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

      {/* Upper Generous Sky Area: Monumental Sculpted Closing Aphorism (Mode B — zero bottom sub!) */}
      <div
        style={{
          position: 'absolute',
          top: 136,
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
            marginBottom: 24,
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

        {/* Fine Editorial Gold Horizon Underline */}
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
