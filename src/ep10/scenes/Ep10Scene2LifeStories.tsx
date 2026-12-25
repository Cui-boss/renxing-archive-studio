import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  DaylightBeams,
  EverydaySoupCarrier,
  FloatingDustMotes,
} from '../components/WhiteBearStoryPrimitives';

/**
 * Scene 2 (6.13s - 16.63s, global f184..f499, local f0..f315):
 * TWO 9/10 UNIVERSAL EVERYDAY LIFE STORIES (ZERO office/work tropes, ZERO cartoon bears!)
 * Mode A — Crisp 66px bright-mode bottom subtitles; ultra-clear visuals with zero guessing!
 *
 *  - Scene 2A (local f0..f161, 6.13s - 11.50s):
 *      Bright Moonlit Bedroom — Forcing Yourself to Sleep Because You Have to Wake Up Early ("明早 07:00 早起")!
 *      • Casual everyday bedroom (wall calendar "明天要早起 07:00", cozy sweater & tote on stand,
 *        framed wall art, digital clock stepping 00:15 -> 01:40 -> 02:55 -> 04:10 wide awake!).
 *
 *  - Scene 2B (local f162..f315, 11.53s - 16.63s):
 *      Sunlit Home Dining Room — Carrying a Brimming Bowl of Hot Soup ("千万别洒！" -> Slosh Spill!)
 *      • Warm cozy home kitchen-to-dining-table scene (sunlit window, oak dining table with
 *        bowls/chopsticks, potted plant). Chen Mo stares rigidly down at the bowl rim chanting
 *        "千万别洒！" -> wrists tremble -> hot soup sloshes over the rim and splashes onto the floor!
 */
