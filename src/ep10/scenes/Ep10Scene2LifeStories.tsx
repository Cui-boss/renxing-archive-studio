import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  ChenMoCharacter,
  DaylightBeams,
  FloatingDustMotes,
  SeatedAudienceMember,
} from '../components/WhiteBearStoryPrimitives';

/**
 * Scene 2 (6.13s - 16.63s, global f184..f499, local f0..f315):
 * TWO ULTRA-CLEAR, HIGH-DETAIL REALISTIC EVERYDAY LIFE STORIES (ZERO cartoon bears!)
 * Mode A — Crisp 66px bright-mode bottom subtitles; zero clutter explanation paragraphs on screen!
 *
 *  - Scene 2A (local f0..f161, 6.13s - 11.50s):
 *      Bright Moonlit Bedroom — Forcing Yourself to Sleep Before Tomorrow's 08:30 Presentation!
 *      • Clear wall calendar ("明天 08:30 汇报"), hung crisp shirt on coat rack, wooden bed with
 *        textured knit duvet, large bedside digital clock stepping 00:15 -> 01:40 -> 02:55 -> 04:10.
 *      • Chen Mo tightly squeezes eyes shut ("快睡着!"), tosses restlessly, then snaps WIDE AWAKE
 *        at 04:10 staring at the clock with red-rimmed exhaustion!
 *
 *  - Scene 2B (local f162..f315, 11.53s - 16.63s):
 *      Sunlit Glass Conference Room — "Don't Be Nervous / Don't Freeze" -> Freezes Mid-Sentence!
 *      • Architectural floor-to-ceiling windows, detailed quarterly bar-chart projection screen,
 *        oak conference table with laptops/cups, 3 realistic colleagues leaning forward attentively.
 *      • Chen Mo grips trembling cue cards ("千万别紧张"), sweat bead falls, mind suddenly blanks ("...")!
 */
