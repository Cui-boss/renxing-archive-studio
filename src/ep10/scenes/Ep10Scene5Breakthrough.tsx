import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  DaylightBeams,
  EverydaySoupCarrier,
  FloatingDustMotes,
} from '../components/WhiteBearStoryPrimitives';

/**
 * Scene 5 (34.93s - 45.57s, global f1048..f1367, local f0..f319):
 * TWO PURE STORY-FIRST BREAKTHROUGHS SHOWING THE TRUTH DIRECTLY INSIDE EVERYDAY LIFE!
 * Mode A — Crisp 66px bright-mode bottom subtitles across both beats!
 *
 *  - Scene 5A (local f0..f183, 34.93s - 41.03s):
 *      STORY BREAKTHROUGH 1 — SUNLIT HOME DINING ROOM CARRYING HOT SOUP STEADILY!
 *      • Warm honey sunlight floods the SAME home dining room!
 *      • Instead of staring rigidly at the bowl rim chanting "don't spill", Chen Mo lifts his eyes
 *        calmly FORWARD toward the dining table (clean golden sightline arrow -> "看向前方 ✓"),
 *        walks smoothly, and sets the brimming soup bowl onto the wooden trivet at 38.15s (local f96)
 *        with ZERO drops spilled!
 *
 *  - Scene 5B (local f184..f319, 41.07s - 45.57s): EXACT 41.05s BREAKTHROUGH ACCENT!
 *      STORY BREAKTHROUGH 2 — GOLDEN REWIND BACK TO THE SAME BEDROOM!
 *      • Instead of staring at 04:10 forcing sleep, Chen Mo clicks on the WARM HONEY BEDSIDE LAMP,
 *        leans comfortably against plush pillows reading a paperback book -> eyelids naturally droop
 *        into peaceful sleep!
 */