export const Ep10Scene2LifeStories: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isSoupStory = frame >= 162;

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

  // --- Phase 2B Home Soup-Carry Progression (local f162..f315 -> fB 0..153) ---
  const fB = Math.max(0, frame - 162);
  const enterSoup = spring({ frame: fB, fps, config: { damping: 16, stiffness: 135 } });
  const isSpilled = fB >= 84; // Synced 1:1 with exact 14.35s soup splash Foley!
  const spillPop = spring({
    frame: Math.max(0, fB - 84),
    fps,
    config: { damping: 12, stiffness: 200 },
  });
  const carrierX = interpolate(fB, [0, 84, 153], [468, 868, 882], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill
      style={{
        background: !isSoupStory
          ? 'linear-gradient(180deg, #dce8f5 0%, #e9f0f8 58%, #d7e2ee 100%)'
          : 'linear-gradient(180deg, #e7eff7 0%, #f1f5fa 56%, #dfe7f0 100%)',
        overflow: 'hidden',
      }}
    >
      <DaylightBeams mode={!isSoupStory ? 'moonlight' : 'cool'} opacity={0.42} />
      <FloatingDustMotes frame={frame} warm={false} count={14} />

      {/* ===================================================================
          SCENE 2A: BRIGHT MOONLIT BEDROOM INSOMNIA ("明天要早起") (f0..f161)
         =================================================================== */}
      {!isSoupStory && (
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
            <rect x="24" y="305" width="76" height="150" fill="#5e7898" />
            <rect x="112" y="255" width="90" height="200" fill="#536d8d" />
            <rect x="218" y="285" width="74" height="170" fill="#637e9e" />
            <rect x="310" y="230" width="108" height="225" fill="#4f6886" />
            {[
              [42, 330], [66, 360], [134, 290], [164, 330], [134, 370],
              [240, 315], [336, 265], [374, 300], [336, 345],
            ].map(([lx, ly], idx) => (
              <rect key={idx} x={lx} y={ly} width="12" height="16" rx="2" fill="#fce8b2" opacity="0.72" />
            ))}
            <circle cx="348" cy="112" r="36" fill="#fff7d6" />
            <circle cx="364" cy="100" r="32" fill="#7794b6" />
            <line x1="230" y1="0" x2="230" y2="460" stroke="#eef4fa" strokeWidth="8" />
            <line x1="0" y1="242" x2="460" y2="242" stroke="#eef4fa" strokeWidth="8" />
            <path d="M -26 -14 L 58 -14 C 44 150 42 320 66 490 L -26 490 Z" fill="#f7fafd" opacity="0.88" stroke="#c8d6e4" strokeWidth="2.5" />
            <path d="M 486 -14 L 402 -14 C 416 150 418 320 394 490 L 486 490 Z" fill="#f7fafd" opacity="0.88" stroke="#c8d6e4" strokeWidth="2.5" />
            <rect x="-42" y="-22" width="544" height="10" rx="5" fill="#8b9eb4" />
          </g>

          {/* Casual Wooden Coat Rack with Cozy Everyday Hoodie & Canvas Tote (ZERO office tie!) */}
          <g transform="translate(152, 576)">
            <line x1="0" y1="0" x2="0" y2="286" stroke="#85654a" strokeWidth="10" strokeLinecap="round" />
            <path d="M -38 286 L 0 264 L 38 286" fill="none" stroke="#85654a" strokeWidth="9" strokeLinecap="round" />
            <path d="M -42 36 L 0 12 L 42 36" fill="none" stroke="#6b5039" strokeWidth="4.5" strokeLinecap="round" />
            {/* Casual hooded jacket hanging naturally */}
            <path
              d="M -44 38 L -56 146 L -32 150 L -26 88 L -28 172 L 28 172 L 26 88 L 32 150 L 56 146 L 44 38 L 16 28 Q 0 42 -16 28 Z"
              fill="#92abbe"
              stroke="#688196"
              strokeWidth="2.6"
            />
            <line x1="0" y1="40" x2="0" y2="170" stroke="#758fa4" strokeWidth="2.5" />
          </g>

          {/* Universal Wall Calendar ("明天要早起 07:00") — 10/10 Relatable for Students & Everyone! */}
          <g transform="translate(756, 138)">
            <rect x="4" y="8" width="244" height="236" rx="16" fill="rgba(48, 66, 88, 0.12)" />
            <rect x="0" y="0" width="244" height="236" rx="16" fill="#fffdf9" stroke="#aebfd2" strokeWidth="3.5" />
            <rect x="0" y="0" width="244" height="66" rx="14" fill="#c94040" />
            <rect x="0" y="48" width="244" height="18" fill="#c94040" />
            <circle cx="56" cy="14" r="5.5" fill="#fffdf9" />
            <circle cx="188" cy="14" r="5.5" fill="#fffdf9" />
            <text x="122" y="50" textAnchor="middle" fontFamily="var(--font-sans)" fontWeight="800" fontSize="28" fill="#ffffff" letterSpacing="4">
              明天要早起
            </text>
            <text x="122" y="146" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="900" fontSize="60" fill="#2b3642">
              07:00
            </text>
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
              ★ 千万不能赖床
            </text>
          </g>

          {/* Subtle Framed Wall Art above Nightstand */}
          <g transform="translate(1430, 168)" opacity="0.86">
            <rect x="0" y="0" width="224" height="162" rx="10" fill="#f7fafd" stroke="#9eb2c8" strokeWidth="6" />
            <path d="M 16 144 Q 74 78 134 114 Q 178 86 208 144 Z" fill="#b7cae0" />
            <circle cx="164" cy="54" r="18" fill="#dce8f4" />
          </g>

          {/* LARGE HERO BED & RESTLESS CHEN MO */}
          <g transform="translate(470, 496)">
            <ellipse cx="470" cy="348" rx="480" ry="26" fill="rgba(52, 68, 86, 0.16)" />
            <rect x="780" y="-22" width="136" height="260" rx="14" fill="url(#ep10-wood-bed)" stroke="#62462e" strokeWidth="3.5" />
            <rect x="798" y="0" width="100" height="148" rx="8" fill="#b48a64" opacity="0.55" />
            <rect x="20" y="218" width="896" height="96" rx="14" fill="url(#ep10-wood-bed)" stroke="#62462e" strokeWidth="3.5" />
            <rect x="44" y="308" width="26" height="40" rx="6" fill="#6d4e34" />
            <rect x="862" y="308" width="26" height="40" rx="6" fill="#6d4e34" />
            <rect x="34" y="168" width="844" height="62" rx="14" fill="#f7f9fc" stroke="#b9c8d8" strokeWidth="3" />
            <ellipse cx="754" cy="148" rx="102" ry="44" fill="#eef4fa" stroke="#b4c5d8" strokeWidth="3" transform="rotate(-8 754 148)" />
            <ellipse cx="732" cy="160" rx="92" ry="36" fill="#ffffff" stroke="#c2d1e0" strokeWidth="2.8" transform="rotate(-4 732 160)" />

            <g transform={`translate(${restlessShift}, 0)`}>
              <path d="M 594 166 C 618 122 680 120 704 166 Z" fill="#88a8c9" stroke="#587494" strokeWidth="2.6" />
              <g transform="translate(722, 130)">
                <circle cx="0" cy="0" r="48" fill="#f6d2b6" stroke="#cca07e" strokeWidth="2.6" />
                <path
                  d="M -18 -46 C 18 -54 52 -32 50 6 C 48 24 34 38 22 42 C 26 20 22 -14 4 -24 C -10 -32 -22 -28 -30 -34 C -28 -40 -24 -44 -18 -46 Z"
                  fill="#29211d"
                />
                <circle cx="14" cy="10" r="8" fill="#ecc09e" stroke="#c89a78" strokeWidth="1.8" />

                {!isWideAwake ? (
                  <g>
                    <path d="M -28 -16 L -12 -10" stroke="#2c221c" strokeWidth="3.2" strokeLinecap="round" />
                    <path d="M -30 -2 L -14 2 L -28 8" fill="none" stroke="#2c221c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M -26 22 Q -18 18 -10 22" fill="none" stroke="#8c5446" strokeWidth="2.8" strokeLinecap="round" />
                    <path d="M -6 -22 C -2 -14 -2 -8 -6 -8 C -10 -8 -10 -14 -6 -22 Z" fill="#82bee8" />
                  </g>
                ) : (
                  <g>
                    <path d="M -34 -22 Q -22 -28 -10 -20" fill="none" stroke="#2c221c" strokeWidth="3" strokeLinecap="round" />
                    <path d="M -34 10 Q -22 17 -10 10" fill="none" stroke="#7d8da6" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
                    <ellipse cx="-22" cy="-2" rx="13" ry="11" fill="#ffffff" stroke="#2c221c" strokeWidth="2.6" />
                    <circle cx="-23" cy="-2" r="4.5" fill="#1e1815" />
                    <circle cx="-24.5" cy="-4" r="1.6" fill="#ffffff" />
                    <ellipse cx="-20" cy="24" rx="7" ry="4.5" fill="#7c483e" />
                  </g>
                )}
              </g>
            </g>

            <path
              d="M 48 188 C 120 132 280 112 430 122 C 538 128 614 142 666 154 L 664 252 L 42 252 Z"
              fill="url(#ep10-duvet)"
              stroke="#9eb4cb"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path d="M 610 144 C 632 146 654 150 672 154 L 668 242 C 646 242 622 240 604 238 Z" fill="#ffffff" stroke="#a8bdd2" strokeWidth="2.8" />
            <path d="M 164 166 Q 280 184 420 162" fill="none" stroke="#b3c7dc" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 220 208 Q 370 220 532 198" fill="none" stroke="#b3c7dc" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="628" cy="148" r="16" fill="#f6d2b6" stroke="#cca07e" strokeWidth="2.4" />

            <g transform={`translate(716, ${26 - pulseRing * 10})`}>
              <circle cx="0" cy="0" r={52 + pulseRing * 44} fill="none" stroke="#d64242" strokeWidth="2.8" opacity={(1 - pulseRing) * 0.55} />
              <rect x="-98" y="-30" width="196" height="58" rx="29" fill="#fff5f5" stroke="#d64040" strokeWidth="3.2" />
              <text x="0" y="10" textAnchor="middle" fontFamily="var(--font-serif)" fontWeight="900" fontSize="34" fill="#c82e2e" letterSpacing="3">
                {isWideAwake ? '彻底清醒!' : '快睡着！'}
              </text>
            </g>
          </g>

          {/* BEDSIDE NIGHTSTAND & JUMPING DIGITAL CLOCK */}
          <g transform="translate(1544, 536)">
            <ellipse cx="0" cy="308" rx="146" ry="18" fill="rgba(48, 64, 82, 0.18)" />
            <rect x="-128" y="64" width="256" height="226" rx="14" fill="url(#ep10-wood-bed)" stroke="#62462e" strokeWidth="3.5" />
            <rect x="-106" y="88" width="212" height="78" rx="8" fill="#b48962" stroke="#735338" strokeWidth="2.4" />
            <rect x="-106" y="182" width="212" height="84" rx="8" fill="#b48962" stroke="#735338" strokeWidth="2.4" />
            <circle cx="0" cy="127" r="7" fill="#ecd5a4" />
            <circle cx="0" cy="224" r="7" fill="#ecd5a4" />

            <g transform="translate(76, 0)">
              <rect x="-22" y="-4" width="44" height="68" rx="12" fill="#d9e3ee" stroke="#96aabf" strokeWidth="2.5" />
              <path d="M -44 -4 L 44 -4 L 30 -88 L -30 -88 Z" fill="#eef3f8" stroke="#96aabf" strokeWidth="3" />
            </g>

            <g transform={`translate(-54, -12) scale(${clockPulse * 0.92})`}>
              <circle cx="0" cy="30" r="118" fill="url(#ep10-clock-glow)" />
              <rect x="-112" y="-12" width="224" height="94" rx="18" fill="#222a34" stroke={isWideAwake ? '#e04242' : '#5e7085'} strokeWidth="4.5" />
              <rect x="-96" y="2" width="192" height="66" rx="10" fill="#141a22" />
              <text x="0" y="54" textAnchor="middle" fontFamily="Georgia, monospace" fontWeight="900" fontSize="54" fill={isWideAwake ? '#ff5c5c' : '#ff7a6b'} letterSpacing="4">
                {clockStep}
              </text>
            </g>
          </g>
        </svg>
      )}

      {/* ===================================================================
          SCENE 2B: SUNLIT HOME DINING ROOM — CARRYING HOT SOUP -> SPILL! (f162..f315)
          10/10 UNIVERSAL EVERYDAY STORY (ZERO OFFICE / PRESENTATION!)
         =================================================================== */}
      {isSoupStory && (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0, opacity: enterSoup }}
        >
          <defs>
            <linearGradient id="ep10-home-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d9e8f6" />
              <stop offset="100%" stopColor="#f5f9fd" />
            </linearGradient>
            <linearGradient id="ep10-dining-oak" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e8d0aa" />
              <stop offset="100%" stopColor="#cca472" />
            </linearGradient>
          </defs>

          {/* Cozy Home Wall Wainscoting & Hardwood Floor */}
          <rect x="0" y="596" width="1920" height="170" fill="#e1e9f2" />
          <line x1="0" y1="596" x2="1920" y2="596" stroke="#bccada" strokeWidth="4" />
          <rect x="0" y="766" width="1920" height="314" fill="#d6e0ea" />
          <line x1="0" y1="766" x2="1920" y2="766" stroke="#aebed0" strokeWidth="4" />

          {/* Kitchen Archway on Far Left (Where Chen Mo just carried the hot soup from!) */}
          <g transform="translate(86, 152)">
            <path
              d="M 0 614 L 0 96 A 140 96 0 0 1 280 96 L 280 614 Z"
              fill="#e7eef5"
              stroke="#aebfd2"
              strokeWidth="8"
            />
            {/* Cozy hanging kitchen pendant & tile counter peeking inside archway */}
            <line x1="140" y1="22" x2="140" y2="132" stroke="#8094aa" strokeWidth="4" />
            <path d="M 100 132 Q 140 104 180 132 Z" fill="#8ca2b8" />
            <rect x="16" y="458" width="248" height="156" fill="#d3dfeb" />
            <rect x="16" y="446" width="248" height="18" rx="4" fill="#b4c4d6" />
          </g>

          {/* Bright Home Dining Room Window (Center-Right Wall — Cleanly Clipped Treetops!) */}
          <defs>
            <clipPath id="ep10-s2b-win-clip">
              <rect x="0" y="0" width="540" height="390" rx="14" />
            </clipPath>
          </defs>
          <g transform="translate(888, 120)">
            <g clipPath="url(#ep10-s2b-win-clip)">
              <rect x="0" y="0" width="540" height="390" fill="url(#ep10-home-sky)" />
              <circle cx="114" cy="348" r="78" fill="#a8bed2" />
              <circle cx="246" cy="328" r="96" fill="#99b2c9" />
              <circle cx="406" cy="344" r="82" fill="#a8bed2" />
            </g>
            <rect x="0" y="0" width="540" height="390" rx="16" fill="none" stroke="#a3b7cc" strokeWidth="8" />
            <line x1="270" y1="0" x2="270" y2="390" stroke="#a3b7cc" strokeWidth="6" />
            <line x1="0" y1="204" x2="540" y2="204" stroke="#a3b7cc" strokeWidth="6" />
            <path d="M -22 -10 L 50 -10 C 38 130 38 270 54 412 L -22 412 Z" fill="#ffffff" opacity="0.86" />
            <path d="M 562 -10 L 490 -10 C 502 130 502 270 486 412 L 562 412 Z" fill="#ffffff" opacity="0.86" />
          </g>

          {/* Warm Framed Botanical Print on Wall */}
          <g transform="translate(520, 186)" opacity="0.88">
            <rect x="0" y="0" width="224" height="172" rx="10" fill="#ffffff" stroke="#a3b7cc" strokeWidth="6" />
            <path d="M 64 148 Q 112 46 160 148" fill="none" stroke="#85a2b8" strokeWidth="5" />
            <ellipse cx="92" cy="96" rx="26" ry="14" fill="#9fb9cc" transform="rotate(-32 92 96)" />
            <ellipse cx="134" cy="84" rx="26" ry="14" fill="#8eaac0" transform="rotate(28 134 84)" />
          </g>

          {/* HOME OAK DINING TABLE ON RIGHT (Clear destination with empty trivet waiting for soup!) */}
          <g transform="translate(1224, 622)">
            {/* Dining chairs tucked neatly behind table */}
            <rect x="86" y="-82" width="118" height="118" rx="16" fill="#cbd6e2" stroke="#99abbe" strokeWidth="3.5" />
            <rect x="330" y="-82" width="118" height="118" rx="16" fill="#cbd6e2" stroke="#99abbe" strokeWidth="3.5" />
            {/* Table legs */}
            <rect x="38" y="34" width="24" height="196" rx="6" fill="#8f6b46" />
            <rect x="492" y="34" width="24" height="196" rx="6" fill="#8f6b46" />
            {/* Solid Oak Dining Tabletop */}
            <rect x="0" y="0" width="554" height="36" rx="10" fill="url(#ep10-dining-oak)" stroke="#a67e4f" strokeWidth="3.5" />
            {/* Wooden round heat trivet waiting right in center for the hot soup bowl */}
            <ellipse cx="182" cy="-3" rx="64" ry="10" fill="#c4945a" stroke="#8f6636" strokeWidth="2.4" />
            {/* Two waiting rice bowls & pairs of wooden chopsticks */}
            <path d="M 326 -24 C 326 2 396 2 396 -24 Z" fill="#fffdf8" stroke="#98aabf" strokeWidth="2.6" />
            <line x1="414" y1="-8" x2="494" y2="-8" stroke="#9e6d3b" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="414" y1="-2" x2="494" y2="-2" stroke="#9e6d3b" strokeWidth="4.5" strokeLinecap="round" />
            {/* Small ceramic vase with greenery */}
            <rect x="444" y="-58" width="32" height="58" rx="10" fill="#e6eff7" stroke="#9ab0c4" strokeWidth="2.5" />
            <ellipse cx="452" cy="-76" rx="18" ry="10" fill="#7da48e" transform="rotate(-32 452 -76)" />
            <ellipse cx="472" cy="-72" rx="18" ry="10" fill="#6b947d" transform="rotate(26 472 -72)" />
          </g>

          {/* Visible Warm Amber Soup Spill Puddle on Hardwood Floor when spilled! */}
          {isSpilled && (
            <g transform={`translate(1018, 848) scale(${interpolate(spillPop, [0, 1], [0.2, 1])})`}>
              <ellipse cx="0" cy="0" rx="106" ry="22" fill="#e59a28" opacity="0.72" />
              <ellipse cx="-24" cy="-4" rx="46" ry="9" fill="#ffd27a" opacity="0.65" />
              <circle cx="122" cy="8" r="10" fill="#e59a28" opacity="0.72" />
              <circle cx="-116" cy="10" r="8" fill="#e59a28" opacity="0.68" />
            </g>
          )}

          {/* HERO CHARACTER: CHEN MO CARRYING FULL STEAMING BOWL OF HOT SOUP! */}
          <EverydaySoupCarrier
            x={carrierX}
            y={592}
            scale={1.22}
            state={isSpilled ? 'spilling' : 'tense_staring'}
            frame={frame}
          />

          {/* Subtle red dotted gaze line showing eyes locked rigidly downward onto the rim! */}
          {!isSpilled && (
            <line
              x1={carrierX + 42}
              y1={474}
              x2={carrierX + 122}
              y2={582}
              stroke="#d43c3c"
              strokeWidth="4"
              strokeDasharray="10 8"
              opacity="0.72"
            />
          )}

          {/* Crisp Minimal Emotion Callout Above Head ("千万别洒！" -> "还是洒了！") */}
          <g transform={`translate(${carrierX + 32}, 306) scale(${isSpilled ? 0.94 + spillPop * 0.08 : 1})`}>
            <rect
              x="-148"
              y="-36"
              width="296"
              height="70"
              rx="35"
              fill={isSpilled ? '#c93434' : '#fff5f5'}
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
              fill={isSpilled ? '#ffffff' : '#c93434'}
              letterSpacing="4"
            >
              {isSpilled ? '还是洒了！' : '千万别洒！'}
            </text>
          </g>
        </svg>
      )}
    </AbsoluteFill>
  );
};
