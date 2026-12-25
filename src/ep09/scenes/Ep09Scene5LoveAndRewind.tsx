import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  ColleagueCharacter,
  EmotionRippleWave,
  WarmCeramicMug,
  WarmthFloatingMotes,
  WarmthSunbeams,
  XiaolinCharacter,
} from '../components/AronsonStoryPrimitives';

/**
 * Scene 5 (36.23s - 49.97s, global f1087..f1499, local f0..f412, Mode A — 66px bottom sub!):
 *  - Phase 5A (local f0..f144, 36.23s - 41.03s):
 *      Bright Living Room Sofa & Overflowing Teacup! Partner A pours 100% enthusiasm upfront
 *      until the teacup overflows; later simply takes a normal pause -> Partner B cools off and
 *      turns away mistaking normal pace for regression!
 *  - Phase 5B (local f145..f278, 41.07s - 45.50s, EXACT 41.05s BREAKTHROUGH ACCENT!):
 *      Golden Rewind back into the sunlit office! Xiaolin keeps a calm, gracious 70% boundary:
 *      politely raises an open palm to decline extra dumped work -> Colleague nods respectfully!
 *  - Phase 5C (local f279..f412, 45.53s - 49.97s):
 *      Warm Late Afternoon! When the colleague is genuinely stuck working late, Xiaolin steps in
 *      voluntarily with a steaming honey coffee mug -> sincere joy & golden gratitude wave!
 */