export const Ep10Scene5Breakthrough: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isBedroomRewind = frame >= 184;

  // --- Phase 5A Home Dining Room Calm Soup Delivery (local f0..f183) ---
  const enter5A = spring({ frame, fps, config: { damping: 15, stiffness: 145 } });
  const isBowlPlaced = frame >= 96; // Exact 38.15s calm ceramic bowl set-down Foley!
  const carrierX = interpolate(frame, [0, 96], [520, 1140], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const setPop = spring({
    frame: Math.max(0, frame - 96),
    fps,
    config: { damping: 14, stiffness: 170 },
  });
  const steamSway = Math.sin(frame * 0.14) * 5;

  // --- Phase 5B Golden Rewind Bedroom (local f184..f319 -> fB 0..135) ---
  const fB = Math.max(0, frame - 184);
  const rewindSweep = interpolate(fB, [0, 22], [-300, 2220], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const lampOn = interpolate(fB, [14, 28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sleepyCalm = fB >= 72;

  return (
    <AbsoluteFill
      style={{
        background: !isBedroomRewind
          ? 'linear-gradient(180deg, #fff9ec 0%, #f9eed8 56%, #efe0be 100%)'
          : 'linear-gradient(180deg, #f8edd9 0%, #f4e2c2 58%, #e8cfa4 100%)',
        overflow: 'hidden',
      }}
    >
      <DaylightBeams mode="warm" opacity={!isBedroomRewind ? 0.48 : 0.34} />
      <FloatingDustMotes frame={frame} warm count={16} />

      {/* ===================================================================
          SCENE 5A: SUNLIT HOME DINING ROOM — LOOKING AHEAD -> STEADY DELIVERY!
         =================================================================== */}
      {!isBedroomRewind && (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0, opacity: enter5A }}
        >
          <defs>
            <linearGradient id="ep10-sun-home-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff7e2" />
              <stop offset="100%" stopColor="#fcead0" />
            </linearGradient>
            <linearGradient id="ep10-sun-dining-oak" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#efd8b2" />
              <stop offset="100%" stopColor="#d8b27e" />
            </linearGradient>
          </defs>

          {/* Warm Sunlit Home Wall Wainscoting & Hardwood Floor (Continuity with Scene 2B!) */}
          <rect x="0" y="596" width="1920" height="170" fill="#f2e4ca" />
          <line x1="0" y1="596" x2="1920" y2="596" stroke="#d8be92" strokeWidth="4" />
          <rect x="0" y="766" width="1920" height="314" fill="#e8d4b2" />
          <line x1="0" y1="766" x2="1920" y2="766" stroke="#c8a878" strokeWidth="4" />

          {/* Kitchen Archway on Far Left */}
          <g transform="translate(86, 152)">
            <path d="M 0 614 L 0 96 A 140 96 0 0 1 280 96 L 280 614 Z" fill="#f7eedc" stroke="#d4b484" strokeWidth="8" />
            <line x1="140" y1="22" x2="140" y2="132" stroke="#b29268" strokeWidth="4" />
            <path d="M 100 132 Q 140 104 180 132 Z" fill="#d99a44" />
            <rect x="16" y="458" width="248" height="156" fill="#ebd8b8" />
            <rect x="16" y="446" width="248" height="18" rx="4" fill="#d2b486" />
          </g>

          {/* Warm Golden Sunlit Window (Cleanly Clipped Treetops!) */}
          <defs>
            <clipPath id="ep10-s5a-win-clip">
              <rect x="0" y="0" width="540" height="390" rx="14" />
            </clipPath>
          </defs>
          <g transform="translate(888, 120)">
            <g clipPath="url(#ep10-s5a-win-clip)">
              <rect x="0" y="0" width="540" height="390" fill="url(#ep10-sun-home-sky)" />
              <circle cx="114" cy="348" r="78" fill="#a2c48c" />
              <circle cx="246" cy="328" r="96" fill="#8fb678" />
              <circle cx="406" cy="344" r="82" fill="#a2c48c" />
              <circle cx="426" cy="96" r="40" fill="#ffe188" opacity="0.88" />
            </g>
            <rect x="0" y="0" width="540" height="390" rx="16" fill="none" stroke="#d6b27e" strokeWidth="8" />
            <line x1="270" y1="0" x2="270" y2="390" stroke="#d6b27e" strokeWidth="6" />
            <line x1="0" y1="204" x2="540" y2="204" stroke="#d6b27e" strokeWidth="6" />
            <path d="M -22 -10 L 50 -10 C 38 130 38 270 54 412 L -22 412 Z" fill="#fffdf8" opacity="0.90" />
            <path d="M 562 -10 L 490 -10 C 502 130 502 270 486 412 L 562 412 Z" fill="#fffdf8" opacity="0.90" />
          </g>

          {/* Warm Framed Botanical Print */}
          <g transform="translate(520, 186)" opacity="0.90">
            <rect x="0" y="0" width="224" height="172" rx="10" fill="#fffdf8" stroke="#d2ae7a" strokeWidth="6" />
            <path d="M 64 148 Q 112 46 160 148" fill="none" stroke="#7aa26c" strokeWidth="5" />
            <ellipse cx="92" cy="96" rx="26" ry="14" fill="#92ba82" transform="rotate(-32 92 96)" />
            <ellipse cx="134" cy="84" rx="26" ry="14" fill="#7ca86e" transform="rotate(28 134 84)" />
          </g>

          {/* HOME OAK DINING TABLE ON RIGHT */}
          <g transform="translate(1224, 622)">
            <rect x="86" y="-82" width="118" height="118" rx="16" fill="#eedbc0" stroke="#c8a472" strokeWidth="3.5" />
            <rect x="330" y="-82" width="118" height="118" rx="16" fill="#eedbc0" stroke="#c8a472" strokeWidth="3.5" />
            <rect x="38" y="34" width="24" height="196" rx="6" fill="#9a7246" />
            <rect x="492" y="34" width="24" height="196" rx="6" fill="#9a7246" />
            <rect x="0" y="0" width="554" height="36" rx="10" fill="url(#ep10-sun-dining-oak)" stroke="#b68a54" strokeWidth="3.5" />
            {/* Wooden trivet */}
            <ellipse cx="182" cy="-3" rx="64" ry="10" fill="#c89452" stroke="#926632" strokeWidth="2.4" />
            {/* Two rice bowls & chopsticks */}
            <path d="M 326 -24 C 326 2 396 2 396 -24 Z" fill="#fffdf8" stroke="#c4a478" strokeWidth="2.6" />
            <line x1="414" y1="-8" x2="494" y2="-8" stroke="#9e6d3b" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="414" y1="-2" x2="494" y2="-2" stroke="#9e6d3b" strokeWidth="4.5" strokeLinecap="round" />
            <rect x="444" y="-58" width="32" height="58" rx="10" fill="#fffaf0" stroke="#c8a676" strokeWidth="2.5" />
            <ellipse cx="452" cy="-76" rx="18" ry="10" fill="#7aa86c" transform="rotate(-32 452 -76)" />
            <ellipse cx="472" cy="-72" rx="18" ry="10" fill="#68985c" transform="rotate(26 472 -72)" />

            {/* HERO BOWL PLACED SMOOTHLY ONTO TRIVET WITH ZERO SPILL! */}
            {isBowlPlaced && (
              <g transform={`translate(182, -48) scale(${0.92 + setPop * 0.16})`}>
                {/* Radiant golden checkmark glow ring */}
                <circle cx="0" cy="4" r={66 + setPop * 18} fill="none" stroke="#e49a24" strokeWidth="3.5" opacity={(1 - setPop * 0.65) * 0.7} />
                <g stroke="#e7a646" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.72">
                  <path d={`M -18 -22 Q ${-24 + steamSway} -42 -16 -62`} />
                  <path d={`M 2 -26 Q ${10 - steamSway} -48 2 -70`} />
                  <path d={`M 20 -20 Q ${26 + steamSway * 0.8} -40 18 -58`} />
                </g>
                <path d="M -52 -6 C -52 30 -32 42 0 42 C 32 42 52 30 52 -6 Z" fill="#fffdf8" stroke="#b6986c" strokeWidth="3.2" />
                <path d="M -48 4 Q 0 12 48 4" fill="none" stroke="#d49642" strokeWidth="3" opacity="0.72" />
                <rect x="-24" y="40" width="48" height="8" rx="4" fill="#f7eedc" stroke="#b6986c" strokeWidth="2.2" />
                <ellipse cx="0" cy="-6" rx="50" ry="12" fill="#f2ad3a" stroke="#d48418" strokeWidth="2.4" />
                <ellipse cx="-14" cy="-7" rx="6" ry="2.6" fill="#6aa058" />
                <ellipse cx="14" cy="-4" rx="5.5" ry="2.4" fill="#6aa058" />
                <ellipse cx="2" cy="-9" rx="7" ry="3" fill="#fff4c4" opacity="0.85" />
              </g>
            )}
          </g>

          {/* CHEN MO WALKING CALMLY LOOKING FORWARD -> SETS BOWL DOWN STEADILY! */}
          <EverydaySoupCarrier
            x={carrierX}
            y={592}
            scale={1.22}
            state="calm_looking_ahead"
            frame={frame}
            holdingBowl={!isBowlPlaced}
          />

          {/* Soft Golden Forward Sightline Arrow Showing Focus Shifted Ahead to the Dining Table! */}
          {!isBowlPlaced && (
            <g>
              <line
                x1={carrierX + 58}
                y1={454}
                x2={1360}
                y2={582}
                stroke="#de8a18"
                strokeWidth="4.5"
                strokeDasharray="14 10"
                opacity="0.78"
              />
              <circle cx="1396" cy="596" r="14" fill="#f4b23c" opacity="0.45" />
              <circle cx="1396" cy="596" r="7" fill="#de8a18" />
            </g>
          )}

          {/* Crisp Golden Positive Focus Callout Above Head */}
          <g transform={`translate(${Math.min(1060, carrierX + 36)}, 306)`}>
            <rect
              x="-168"
              y="-36"
              width="336"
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
              fontSize="35"
              fill="#a8560c"
              letterSpacing="3"
            >
              {isBowlPlaced ? '稳稳端住 ✓' : '看向前方餐桌 ✓'}
            </text>
          </g>
        </svg>
      )}

      {/* ===================================================================
          SCENE 5B: EXACT 41.05s GOLDEN REWIND BEDROOM — WARM LAMP & BOOK!
         =================================================================== */}
      {isBedroomRewind && (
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

          <rect x="0" y="648" width="1920" height="432" fill="#e6cfa9" />
          <line x1="0" y1="648" x2="1920" y2="648" stroke="#c8aa7c" strokeWidth="4" />
          <rect x="0" y="796" width="1920" height="284" fill="#dbbe92" />

          {/* Same Architectural Moonlit Window on Left (Matching Scene 2A Room Continuity!) */}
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

          <g transform="translate(756, 174)" opacity="0.75">
            <rect x="0" y="0" width="218" height="156" rx="10" fill="#fffaf0" stroke="#c8a472" strokeWidth="6" />
            <path d="M 16 138 Q 74 74 134 110 Q 176 82 202 138 Z" fill="#e6cfa4" />
            <circle cx="158" cy="52" r="18" fill="#f7dca2" />
          </g>

          {/* Seamless Silky Radiant Honey Bedside Lamp Glow */}
          <circle cx="1524" cy="480" r="980" fill="url(#ep10-warm-lamp-cone)" />

          {/* SAME BED — COZY, WARM, CHEN MO PROPPED UP PEACEFULLY READING A PAPERBACK BOOK! */}
          <g transform="translate(454, 496)">
            <ellipse cx="470" cy="348" rx="480" ry="26" fill="rgba(96, 68, 36, 0.16)" />
            <rect x="780" y="-22" width="136" height="260" rx="14" fill="url(#ep10-warm-wood)" stroke="#68482c" strokeWidth="3.5" />
            <rect x="20" y="218" width="896" height="96" rx="14" fill="url(#ep10-warm-wood)" stroke="#68482c" strokeWidth="3.5" />
            <rect x="44" y="308" width="26" height="40" rx="6" fill="#735032" />
            <rect x="862" y="308" width="26" height="40" rx="6" fill="#735032" />
            <rect x="34" y="168" width="844" height="62" rx="14" fill="#fffaf0" stroke="#d4bc98" strokeWidth="3" />
            <rect x="716" y="42" width="76" height="142" rx="28" fill="#fffdf8" stroke="#d4be9e" strokeWidth="3" transform="rotate(-10 754 112)" />

            <g transform="translate(658, 72)">
              <path d="M -34 114 C -24 38 14 14 58 22 C 88 28 104 68 96 116 Z" fill="#8daac6" stroke="#587492" strokeWidth="3" />
              <rect x="22" y="-12" width="22" height="28" rx="8" fill="#ecc09e" />
              <g transform={`translate(28, -44) rotate(${sleepyCalm ? -6 : -14})`}>
                <circle cx="0" cy="0" r="46" fill="#f9d7bc" stroke="#cca07e" strokeWidth="2.5" />
                <path
                  d="M -42 -12 C -42 -42 -14 -54 16 -50 C 44 -46 50 -20 44 10 C 34 -10 18 -20 -4 -20 C -22 -20 -34 -18 -42 -12 Z"
                  fill="#2c231e"
                />
                {!sleepyCalm ? (
                  <g>
                    <path d="M -26 -4 Q -18 -8 -10 -4" fill="none" stroke="#2d221c" strokeWidth="2.8" strokeLinecap="round" />
                    <circle cx="-18" cy="4" r="3.8" fill="#231c18" />
                    <path d="M -24 20 Q -15 26 -6 20" fill="none" stroke="#8c503e" strokeWidth="2.6" strokeLinecap="round" />
                  </g>
                ) : (
                  <g>
                    <path d="M -28 2 Q -18 9 -8 2" fill="none" stroke="#2d221c" strokeWidth="3.2" strokeLinecap="round" />
                    <path d="M -24 20 Q -15 27 -6 20" fill="none" stroke="#8c503e" strokeWidth="2.8" strokeLinecap="round" />
                  </g>
                )}
              </g>

              <path d="M 18 46 C -16 66 -54 78 -88 74 L -84 96 C -42 104 4 92 38 72 Z" fill="#8daac6" stroke="#587492" strokeWidth="2.6" />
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

            <path d="M 48 188 C 130 144 330 132 518 144 C 594 148 660 156 712 164 L 708 252 L 42 252 Z" fill="#fff7e8" stroke="#d6ba90" strokeWidth="3.5" />
            <path d="M 164 182 Q 320 202 520 178" fill="none" stroke="#e4cda8" strokeWidth="3.2" strokeLinecap="round" />
          </g>

          {/* NIGHTSTAND WITH LIT HONEY LAMP */}
          <g transform="translate(1524, 536)">
            <ellipse cx="0" cy="308" rx="146" ry="18" fill="rgba(96, 68, 36, 0.16)" />
            <rect x="-128" y="64" width="256" height="226" rx="14" fill="url(#ep10-warm-wood)" stroke="#68482c" strokeWidth="3.5" />
            <rect x="-106" y="88" width="212" height="78" rx="8" fill="#c29468" stroke="#7d5938" strokeWidth="2.4" />
            <rect x="-106" y="182" width="212" height="84" rx="8" fill="#c29468" stroke="#7d5938" strokeWidth="2.4" />
            <rect x="-24" y="-8" width="48" height="72" rx="12" fill="#e6cfa8" stroke="#ad8654" strokeWidth="2.6" />
            <path d="M -60 -8 L 60 -8 L 42 -106 L -42 -106 Z" fill={lampOn > 0.2 ? '#fff4c6' : '#f2eadc'} stroke="#d4963a" strokeWidth="3.5" />
            <rect x="-102" y="24" width="38" height="40" rx="7" fill="#e29842" stroke="#9e5e18" strokeWidth="2.2" />
          </g>

          {fB < 24 && (
            <rect x={rewindSweep} y="0" width="260" height="1080" fill="rgba(255, 224, 140, 0.44)" transform="skewX(-14)" />
          )}
        </svg>
      )}
    </AbsoluteFill>
  );
};
