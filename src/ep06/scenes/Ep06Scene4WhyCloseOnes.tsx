import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BossCharacter,
  ChildCharacter,
  DadCharacter,
  DaylightSunbeams,
  MomCharacter,
  OrangeCat,
} from '../components/StoryCharacters';

/**
 * Scene 4 (27.15s - 37.67s, f815..f1130, local 0..315):
 * MODE A — Pure Bright Human Contrast Storytelling + Crisp 66px Bottom Subtitles!
 *  - Part 4A (0..166): Crisp Split-Frame Diptych of the EXACT SAME Dad:
 *      Left (对外人): Polite hunched smile facing Boss, invisible polite shield
 *      Right (对家人): Drops mask, frowns & snaps at Mom at home
 *  - Part 4B (167..315): Quiet Sunlit Sofa — Mom hugs Child with Orange Cat beside them,
 *      teacup ripples gently as family absorbs the hurt silently.
 */
export const Ep06Scene4WhyCloseOnes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // =========================================================================
  // PART 4A (local 0..166): Split-Frame Diptych — "对外人" vs "对家人"
  // =========================================================================
  if (frame < 167) {
    const f = frame;
    const splitSp = spring({ frame: f, fps, config: { damping: 16, stiffness: 120 } });
    const rightReveal = interpolate(f, [28, 56], [0.25, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <AbsoluteFill style={{ backgroundColor: '#f5efe4', overflow: 'hidden' }}>
        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          {/* LEFT PANEL: Cool Bright Office ("对外人") */}
          <defs>
            <clipPath id="ep06-left-clip">
              <rect x="0" y="0" width="956" height="1080" />
            </clipPath>
            <clipPath id="ep06-right-clip">
              <rect x="964" y="0" width="956" height="1080" />
            </clipPath>
          </defs>

          <g clipPath="url(#ep06-left-clip)">
            <rect x="0" y="0" width="960" height="1080" fill="#e6eff7" />
            <rect x="80" y="130" width="800" height="440" rx="12" fill="#d7e7f5" stroke="#b9cde0" strokeWidth="5" />
            {/* Soft office skyline & window mullions */}
            <rect x="130" y="340" width="110" height="230" fill="#c3d9ec" />
            <rect x="270" y="275" width="140" height="295" fill="#bad2e7" />
            <rect x="595" y="310" width="130" height="260" fill="#c0d7ea" />
            <rect x="750" y="370" width="95" height="200" fill="#c7dcef" />
            <line x1="346" y1="130" x2="346" y2="570" stroke="#b9cde0" strokeWidth="4" />
            <line x1="614" y1="130" x2="614" y2="570" stroke="#b9cde0" strokeWidth="4" />
            <rect x="0" y="690" width="960" height="390" fill="#dae4ee" />

            {/* Boss facing right */}
            <BossCharacter x={255} y={634} scale={1.04} frame={f} pointing={0.8} />

            {/* Dad facing left — cautious polite smile with dashed polite boundary arc */}
            <DadCharacter x={690} y={640} scale={1.04} flipX mood="scolded" frame={f} />
            <path
              d="M 548 410 Q 505 585 548 760"
              fill="none"
              stroke="#6c8fb4"
              strokeWidth="4"
              strokeDasharray="12 10"
              opacity="0.72"
            />

            {/* Minimal 3-char Environment Tag ONLY (no full sentences!) */}
            <g transform="translate(480, 148)" opacity={splitSp}>
              <rect x="-102" y="-32" width="204" height="62" rx="31" fill="#ffffff" stroke="#85a4c4" strokeWidth="2.5" />
              <text
                x="0"
                y="11"
                textAnchor="middle"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 900,
                  fontSize: 36,
                  letterSpacing: '0.16em',
                  fill: '#38526e',
                }}
              >
                对外人
              </text>
            </g>
          </g>

          {/* RIGHT PANEL: Warm Home Doorway ("对家人") */}
          <g clipPath="url(#ep06-right-clip)" opacity={rightReveal}>
            <rect x="960" y="0" width="960" height="1080" fill="#faf0df" />
            <rect x="1040" y="130" width="800" height="440" rx="12" fill="#f5e6cb" stroke="#d8be98" strokeWidth="5" />
            {/* Warm cozy home wall details: pendant lamp + framed sunlit artwork */}
            <line x1="1440" y1="130" x2="1440" y2="230" stroke="#a68a68" strokeWidth="3.5" />
            <path d="M 1388 272 C 1388 232 1412 222 1440 222 C 1468 222 1492 232 1492 272 Z" fill="#f0c77c" stroke="#c89444" strokeWidth="2.5" />
            <rect x="1115" y="218" width="136" height="164" rx="8" fill="#fffaf0" stroke="#cfb084" strokeWidth="5" />
            <circle cx="1183" cy="285" r="30" fill="#f5c96e" opacity="0.7" />
            <path d="M 1140 348 L 1183 295 L 1226 348 Z" fill="#89b088" opacity="0.82" />
            <rect x="1635" y="218" width="142" height="164" rx="8" fill="#fffaf0" stroke="#cfb084" strokeWidth="5" />
            <line x1="1706" y1="218" x2="1706" y2="382" stroke="#d8be98" strokeWidth="4" />
            <line x1="1635" y1="300" x2="1777" y2="300" stroke="#d8be98" strokeWidth="4" />
            <rect x="960" y="690" width="960" height="390" fill="#ebd7b8" />

            {/* Same Dad dropping his polite mask, snapping right at Mom */}
            <DadCharacter x={1210} y={640} scale={1.04} mood="snapping" frame={f} showBriefcase />

            {/* Mom holding bowl, hurt & quiet */}
            <MomCharacter x={1650} y={646} scale={1.02} flipX mood="hurt" frame={f} holdingBowl />

            {/* Sharp jagged red impulse spark between them */}
            <path
              d="M 1365 495 L 1430 475 L 1412 510 L 1495 490"
              fill="none"
              stroke="#d64545"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={0.75 + Math.sin(f * 0.25) * 0.2}
            />

            {/* Minimal 3-char Environment Tag */}
            <g transform="translate(1440, 148)" opacity={splitSp}>
              <rect x="-102" y="-32" width="204" height="62" rx="31" fill="#fffaf0" stroke="#d46b5e" strokeWidth="2.5" />
              <text
                x="0"
                y="11"
                textAnchor="middle"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 900,
                  fontSize: 36,
                  letterSpacing: '0.16em',
                  fill: '#b83838',
                }}
              >
                对家人
              </text>
            </g>
          </g>

          {/* Crisp Cream Vertical Center Divider */}
          <rect x="954" y="0" width="12" height="1080" fill="#fffdf8" />
          <circle cx="960" cy="540" r="34" fill="#fffdf8" stroke="#d4b384" strokeWidth="3" />
          <text
            x="960"
            y="551"
            textAnchor="middle"
            style={{
              fontFamily: 'Georgia, serif',
              fontWeight: 700,
              fontSize: 24,
              fill: '#9c784c',
            }}
          >
            VS
          </text>
        </svg>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // PART 4B (local 167..315): Quiet Sunlit Living Room — Family Hurts Too
  // =========================================================================
  const f = frame - 167; // 0..148
  const zoom = interpolate(f, [0, 148], [1.0, 1.055], { extrapolateRight: 'clamp' });
  const rippleR1 = 18 + ((f * 1.4) % 52);
  const rippleOp1 = Math.max(0, 1 - rippleR1 / 70);
  const rippleR2 = 18 + (((f + 26) * 1.4) % 52);
  const rippleOp2 = Math.max(0, 1 - rippleR2 / 70);

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #f2efe9 0%, #f8f1e3 58%, #e9dac2 100%)',
        overflow: 'hidden',
      }}
    >
      <DaylightSunbeams warmth={0.65} opacity={0.36} />
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ transform: `scale(${zoom})`, transformOrigin: '50% 54%' }}
      >
        {/* Bright Quiet Living Room Window & Soft Curtain */}
        <rect x="520" y="95" width="880" height="430" rx="16" fill="#eef4f9" stroke="#d5c1a5" strokeWidth="8" />
        <line x1="960" y1="95" x2="960" y2="525" stroke="#d5c1a5" strokeWidth="6" />
        {/* Soft flowing linen curtains */}
        <path d="M 520 95 L 620 95 C 600 280 580 410 610 525 L 520 525 Z" fill="#fffaf2" opacity="0.88" />
        <path d="M 1400 95 L 1300 95 C 1320 280 1340 410 1310 525 L 1400 525 Z" fill="#fffaf2" opacity="0.88" />

        {/* Floor & Cozy Woven Rug */}
        <rect x="0" y="700" width="1920" height="380" fill="#e9d8be" />
        <ellipse cx="960" cy="835" rx="520" ry="96" fill="#f7eedd" stroke="#dcc6a4" strokeWidth="3" />

        {/* Soft Sage-Cream Family Sofa */}
        <g transform="translate(960, 620)">
          <rect x="-390" y="-82" width="780" height="175" rx="28" fill="#cbd5cb" stroke="#aebcb0" strokeWidth="4" />
          <rect x="-360" y="32" width="720" height="84" rx="20" fill="#dbe3da" />
          <rect x="-415" y="-20" width="56" height="145" rx="20" fill="#becac0" />
          <rect x="359" y="-20" width="56" height="145" rx="20" fill="#becac0" />
          {/* Wooden sofa legs */}
          <rect x="-350" y="114" width="18" height="42" rx="4" fill="#9c7952" />
          <rect x="332" y="114" width="18" height="42" rx="4" fill="#9c7952" />
        </g>

        {/* Mom sitting quietly beside Child, gently comforting each other */}
        <MomCharacter x={810} y={642} scale={1.06} mood="hurt" frame={f} />
        <ChildCharacter x={1055} y={646} scale={1.08} flipX mood="teary" frame={f} seated />

        {/* Little Orange Cat curled quietly on the sofa edge next to Child */}
        <OrangeCat x={1235} y={646} scale={1.08} mood="startled" frame={f} />

        {/* Foreground Low Wooden Coffee Table with Warm Cup & Concentric Quiet Ripples */}
        <g transform="translate(960, 818)">
          <rect x="-250" y="0" width="500" height="22" rx="8" fill="#c99660" />
          <rect x="-210" y="22" width="16" height="90" fill="#a87744" />
          <rect x="194" y="22" width="16" height="90" fill="#a87744" />
          {/* Porcelain tea cup */}
          <rect x="-28" y="-44" width="56" height="44" rx="10" fill="#fffdf8" stroke="#c8b094" strokeWidth="2.5" />
          <path d="M 28 -34 C 46 -34 46 -12 28 -12" fill="none" stroke="#c8b094" strokeWidth="5" />
          {/* Subtle quiet emotional ripples radiating around the cup */}
          <ellipse cx="0" cy="-42" rx={rippleR1} ry={rippleR1 * 0.28} fill="none" stroke="#c96b5c" strokeWidth="2.5" opacity={rippleOp1 * 0.65} />
          <ellipse cx="0" cy="-42" rx={rippleR2} ry={rippleR2 * 0.28} fill="none" stroke="#c96b5c" strokeWidth="2.5" opacity={rippleOp2 * 0.65} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
