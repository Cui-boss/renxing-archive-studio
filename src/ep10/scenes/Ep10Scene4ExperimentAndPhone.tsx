import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BrassDeskBellProp,
  DaylightBeams,
  FloatingDustMotes,
} from '../components/WhiteBearStoryPrimitives';

/**
 * Scene 4 (24.87s - 36.20s, global f746..f1086, local f0..f340):
 *  - Scene 4A (local f0..f163, 24.87s - 30.30s): EXACT 24.85s ACCENT! (Mode B — 100% hidden bottom sub!)
 *      CLEARLY EXPLAINS WHAT "WHITE BEAR EFFECT" IS — 1987 Daniel Wegner Brass Desk-Bell Experiment!
 *      • Vintage reel-to-reel tape recorder + sculpted brass service bell on walnut lab desk!
 *      • Bell plunger visibly presses & rings in 1:1 sync with the exact brass bell audio hits:
 *          Phase 1 (Suppression 5 min): rings at local f33, f53, f72 (average >1 ring/min — can't stop!)
 *          Phase 2 (Post-suppression Rebound): rapid burst at f96, f106, f116, f125!
 *      • Zero fabricated numbers: strictly faithful to Wegner et al. (1987) JPSP findings!
 *
 *  - Scene 4B (local f164..f340, 30.33s - 36.20s): EXACT 32.95s ACCENT! (Mode A — 66px bottom sub!)
 *      RELATABLE EVERYDAY RELATIONSHIP STORY — Afternoon Cafe Desk Trying to Forget Someone!
 *      • High-detail oak desk with warm latte art mug, open journal, trailing green pothos plant.
 *      • Chen Mo firmly places his smartphone FACE-DOWN ("不看了"), hesitates, then hand creeps right
 *        back to flip it over and light up the empty chat screen! (ZERO cartoon bears!)
 */
