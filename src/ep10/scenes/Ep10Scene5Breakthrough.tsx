import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  ChenMoCharacter,
  DaylightBeams,
  FloatingDustMotes,
  SeatedAudienceMember,
} from '../components/WhiteBearStoryPrimitives';

/**
 * Scene 5 (36.23s - 49.97s, global f1087..f1499, local f0..f412):
 * Mode A — Crisp 66px bright-mode bottom subtitles across all 3 beats!
 *
 *  - Scene 5A (local f0..f144, 36.23s - 41.03s):
 *      CRYSTAL-CLEAR SPLIT COMPARISON: Brain Cannot Execute "DON'T" — Give It a Positive New Focus!
 *      Left (Cool Slate ❌): "错误指令：别失眠 / 别紧张 / 别想 TA" -> jagged racing red wave + active radar
 *      Right (Honey Gold ✓): "正确指令：读两页书 / 讲第一句 / 专注手头事" -> serene golden sine wave + OFF monitor!
 *
 *  - Scene 5B (local f145..f278, 41.07s - 45.50s): EXACT 41.05s BREAKTHROUGH!
 *      GOLDEN REWIND BACK TO THE SAME BEDROOM!
 *      Instead of staring at 04:10 forcing sleep, Chen Mo clicks on the WARM HONEY BEDSIDE LAMP,
 *      leans comfortably against plush pillows reading a paperback essay book — eyelids naturally droop
 *      into peaceful sleep!
 *
 *  - Scene 5C (local f279..f412, 45.53s - 49.97s):
 *      SUNLIT GLASS CONFERENCE ROOM BREAKTHROUGH!
 *      Golden daylight floods the room; Chen Mo relaxes his shoulders, smiles calmly, focuses on
 *      delivering the very first sentence -> smooth presentation & warm applause from all 3 colleagues!
 */