export const Ep10Scene2LifeStories: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isConference = frame >= 162;

  // --- Phase 2A Bedroom Insomnia Progression (local f0..f161) ---
  const clockStep =
    frame < 40 ? '00:15' : frame < 76 ? '01:40' : frame < 110 ? '02:55' : '04:10';
  const isWideAwake = frame >= 110;
  const clockPulse =
    frame === 40 || frame === 76 || frame === 110
      ? 1.12
      : 1 + 0.04 * Math.sin(frame * 0.22);
  const restlessShift = !isWideAwake ? Math.sin(frame * 0.14) * 5 : 0;
  const pulseRing = (frame % 30) / 30;

  // --- Phase 2B Conference Room Progression (local f162..f315) ---
  const fB = Math.max(0, frame - 162);
  const enterConf = spring({ frame: fB, fps, config: { damping: 16, stiffness: 130 } });
  const isFrozen = fB >= 84; // 14.33s sudden mental freeze!
  const freezePop = spring({
    frame: Math.max(0, fB - 84),
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  return (
    <AbsoluteFill
      style={{
        background: !isConference
          ? 'linear-gradient(180deg, #dce8f5 0%, #e9f0f8 58%, #d7e2ee 100%)'
          : 'linear-gradient(180deg, #e5eef7 0%, #eff4fa 56%, #dde6f0 100%)',
        overflow: 'hidden',
      }}
    >
      <DaylightBeams mode={!isConference ? 'moonlight' : 'cool'} opacity={0.42} />
      <FloatingDustMotes frame={frame} warm={false} count={14} />

      {/* ===================================================================
          SCENE 2A: ULTRA-DETAILED BRIGHT MOONLIT BEDROOM INSOMNIA (f0..f161)
         =================================================================== */}
      {!isConference && (
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <linearGradient id="ep10-night-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6c89ac" />
              <stop offset="55%" stopColor="#8faac8" />
              <stop offset="100%" stopColor="#bdd1e6" />
            </linearGradient>
            <linearGradient id="ep10-wood-bed" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8d6646" />
              <stop offset="50%" stopColor="#aa7e58" />
              <stop offset="100%" stopColor="#7a573a" />
            </linearGradient>
            <linearGradient id="ep10-duvet" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f6f9fd" />
              <stop offset="65%" stopColor="#dce7f4" />
              <stop offset="100%" stopColor="#c4d5e8" />
            </linearGradient>
            <radialGradient id="ep10-clock-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#e54c4c" stopOpacity={isWideAwake ? 0.32 : 0.16} />
              <stop offset="100%" stopColor="#e54c4c" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle wainscoting bedroom wall panels */}
          <rect x="0" y="640" width="1920" height="440" fill="#d3dfec" />
          <line x1="0" y1="640" x2="1920" y2="640" stroke="#b3c4d8" strokeWidth="4" />
          <rect x="0" y="790" width="1920" height="290" fill="#c7d4e2" />
          <line x1="0" y1="790" x2="1920" y2="790" stroke="#a6b8cc" strokeWidth="4" />

          {/* Tall Architectural Bedroom Window (Left) with Crescent Moon & City Lights */}
          <g transform="translate(148, 118)">
            <rect x="0" y="0" width="460" height="460" rx="14" fill="url(#ep10-night-sky)" stroke="#9ab0c8" strokeWidth="10" />
            {/* Soft distant night skyline */}
            <rect x="24" y="305" width="76" height="150" fill="#5e7898" />
            <rect x="112" y="255" width="90" height="200" fill="#536d8d" />
            <rect x="218" y="285" width="74" height="170" fill="#637e9e" />
            <rect x="310" y="230" width="108" height="225" fill="#4f6886" />
            {/* Tiny warm apartment windows in skyline */}
            {[
              [42, 330], [66, 360], [134, 290], [164, 330], [134, 370],
              [240, 315], [336, 265], [374, 300], [336, 345],
            ].map(([lx, ly], idx) => (
              <rect key={idx} x={lx} y={ly} width="12" height="16" rx="2" fill="#fce8b2" opacity="0.72" />
            ))}
            {/* Luminous Crescent Moon */}
            <circle cx="348" cy="112" r="36" fill="#fff7d6" />
            <circle cx="364" cy="100" r="32" fill="#7794b6" />
            {/* Crisp white window mullions */}
            <line x1="230" y1="0" x2="230" y2="460" stroke="#eef4fa" strokeWidth="8" />
            <line x1="0" y1="242" x2="460" y2="242" stroke="#eef4fa" strokeWidth="8" />
            {/* Soft Flowing Sheer Curtains framing window */}
            <path d="M -26 -14 L 58 -14 C 44 150 42 320 66 490 L -26 490 Z" fill="#f7fafd" opacity="0.88" stroke="#c8d6e4" strokeWidth="2.5" />
            <path d="M 486 -14 L 402 -14 C 416 150 418 320 394 490 L 486 490 Z" fill="#f7fafd" opacity="0.88" stroke="#c8d6e4" strokeWidth="2.5" />
            {/* Curtain rod */}
            <rect x="-42" y="-22" width="544" height="10" rx="5" fill="#8b9eb4" />
          </g>

          {/* Coat Stand with Pressed Shirt for Tomorrow's Presentation (Far Left Foreground) */}
          <g transform="translate(152, 576)">
            <line x1="0" y1="0" x2="0" y2="286" stroke="#85654a" strokeWidth="10" strokeLinecap="round" />
            <path d="M -38 286 L 0 264 L 38 286" fill="none" stroke="#85654a" strokeWidth="9" strokeLinecap="round" />
            {/* Hanger & neatly pressed dress shirt */}
            <path d="M -42 36 L 0 12 L 42 36" fill="none" stroke="#6b5039" strokeWidth="4.5" strokeLinecap="round" />
            <path
              d="M -44 38 L -58 148 L -34 152 L -28 84 L -26 174 L 26 174 L 28 84 L 34 152 L 58 148 L 44 38 L 16 28 L 0 42 L -16 28 Z"
              fill="#fcfaf6"
              stroke="#bac8d8"
              strokeWidth="2.5"
            />
            <polygon points="-4,42 4,42 7,128 0,140 -7,128" fill="#516c8a" />
          </g>

          {/* Wall Calendar with Red Circle ("明天 08:30 汇报") — Crisp Spacing & Zero Overlap! */}
          <g transform="translate(756, 138)">
            <rect x="4" y="8" width="244" height="236" rx="16" fill="rgba(48, 66, 88, 0.12)" />
            <rect x="0" y="0" width="244" height="236" rx="16" fill="#fffdf9" stroke="#aebfd2" strokeWidth="3.5" />
            <rect x="0" y="0" width="244" height="66" rx="14" fill="#c94040" />
            <rect x="0" y="48" width="244" height="18" fill="#c94040" />
            {/* Binding rings cleanly above header text */}
            <circle cx="56" cy="14" r="5.5" fill="#fffdf9" />
            <circle cx="188" cy="14" r="5.5" fill="#fffdf9" />
            <text x="122" y="50" textAnchor="middle" fontFamily="var(--font-sans)" fontWeight="800" fontSize="26" fill="#ffffff" letterSpacing="3">
              明天重要汇报
            </text>
            <text x="122" y="146" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="900" fontSize="60" fill="#2b3642">
              08:30
            </text>
            {/* Hand-drawn red marker circle cleanly framing 08:30 with generous margin */}
            <ellipse
              cx="122"
              cy="126"
              rx="102"
              ry="46"
              fill="none"
              stroke="#d63b3b"
              strokeWidth="4"
              strokeDasharray="11 5"
              transform="rotate(-3 122 126)"
            />
            <text x="122" y="208" textAnchor="middle" fontFamily="var(--font-sans)" fontWeight="700" fontSize="24" fill="#6b7e94">
              ★ 千万不能迟到
            </text>
          </g>

          {/* Subtle Framed Minimalist Wall Art above Nightstand for Rich Bedroom Depth */}
          <g transform="translate(1430, 168)" opacity="0.86">
            <rect x="0" y="0" width="224" height="162" rx="10" fill="#f7fafd" stroke="#9eb2c8" strokeWidth="6" />
            <path d="M 16 144 Q 74 78 134 114 Q 178 86 208 144 Z" fill="#b7cae0" />
            <circle cx="164" cy="54" r="18" fill="#dce8f4" />
          </g>

          {/* LARGE HERO BED & RESTLESS CHEN MO (Center-Left to Center-Right) */}
          <g transform="translate(470, 496)">
            {/* Bed cast shadow on floor */}
            <ellipse cx="470" cy="348" rx="480" ry="26" fill="rgba(52, 68, 86, 0.16)" />

            {/* Warm Oak Headboard (Right side so Chen Mo's head faces toward the clock cleanly!) */}
            <rect x="780" y="-22" width="136" height="260" rx="14" fill="url(#ep10-wood-bed)" stroke="#62462e" strokeWidth="3.5" />
            <rect x="798" y="0" width="100" height="148" rx="8" fill="#b48a64" opacity="0.55" />

            {/* Solid Bed Frame & Mattress */}
            <rect x="20" y="218" width="896" height="96" rx="14" fill="url(#ep10-wood-bed)" stroke="#62462e" strokeWidth="3.5" />
            <rect x="44" y="308" width="26" height="40" rx="6" fill="#6d4e34" />
            <rect x="862" y="308" width="26" height="40" rx="6" fill="#6d4e34" />
            <rect x="34" y="168" width="844" height="62" rx="14" fill="#f7f9fc" stroke="#b9c8d8" strokeWidth="3" />

            {/* Soft Layered Pillows */}
            <ellipse cx="754" cy="148" rx="102" ry="44" fill="#eef4fa" stroke="#b4c5d8" strokeWidth="3" transform="rotate(-8 754 148)" />
            <ellipse cx="732" cy="160" rx="92" ry="36" fill="#ffffff" stroke="#c2d1e0" strokeWidth="2.8" transform="rotate(-4 732 160)" />

            {/* Chen Mo lying in bed — crystal-clear face & clenched posture! */}
            <g transform={`translate(${restlessShift}, 0)`}>
              {/* Striped cotton pajama shoulder */}
              <path
                d="M 594 166 C 618 122 680 120 704 166 Z"
                fill="#88a8c9"
                stroke="#587494"
                strokeWidth="2.6"
              />
              {/* Head resting on crisp white pillow */}
              <g transform="translate(722, 130)">
                <circle cx="0" cy="0" r="48" fill="#f6d2b6" stroke="#cca07e" strokeWidth="2.6" />
                {/* Layered tousled night hair */}
                <path
                  d="M -18 -46 C 18 -54 52 -32 50 6 C 48 24 34 38 22 42 C 26 20 22 -14 4 -24 C -10 -32 -22 -28 -30 -34 C -28 -40 -24 -44 -18 -46 Z"
                  fill="#29211d"
                />
                {/* Ear */}
                <circle cx="14" cy="10" r="8" fill="#ecc09e" stroke="#c89a78" strokeWidth="1.8" />

                {/* Facial Expression: Tightly squeezed shut vs WIDE AWAKE shocked at 04:10! */}
                {!isWideAwake ? (
                  <g>
                    {/* Furrowed brows & tightly squeezed shut eye (>) */}
                    <path d="M -28 -16 L -12 -10" stroke="#2c221c" strokeWidth="3.2" strokeLinecap="round" />
                    <path d="M -30 -2 L -14 2 L -28 8" fill="none" stroke="#2c221c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                    {/* Tightly pressed anxious mouth */}
                    <path d="M -26 22 Q -18 18 -10 22" fill="none" stroke="#8c5446" strokeWidth="2.8" strokeLinecap="round" />
                    {/* Subtle sweat drop */}
                    <path d="M -6 -22 C -2 -14 -2 -8 -6 -8 C -10 -8 -10 -14 -6 -22 Z" fill="#82bee8" />
                  </g>
                ) : (
                  <g>
                    {/* Raised exhausted brow + HUGE WIDE-OPEN EYE with dark under-eye circle! */}
                    <path d="M -34 -22 Q -22 -28 -10 -20" fill="none" stroke="#2c221c" strokeWidth="3" strokeLinecap="round" />
                    {/* Dark fatigue shadow under eye */}
                    <path d="M -34 10 Q -22 17 -10 10" fill="none" stroke="#7d8da6" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
                    {/* Wide open bloodshot-tired white sclera + tiny intense pupil */}
                    <ellipse cx="-22" cy="-2" rx="13" ry="11" fill="#ffffff" stroke="#2c221c" strokeWidth="2.6" />
                    <circle cx="-23" cy="-2" r="4.5" fill="#1e1815" />
                    <circle cx="-24.5" cy="-4" r="1.6" fill="#ffffff" />
                    {/* Exhausted open mouth */}
                    <ellipse cx="-20" cy="24" rx="7" ry="4.5" fill="#7c483e" />
                  </g>
                )}
              </g>
            </g>

            {/* Textured Folded Cotton Duvet Covering Body (with subtle knit creases) */}
            <path
              d="M 48 188 C 120 132 280 112 430 122 C 538 128 614 142 666 154 L 664 252 L 42 252 Z"
              fill="url(#ep10-duvet)"
              stroke="#9eb4cb"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            {/* Top folded duvet cuff */}
            <path
              d="M 610 144 C 632 146 654 150 672 154 L 668 242 C 646 242 622 240 604 238 Z"
              fill="#ffffff"
              stroke="#a8bdd2"
              strokeWidth="2.8"
            />
            {/* Soft fabric fold shadows across duvet */}
            <path d="M 164 166 Q 280 184 420 162" fill="none" stroke="#b3c7dc" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 220 208 Q 370 220 532 198" fill="none" stroke="#b3c7dc" strokeWidth="3.2" strokeLinecap="round" />
            {/* Gripping hand clenching top edge of blanket */}
            <circle cx="628" cy="148" r="16" fill="#f6d2b6" stroke="#cca07e" strokeWidth="2.4" />

            {/* Minimal, crystal-clear pressure pulse tag above Chen Mo's head ("快睡着！") */}
            <g transform={`translate(716, ${26 - pulseRing * 10})`}>
              <circle
                cx="0"
                cy="0"
                r={52 + pulseRing * 44}
                fill="none"
                stroke="#d64242"
                strokeWidth="2.8"
                opacity={(1 - pulseRing) * 0.55}
              />
              <rect
                x="-98"
                y="-30"
                width="196"
                height="58"
                rx="29"
                fill="#fff5f5"
                stroke="#d64040"
                strokeWidth="3.2"
              />
              <text
                x="0"
                y="10"
                textAnchor="middle"
                fontFamily="var(--font-serif)"
                fontWeight="900"
                fontSize="34"
                fill="#c82e2e"
                letterSpacing="3"
              >
                {isWideAwake ? '彻底清醒!' : '快睡着！'}
              </text>
            </g>
          </g>

          {/* LARGE BEDSIDE NIGHTSTAND & CRYSTAL-CLEAR JUMPING DIGITAL CLOCK (Right Foreground!) */}
          <g transform="translate(1544, 536)">
            <ellipse cx="0" cy="308" rx="146" ry="18" fill="rgba(48, 64, 82, 0.18)" />
            {/* Nightstand wood cabinet */}
            <rect x="-128" y="64" width="256" height="226" rx="14" fill="url(#ep10-wood-bed)" stroke="#62462e" strokeWidth="3.5" />
            <rect x="-106" y="88" width="212" height="78" rx="8" fill="#b48962" stroke="#735338" strokeWidth="2.4" />
            <rect x="-106" y="182" width="212" height="84" rx="8" fill="#b48962" stroke="#735338" strokeWidth="2.4" />
            <circle cx="0" cy="127" r="7" fill="#ecd5a4" />
            <circle cx="0" cy="224" r="7" fill="#ecd5a4" />

            {/* Unlit bedside frosted glass lamp (cleanly positioned on right side of cabinet) */}
            <g transform="translate(76, 0)">
              <rect x="-22" y="-4" width="44" height="68" rx="12" fill="#d9e3ee" stroke="#96aabf" strokeWidth="2.5" />
              <path d="M -44 -4 L 44 -4 L 30 -88 L -30 -88 Z" fill="#eef3f8" stroke="#96aabf" strokeWidth="3" />
            </g>

            {/* HERO DIGITAL ALARM CLOCK — Cleanly separated on left half of nightstand */}
            <g transform={`translate(-54, -12) scale(${clockPulse * 0.92})`}>
              <circle cx="0" cy="30" r="118" fill="url(#ep10-clock-glow)" />
              <rect
                x="-112"
                y="-12"
                width="224"
                height="94"
                rx="18"
                fill="#222a34"
                stroke={isWideAwake ? '#e04242' : '#5e7085'}
                strokeWidth="4.5"
              />
              <rect x="-96" y="2" width="192" height="66" rx="10" fill="#141a22" />
              <text
                x="0"
                y="54"
                textAnchor="middle"
                fontFamily="Georgia, monospace"
                fontWeight="900"
                fontSize="54"
                fill={isWideAwake ? '#ff5c5c' : '#ff7a6b'}
                letterSpacing="4"
              >
                {clockStep}
              </text>
            </g>
          </g>
        </svg>
      )}

      {/* ===================================================================
          SCENE 2B: SUNLIT GLASS CONFERENCE ROOM PRESENTATION FREEZE (f162..f315)
         =================================================================== */}
      {isConference && (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0, opacity: enterConf }}
        >
          <defs>
            <linearGradient id="ep10-conf-glass" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d9e8f6" />
              <stop offset="100%" stopColor="#f4f8fc" />
            </linearGradient>
            <linearGradient id="ep10-oak-table" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e5cfa8" />
              <stop offset="100%" stopColor="#cfa978" />
            </linearGradient>
          </defs>

          {/* Architectural Glass Wall Windows (Right & Center Background) */}
          <g opacity="0.92">
            {[1010, 1310, 1610].map((wx, idx) => (
              <g key={idx}>
                <rect x={wx} y="92" width="256" height="510" rx="8" fill="url(#ep10-conf-glass)" stroke="#a3b7cc" strokeWidth="5" />
                {/* Distant city skyline */}
                <rect x={wx + 22} y="370" width="60" height="226" fill="#c3d5e8" />
                <rect x={wx + 100} y="310" width="72" height="286" fill="#b4cae0" />
                <rect x={wx + 186} y="395" width="52" height="201" fill="#c3d5e8" />
                <line x1={wx} y1="335" x2={wx + 256} y2="335" stroke="#a3b7cc" strokeWidth="4.5" />
              </g>
            ))}
          </g>

          {/* Conference Room Floor & Baseboard */}
          <rect x="0" y="756" width="1920" height="324" fill="#d8e2ec" />
          <line x1="0" y1="756" x2="1920" y2="756" stroke="#a8bacd" strokeWidth="4" />

          {/* LARGE PROJECTION SCREEN ON LEFT WALL (Clear Business Chart!) */}
          <g transform="translate(124, 128)">
            <rect x="-12" y="-16" width="764" height="20" rx="6" fill="#708296" />
            <rect x="0" y="4" width="740" height="440" rx="8" fill="#ffffff" stroke="#9bb0c6" strokeWidth="5" />
            {/* Slide header bar */}
            <rect x="0" y="4" width="740" height="64" rx="6" fill="#eef4fa" />
            <text x="38" y="47" fontFamily="var(--font-sans)" fontWeight="800" fontSize="28" fill="#2d3e52" letterSpacing="2">
              Q4 季度复盘与年度增长汇报
            </text>
            {/* Clean bar chart graphics inside slide */}
            <line x1="56" y1="376" x2="684" y2="376" stroke="#b9c8d8" strokeWidth="3.5" />
            {[
              { x: 108, h: 110, c: '#8eb0d2' },
              { x: 224, h: 162, c: '#789fc6' },
              { x: 340, h: 144, c: '#789fc6' },
              { x: 456, h: 215, c: '#5b88b8' },
              { x: 572, h: 256, c: '#d88224' },
            ].map((b, i) => (
              <rect key={i} x={b.x} y={376 - b.h} width="66" height={b.h} rx="8" fill={b.c} />
            ))}
          </g>

          {/* CHEN MO STANDING AT FRONT PRESENTING (Trembling cards -> Freeze blank!) */}
          <ChenMoCharacter
            x={754}
            y={604}
            scale={1.16}
            mood={isFrozen ? 'freeze_blank' : 'nervous_cards'}
            frame={frame}
          />

          {/* Minimal Tension / Freeze Callout Right Above Chen Mo with generous breathing margin */}
          <g transform={`translate(754, 326) scale(${isFrozen ? 0.94 + freezePop * 0.08 : 1})`}>
            <rect
              x="-162"
              y="-36"
              width="324"
              height="70"
              rx="35"
              fill={isFrozen ? '#c93434' : '#fff5f5'}
              stroke="#cf3838"
              strokeWidth="3.5"
            />
            <text
              x="0"
              y="12"
              textAnchor="middle"
              fontFamily="var(--font-serif)"
              fontWeight="900"
              fontSize="36"
              fill={isFrozen ? '#ffffff' : '#c93434'}
              letterSpacing="3"
            >
              {isFrozen ? '突然卡壳……' : '千万别紧张！'}
            </text>
          </g>

          {/* THREE SEATED AUDIENCE COLLEAGUES BEHIND CONFERENCE TABLE */}
          <SeatedAudienceMember x={1156} y={592} scale={1.12} variant="manager" state="watching_concerned" frame={frame} />
          <SeatedAudienceMember x={1396} y={592} scale={1.12} variant="woman" state="watching_concerned" frame={frame} />
          <SeatedAudienceMember x={1636} y={592} scale={1.12} variant="colleague" state="watching_concerned" frame={frame} />

          {/* SOLID OAK CONFERENCE TABLE IN FOREGROUND (Clean 3D room depth!) */}
          <g transform="translate(1036, 650)">
            {/* Table legs */}
            <rect x="46" y="34" width="22" height="190" rx="5" fill="#8b6944" />
            <rect x="742" y="34" width="22" height="190" rx="5" fill="#8b6944" />
            {/* Tabletop */}
            <rect x="0" y="0" width="810" height="36" rx="10" fill="url(#ep10-oak-table)" stroke="#a88052" strokeWidth="3.5" />
            {/* Open sleek laptops & water glasses on table */}
            <g transform="translate(120, -44)">
              <rect x="-46" y="0" width="92" height="44" rx="6" fill="#465464" stroke="#2c3642" strokeWidth="2.5" />
              <rect x="-56" y="40" width="112" height="6" rx="3" fill="#708092" />
            </g>
            <g transform="translate(366, -44)">
              <rect x="-46" y="0" width="92" height="44" rx="6" fill="#526273" stroke="#2c3642" strokeWidth="2.5" />
              <rect x="-56" y="40" width="112" height="6" rx="3" fill="#7c8c9e" />
            </g>
            {/* Glass of water & notepad */}
            <rect x="242" y="-30" width="22" height="30" rx="4" fill="#d9eefc" stroke="#85a8c4" strokeWidth="2" />
            <rect x="520" y="-12" width="84" height="12" rx="3" fill="#fffdf8" stroke="#b6c4d4" strokeWidth="2" />
          </g>
        </svg>
      )}
    </AbsoluteFill>
  );
};
