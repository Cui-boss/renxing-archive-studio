import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  ChenMoCharacter,
  DaylightBeams,
  FloatingDustMotes,
} from '../components/WhiteBearStoryPrimitives';

/**
 * Scene 7 (59.50s - 67.57s, global f1785..f2027, local f0..f242):
 * SUNLIT AFTERNOON WINDOW BREEZE FINALE & SCULPTED CLOSING APHORISM! (Mode B — 100% hidden sub!)
 *  - High-craft sunlit window with gently billowing sheer white curtains, drifting soft clouds,
 *    Chen Mo peacefully cradling a warm ceramic mug gazing into golden afternoon light.
 *  - Clean upper negative space hosts monumental sculpted closing lines (resolves at 65.25s / local f172!):
 *      "越想按住水面，浪花就溅得越高"
 *      "停止对抗，专注眼前，风平自然浪静"
 */
export const Ep10Scene7Finale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sceneFade = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Gentle sheer curtain sway & drifting sunlit clouds
  const breeze = Math.sin(frame * 0.055) * 18;
  const cloudDrift = frame * 0.35;

  // Closing aphorism typography springs (resolving smoothly across 61.5s - 65.25s!)
  const line1In = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const line2In = spring({
    frame: Math.max(0, frame - 82),
    fps,
    config: { damping: 15, stiffness: 125 },
  });
  const ruleGrow = interpolate(frame, [66, 98], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Warm 65.25s bass resolution golden glow swell (local f172)
  const warmGlow = interpolate(frame, [162, 188], [0.42, 0.72], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, #fff9ec 0%, #faebd0 52%, #f0d7ac 100%)',
        overflow: 'hidden',
        opacity: sceneFade,
      }}
    >
      <DaylightBeams mode="warm" opacity={warmGlow} />
      <FloatingDustMotes frame={frame} warm count={20} />

      {/* ULTRA-DETAILED SUNLIT WINDOW, SKY CLOUDS, GENTLE CURTAINS & RELAXED CHEN MO */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0 }}
      >
        <defs>
          <linearGradient id="ep10-finale-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9ec8ec" />
            <stop offset="56%" stopColor="#cde3f6" />
            <stop offset="100%" stopColor="#fff3d6" />
          </linearGradient>
          <radialGradient id="ep10-finale-sun" cx="72%" cy="34%" r="48%">
            <stop offset="0%" stopColor="#fff9db" stopOpacity="0.92" />
            <stop offset="48%" stopColor="#fbd37d" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#fbd37d" stopOpacity="0" />
          </radialGradient>
          <clipPath id="ep10-win-clip">
            <rect x="240" y="388" width="1440" height="520" rx="16" />
          </clipPath>
        </defs>

        {/* Panoramic Floor-to-Ceiling Living Room Window Behind Protagonist */}
        <g clipPath="url(#ep10-win-clip)">
          <rect x="240" y="388" width="1440" height="520" fill="url(#ep10-finale-sky)" />
          <rect x="240" y="388" width="1440" height="520" fill="url(#ep10-finale-sun)" />

          {/* Soft Drifting Sunlit Clouds */}
          <g transform={`translate(${cloudDrift}, 0)`} fill="#ffffff" opacity="0.86">
            <ellipse cx="440" cy="512" rx="110" ry="34" />
            <ellipse cx="496" cy="496" rx="74" ry="32" />
            <ellipse cx="1090" cy="482" rx="130" ry="38" />
            <ellipse cx="1165" cy="464" rx="82" ry="34" />
            <ellipse cx="1480" cy="542" rx="96" ry="30" />
          </g>

          {/* Calm Serene Horizon & Gentle Sunlit Water Ripples */}
          <rect x="240" y="728" width="1440" height="180" fill="#d9e8f2" opacity="0.88" />
          <path
            d="M 240 728 Q 620 718 960 728 T 1680 728 L 1680 752 L 240 752 Z"
            fill="#fff4d4"
            opacity="0.65"
          />
          {/* Subtle distant sunlit hills */}
          <path
            d="M 240 728 Q 480 662 760 710 Q 1120 656 1680 728 Z"
            fill="#b6cce0"
            opacity="0.72"
          />
        </g>

        {/* Architectural Window Frame & Mullions */}
        <rect
          x="240"
          y="388"
          width="1440"
          height="520"
          rx="16"
          fill="none"
          stroke="#c9a574"
          strokeWidth="12"
        />
        <line x1="720" y1="388" x2="720" y2="908" stroke="#c9a574" strokeWidth="9" />
        <line x1="1200" y1="388" x2="1200" y2="908" stroke="#c9a574" strokeWidth="9" />

        {/* Gently Billowing Sheer White Curtains on Left & Right */}
        <path
          d={`M 188 372 L 328 372 C ${306 + breeze} 540 ${348 + breeze * 1.4} 740 ${304 + breeze} 964 L 188 964 Z`}
          fill="#fffdf8"
          opacity="0.86"
          stroke="#e2d1b5"
          strokeWidth="2.5"
        />
        <path
          d={`M 1732 372 L 1592 372 C ${1614 + breeze} 540 ${1574 + breeze * 1.4} 740 ${1618 + breeze} 964 L 1732 964 Z`}
          fill="#fffdf8"
          opacity="0.86"
          stroke="#e2d1b5"
          strokeWidth="2.5"
        />

        {/* Warm Hardwood Floor & Cozy Window Sill Desk */}
        <rect x="0" y="902" width="1920" height="178" fill="#e8d2ae" />
        <line x1="0" y1="902" x2="1920" y2="902" stroke="#c49f6c" strokeWidth="5" />

        {/* Indoor Potted Olive / Fiddle Plant on Left */}
        <g transform="translate(420, 796)">
          <rect x="-32" y="42" width="64" height="74" rx="10" fill="#c98850" stroke="#965e32" strokeWidth="2.6" />
          <line x1="0" y1="42" x2="0" y2="-68" stroke="#5b7a5a" strokeWidth="8" strokeLinecap="round" />
          <ellipse cx="-32" cy="-22" rx="34" ry="18" fill="#7ba872" transform="rotate(-26 -32 -22)" />
          <ellipse cx="32" cy="-34" rx="36" ry="18" fill="#6b9964" transform="rotate(24 32 -34)" />
          <ellipse cx="-24" cy="-64" rx="30" ry="16" fill="#84b27b" transform="rotate(-14 -24 -64)" />
          <ellipse cx="24" cy="-76" rx="30" ry="16" fill="#75a36e" transform="rotate(18 24 -76)" />
        </g>

        {/* CHEN MO STANDING SERENELY BY THE SUNLIT WINDOW WITH A WARM MUG! */}
        <ChenMoCharacter
          x={960}
          y={728}
          scale={1.26}
          mood="relaxed_mug"
          frame={frame}
        />

        {/* Cozy Side Table on Right with Closed Notebook & Resting Phone (Peaceful Silence!) */}
        <g transform="translate(1434, 792)">
          <rect x="-114" y="0" width="228" height="22" rx="7" fill="#d8b282" stroke="#a67c4c" strokeWidth="3" />
          <rect x="-92" y="22" width="16" height="106" rx="4" fill="#9e7446" />
          <rect x="76" y="22" width="16" height="106" rx="4" fill="#9e7446" />
          {/* Closed hardcover book & peacefully sleeping smartphone */}
          <rect x="-78" y="-18" width="96" height="18" rx="4" fill="#fffdf6" stroke="#c8a06a" strokeWidth="2.5" />
          <rect x="34" y="-8" width="52" height="8" rx="4" fill="#3a4554" />
        </g>
      </svg>

      {/* CLEAN UPPER NEGATIVE SPACE: MONUMENTAL SCULPTED CLOSING APHORISM */}
      <div
        style={{
          position: 'absolute',
          top: 96,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 18,
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 900,
            fontSize: 64,
            letterSpacing: '0.1em',
            color: '#4a3a2b',
            opacity: line1In,
            transform: `translateY(${(1 - line1In) * 20}px)`,
          }}
        >
          越想按住水面，浪花就溅得越高
        </div>

        <div
          style={{
            width: `${640 * ruleGrow}px`,
            height: 4,
            borderRadius: 99,
            background:
              'linear-gradient(90deg, transparent 0%, #d4821c 22%, #d4821c 78%, transparent 100%)',
          }}
        />

        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 900,
            fontSize: 78,
            letterSpacing: '0.12em',
            color: '#221810',
            opacity: line2In,
            transform: `translateY(${(1 - line2In) * 20}px)`,
          }}
        >
          停止对抗，专注眼前，
          <span style={{ color: '#c4680e' }}>风平自然浪静</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