export const Ep09Scene5LoveAndRewind: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phase = frame < 145 ? '5A' : frame < 279 ? '5B' : '5C';

  // =========================================================================
  // PHASE 5A (local f0..f144): LIVING ROOM OVERFLOWING TEACUP (RELATIONSHIP)
  // =========================================================================
  if (phase === '5A') {
    const pourProg = interpolate(frame, [8, 62], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
    const isCoolBack = frame >= 76;
    const fCool = Math.max(0, frame - 76);
    const coolWave = interpolate(fCool, [12, 54], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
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
        <WarmthSunbeams warmth={isCoolBack ? 0.18 : 0.92} opacity={0.38} />
        <WarmthFloatingMotes frame={frame} warm={!isCoolBack} count={12} />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          {/* Cozy Living Room Window + Framed Botanical Print + Wall Clock */}
          <rect
            x="220"
            y="108"
            width="420"
            height="370"
            rx="14"
            fill={isCoolBack ? '#d7e5f3' : '#fffdf4'}
            stroke={isCoolBack ? '#9bb0c6' : '#d5b482'}
            strokeWidth="6"
          />
          <line x1="430" y1="108" x2="430" y2="478" stroke={isCoolBack ? '#9bb0c6' : '#d5b482'} strokeWidth="5" />
          <line x1="220" y1="290" x2="640" y2="290" stroke={isCoolBack ? '#9bb0c6' : '#d5b482'} strokeWidth="5" />

          {/* Wall Clock showing subtle passage of 30 minutes */}
          <g transform="translate(1520, 210)">
            <circle cx="0" cy="0" r="56" fill="#fffdf8" stroke={isCoolBack ? '#889eb4' : '#caa068'} strokeWidth="5" />
            <circle cx="0" cy="0" r="4" fill="#3a4552" />
            <line x1="0" y1="0" x2="0" y2="-32" stroke="#3a4552" strokeWidth="4.5" strokeLinecap="round" />
            <line
              x1="0"
              y1="0"
              x2={Math.sin(isCoolBack ? Math.PI * 0.95 : 0.3) * 38}
              y2={-Math.cos(isCoolBack ? Math.PI * 0.95 : 0.3) * 38}
              stroke={isCoolBack ? '#c83c3c' : '#d88820'}
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>

          {/* Living Room Floor */}
          <rect x="0" y="750" width="1920" height="330" fill={isCoolBack ? '#d2dde8' : '#e8d4b4'} />

          {/* Wide Warm Linen Sofa Behind Both Characters */}
          <g transform="translate(960, 620)">
            <rect x="-490" y="-120" width="980" height="190" rx="34" fill={isCoolBack ? '#cad6e2' : '#ebd9bd'} stroke={isCoolBack ? '#9cb0c4' : '#c6a575'} strokeWidth="4" />
            <rect x="-450" y="20" width="900" height="90" rx="22" fill={isCoolBack ? '#b8c7d6' : '#dfc69f'} />
            <rect x="-520" y="-42" width="66" height="162" rx="24" fill={isCoolBack ? '#b8c7d6' : '#dfc69f'} />
            <rect x="454" y="-42" width="66" height="162" rx="24" fill={isCoolBack ? '#b8c7d6' : '#dfc69f'} />
          </g>

          {/* PARTNER A (Left — Xiaolin-style warm sweater pouring 100% upfront, then pausing gently) */}
          <XiaolinCharacter
            x={640}
            y={566}
            scale={1.12}
            seated
            mood={isCoolBack ? 'hurt_shrunk' : 'helping_warm'}
            frame={frame}
          />

          {/* PARTNER B (Right — initially delighted by overflowing cup, then cooling & turning away!) */}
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
              {/* Cup liquid filling to 100% brim! */}
              <clipPath id="ep09-cup-clip">
                <path d="M -46 -32 L 46 -32 L 36 42 L -36 42 Z" />
              </clipPath>
              <rect
                x="-50"
                y={interpolate(pourProg, [0, 1], [38, -34])}
                width="100"
                height="86"
                fill={isCoolBack ? '#87a8c8' : '#eba02e'}
                clipPath="url(#ep09-cup-clip)"
                opacity="0.88"
              />
              {/* Overflow droplets spilling down rim when filled to 100% */}
              {pourProg > 0.85 && !isCoolBack && (
                <g fill="#e8941e" opacity="0.85">
                  <circle cx="-48" cy="-16" r="6" />
                  <circle cx="-54" cy="8" r="5" />
                  <circle cx="48" cy="-12" r="6" />
                  <circle cx="53" cy="14" r="5" />
                </g>
              )}
              {/* Glass Cup Rim & Handle */}
              <path d="M 44 -18 C 72 -18 72 22 40 22" fill="none" stroke="#c8985c" strokeWidth="7" strokeLinecap="round" />
              <path
                d="M -46 -32 L 46 -32 L 36 42 L -36 42 Z"
                fill="none"
                stroke="#b8884e"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              {/* Clean minimal percentage badge floating cleanly above cup */}
              <text
                x="0"
                y="-54"
                textAnchor="middle"
                fontFamily="Georgia, serif"
                fontWeight="900"
                fontSize="40"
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
  }

  // =========================================================================
  // PHASE 5B (local f145..f278): EXACT 41.05s GOLDEN REWIND — 70% BOUNDARY!
  // =========================================================================
  if (phase === '5B') {
    const fB = frame - 145;
    const rewindFlash = interpolate(fB, [0, 14], [0.75, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const boundaryPop = spring({
      frame: Math.max(0, fB - 10),
      fps,
      config: { damping: 14, stiffness: 165 },
    });
    const nodTime = fB >= 68;

    return (
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, #fffaf0 0%, #f8edd6 58%, #eddab6 100%)',
          overflow: 'hidden',
        }}
      >
        <WarmthSunbeams warmth={1} opacity={0.48} />
        <WarmthFloatingMotes frame={frame} warm count={16} />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          {/* Sunlit Bright Office Windows */}
          {[240, 740, 1240].map((wx, idx) => (
            <rect
              key={idx}
              x={wx}
              y="100"
              width="380"
              height="470"
              rx="12"
              fill="#fffdf5"
              stroke="#d6b482"
              strokeWidth="5"
            />
          ))}
          <rect x="0" y="742" width="1920" height="338" fill="#ebd6b2" />
          <line x1="0" y1="742" x2="1920" y2="742" stroke="#c8a572" strokeWidth="4" />

          {/* POISED XIAOLIN standing naturally behind his sunlit desk! */}
          <XiaolinCharacter
            x={700}
            y={584}
            scale={1.18}
            mood="calm_boundary"
            frame={frame}
          />

          {/* Clean Warm Office Desk (in foreground of Xiaolin's lower legs for crisp 3D depth!) */}
          <g transform="translate(610, 650)">
            <rect x="-218" y="26" width="436" height="86" rx="6" fill="#ebd5b1" opacity="0.92" />
            <rect x="-240" y="0" width="480" height="26" rx="8" fill="#f7e7cc" stroke="#c49860" strokeWidth="3.5" />
            <rect x="-210" y="26" width="16" height="190" rx="4" fill="#a87e50" />
            <rect x="194" y="26" width="16" height="190" rx="4" fill="#a87e50" />
            <WarmCeramicMug x={-120} y={-24} scale={0.95} color="#e59b3c" frame={frame} steaming />
          </g>

          {/* Subtle Glowing Warm Golden 70% Boundary Arc Between Xiaolin & Colleague */}
          <g opacity={boundaryPop}>
            <path
              d="M 960 330 Q 988 530 960 735"
              fill="none"
              stroke="#e09222"
              strokeWidth="6"
              strokeDasharray="14 10"
              strokeLinecap="round"
            />
            <rect
              x="892"
              y="246"
              width="136"
              height="56"
              rx="28"
              fill="#fffaf0"
              stroke="#dc8b22"
              strokeWidth="3"
            />
            <text
              x="960"
              y="286"
              textAnchor="middle"
              fontFamily="Georgia, serif"
              fontWeight="900"
              fontSize="34"
              fill="#be640a"
            >
              70分
            </text>
          </g>

          {/* COLLEAGUE stepping back with a respectful nod & holding own file */}
          <ColleagueCharacter
            x={interpolate(fB, [0, 68, 120], [1160, 1160, 1235], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })}
            y={584}
            scale={1.16}
            flipX
            variant="sage"
            mood={nodTime ? 'respectful_nod' : 'bored_take'}
            frame={frame}
          />

          {/* Subtle golden respect sparkle when colleague nods */}
          {nodTime && (
            <EmotionRippleWave
              x1={840}
              y1={470}
              x2={1150}
              y2={445}
              progress={interpolate(fB, [68, 110], [0, 1], { extrapolateRight: 'clamp' })}
              variant="warmth"
              frame={frame}
            />
          )}
        </svg>

        {/* Golden Rewind Flash Veil */}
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
  // PHASE 5C (local f279..f412): LATE AFTERNOON TIMELY HELP & SINCERE GRATITUDE!
  // =========================================================================
  const fC = frame - 279;
  const helpStep = spring({
    frame: Math.max(0, fC - 10),
    fps,
    config: { damping: 15, stiffness: 130 },
  });
  const isHelped = fC >= 52;
  const warmthWave = interpolate(fC, [52, 102], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #fff4df 0%, #f9e2b8 58%, #ecc98c 100%)',
        overflow: 'hidden',
      }}
    >
      <WarmthSunbeams warmth={1} opacity={0.54} />
      <WarmthFloatingMotes frame={frame} warm count={18} />

      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Golden Hour Wide Office Windows */}
        {[240, 760, 1280].map((wx, idx) => (
          <rect
            key={idx}
            x={wx}
            y="102"
            width="380"
            height="470"
            rx="12"
            fill="#fff7e2"
            stroke="#d49e56"
            strokeWidth="5"
          />
        ))}
        <rect x="0" y="742" width="1920" height="338" fill="#e5c896" />
        <line x1="0" y1="742" x2="1920" y2="742" stroke="#c49452" strokeWidth="4" />

        {/* COLLEAGUE drawn behind late-afternoon desk for true 3D room depth! */}
        <ColleagueCharacter
          x={1248}
          y={584}
          scale={1.18}
          flipX
          variant="sage"
          mood={isHelped ? 'touched_grateful' : 'stressed_late'}
          frame={frame}
        />

        {/* Colleague's Late-Afternoon Desk + Warm Desk Lamp */}
        <g transform="translate(1240, 650)">
          <rect x="-226" y="26" width="452" height="86" rx="6" fill="#e5c896" opacity="0.92" />
          <rect x="-260" y="0" width="520" height="26" rx="8" fill="#f7e5c6" stroke="#c29254" strokeWidth="3.5" />
          <rect x="-220" y="26" width="16" height="190" rx="4" fill="#a27442" />
          <rect x="204" y="26" width="16" height="190" rx="4" fill="#a27442" />
          {/* Glowing warm desk lamp */}
          <path d="M 150 0 L 178 -110 L 128 -142" fill="none" stroke="#6c5640" strokeWidth="7" strokeLinecap="round" />
          <path d="M 96 -144 Q 126 -166 154 -140 Z" fill="#d98b24" />
          <polygon points="98,-140 152,-140 185,0 62,0" fill="#ffe194" opacity="0.26" />
          {/* Laptop tucked cleanly beside colleague */}
          <rect x="-152" y="-74" width="110" height="70" rx="8" fill="#3a4552" />
          <rect x="-144" y="-66" width="94" height="52" rx="4" fill="#fffaf0" />
        </g>

        {/* XIAOLIN proactively stepping in with steaming honey coffee! */}
        <XiaolinCharacter
          x={interpolate(helpStep, [0, 1], [620, 818])}
          y={584}
          scale={1.18}
          mood="helping_warm"
          frame={frame}
        />

        {/* Radiant Golden Gratitude Bridge + Crisp "+25" Rising Glow! */}
        {isHelped && (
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
              transform={`translate(1060, ${interpolate(warmthWave, [0, 1], [350, 290])})`}
              opacity={warmthWave}
            >
              <rect x="-78" y="-32" width="156" height="60" rx="30" fill="#fffdf6" stroke="#de891c" strokeWidth="3" />
              <text
                x="0"
                y="12"
                textAnchor="middle"
                fontFamily="Georgia, serif"
                fontWeight="900"
                fontSize="36"
                fill="#c4620a"
              >
                70→95
              </text>
            </g>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
