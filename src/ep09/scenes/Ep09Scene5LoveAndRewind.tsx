import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import {
  ColleagueCharacter,
  EmotionRippleWave,
  WarmthFloatingMotes,
  WarmthSunbeams,
  XiaolinCharacter,
} from '../components/AronsonStoryPrimitives';

/**
 * Scene 5 (33.00s - 41.03s, global f989..f1231, local f0..f242):
 * COZY LIVING ROOM RELATIONSHIP STORY — POURING 100% OVERFLOWING TEACUP -> NORMAL PACE COOLING!
 * (100% Universal Everyday Story — Mode A — crisp 66px bottom subtitles!)
 *  - First half (local f0..f114): Warm sunlit home living room. Partner A pours 100% enthusiasm
 *    upfront until the crystal teacup overflows with warm amber tea!
 *  - Second half (local f115..f242): Clock shifts cleanly to "半年后" — Partner A simply settles into
 *    a normal, healthy 80% rhythm -> Partner B frowns and turns away, misreading normal life as cooling off!
 */
export const Ep09Scene5LoveAndRewind: React.FC = () => {
  const frame = useCurrentFrame();

  const pourProg = interpolate(frame, [10, 74], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const isCoolBack = frame >= 115;
  const fCool = Math.max(0, frame - 115);
  const coolWave = interpolate(fCool, [14, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        background: isCoolBack
          ? 'linear-gradient(180deg, #e5eef7 0%, #edf3f9 60%, #dde6ef 100%)'
          : 'linear-gradient(180deg, #fff9ee 0%, #f9eed9 60%, #eeddc0 100%)',
        overflow: 'hidden',
      }}
    >
      <WarmthSunbeams warmth={isCoolBack ? 0.16 : 0.94} opacity={0.40} />
      <WarmthFloatingMotes frame={frame} warm={!isCoolBack} count={14} />

      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Cozy Home Living Room Window (Left) with Soft Sheer Curtains */}
        <g transform="translate(180, 108)">
          <rect
            x="0"
            y="0"
            width="430"
            height="376"
            rx="16"
            fill={isCoolBack ? '#d7e5f3' : '#fffdf4'}
            stroke={isCoolBack ? '#9bb0c6' : '#d5b482'}
            strokeWidth="7"
          />
          <line x1="215" y1="0" x2="215" y2="376" stroke={isCoolBack ? '#9bb0c6' : '#d5b482'} strokeWidth="5" />
          <line x1="0" y1="188" x2="430" y2="188" stroke={isCoolBack ? '#9bb0c6' : '#d5b482'} strokeWidth="5" />
          {/* Soft curtains framing window */}
          <path d="M -22 -8 L 48 -8 C 36 124 36 260 54 396 L -22 396 Z" fill="#fffdf8" opacity="0.86" />
          <path d="M 452 -8 L 382 -8 C 394 124 394 260 376 396 L 452 396 Z" fill="#fffdf8" opacity="0.86" />
        </g>

        {/* Framed Warm Landscape Wall Art (Center Wall) */}
        <g transform="translate(794, 152)" opacity="0.88">
          <rect
            x="0"
            y="0"
            width="332"
            height="210"
            rx="12"
            fill="#fffdf8"
            stroke={isCoolBack ? '#9eb2c6' : '#cfa874'}
            strokeWidth="7"
          />
          <path
            d="M 18 188 Q 108 98 188 144 Q 252 104 314 188 Z"
            fill={isCoolBack ? '#b7c9dc' : '#e6cca2'}
          />
          <circle cx="246" cy="68" r="24" fill={isCoolBack ? '#dce7f3' : '#f8dba0'} />
        </g>

        {/* Wall Clock + Crisp Minimal Time Pill ("热恋初期" / "半年后") */}
        <g transform="translate(1524, 214)">
          <circle cx="0" cy="0" r="58" fill="#fffdf8" stroke={isCoolBack ? '#889eb4' : '#caa068'} strokeWidth="5.5" />
          <circle cx="0" cy="0" r="4.5" fill="#3a4552" />
          <line x1="0" y1="0" x2="0" y2="-34" stroke="#3a4552" strokeWidth="4.5" strokeLinecap="round" />
          <line
            x1="0"
            y1="0"
            x2={Math.sin(isCoolBack ? Math.PI * 1.15 : 0.35) * 38}
            y2={-Math.cos(isCoolBack ? Math.PI * 1.15 : 0.35) * 38}
            stroke={isCoolBack ? '#c83c3c' : '#d88820'}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          {isCoolBack && (
            <g transform="translate(0, 96)">
              <rect x="-78" y="-26" width="156" height="50" rx="25" fill="#fff4f4" stroke="#d44242" strokeWidth="2.8" />
              <text
                x="0"
                y="9"
                textAnchor="middle"
                fontFamily="var(--font-sans)"
                fontWeight="800"
                fontSize="28"
                fill="#c43030"
              >
                半年后
              </text>
            </g>
          )}
        </g>

        {/* Living Room Hardwood Floor + Cozy Oval Area Rug */}
        <rect x="0" y="750" width="1920" height="330" fill={isCoolBack ? '#d2dde8' : '#e8d4b4'} />
        <ellipse cx="960" cy="842" rx="640" ry="66" fill={isCoolBack ? '#c2d0de' : '#dfcaa4'} opacity="0.82" />

        {/* Potted Indoor Green Plant on Far Right */}
        <g transform="translate(1720, 628)">
          <rect x="-30" y="54" width="60" height="72" rx="10" fill={isCoolBack ? '#8598ad' : '#c98850'} />
          <line x1="0" y1="54" x2="0" y2="-48" stroke="#5b785c" strokeWidth="8" strokeLinecap="round" />
          <ellipse cx="-30" cy="-16" rx="32" ry="18" fill={isCoolBack ? '#708e88' : '#7ba672'} transform="rotate(-28 -30 -16)" />
          <ellipse cx="30" cy="-28" rx="32" ry="18" fill={isCoolBack ? '#65827c' : '#6c9864'} transform="rotate(24 30 -28)" />
          <ellipse cx="0" cy="-62" rx="28" ry="18" fill={isCoolBack ? '#789892' : '#86b27d'} />
        </g>

        {/* Wide Warm Linen Sofa Behind Both Partners */}
        <g transform="translate(960, 620)">
          <rect x="-490" y="-120" width="980" height="190" rx="34" fill={isCoolBack ? '#cad6e2' : '#ebd9bd'} stroke={isCoolBack ? '#9cb0c4' : '#c6a575'} strokeWidth="4" />
          <rect x="-450" y="20" width="900" height="90" rx="22" fill={isCoolBack ? '#b8c7d6' : '#dfc69f'} />
          <rect x="-520" y="-42" width="66" height="162" rx="24" fill={isCoolBack ? '#b8c7d6' : '#dfc69f'} />
          <rect x="454" y="-42" width="66" height="162" rx="24" fill={isCoolBack ? '#b8c7d6' : '#dfc69f'} />
          {/* Soft decorative sofa throw pillow */}
          <rect x="-436" y="-46" width="76" height="74" rx="18" fill={isCoolBack ? '#a8bacd' : '#f4c88c'} transform="rotate(-12 -398 -10)" />
        </g>

        {/* PARTNER A (Left — pouring 100% upfront, then settling into normal calm pace) */}
        <XiaolinCharacter
          x={640}
          y={566}
          scale={1.12}
          seated
          mood={isCoolBack ? 'hurt_shrunk' : 'helping_warm'}
          frame={frame}
        />

        {/* PARTNER B (Right — thrilled by 100% overflow, then cooling & turning away at normal 80%!) */}
        <ColleagueCharacter
          x={1280}
          y={566}
          scale={1.12}
          flipX={!isCoolBack}
          variant="slate"
          seated
          mood={isCoolBack ? 'frowning_whisper' : 'grateful_wave'}
          frame={frame}
        />

        {/* Wooden Coffee Table Centerpiece + Giant Expressive Crystal Teacup Filling to 100% Overflow! */}
        <g transform="translate(960, 742)">
          <rect x="-250" y="0" width="500" height="24" rx="8" fill="#c7975c" stroke="#966c3a" strokeWidth="3" />
          <rect x="-200" y="24" width="18" height="96" rx="4" fill="#9e7442" />
          <rect x="182" y="24" width="18" height="96" rx="4" fill="#9e7442" />

          {/* Hero Metaphor: Clear Glass Teacup on Saucer Overflowing with Amber Tea! */}
          <g transform="translate(0, -48)">
            <ellipse cx="0" cy="46" rx="74" ry="11" fill="#fffaf0" stroke="#c89b62" strokeWidth="3" />
            <clipPath id="ep09-cup-clip">
              <path d="M -46 -32 L 46 -32 L 36 42 L -36 42 Z" />
            </clipPath>
            <rect
              x="-50"
              y={isCoolBack ? -14 : interpolate(pourProg, [0, 1], [38, -34])}
              width="100"
              height="86"
              fill={isCoolBack ? '#87a8c8' : '#eba02e'}
              clipPath="url(#ep09-cup-clip)"
              opacity="0.88"
            />
            {pourProg > 0.85 && !isCoolBack && (
              <g fill="#e8941e" opacity="0.85">
                <circle cx="-48" cy="-16" r="6" />
                <circle cx="-54" cy="8" r="5" />
                <circle cx="48" cy="-12" r="6" />
                <circle cx="53" cy="14" r="5" />
              </g>
            )}
            <path d="M 44 -18 C 72 -18 72 22 40 22" fill="none" stroke="#c8985c" strokeWidth="7" strokeLinecap="round" />
            <path
              d="M -46 -32 L 46 -32 L 36 42 L -36 42 Z"
              fill="none"
              stroke="#b8884e"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <text
              x="0"
              y="-54"
              textAnchor="middle"
              fontFamily="Georgia, serif"
              fontWeight="900"
              fontSize="42"
              fill={isCoolBack ? '#c43434' : '#c46a10'}
            >
              {isCoolBack ? '80%' : `${Math.round(35 + pourProg * 65)}%`}
            </text>
          </g>
        </g>

        {/* Cool Distance Ripple when Partner B misreads normal pace as regression */}
        {isCoolBack && (
          <EmotionRippleWave
            x1={1195}
            y1={426}
            x2={740}
            y2={446}
            progress={coolWave}
            variant="chill"
            frame={frame}
          />
        )}
      </svg>
    </AbsoluteFill>
  );
};