export const Ep10Scene4ExperimentAndPhone: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isPhoneStory = frame >= 145;

  // --- Scene 4A Brass Desk Bell Ring Pulses (exact sync to audio hits at 24.85s..27.25s!) ---
  // Scene 4 starts at global f710 (23.67s); 24.85s = f746 = local f36!
  const ringFrames = [36, 57, 87, 97, 108];
  let bellPulse = 0;
  let totalRings = 0;
  for (const rf of ringFrames) {
    if (frame >= rf) totalRings++;
    const dt = frame - rf;
    if (dt >= 0 && dt < 16) {
      bellPulse = Math.max(bellPulse, Math.exp(-dt * 0.24));
    }
  }
  const isReboundPhase = frame >= 82;
  const stageEnter = spring({ frame, fps, config: { damping: 15, stiffness: 150 } });
  const cardLeftIn = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 14, stiffness: 150 } });
  const cardRightIn = spring({ frame: Math.max(0, frame - 78), fps, config: { damping: 14, stiffness: 165 } });

  // --- Scene 4B Afternoon Desk Phone-Flip Story (local f145..f337 -> fB 0..192) ---
  // Exact 32.95s accent = global f989 = local f279 => fB = 134!
  const fB = Math.max(0, frame - 145);
  const deskEnter = spring({ frame: fB, fps, config: { damping: 16, stiffness: 135 } });
  // Timeline of hand & phone:
  //   fB 0..38: slams phone face-down firmly on desk
  //   fB 38..92: hand pulls back away from phone, tries to focus on notebook
  //   fB 92..132: hand uncontrollably inches back toward phone
  //   fB 132..192: flips phone face-up right on 32.95s accent, screen glows showing silent chat!
  const isPhoneFlippedUp = fB >= 132;
  const handOffsetX =
    fB < 36
      ? interpolate(fB, [0, 30], [140, 0], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) })
      : fB < 92
      ? interpolate(fB, [42, 86], [0, 170], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) })
      : fB < 132
      ? interpolate(fB, [92, 128], [170, 6], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) })
      : interpolate(fB, [132, 156], [6, 95], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });

  const phoneFlipScale =
    fB >= 125 && fB <= 139
      ? Math.abs(Math.cos(((fB - 125) / 14) * Math.PI))
      : 1;
  const screenGlow = isPhoneFlippedUp
    ? interpolate(fB, [134, 152], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : 0;

  return (
    <AbsoluteFill
      style={{
        background: !isPhoneStory
          ? 'radial-gradient(ellipse 90% 82% at 50% 42%, #fffcf5 0%, #f5ebd7 64%, #e9d9b8 100%)'
          : 'linear-gradient(180deg, #f8f0df 0%, #f2e5cd 55%, #e4d2b4 100%)',
        overflow: 'hidden',
      }}
    >
      <DaylightBeams mode={!isPhoneStory ? 'warm' : 'cool'} opacity={0.36} />
      <FloatingDustMotes frame={frame} warm={!isPhoneStory} count={14} />

      {/* ===================================================================
          SCENE 4A: 1987 WEGNER BRASS DESK-BELL EXPERIMENT (f0..f163)
          EXPLAINS CLEARLY WHAT "WHITE BEAR EFFECT" MEANS! (Mode B)
         =================================================================== */}
      {!isPhoneStory && (
        <AbsoluteFill style={{ opacity: stageEnter }}>
          {/* Clean Top Editorial Header */}
          <div
            style={{
              position: 'absolute',
              top: 74,
              left: 0,
              right: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <div
              style={{
                padding: '7px 28px',
                borderRadius: 999,
                background: 'rgba(186, 118, 28, 0.14)',
                border: '1.5px solid rgba(186, 118, 28, 0.44)',
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: 28,
                letterSpacing: '0.16em',
                color: '#9e5810',
              }}
            >
              1987 · 丹尼尔·韦格纳经典实验（“白熊效应”名字的由来）
            </div>

            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 900,
                fontSize: 48,
                letterSpacing: '0.06em',
                color: '#241b13',
              }}
            >
              要求受试者 5 分钟内
              <span style={{ color: '#c82e2e' }}>「绝不要想白熊」</span>，每想到一次就按桌铃
            </div>
          </div>

          {/* CENTER REALISTIC LAB TABLE + REEL-TO-REEL RECORDER + RINGING BRASS BELL! */}
          <svg
            width="1920"
            height="1080"
            viewBox="0 0 1920 1080"
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
          >
            {/* Walnut Lab Desk Surface in Center */}
            <rect x="650" y="618" width="620" height="24" rx="10" fill="#8b6240" stroke="#5b3d24" strokeWidth="3" />
            <rect x="688" y="642" width="544" height="16" rx="4" fill="#6d4a2e" opacity="0.65" />

            {/* Vintage Reel-to-Reel Tape Recorder on left side of lab table (reels spin!) */}
            <g transform="translate(766, 540)">
              <rect x="-78" y="-56" width="156" height="132" rx="12" fill="#46525e" stroke="#28313a" strokeWidth="3" />
              <rect x="-66" y="-44" width="132" height="78" rx="8" fill="#d9e0e7" />
              {/* Left spinning tape reel */}
              <g transform={`translate(-32, -5) rotate(${frame * 5})`}>
                <circle cx="0" cy="0" r="24" fill="#2b333c" stroke="#808e9c" strokeWidth="2.5" />
                <line x1="-18" y1="0" x2="18" y2="0" stroke="#e4eaf0" strokeWidth="3" />
                <line x1="0" y1="-18" x2="0" y2="18" stroke="#e4eaf0" strokeWidth="3" />
                <circle cx="0" cy="0" r="6" fill="#d99a3a" />
              </g>
              {/* Right spinning tape reel */}
              <g transform={`translate(32, -5) rotate(${frame * 5})`}>
                <circle cx="0" cy="0" r="24" fill="#2b333c" stroke="#808e9c" strokeWidth="2.5" />
                <line x1="-18" y1="0" x2="18" y2="0" stroke="#e4eaf0" strokeWidth="3" />
                <line x1="0" y1="-18" x2="0" y2="18" stroke="#e4eaf0" strokeWidth="3" />
                <circle cx="0" cy="0" r="6" fill="#d99a3a" />
              </g>
              {/* Glowing red REC indicator */}
              <circle cx="-48" cy="54" r="6" fill="#e03a3a" opacity={0.5 + 0.5 * Math.sin(frame * 0.28)} />
              <rect x="-24" y="48" width="84" height="12" rx="4" fill="#2a323b" />
            </g>

            {/* HERO RINGING BRASS SERVICE DESK BELL! */}
            <BrassDeskBellProp
              x={1068}
              y={576}
              scale={1.18}
              ringIntensity={bellPulse}
              waveColor={isReboundPhase ? '#c92c2c' : '#d6781c'}
              label="叮！"
            />

            {/* Ring Counter Badge directly beneath lab desk (generous 440px width!) */}
            <g transform="translate(960, 712)">
              <rect
                x="-220"
                y="-32"
                width="440"
                height="64"
                rx="32"
                fill={isReboundPhase ? '#c92e2e' : '#fffdf8'}
                stroke={isReboundPhase ? '#9e1e1e' : '#d68a2b'}
                strokeWidth="3.2"
              />
              <text
                x="0"
                y="11"
                textAnchor="middle"
                fontFamily="var(--font-sans)"
                fontWeight="800"
                fontSize="30"
                fill={isReboundPhase ? '#ffffff' : '#965610'}
                letterSpacing="3"
              >
                {isReboundPhase ? `解禁反弹 · 连响 ${totalRings} 次!` : `压抑中已响 ${totalRings} 次`}
              </text>
            </g>
          </svg>

          {/* LEFT RESULT CARD: Phase 1 — Forced Suppression Fails */}
          <div
            style={{
              position: 'absolute',
              left: 96,
              top: 294,
              width: 500,
              padding: '34px 36px',
              borderRadius: 28,
              background: '#f5f9fd',
              border: '3px solid #6b8eb3',
              boxShadow: '0 18px 46px rgba(58, 86, 118, 0.14)',
              opacity: cardLeftIn,
              transform: `translateY(${(1 - cardLeftIn) * 24}px)`,
            }}
          >
            <div
              style={{
                display: 'inline-block',
                padding: '6px 20px',
                borderRadius: 999,
                background: '#4f79a6',
                fontFamily: 'var(--font-sans)',
                fontWeight: 800,
                fontSize: 26,
                letterSpacing: '0.12em',
                color: '#ffffff',
                marginBottom: 18,
              }}
            >
              阶段一 · 强行禁止组
            </div>

            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 900,
                fontSize: 52,
                color: '#253b54',
                lineHeight: 1.24,
                marginBottom: 16,
              }}
            >
              平均每分钟
              <br />
              仍响<span style={{ color: '#c83434' }}>超 1 次</span>
            </div>

            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 600,
                fontSize: 28,
                lineHeight: 1.5,
                color: '#485d74',
              }}
            >
              越努力命令自己不许想，桌铃反而根本停不下来。
            </div>
          </div>

          {/* RIGHT RESULT CARD: Phase 2 — Dramatic Rebound Effect! */}
          <div
            style={{
              position: 'absolute',
              right: 96,
              top: 294,
              width: 500,
              padding: '34px 36px',
              borderRadius: 28,
              background: '#fff6f6',
              border: '3.5px solid #d43e3e',
              boxShadow: '0 22px 54px rgba(196, 52, 52, 0.18)',
              opacity: cardRightIn,
              transform: `translateY(${(1 - cardRightIn) * 24}px)`,
            }}
          >
            <div
              style={{
                display: 'inline-block',
                padding: '6px 20px',
                borderRadius: 999,
                background: '#cc3232',
                fontFamily: 'var(--font-sans)',
                fontWeight: 800,
                fontSize: 26,
                letterSpacing: '0.12em',
                color: '#ffffff',
                marginBottom: 18,
              }}
            >
              阶段二 · 解禁后剧烈反弹
            </div>

            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 900,
                fontSize: 52,
                color: '#a81e1e',
                lineHeight: 1.24,
                marginBottom: 16,
              }}
            >
              频率暴涨
              <br />
              远超未禁止组
            </div>

            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 600,
                fontSize: 28,
                lineHeight: 1.5,
                color: '#6e3a3a',
              }}
            >
              压抑期一结束，立刻触发猛烈的「反弹效应」。
            </div>
          </div>

          {/* BOTTOM CONCLUSION BANNER: Clearly defines "White Bear Effect" */}
          <div
            style={{
              position: 'absolute',
              bottom: 84,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                padding: '18px 54px',
                borderRadius: 22,
                background: '#241c15',
                boxShadow: '0 16px 42px rgba(42, 30, 18, 0.22)',
                fontFamily: 'var(--font-serif)',
                fontWeight: 900,
                fontSize: 44,
                letterSpacing: '0.08em',
                color: '#fff8ec',
              }}
            >
              这就是「白熊效应」：刻意压抑念头，反而引发
              <span style={{ color: '#ffb55c' }}>更猛烈的反扑</span>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ===================================================================
          SCENE 4B: AFTERNOON CAFE DESK — TRYING TO FORGET SOMEONE (f164..f340)
          ULTRA-DETAILED OVERHEAD/ANGLED TABLETOP STORY (Mode A — 66px sub!)
         =================================================================== */}
      {isPhoneStory && (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0, opacity: deskEnter }}
        >
          <defs>
            <linearGradient id="ep10-cafe-wood" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ecd8ba" />
              <stop offset="50%" stopColor="#dfc49d" />
              <stop offset="100%" stopColor="#cca87b" />
            </linearGradient>
            <radialGradient id="ep10-screen-light" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#eef6ff" stopOpacity={0.62 * screenGlow} />
              <stop offset="100%" stopColor="#a8c9f0" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Rich Sunlit Oak Tabletop (Full Immersive Framing) */}
          <rect x="0" y="0" width="1920" height="1080" fill="url(#ep10-cafe-wood)" />
          {/* Subtle natural wood grain plank seams */}
          {[220, 440, 660, 880].map((wy, i) => (
            <line key={i} x1="0" y1={wy} x2="1920" y2={wy} stroke="#c29c6e" strokeWidth="2.5" opacity="0.42" />
          ))}

          {/* Diagonal Afternoon Window Sunlight Cast Across Table */}
          <polygon
            points="0,0 780,0 1320,1080 260,1080"
            fill="#fff8e4"
            opacity="0.32"
          />
          <polygon
            points="920,0 1320,0 1820,1080 1440,1080"
            fill="#fff8e4"
            opacity="0.18"
          />

          {/* Top-Left Trailing Green Pothos Potted Plant */}
          <g transform="translate(186, 178)">
            <circle cx="0" cy="0" r="88" fill="#c7885a" stroke="#965e36" strokeWidth="4" />
            <circle cx="0" cy="0" r="70" fill="#6b4e38" />
            <ellipse cx="-42" cy="-24" rx="46" ry="26" fill="#6fa064" transform="rotate(-32 -42 -24)" />
            <ellipse cx="38" cy="-34" rx="48" ry="26" fill="#5e8f54" transform="rotate(28 38 -34)" />
            <ellipse cx="-24" cy="42" rx="50" ry="28" fill="#7cb070" transform="rotate(24 -24 42)" />
            <ellipse cx="52" cy="36" rx="44" ry="24" fill="#65965b" transform="rotate(-18 52 36)" />
            <ellipse cx="4" cy="-2" rx="34" ry="22" fill="#84ba78" />
          </g>

          {/* Left-Center Open Cream Notebook & Fountain Pen (Trying to stay busy) */}
          <g transform="translate(464, 514) rotate(-6)">
            <rect x="-240" y="-170" width="480" height="340" rx="16" fill="rgba(72, 52, 32, 0.16)" transform="translate(10, 14)" />
            <rect x="-240" y="-170" width="480" height="340" rx="14" fill="#fffdf8" stroke="#c8b08a" strokeWidth="3.5" />
            {/* Center book binding crease */}
            <line x1="0" y1="-170" x2="0" y2="170" stroke="#d8c6a8" strokeWidth="4" />
            {/* Ruled lines on left & right pages */}
            {[-110, -72, -34, 4, 42, 80, 118].map((ly, i) => (
              <g key={i}>
                <line x1="-206" y1={ly} x2="-28" y2={ly} stroke="#e6dccb" strokeWidth="2.5" />
                <line x1="28" y1={ly} x2="206" y2={ly} stroke="#e6dccb" strokeWidth="2.5" />
              </g>
            ))}
            {/* Half-written distracted pen strokes */}
            <path d="M 38 -116 Q 74 -120 128 -114" fill="none" stroke="#4c5a68" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 38 -78 Q 88 -82 110 -76" fill="none" stroke="#4c5a68" strokeWidth="3.5" strokeLinecap="round" />
            {/* Sleek dark brass pen resting diagonally */}
            <g transform="translate(148, 86) rotate(36)">
              <rect x="-92" y="-7" width="184" height="14" rx="7" fill="#323d4a" />
              <polygon points="92,-6 116,0 92,6" fill="#d8a246" />
              <rect x="-52" y="-9" width="10" height="18" rx="2" fill="#d8a246" />
            </g>
          </g>

          {/* Top-Right Warm Ceramic Latte Mug (Overhead realistic latte art!) */}
          <g transform="translate(1596, 250)">
            <ellipse cx="12" cy="14" rx="108" ry="104" fill="rgba(72, 52, 32, 0.16)" />
            {/* Saucer */}
            <circle cx="0" cy="0" r="106" fill="#fbf6ec" stroke="#d4c0a2" strokeWidth="3.5" />
            {/* Mug Handle */}
            <rect x="64" y="-16" width="52" height="32" rx="14" fill="#fbf6ec" stroke="#d4c0a2" strokeWidth="3.5" />
            {/* Mug rim & warm latte coffee */}
            <circle cx="0" cy="0" r="76" fill="#fffdf8" stroke="#cbb494" strokeWidth="4" />
            <circle cx="0" cy="0" r="64" fill="#b47944" />
            {/* Delicate milk foam heart latte art */}
            <path
              d="M 0 26 C -34 2 -32 -30 -8 -24 C -2 -22 0 -14 0 -14 C 0 -14 2 -22 8 -24 C 32 -30 34 2 0 26 Z"
              fill="#f8efe2"
              opacity="0.88"
            />
          </g>

          {/* HERO SMARTPHONE IN CENTER-RIGHT (Face-Down "不看了" -> Flipped Face-Up Empty Chat!) */}
          <g transform={`translate(1152, 480)`}>
            {/* Screen illumination glow when flipped open */}
            {isPhoneFlippedUp && <circle cx="0" cy="0" r="270" fill="url(#ep10-screen-light)" />}

            <g transform={`scale(${Math.max(0.08, phoneFlipScale)}, 1)`}>
              {/* Phone drop shadow */}
              <rect x="-132" y="-232" width="278" height="476" rx="42" fill="rgba(48, 34, 20, 0.24)" transform="translate(12, 16)" />
              {/* Phone anodized slate chassis */}
              <rect x="-138" y="-238" width="276" height="476" rx="42" fill="#2b3440" stroke="#181f28" strokeWidth="4" />

              {!isPhoneFlippedUp ? (
                /* PHONE BACK (Placed firmly face-down on table!) */
                <g>
                  <rect x="-126" y="-226" width="252" height="452" rx="34" fill="#3a4656" />
                  {/* Dual camera island */}
                  <rect x="-102" y="-204" width="96" height="96" rx="22" fill="#2c3542" stroke="#4c5b6e" strokeWidth="2.5" />
                  <circle cx="-74" cy="-176" r="18" fill="#181e26" stroke="#5c6c80" strokeWidth="3" />
                  <circle cx="-36" cy="-136" r="18" fill="#181e26" stroke="#5c6c80" strokeWidth="3" />
                  <circle cx="-36" cy="-176" r="7" fill="#f2e6c8" opacity="0.82" />
                  {/* Subtle center matte badge */}
                  <circle cx="0" cy="0" r="24" fill="#465568" opacity="0.55" />
                </g>
              ) : (
                /* PHONE FRONT SCREEN (Lit up — Empty Chat Window Showing Unanswered Longing!) */
                <g>
                  <rect x="-126" y="-226" width="252" height="452" rx="34" fill="#f7f9fc" />
                  {/* Top status bar & chat header */}
                  <rect x="-126" y="-226" width="252" height="70" rx="32" fill="#eef3f8" />
                  <rect x="-126" y="-182" width="252" height="26" fill="#eef3f8" />
                  <rect x="-42" y="-212" width="84" height="12" rx="6" fill="#222a34" />
                  {/* Generic silhouette avatar + "TA" */}
                  <circle cx="-80" cy="-174" r="16" fill="#b8c9dc" />
                  <text x="-48" y="-166" fontFamily="var(--font-sans)" fontWeight="800" fontSize="26" fill="#2c3846">
                    TA
                  </text>
                  <line x1="-126" y1="-156" x2="126" y2="-156" stroke="#dae3ee" strokeWidth="2" />

                  {/* Old greyed-out timestamp */}
                  <rect x="-56" y="-128" width="112" height="24" rx="12" fill="#e6edf5" />
                  <text x="0" y="-111" textAnchor="middle" fontFamily="var(--font-sans)" fontWeight="600" fontSize="15" fill="#7a8b9e">
                    三天前 · 已读
                  </text>

                  {/* Last sent message bubble on right (no reply beneath — instant universal heartbreak!) */}
                  <rect x="-44" y="-76" width="146" height="58" rx="16" fill="#cfe0f2" stroke="#a6c1dc" strokeWidth="2" />
                  <line x1="-22" y1="-54" x2="78" y2="-54" stroke="#5c7894" strokeWidth="5" strokeLinecap="round" />
                  <line x1="-22" y1="-34" x2="48" y2="-34" stroke="#7c96b0" strokeWidth="5" strokeLinecap="round" />

                  {/* Vast empty silence below + blinking cursor inside input bar */}
                  <rect x="-106" y="152" width="212" height="46" rx="23" fill="#ffffff" stroke="#c8d6e6" strokeWidth="2.5" />
                  <line
                    x1="-82"
                    y1="164"
                    x2="-82"
                    y2="186"
                    stroke="#325a84"
                    strokeWidth="3.5"
                    opacity={Math.sin(frame * 0.35) > 0 ? 1 : 0.15}
                  />
                </g>
              )}
            </g>

            {/* Clean minimal emotional stamp right above phone ("不看了!" -> silent pull) */}
            {!isPhoneFlippedUp && fB >= 14 && fB < 86 && (
              <g transform="translate(0, -286)">
                <rect x="-92" y="-28" width="184" height="54" rx="27" fill="#fff4f4" stroke="#d43f3f" strokeWidth="3" />
                <text x="0" y="10" textAnchor="middle" fontFamily="var(--font-serif)" fontWeight="900" fontSize="32" fill="#c82e2e" letterSpacing="4">
                  绝不看了！
                </text>
              </g>
            )}
          </g>

          {/* REALISTIC RIGHT HAND REACHING / PULLING BACK / INCHING BACK TO FLIP PHONE! */}
          <g transform={`translate(${1292 + handOffsetX}, 636)`}>
            {/* Soft contact shadow under hand & sleeve */}
            <path
              d="M 88 58 C 42 32 -24 16 -68 0 C -84 -6 -94 10 -80 22 C -52 38 -28 50 -48 58 C -68 64 -70 82 -50 86 C -14 92 24 102 76 142 L 352 322 L 424 208 Z"
              fill="rgba(56, 38, 22, 0.14)"
            />
            {/* Forearm tailored sleeve with crisp cuff seam & button */}
            <path
              d="M 118 42 L 420 198 L 348 312 L 56 144 Z"
              fill="#fcf8f0"
              stroke="#c4b49a"
              strokeWidth="3.5"
            />
            <line x1="112" y1="64" x2="72" y2="132" stroke="#d8cab4" strokeWidth="2.5" />
            <circle cx="110" cy="126" r="6" fill="#dfd2bc" stroke="#b8a68a" strokeWidth="1.8" />
            {/* Realistic hand with index, middle & curled thumb silhouette */}
            <path
              d="M 88 44 C 46 20 -22 2 -68 -14 C -84 -20 -94 -4 -80 8 C -52 24 -28 36 -48 44 C -68 50 -70 68 -50 72 C -14 78 24 88 76 128 Z"
              fill="#f6d2b6"
              stroke="#c89674"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* Subtle knuckle & finger fold creases */}
            <path d="M -32 28 C -10 38 14 48 36 62" fill="none" stroke="#d4a07e" strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />
            <path d="M -36 52 C -10 58 14 66 36 80" fill="none" stroke="#d4a07e" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
          </g>
        </svg>
      )}
    </AbsoluteFill>
  );
};