export const Ep10Scene5Breakthrough: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phase = frame < 145 ? '5A' : frame < 279 ? '5B' : '5C';

  // --- Phase 5A wave paths ---
  const enter5A = spring({ frame, fps, config: { damping: 15, stiffness: 150 } });
  const rightReveal = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 14, stiffness: 155 } });

  const buildJaggedWave = () => {
    const pts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const x = -280 + i * 14;
      const y =
        Math.sin(i * 0.9 + frame * 0.35) * 44 +
        Math.sin(i * 2.1 - frame * 0.5) * 18;
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const buildCalmWave = () => {
    const pts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const x = -280 + i * 14;
      const y = Math.sin(i * 0.24 - frame * 0.12) * 20;
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  // --- Phase 5B Golden Rewind Bedroom ---
  const fB = Math.max(0, frame - 145);
  const rewindSweep = interpolate(fB, [0, 22], [-300, 2220], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const lampOn = interpolate(fB, [14, 28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sleepyCalm = fB >= 72; // Eyelids gently relax and close with a peaceful smile!

  // --- Phase 5C Sunlit Conference Room Success ---
  const fC = Math.max(0, frame - 279);
  const enter5C = spring({ frame: fC, fps, config: { damping: 15, stiffness: 145 } });
  const isApplauding = fC >= 52;

  return (
    <AbsoluteFill
      style={{
        background:
          phase === '5A'
            ? 'linear-gradient(90deg, #e2ebf4 0%, #ebf1f8 49.5%, #fcf5e6 50.5%, #f7e9cc 100%)'
            : phase === '5B'
            ? 'linear-gradient(180deg, #f8edd9 0%, #f4e2c2 58%, #e8cfa4 100%)'
            : 'linear-gradient(180deg, #fff9ec 0%, #f9eed8 56%, #efe0be 100%)',
        overflow: 'hidden',
      }}
    >
      <DaylightBeams mode={phase === '5A' ? 'warm' : 'warm'} opacity={phase === '5B' ? 0.34 : 0.46} />
      <FloatingDustMotes frame={frame} warm count={16} />

      {/* ===================================================================
          SCENE 5A: CLEAN SPLIT COMPARISON ("DON'T" vs "POSITIVE NEW FOCUS")
         =================================================================== */}
      {phase === '5A' && (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0, opacity: enter5A }}
        >
          {/* Crisp Center Split Divider */}
          <line x1="960" y1="110" x2="960" y2="870" stroke="#c8baa4" strokeWidth="3" strokeDasharray="10 10" />

          {/* LEFT PANEL: WRONG NEGATIVE COMMAND (Cool Slate + Jagged Crimson Tension) */}
          <g transform="translate(480, 480)">
            <rect
              x="-370"
              y="-320"
              width="740"
              height="640"
              rx="34"
              fill="#f7fafd"
              stroke="#7a98b8"
              strokeWidth="4"
            />
            <rect x="-370" y="-320" width="740" height="86" rx="32" fill="#4f6b8a" />
            <rect x="-370" y="-260" width="740" height="26" fill="#4f6b8a" />
            <text
              x="0"
              y="-263"
              textAnchor="middle"
              fontFamily="var(--font-sans)"
              fontWeight="800"
              fontSize="40"
              fill="#ffffff"
              letterSpacing="5"
            >
              ✕ 错误指令
            </text>

            {/* 3 Clear Everyday Negative Commands */}
            <g transform="translate(0, -148)">
              {['别失眠', '别紧张', '别想 TA'].map((txt, idx) => (
                <g key={txt} transform={`translate(${(idx - 1) * 212}, 0)`}>
                  <rect x="-92" y="-32" width="184" height="64" rx="18" fill="#fff0f0" stroke="#d44242" strokeWidth="3" />
                  <text
                    x="0"
                    y="12"
                    textAnchor="middle"
                    fontFamily="var(--font-serif)"
                    fontWeight="900"
                    fontSize="36"
                    fill="#c42b2b"
                  >
                    {txt}
                  </text>
                </g>
              ))}
            </g>

            {/* Jagged High-Stress Brain Wave Display */}
            <g transform="translate(0, 46)">
              <rect x="-310" y="-90" width="620" height="180" rx="22" fill="#eef3f8" stroke="#c0cfde" strokeWidth="2.5" />
              <path d={buildJaggedWave()} fill="none" stroke="#d43a3a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>

            <text
              x="0"
              y="222"
              textAnchor="middle"
              fontFamily="var(--font-serif)"
              fontWeight="900"
              fontSize="46"
              fill="#b82828"
              letterSpacing="4"
            >
              念头持续反扑
            </text>
          </g>

          {/* RIGHT PANEL: RIGHT POSITIVE REPLACEMENT ANCHOR (Honey Gold + Serene Calm Wave!) */}
          <g
            transform={`translate(1440, 480) scale(${0.92 + rightReveal * 0.08})`}
            opacity={rightReveal}
          >
            <rect
              x="-370"
              y="-320"
              width="740"
              height="640"
              rx="34"
              fill="#fffdf8"
              stroke="#da8c28"
              strokeWidth="4.5"
            />
            <rect x="-370" y="-320" width="740" height="86" rx="32" fill="#d4801e" />
            <rect x="-370" y="-260" width="740" height="26" fill="#d4801e" />
            <text
              x="0"
              y="-263"
              textAnchor="middle"
              fontFamily="var(--font-sans)"
              fontWeight="800"
              fontSize="40"
              fill="#ffffff"
              letterSpacing="5"
            >
              ✓ 正确指令
            </text>

            {/* 3 Clear Everyday Positive Focus Anchors */}
            <g transform="translate(0, -148)">
              {['读两页书', '讲第一句', '专注手头事'].map((txt, idx) => (
                <g key={txt} transform={`translate(${(idx - 1) * 218}, 0)`}>
                  <rect x="-98" y="-32" width="196" height="64" rx="18" fill="#fef4dc" stroke="#d88a24" strokeWidth="3" />
                  <text
                    x="0"
                    y="12"
                    textAnchor="middle"
                    fontFamily="var(--font-serif)"
                    fontWeight="900"
                    fontSize="33"
                    fill="#9e5208"
                  >
                    {txt}
                  </text>
                </g>
              ))}
            </g>

            {/* Serene Honey-Gold Gentle Wave Display */}
            <g transform="translate(0, 46)">
              <rect x="-310" y="-90" width="620" height="180" rx="22" fill="#fdf6e7" stroke="#e4c694" strokeWidth="2.5" />
              <path d={buildCalmWave()} fill="none" stroke="#d4801e" strokeWidth="5.5" strokeLinecap="round" />
            </g>

            <text
              x="0"
              y="222"
              textAnchor="middle"
              fontFamily="var(--font-serif)"
              fontWeight="900"
              fontSize="46"
              fill="#a8580c"
              letterSpacing="4"
            >
              监控瞬间熄火
            </text>
          </g>
        </svg>
      )}

      {/* ===================================================================
          SCENE 5B: GOLDEN REWIND BEDROOM — WARM LAMP & PAPERBACK BOOK! (f145..f278)
         =================================================================== */}
      {phase === '5B' && (
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <radialGradient id="ep10-warm-lamp-cone" cx="50%" cy="46%" r="50%">
              <stop offset="0%" stopColor="#fff3b8" stopOpacity={0.58 * lampOn} />
              <stop offset="32%" stopColor="#f9cf72" stopOpacity={0.28 * lampOn} />
              <stop offset="68%" stopColor="#f6c462" stopOpacity={0.07 * lampOn} />
              <stop offset="100%" stopColor="#f6c462" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ep10-warm-wood" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#946842" />
              <stop offset="50%" stopColor="#b5865a" />
              <stop offset="100%" stopColor="#805836" />
            </linearGradient>
          </defs>

          {/* Warm Cozy Bedroom Wall & Wainscoting */}
          <rect x="0" y="648" width="1920" height="432" fill="#e6cfa9" />
          <line x1="0" y1="648" x2="1920" y2="648" stroke="#c8aa7c" strokeWidth="4" />
          <rect x="0" y="796" width="1920" height="284" fill="#dbbe92" />

          {/* Same Architectural Moonlit Window on Left (matching Scene 2A room continuity!) */}
          <g transform="translate(152, 124)" opacity="0.92">
            <rect x="0" y="0" width="420" height="440" rx="14" fill="#89a5c2" stroke="#c4a67c" strokeWidth="10" />
            <rect x="24" y="290" width="68" height="146" fill="#6f8ba8" />
            <rect x="108" y="246" width="84" height="190" fill="#64809e" />
            <rect x="210" y="274" width="68" height="162" fill="#738fae" />
            <rect x="294" y="226" width="98" height="210" fill="#607c9a" />
            <rect x="44" y="318" width="11" height="14" rx="2" fill="#fce8b2" opacity="0.72" />
            <rect x="132" y="280" width="11" height="14" rx="2" fill="#fce8b2" opacity="0.72" />
            <rect x="322" y="264" width="11" height="14" rx="2" fill="#fce8b2" opacity="0.72" />
            <circle cx="310" cy="110" r="34" fill="#fff7d6" />
            <circle cx="326" cy="98" r="30" fill="#89a5c2" />
            <line x1="210" y1="0" x2="210" y2="440" stroke="#faf2e4" strokeWidth="8" />
            <line x1="0" y1="226" x2="420" y2="226" stroke="#faf2e4" strokeWidth="8" />
            <path d="M -24 -12 L 56 -12 C 44 150 42 320 62 468 L -24 468 Z" fill="#fffaf0" opacity="0.92" />
            <path d="M 444 -12 L 364 -12 C 376 150 378 320 358 468 L 444 468 Z" fill="#fffaf0" opacity="0.92" />
            <rect x="-38" y="-20" width="496" height="9" rx="4.5" fill="#b49266" />
          </g>

          {/* Subtle Warm Framed Wall Art above Bed for Rich Cozy Room Depth */}
          <g transform="translate(756, 174)" opacity="0.75">
            <rect x="0" y="0" width="218" height="156" rx="10" fill="#fffaf0" stroke="#c8a472" strokeWidth="6" />
            <path d="M 16 138 Q 74 74 134 110 Q 176 82 202 138 Z" fill="#e6cfa4" />
            <circle cx="158" cy="52" r="18" fill="#f7dca2" />
          </g>

          {/* SEAMLESS SILKY RADIANT HONEY BEDSIDE LAMP GLOW (Zero Hard Circle Edge!) */}
          <circle cx="1524" cy="480" r="980" fill="url(#ep10-warm-lamp-cone)" />

          {/* SAME BED — NOW COZY, WARM, CHEN MO PROPPED UP PEACEFULLY READING A BOOK! */}
          <g transform="translate(454, 496)">
            <ellipse cx="470" cy="348" rx="480" ry="26" fill="rgba(96, 68, 36, 0.16)" />

            {/* Oak Headboard */}
            <rect x="780" y="-22" width="136" height="260" rx="14" fill="url(#ep10-warm-wood)" stroke="#68482c" strokeWidth="3.5" />
            {/* Bed Frame & Mattress */}
            <rect x="20" y="218" width="896" height="96" rx="14" fill="url(#ep10-warm-wood)" stroke="#68482c" strokeWidth="3.5" />
            <rect x="44" y="308" width="26" height="40" rx="6" fill="#735032" />
            <rect x="862" y="308" width="26" height="40" rx="6" fill="#735032" />
            <rect x="34" y="168" width="844" height="62" rx="14" fill="#fffaf0" stroke="#d4bc98" strokeWidth="3" />

            {/* Stacked Plush Backrest Pillows */}
            <rect x="716" y="42" width="76" height="142" rx="28" fill="#fffdf8" stroke="#d4be9e" strokeWidth="3" transform="rotate(-10 754 112)" />

            {/* CHEN MO PROPPED UP COMFORTABLY READING A PAPERBACK ESSAY BOOK! */}
            <g transform="translate(658, 72)">
              {/* Relaxed cotton pajama torso leaning comfortably back */}
              <path
                d="M -34 114 C -24 38 14 14 58 22 C 88 28 104 68 96 116 Z"
                fill="#8daac6"
                stroke="#587492"
                strokeWidth="3"
              />
              {/* Neck & Warm Relaxed Head looking gently down at the book */}
              <rect x="22" y="-12" width="22" height="28" rx="8" fill="#ecc09e" />
              <g transform={`translate(28, -44) rotate(${sleepyCalm ? -6 : -14})`}>
                <circle cx="0" cy="0" r="46" fill="#f9d7bc" stroke="#cca07e" strokeWidth="2.5" />
                <path
                  d="M -42 -12 C -42 -42 -14 -54 16 -50 C 44 -46 50 -20 44 10 C 34 -10 18 -20 -4 -20 C -22 -20 -34 -18 -42 -12 Z"
                  fill="#2c231e"
                />
                {/* Peaceful relaxed eyes: gentle downward reading gaze -> serene sleepy curved smile! */}
                {!sleepyCalm ? (
                  <g>
                    <path d="M -26 -4 Q -18 -8 -10 -4" fill="none" stroke="#2d221c" strokeWidth="2.8" strokeLinecap="round" />
                    <circle cx="-18" cy="4" r="3.8" fill="#231c18" />
                    <path d="M -24 20 Q -15 26 -6 20" fill="none" stroke="#8c503e" strokeWidth="2.6" strokeLinecap="round" />
                  </g>
                ) : (
                  <g>
                    {/* Content drooping peaceful closed eyelids + gentle smile! */}
                    <path d="M -28 2 Q -18 9 -8 2" fill="none" stroke="#2d221c" strokeWidth="3.2" strokeLinecap="round" />
                    <path d="M -24 20 Q -15 27 -6 20" fill="none" stroke="#8c503e" strokeWidth="2.8" strokeLinecap="round" />
                  </g>
                )}
              </g>

              {/* Arms gracefully holding open paperback book */}
              <path
                d="M 18 46 C -16 66 -54 78 -88 74 L -84 96 C -42 104 4 92 38 72 Z"
                fill="#8daac6"
                stroke="#587492"
                strokeWidth="2.6"
              />
              {/* Open Paperback Book 《散文集》 */}
              <g transform="translate(-118, 66) rotate(-14)">
                <path d="M -62 -28 Q -30 -40 0 -24 Q 30 -40 62 -28 L 56 36 Q 28 24 0 38 Q -28 24 -56 36 Z" fill="#fffdf6" stroke="#c89e64" strokeWidth="3.2" />
                <line x1="0" y1="-24" x2="0" y2="38" stroke="#c89e64" strokeWidth="2.5" />
                <line x1="-44" y1="-10" x2="-12" y2="-10" stroke="#cbb89a" strokeWidth="3" strokeLinecap="round" />
                <line x1="-44" y1="6" x2="-14" y2="6" stroke="#cbb89a" strokeWidth="3" strokeLinecap="round" />
                <line x1="14" y1="-10" x2="44" y2="-10" stroke="#cbb89a" strokeWidth="3" strokeLinecap="round" />
                <line x1="14" y1="6" x2="42" y2="6" stroke="#cbb89a" strokeWidth="3" strokeLinecap="round" />
              </g>
              <circle cx="-78" cy="84" r="13" fill="#f9d7bc" stroke="#c89674" strokeWidth="2.2" />
            </g>

            {/* Warm Cream Blanket draped comfortably over lap */}
            <path
              d="M 48 188 C 130 144 330 132 518 144 C 594 148 660 156 712 164 L 708 252 L 42 252 Z"
              fill="#fff7e8"
              stroke="#d6ba90"
              strokeWidth="3.5"
            />
            <path d="M 164 182 Q 320 202 520 178" fill="none" stroke="#e4cda8" strokeWidth="3.2" strokeLinecap="round" />
          </g>

          {/* NIGHTSTAND WITH LIT HONEY LAMP (Clock peacefully dimmed out of mind!) */}
          <g transform="translate(1524, 536)">
            <ellipse cx="0" cy="308" rx="146" ry="18" fill="rgba(96, 68, 36, 0.16)" />
            <rect x="-128" y="64" width="256" height="226" rx="14" fill="url(#ep10-warm-wood)" stroke="#68482c" strokeWidth="3.5" />
            <rect x="-106" y="88" width="212" height="78" rx="8" fill="#c29468" stroke="#7d5938" strokeWidth="2.4" />
            <rect x="-106" y="182" width="212" height="84" rx="8" fill="#c29468" stroke="#7d5938" strokeWidth="2.4" />

            {/* GLOWING WARM HONEY TABLE LAMP! */}
            <rect x="-24" y="-8" width="48" height="72" rx="12" fill="#e6cfa8" stroke="#ad8654" strokeWidth="2.6" />
            <path
              d="M -60 -8 L 60 -8 L 42 -106 L -42 -106 Z"
              fill={lampOn > 0.2 ? '#fff4c6' : '#f2eadc'}
              stroke="#d4963a"
              strokeWidth="3.5"
            />
            {/* Warm steaming cup of chamomile tea on nightstand */}
            <rect x="-102" y="24" width="38" height="40" rx="7" fill="#e29842" stroke="#9e5e18" strokeWidth="2.2" />
          </g>

          {/* Soft Golden Rewind Ribbon Sweep on entry (fB 0..22) */}
          {fB < 24 && (
            <rect
              x={rewindSweep}
              y="0"
              width="260"
              height="1080"
              fill="rgba(255, 224, 140, 0.44)"
              transform="skewX(-14)"
            />
          )}
        </svg>
      )}

      {/* ===================================================================
          SCENE 5C: SUNLIT CONFERENCE ROOM CALM SUCCESS & APPLAUSE! (f279..f412)
         =================================================================== */}
      {phase === '5C' && (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0, opacity: enter5C }}
        >
          <defs>
            <linearGradient id="ep10-sun-glass" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff7e2" />
              <stop offset="100%" stopColor="#fcead0" />
            </linearGradient>
            <linearGradient id="ep10-sun-oak" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#efd8b2" />
              <stop offset="100%" stopColor="#d8b27e" />
            </linearGradient>
          </defs>

          {/* Sunlit Glass Windows (Warm Golden Daylight!) */}
          <g opacity="0.95">
            {[1010, 1310, 1610].map((wx, idx) => (
              <g key={idx}>
                <rect x={wx} y="92" width="256" height="510" rx="8" fill="url(#ep10-sun-glass)" stroke="#d6b482" strokeWidth="5" />
                <rect x={wx + 22} y="370" width="60" height="226" fill="#f2dfc0" />
                <rect x={wx + 100} y="310" width="72" height="286" fill="#ead0a6" />
                <rect x={wx + 186} y="395" width="52" height="201" fill="#f2dfc0" />
                <line x1={wx} y1="335" x2={wx + 256} y2="335" stroke="#d6b482" strokeWidth="4.5" />
              </g>
            ))}
          </g>

          {/* Warm Hardwood Floor */}
          <rect x="0" y="756" width="1920" height="324" fill="#ead8b9" />
          <line x1="0" y1="756" x2="1920" y2="756" stroke="#c8a878" strokeWidth="4" />

          {/* SAME PROJECTION SCREEN — NOW GLOWING WITH RISING GOLDEN TREND! */}
          <g transform="translate(124, 128)">
            <rect x="-12" y="-16" width="764" height="20" rx="6" fill="#a88860" />
            <rect x="0" y="4" width="740" height="440" rx="8" fill="#fffdf9" stroke="#d4aa70" strokeWidth="5" />
            <rect x="0" y="4" width="740" height="64" rx="6" fill="#fcf3e2" />
            <text x="38" y="47" fontFamily="var(--font-sans)" fontWeight="800" fontSize="28" fill="#5e3e1c" letterSpacing="2">
              Q4 季度复盘与年度增长汇报
            </text>
            <line x1="56" y1="376" x2="684" y2="376" stroke="#d6bc96" strokeWidth="3.5" />
            {[
              { x: 108, h: 110, c: '#ebd09e' },
              { x: 224, h: 162, c: '#e6bc74' },
              { x: 340, h: 144, c: '#e6bc74' },
              { x: 456, h: 215, c: '#df9d40' },
              { x: 572, h: 268, c: '#d47c18' },
            ].map((b, i) => (
              <rect key={i} x={b.x} y={376 - b.h} width="66" height={b.h} rx="8" fill={b.c} />
            ))}
            {/* Smooth rising golden line across bars */}
            <path
              d="M 140 256 L 256 202 L 372 218 L 488 150 L 604 96"
              fill="none"
              stroke="#c4660c"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* CHEN MO PRESENTING CALMLY & CONFIDENTLY! */}
          <ChenMoCharacter
            x={754}
            y={604}
            scale={1.16}
            mood="confident_present"
            frame={frame}
          />

          {/* Subtle Golden Positive Anchor Callout — Generous 364px pill cleanly framed! */}
          <g transform="translate(768, 326)">
            <rect
              x="-182"
              y="-36"
              width="364"
              height="70"
              rx="35"
              fill="#fff8e8"
              stroke="#d68422"
              strokeWidth="3.5"
            />
            <text
              x="0"
              y="12"
              textAnchor="middle"
              fontFamily="var(--font-serif)"
              fontWeight="900"
              fontSize="34"
              fill="#a8560c"
              letterSpacing="2"
            >
              专注讲好第一句 ✓
            </text>
          </g>

          {/* THREE COLLEAGUES SMILING & APPLAUDING WARMLY! */}
          <SeatedAudienceMember
            x={1156}
            y={592}
            scale={1.12}
            variant="manager"
            state={isApplauding ? 'smiling_applause' : 'watching_concerned'}
            frame={frame}
          />
          <SeatedAudienceMember
            x={1396}
            y={592}
            scale={1.12}
            variant="woman"
            state={isApplauding ? 'smiling_applause' : 'watching_concerned'}
            frame={frame}
          />
          <SeatedAudienceMember
            x={1636}
            y={592}
            scale={1.12}
            variant="colleague"
            state={isApplauding ? 'smiling_applause' : 'watching_concerned'}
            frame={frame}
          />

          {/* SUNLIT OAK CONFERENCE TABLE */}
          <g transform="translate(1036, 650)">
            <rect x="46" y="34" width="22" height="190" rx="5" fill="#9c7348" />
            <rect x="742" y="34" width="22" height="190" rx="5" fill="#9c7348" />
            <rect x="0" y="0" width="810" height="36" rx="10" fill="url(#ep10-sun-oak)" stroke="#b68a54" strokeWidth="3.5" />
            <g transform="translate(120, -44)">
              <rect x="-46" y="0" width="92" height="44" rx="6" fill="#465464" stroke="#2c3642" strokeWidth="2.5" />
              <rect x="-56" y="40" width="112" height="6" rx="3" fill="#708092" />
            </g>
            <g transform="translate(366, -44)">
              <rect x="-46" y="0" width="92" height="44" rx="6" fill="#526273" stroke="#2c3642" strokeWidth="2.5" />
              <rect x="-56" y="40" width="112" height="6" rx="3" fill="#7c8c9e" />
            </g>
            <rect x="242" y="-30" width="22" height="30" rx="4" fill="#e6f4fc" stroke="#96b6ce" strokeWidth="2" />
            <rect x="520" y="-12" width="84" height="12" rx="3" fill="#fffdf8" stroke="#ccb898" strokeWidth="2" />
          </g>
        </svg>
      )}
    </AbsoluteFill>
  );
};
