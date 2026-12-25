import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  DaylightBeams,
  FloatingDustMotes,
  WhiteBearLawCrest,
} from '../components/WhiteBearStoryPrimitives';
import { EP10_DROP_FRAME, ep10BeatPulse } from '../timeline';

/**
 * Scene 3 (16.67s - 24.83s, global f500..f745, local f0..f245):
 *  - Phase 3A (local f0..f127, 16.67s - 20.90s): EXACT 16.65s DROP!
 *      Ultra-clear Bright Editorial Dual-System Brain Mechanism Diagram (Mode A — 66px bottom sub!).
 *      Shows crystal-clearly WHY forcing yourself "DON'T THINK" backfires:
 *        Top Input -> "指令：绝对不要想！"
 *        Left Module (Cool Blue) -> "执行系统 · 努力压抑"
 *        Right Module (Coral Radar) -> "后台监控 · 每秒核对"
 *        Every radar sweep sends a bright red feedback arc right back to RE-ACTIVATE the thought!
 *  - Phase 3B (local f128..f245, 20.93s - 24.83s):
 *      Monumental Bright Editorial Law Naming Plaque 《白熊效应》 (Mode B — 100% hidden bottom sub!)
 */
export const Ep10Scene3DropAndLaw: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isLawNaming = frame >= 120;
  const globalFrame = EP10_DROP_FRAME + frame;
  const beat = ep10BeatPulse(globalFrame);

  // Phase 3A radar sweep cycles cleanly every 28 frames (~0.93s) synced to monitor pings
  const radarCycle = (frame % 28) / 28;
  const radarAngle = -45 + radarCycle * 110;
  const flashTrigger = radarCycle > 0.62 ? Math.sin(((radarCycle - 0.62) / 0.38) * Math.PI) : 0;

  const dropEnter = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
  const loopDraw = interpolate(frame, [10, 44], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Phase 3B springs (local f120..f209 -> 3.00s monumental law reveal!)
  const fB = Math.max(0, frame - 120);
  const plaqueIn = spring({ frame: fB, fps, config: { damping: 14, stiffness: 155 } });
  const subIn = spring({ frame: Math.max(0, fB - 14), fps, config: { damping: 15, stiffness: 140 } });

  return (
    <AbsoluteFill
      style={{
        background: !isLawNaming
          ? 'radial-gradient(ellipse 90% 82% at 50% 42%, #fcfaf4 0%, #eff2f6 64%, #e1e8f0 100%)'
          : 'radial-gradient(ellipse 88% 80% at 50% 44%, #fffcf5 0%, #f7ecd6 60%, #ebd6ad 100%)',
        overflow: 'hidden',
      }}
    >
      <DaylightBeams mode={!isLawNaming ? 'cool' : 'warm'} opacity={0.42} />
      <FloatingDustMotes frame={frame} warm={isLawNaming} count={16} />

      {/* ===================================================================
          PHASE 3A: CRYSTAL-CLEAR DUAL-SYSTEM BRAIN MONITOR LOOP (f0..f127)
         =================================================================== */}
      {!isLawNaming && (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{
            position: 'absolute',
            inset: 0,
            transform: `scale(${0.96 + dropEnter * 0.04})`,
            opacity: dropEnter,
          }}
        >
          <defs>
            <radialGradient id="ep10-thought-flare" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#e54040" stopOpacity={0.34 + flashTrigger * 0.34} />
              <stop offset="65%" stopColor="#e54040" stopOpacity={0.08 + flashTrigger * 0.1} />
              <stop offset="100%" stopColor="#e54040" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ep10-brain-shell" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#edf3fa" />
            </linearGradient>
            <marker id="ep10-arrow-blue" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="10" markerHeight="10" orient="auto">
              <path d="M 1 1 L 11 6 L 1 11 z" fill="#4f79a6" />
            </marker>
            <marker id="ep10-arrow-red" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="10" markerHeight="10" orient="auto">
              <path d="M 1 1 L 11 6 L 1 11 z" fill="#d13838" />
            </marker>
          </defs>

          {/* Subtle clean architectural grid backdrop */}
          <g stroke="#c8d5e4" strokeWidth="1.2" opacity="0.4">
            {[240, 480, 720, 960, 1200, 1440, 1680].map((gx) => (
              <line key={gx} x1={gx} y1="110" x2={gx} y2="870" />
            ))}
            {[220, 420, 620, 820].map((gy) => (
              <line key={gy} x1="140" y1={gy} x2="1780" y2={gy} />
            ))}
          </g>

          {/* TOP INPUT COMMAND PILL: "指令：绝对不要想！" (generous 620px width, zero overflow!) */}
          <g transform={`translate(960, 166) scale(${1 + beat * 0.022})`}>
            <rect
              x="-316"
              y="-42"
              width="632"
              height="84"
              rx="42"
              fill="#222a35"
              stroke="#cf3a3a"
              strokeWidth="4"
            />
            <text
              x="0"
              y="15"
              textAnchor="middle"
              fontFamily="var(--font-serif)"
              fontWeight="900"
              fontSize="44"
              fill="#ffffff"
              letterSpacing="4"
            >
              指令：「绝对不要想！」
            </text>
          </g>

          {/* Split Arrows from Top Command to Left & Right Brain Systems */}
          <path
            d="M 810 212 C 660 236 530 288 470 354"
            fill="none"
            stroke="#4f79a6"
            strokeWidth="5"
            strokeDasharray="360"
            strokeDashoffset={360 * (1 - loopDraw)}
            markerEnd="url(#ep10-arrow-blue)"
          />
          <path
            d="M 1110 212 C 1260 236 1390 288 1450 354"
            fill="none"
            stroke="#d13838"
            strokeWidth="5.5"
            strokeDasharray="360"
            strokeDashoffset={360 * (1 - loopDraw)}
            markerEnd="url(#ep10-arrow-red)"
          />

          {/* LEFT MODULE CARD: OPERATING SYSTEM ("执行系统 · 努力压抑") */}
          <g transform="translate(360, 526)">
            <rect
              x="-246"
              y="-156"
              width="492"
              height="312"
              rx="28"
              fill="url(#ep10-brain-shell)"
              stroke="#6c91b8"
              strokeWidth="4"
            />
            <rect x="-246" y="-156" width="492" height="72" rx="26" fill="#4f79a6" />
            <rect x="-246" y="-108" width="492" height="24" fill="#4f79a6" />
            <text
              x="0"
              y="-107"
              textAnchor="middle"
              fontFamily="var(--font-sans)"
              fontWeight="800"
              fontSize="36"
              fill="#ffffff"
              letterSpacing="4"
            >
              执行系统
            </text>

            {/* Clean pushing shield icon */}
            <g transform="translate(0, 12)">
              <circle cx="0" cy="0" r="56" fill="#e6f0fa" stroke="#5b84b0" strokeWidth="3.5" />
              {/* Outward pushing arrows */}
              <path d="M -26 0 L -8 -18 M -26 0 L -8 18 M -26 0 L 26 0" fill="none" stroke="#3c6794" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="28" y1="-22" x2="28" y2="22" stroke="#3c6794" strokeWidth="5.5" strokeLinecap="round" />
            </g>

            <text
              x="0"
              y="116"
              textAnchor="middle"
              fontFamily="var(--font-serif)"
              fontWeight="900"
              fontSize="44"
              fill="#2a4663"
              letterSpacing="4"
            >
              努力往外压抑
            </text>
          </g>

          {/* CENTER MIND STAGE: THE THOUGHT KEEPS FLASHING BACK ON! */}
          <g transform="translate(960, 536)">
            {/* Subtle sculpted head/mind container circle */}
            <circle cx="0" cy="0" r="196" fill="url(#ep10-thought-flare)" />
            <circle
              cx="0"
              cy="0"
              r="146"
              fill="#ffffff"
              stroke={flashTrigger > 0.25 ? '#d93838' : '#b7c6d6'}
              strokeWidth={flashTrigger > 0.25 ? '6' : '4'}
            />
            <circle
              cx="0"
              cy="0"
              r="128"
              fill="none"
              stroke="#e5a0a0"
              strokeWidth="2"
              strokeDasharray="8 8"
            />
            {/* Expanding reactivation pulse ring */}
            {flashTrigger > 0.05 && (
              <circle
                cx="0"
                cy="0"
                r={146 + flashTrigger * 58}
                fill="none"
                stroke="#d93838"
                strokeWidth="4.5"
                opacity={(1 - flashTrigger) * 0.9}
              />
            )}
            <text
              x="0"
              y="-14"
              textAnchor="middle"
              fontFamily="var(--font-serif)"
              fontWeight="900"
              fontSize="54"
              fill="#c62c2c"
              letterSpacing="4"
            >
              重新激活
            </text>
            <text
              x="0"
              y="48"
              textAnchor="middle"
              fontFamily="var(--font-sans)"
              fontWeight="800"
              fontSize="34"
              fill="#5d3838"
              letterSpacing="3"
            >
              越压越清晰
            </text>
          </g>

          {/* RIGHT MODULE CARD: IRONIC MONITORING SYSTEM ("后台监控 · 每秒核对") */}
          <g transform="translate(1560, 526)">
            <rect
              x="-246"
              y="-156"
              width="492"
              height="312"
              rx="28"
              fill="#fff8f8"
              stroke="#d44242"
              strokeWidth="4.5"
            />
            <rect x="-246" y="-156" width="492" height="72" rx="26" fill="#cf3636" />
            <rect x="-246" y="-108" width="492" height="24" fill="#cf3636" />
            <text
              x="0"
              y="-107"
              textAnchor="middle"
              fontFamily="var(--font-sans)"
              fontWeight="800"
              fontSize="36"
              fill="#ffffff"
              letterSpacing="4"
            >
              后台监控系统
            </text>

            {/* Live animated radar scanner dial! */}
            <g transform="translate(0, 12)">
              <circle cx="0" cy="0" r="58" fill="#fdeaea" stroke="#d44242" strokeWidth="3.5" />
              <circle cx="0" cy="0" r="36" fill="none" stroke="#e59a9a" strokeWidth="2" />
              <circle cx="0" cy="0" r="14" fill="none" stroke="#e59a9a" strokeWidth="2" />
              {/* Rotating crimson radar beam */}
              <g transform={`rotate(${radarAngle})`}>
                <path d="M 0 0 L 0 -54 A 54 54 0 0 1 38 -38 Z" fill="rgba(212, 66, 66, 0.34)" />
                <line x1="0" y1="0" x2="0" y2="-54" stroke="#c92e2e" strokeWidth="4" strokeLinecap="round" />
              </g>
              <circle cx="0" cy="0" r="6" fill="#c92e2e" />
            </g>

            <text
              x="0"
              y="116"
              textAnchor="middle"
              fontFamily="var(--font-serif)"
              fontWeight="900"
              fontSize="44"
              fill="#b82424"
              letterSpacing="4"
            >
              每秒核对一遍
            </text>
          </g>

          {/* HIGH-CONTRAST CRIMSON FEEDBACK LOOP ARROW FROM MONITOR -> CENTER RE-ACTIVATE */}
          <path
            d="M 1312 526 L 1118 526"
            fill="none"
            stroke="#d13838"
            strokeWidth={6 + flashTrigger * 3}
            strokeDasharray="16 10"
            strokeDashoffset={-frame * 3}
            markerEnd="url(#ep10-arrow-red)"
          />
          <path
            d="M 608 526 L 802 526"
            fill="none"
            stroke="#5a82ad"
            strokeWidth="4.5"
            strokeDasharray="12 10"
            strokeDashoffset={-frame * 2}
            markerEnd="url(#ep10-arrow-blue)"
          />

          {/* Bottom Loop Return Arc: Center -> Right Monitor ("又冒出来了！继续核对！") */}
          <path
            d="M 960 692 C 960 806 1560 806 1560 690"
            fill="none"
            stroke="#cf3838"
            strokeWidth="5"
            strokeDasharray="960"
            strokeDashoffset={960 * (1 - loopDraw)}
            markerEnd="url(#ep10-arrow-red)"
          />
        </svg>
      )}

      {/* ===================================================================
          PHASE 3B: MONUMENTAL BRIGHT LAW NAMING PLAQUE 《白熊效应》 (f128..f245)
         =================================================================== */}
      {isLawNaming && (
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: 1460,
              padding: '62px 84px 66px',
              borderRadius: 36,
              background: 'linear-gradient(155deg, #fffdf9 0%, #fcf4e4 62%, #f6e4bf 100%)',
              border: '3.5px solid #d68a2b',
              boxShadow:
                '0 32px 84px rgba(146, 98, 36, 0.18), 0 0 0 12px rgba(244, 198, 114, 0.20)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              position: 'relative',
              transform: `scale(${interpolate(plaqueIn, [0, 1], [0.90, 1])})`,
              opacity: plaqueIn,
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 18,
                borderRadius: 26,
                border: '1.5px solid rgba(214, 138, 43, 0.36)',
                pointerEvents: 'none',
              }}
            />

            <div style={{ position: 'absolute', right: 56, top: 44 }}>
              <WhiteBearLawCrest size={126} />
            </div>

            <div
              style={{
                padding: '9px 32px',
                borderRadius: 999,
                background: 'rgba(214, 138, 43, 0.14)',
                border: '1.5px solid rgba(214, 138, 43, 0.44)',
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: 30,
                letterSpacing: '0.2em',
                color: '#b46010',
                marginBottom: 24,
              }}
            >
              社会与认知心理学经典定律
            </div>

            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 900,
                fontSize: 138,
                letterSpacing: '0.18em',
                color: '#221912',
                lineHeight: 1.08,
              }}
            >
              白熊效应
            </div>

            <div
              style={{
                marginTop: 18,
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                fontFamily: 'Georgia, serif',
                fontWeight: 700,
                fontSize: 28,
                letterSpacing: '0.22em',
                color: '#b66c16',
              }}
            >
              <span style={{ width: 54, height: 1.5, background: '#d48d36' }} />
              <span>WHITE BEAR EFFECT · 讽刺过程理论</span>
              <span style={{ width: 54, height: 1.5, background: '#d48d36' }} />
            </div>

            <div
              style={{
                marginTop: 42,
                padding: '18px 46px',
                borderRadius: 20,
                background: '#fff8ec',
                border: '2px solid rgba(208, 146, 56, 0.38)',
                fontFamily: 'var(--font-serif)',
                fontWeight: 900,
                fontSize: 54,
                letterSpacing: '0.08em',
                color: '#241a12',
                opacity: subIn,
                transform: `translateY(${(1 - subIn) * 16}px)`,
              }}
            >
              你越用力<span style={{ color: '#c82e2e' }}>抗拒</span>什么，大脑越帮你
              <span style={{ color: '#c46a10' }}>牢记</span>什么
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
