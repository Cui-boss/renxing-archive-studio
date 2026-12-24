import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BoulevardMotes, BoulevardSunbeams } from '../components/PovWorldPrimitives';

/**
 * Scene 4 (24.87s - 36.20s, global f746..f1086, local f0..f340):
 *  - Act 4A (local f0..f163, Mode B — 100% HIDDEN bottom sub!):
 *      Clean Bright Architectural Visualization of Darley & Latané (1968) Classic Experiment:
 *        Left Warm Card:  独自 1 人在场 -> 85% 立刻施救
 *        Right Cool Card: 周围有 4 位旁观者 -> 31% 才愿出手
 *        Crisp single bottom bar inside diagram!
 *  - Act 4B (local f164..f340, Mode A — crisp bottom subtitles!):
 *      FIRST-PERSON POV WORK GROUP CHAT!
 *      YOUR hand holds YOUR sunlit smartphone in the foreground (`项目大群 (86人)`),
 *      while over the top of your phone sits the bright open office with 4 coworkers
 *      silently glancing sideways & ignoring your message (`已读 68 · 0 回复`)!
 */
export const Ep08Scene4ProofAndChat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isWorkChat = frame >= 164;

  // =========================================================================
  // ACT 4A (local f0..f163): DARLEY & LATANÉ (1968) 85% VS 31% (Mode B)
  // =========================================================================
  if (!isWorkChat) {
    const leftIn = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 140 } });
    const rightIn = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 14, stiffness: 140 } });
    const bar85 = interpolate(frame, [20, 62], [0, 85], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
    const bar31 = interpolate(frame, [52, 92], [0, 31], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
    const bottomIn = spring({ frame: Math.max(0, frame - 102), fps, config: { damping: 15, stiffness: 140 } });

    return (
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 90% 82% at 50% 42%, #fffcf5 0%, #f4ead7 68%, #e8d8ba 100%)',
          overflow: 'hidden',
        }}
      >
        <BoulevardSunbeams warmth={0.9} opacity={0.34} />
        <BoulevardMotes frame={frame} warm count={12} />

        {/* Clean Header */}
        <div
          style={{
            position: 'absolute',
            top: 94,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 18,
            fontFamily: 'var(--font-serif)',
            fontWeight: 900,
            fontSize: 44,
            letterSpacing: '0.12em',
            color: '#2b2118',
          }}
        >
          <span>经典紧急施救实验</span>
          <span
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: 28,
              color: '#b56e18',
              padding: '4px 16px',
              borderRadius: 999,
              background: 'rgba(218, 140, 34, 0.14)',
              border: '1.5px solid rgba(218, 140, 34, 0.36)',
            }}
          >
            1968
          </span>
        </div>

        {/* Side-by-Side High-Contrast Comparison Cards */}
        <div
          style={{
            position: 'absolute',
            top: 192,
            left: 140,
            right: 140,
            height: 620,
            display: 'flex',
            gap: 54,
            justifyContent: 'center',
            alignItems: 'stretch',
          }}
        >
          {/* LEFT CARD: ALONE (1 Person) -> 85% */}
          <div
            style={{
              flex: 1,
              borderRadius: 30,
              background: 'linear-gradient(160deg, #fffdf8 0%, #fdf2dc 100%)',
              border: '3px solid #de952c',
              boxShadow: '0 22px 54px rgba(176, 118, 30, 0.15)',
              padding: '38px 46px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              opacity: leftIn,
              transform: `translateY(${(1 - leftIn) * 30}px)`,
            }}
          >
            <div
              style={{
                padding: '8px 28px',
                borderRadius: 999,
                background: 'rgba(222, 149, 44, 0.16)',
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: 34,
                letterSpacing: '0.12em',
                color: '#b0610c',
              }}
            >
              独自 1 人在场
            </div>

            {/* Clean Architectural Icon: 1 Golden Figure Striding Straight Out Door */}
            <svg width="360" height="175" viewBox="0 0 360 175">
              {/* Open sunlit booth door */}
              <rect x="64" y="20" width="128" height="136" rx="10" fill="#fef5df" stroke="#d8922b" strokeWidth="3.5" />
              <polygon points="192,20 264,34 264,142 192,156" fill="#ffdf94" opacity="0.52" />
              {/* Single illuminated figure striding briskly out! */}
              <g transform={`translate(${128 + interpolate(bar85, [0, 85], [0, 74])}, 92)`}>
                <circle cx="0" cy="-34" r="18" fill="#d97c14" />
                <path d="M -22 36 L -14 -12 L 14 -12 L 26 36 Z" fill="#f3b22c" stroke="#b6700c" strokeWidth="2.8" />
                {/* Forward arrow */}
                <path d="M 32 -6 L 62 -6 M 50 -18 L 64 -6 L 50 6" fill="none" stroke="#c86e10" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </svg>

            {/* Giant Crisp 85% Number */}
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  fontFamily: 'Georgia, serif',
                  fontWeight: 900,
                  fontSize: 132,
                  lineHeight: 1,
                  color: '#c46a10',
                }}
              >
                {Math.round(bar85)}%
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 900,
                  fontSize: 40,
                  letterSpacing: '0.14em',
                  color: '#34261a',
                }}
              >
                立刻施救
              </div>
            </div>

            {/* Clean Progress Bar */}
            <div
              style={{
                width: '100%',
                height: 22,
                borderRadius: 999,
                background: '#f0e2c6',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${bar85}%`,
                  height: '100%',
                  borderRadius: 999,
                  background: 'linear-gradient(90deg, #e89b26 0%, #f5c146 100%)',
                }}
              />
            </div>
          </div>

          {/* RIGHT CARD: WITH 4 OTHER BYSTANDERS -> 31% */}
          <div
            style={{
              flex: 1,
              borderRadius: 30,
              background: 'linear-gradient(160deg, #fafcfe 0%, #e4edf6 100%)',
              border: '3px solid #7d96b0',
              boxShadow: '0 22px 54px rgba(62, 84, 110, 0.13)',
              padding: '38px 46px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              opacity: rightIn,
              transform: `translateY(${(1 - rightIn) * 30}px)`,
            }}
          >
            <div
              style={{
                padding: '8px 28px',
                borderRadius: 999,
                background: 'rgba(110, 138, 168, 0.16)',
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: 34,
                letterSpacing: '0.12em',
                color: '#3c546e',
              }}
            >
              周围有 4 位旁观者
            </div>

            {/* Clean Architectural Icon: 5 Slate Figures Standing Still Looking Sideways */}
            <svg width="420" height="175" viewBox="0 0 420 175">
              {[58, 134, 210, 286, 362].map((cx, idx) => (
                <g key={idx} transform={`translate(${cx}, 96)`}>
                  <circle cx="0" cy="-32" r="16" fill="#6f87a0" />
                  <path d="M -20 34 L -15 -12 L 15 -12 L 20 34 Z" fill="#8ca3ba" stroke="#5b728a" strokeWidth="2.4" />
                  {/* Sideways hesitant glance dash */}
                  {idx < 4 && (
                    <line
                      x1="22"
                      y1="-32"
                      x2="52"
                      y2="-32"
                      stroke="#7a92ab"
                      strokeWidth="2.4"
                      strokeDasharray="5 5"
                    />
                  )}
                </g>
              ))}
            </svg>

            {/* Giant Crisp 31% Number */}
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  fontFamily: 'Georgia, serif',
                  fontWeight: 900,
                  fontSize: 132,
                  lineHeight: 1,
                  color: '#c63636',
                }}
              >
                {Math.round(bar31)}%
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 900,
                  fontSize: 40,
                  letterSpacing: '0.14em',
                  color: '#3b4958',
                }}
              >
                才愿出手
              </div>
            </div>

            {/* Clean Progress Bar */}
            <div
              style={{
                width: '100%',
                height: 22,
                borderRadius: 999,
                background: '#d4e0ec',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${bar31}%`,
                  height: '100%',
                  borderRadius: 999,
                  background: 'linear-gradient(90deg, #cf4646 0%, #e06a5c 100%)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Single Crisp Bottom Editorial Summary Bar */}
        <div
          style={{
            position: 'absolute',
            bottom: 84,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: bottomIn,
            transform: `translateY(${(1 - bottomIn) * 20}px)`,
          }}
        >
          <div
            style={{
              padding: '16px 52px',
              borderRadius: 18,
              background: 'rgba(255, 253, 248, 0.94)',
              border: '2px solid rgba(208, 162, 98, 0.44)',
              boxShadow: '0 12px 34px rgba(102, 78, 44, 0.12)',
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 44,
              letterSpacing: '0.08em',
              color: '#2a2018',
            }}
          >
            不是人心变冷，是人越多，
            <span style={{ color: '#c83434' }}>责任被摊得越薄</span>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // ACT 4B (local f164..f340): FIRST-PERSON POV WORK GROUP CHAT (Mode A!)
  // =========================================================================
  const fChat = frame - 164; // 0..176
  const phoneRaise = spring({ frame: fChat, fps, config: { damping: 15, stiffness: 135 } });
  const msgSent = spring({ frame: Math.max(0, fChat - 24), fps, config: { damping: 14, stiffness: 170 } });

  // Read counter climbs painfully from 0 -> 68 while reply count stays dead at 0!
  const readCount = Math.round(
    interpolate(fChat, [42, 108], [0, 68], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.quad),
    })
  );
  const clockMinutes = Math.round(
    interpolate(fChat, [42, 130], [2, 30], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const timeText = `14:${clockMinutes < 10 ? '0' : ''}${clockMinutes}`;
  const zeroAlert = fChat >= 98;
  const sideGlance = Math.sin(Math.max(0, fChat - 64) * 0.15);

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #eaf2f9 0%, #f5efe3 56%, #ebe0cd 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Background Sunlit Open-Plan Office Seen Over the Top Edge of YOUR Phone! */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        {/* Bright sunlit floor-to-ceiling office windows */}
        <rect x="80" y="55" width="1760" height="390" rx="16" fill="#dcebf7" stroke="#c8d5e2" strokeWidth="4" />
        {[460, 960, 1460].map((mx, i) => (
          <line key={i} x1={mx} y1="55" x2={mx} y2="445" stroke="#c5d4e2" strokeWidth="8" />
        ))}
        {/* Sunlight stripes */}
        <polygon points="180,55 480,55 760,520 340,520" fill="#fff3d2" opacity="0.34" />
        <polygon points="1140,55 1440,55 1700,520 1280,520" fill="#fff3d2" opacity="0.34" />

        {/* Long sunlit office desk row across middle background */}
        <rect x="0" y="470" width="1920" height="36" fill="#e5d4b7" stroke="#c4ad89" strokeWidth="3" />
        <rect x="0" y="506" width="1920" height="574" fill="#efe4d2" />

        {/* 4 Coworkers sitting at desks over your phone — glancing briefly & ignoring! */}
        {[
          { x: 255, coat: '#7389a1', dir: 1 },
          { x: 540, coat: '#8ea3b6', dir: -1 },
          { x: 1380, coat: '#637a93', dir: 1 },
          { x: 1665, coat: '#849ab0', dir: -1 },
        ].map((cw, idx) => (
          <g key={idx} transform={`translate(${cw.x}, 470)`}>
            {/* Desk monitor */}
            <rect x="-56" y="-82" width="112" height="72" rx="8" fill="#d9e4ee" stroke="#8ea1b5" strokeWidth="3" />
            <rect x="-12" y="-10" width="24" height="12" fill="#9fb0c2" />
            {/* Coworker shoulders & head glancing sideways away from phone */}
            <path d="M -54 0 C -50 -64 -26 -86 0 -86 C 26 -86 50 -64 54 0 Z" fill={cw.coat} />
            <circle cx="0" cy="-126" r="32" fill="#f8dcc2" stroke="#c69a74" strokeWidth="2.5" />
            <path d="M -33 -132 C -32 -160 -12 -166 4 -164 C 24 -162 34 -148 33 -130 C 16 -144 -14 -144 -33 -132 Z" fill="#322a26" />
            {/* Shifting sideways eyes */}
            <circle cx={-10 + sideGlance * cw.dir * 5} cy="-126" r="3.8" fill="#231c18" />
            <circle cx={10 + sideGlance * cw.dir * 5} cy="-126" r="3.8" fill="#231c18" />
            <line x1="-7" y1="-110" x2="7" y2="-110" stroke="#846356" strokeWidth="2.6" strokeLinecap="round" />
            {/* Tiny subtle "..." bubble showing silent bystander hesitation */}
            {fChat >= 66 && (
              <g transform="translate(0, -196)" opacity={interpolate(fChat, [66, 80], [0, 0.92], { extrapolateRight: 'clamp' })}>
                <rect x="-34" y="-20" width="68" height="36" rx="18" fill="#ffffff" stroke="#a6bad0" strokeWidth="2" />
                <circle cx="-12" cy="-2" r="4" fill="#7c93ac" />
                <circle cx="0" cy="-2" r="4" fill="#7c93ac" />
                <circle cx="12" cy="-2" r="4" fill="#7c93ac" />
              </g>
            )}
          </g>
        ))}

        {/* FIRST-PERSON POV: YOUR Forearm & Hands Gripping the Smartphone Clearly Above Bottom Subtitle! */}
        <g transform={`translate(960, ${660 + (1 - phoneRaise) * 300})`}>
          {/* Left cream knit wrist & fingers wrapping phone left edge */}
          <path d="M -290 120 L -460 390 L -255 415 L -185 180 Z" fill="#f5e7d0" stroke="#b39672" strokeWidth="4" />
          <rect x="-332" y="-140" width="48" height="58" rx="24" fill="#f7d3b0" stroke="#c08a60" strokeWidth="3.4" />
          <rect x="-336" y="-70" width="48" height="58" rx="24" fill="#f7d3b0" stroke="#c08a60" strokeWidth="3.4" />
          <rect x="-332" y="0" width="48" height="56" rx="24" fill="#f7d3b0" stroke="#c08a60" strokeWidth="3.4" />
          {/* Right cream knit wrist & thumb gripping phone right edge */}
          <path d="M 275 110 L 455 390 L 250 415 L 175 180 Z" fill="#f5e7d0" stroke="#b39672" strokeWidth="4" />
          <path d="M 284 -42 C 344 -26 350 42 296 76 L 272 62 Z" fill="#f7d3b0" stroke="#c08a60" strokeWidth="3.6" />
        </g>
      </svg>

      {/* Center Foreground Bright Crisp Smartphone Screen (YOUR First-Person View!) */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 120,
          width: 604,
          height: 700,
          marginLeft: -302,
          borderRadius: 46,
          background: '#222830',
          padding: 14,
          boxShadow: '0 32px 84px rgba(34, 46, 62, 0.28), 0 0 0 3px rgba(255,255,255,0.45)',
          transform: `translateY(${(1 - phoneRaise) * 280}px)`,
          opacity: phoneRaise,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 34,
            background: '#f5f7fa',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Phone Top Group Header Bar */}
          <div
            style={{
              height: 92,
              background: '#ffffff',
              borderBottom: '1.5px solid #e1e8f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 30px',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: 32,
                color: '#1f2933',
              }}
            >
              项目大群 (86人)
            </div>
            <div
              style={{
                fontFamily: 'Georgia, serif',
                fontWeight: 700,
                fontSize: 26,
                color: '#6b7e92',
              }}
            >
              {timeText}
            </div>
          </div>

          {/* Chat Body */}
          <div
            style={{
              flex: 1,
              padding: '32px 26px',
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
            }}
          >
            {/* Timestamp Pill */}
            <div
              style={{
                alignSelf: 'center',
                padding: '4px 18px',
                borderRadius: 999,
                background: '#e5ecf3',
                fontFamily: 'Georgia, serif',
                fontSize: 22,
                color: '#6b7f94',
              }}
            >
              14:02
            </div>

            {/* YOUR Outgoing Message Bubble */}
            {fChat >= 22 && (
              <div
                style={{
                  alignSelf: 'flex-end',
                  maxWidth: '88%',
                  background: 'linear-gradient(135deg, #ffeec4 0%, #fad98c 100%)',
                  border: '1.5px solid #dfa23a',
                  borderRadius: '22px 6px 22px 22px',
                  padding: '20px 26px',
                  boxShadow: '0 8px 20px rgba(196, 134, 34, 0.14)',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 700,
                  fontSize: 32,
                  lineHeight: 1.45,
                  color: '#2a1f12',
                  transform: `scale(${interpolate(msgSent, [0, 1], [0.85, 1])})`,
                  opacity: msgSent,
                }}
              >
                请问大家，谁有空帮忙核对下表格？
              </div>
            )}

            {/* Painful Climbing "已读 68" vs Dead Silence "0 回复" Status + Silent Time Passing! */}
            {fChat >= 42 && (
              <div
                style={{
                  alignSelf: 'flex-end',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 700,
                  fontSize: 28,
                }}
              >
                <span style={{ color: '#5f768e' }}>已读 {readCount} 人</span>
                <span style={{ color: '#b4c2d0' }}>·</span>
                <span style={{ color: zeroAlert ? '#c83434' : '#7b8fa3' }}>0 回复</span>
              </div>
            )}

            {/* Silent Unanswered Time Dividers (Realistic Phone UX — zero duplicate text box!) */}
            {fChat >= 82 && (
              <div
                style={{
                  marginTop: 52,
                  alignSelf: 'center',
                  padding: '6px 22px',
                  borderRadius: 999,
                  background: '#e5ecf3',
                  fontFamily: 'Georgia, serif',
                  fontSize: 23,
                  color: '#73879c',
                  opacity: interpolate(fChat, [82, 96], [0, 1], { extrapolateRight: 'clamp' }),
                }}
              >
                14:15
              </div>
            )}
            {zeroAlert && (
              <div
                style={{
                  marginTop: 34,
                  alignSelf: 'center',
                  padding: '6px 22px',
                  borderRadius: 999,
                  background: '#f7e6e6',
                  fontFamily: 'Georgia, serif',
                  fontWeight: 700,
                  fontSize: 24,
                  color: '#c43a3a',
                  opacity: interpolate(fChat, [98, 112], [0, 1], { extrapolateRight: 'clamp' }),
                }}
              >
                {timeText} · 无人回复
              </div>
            )}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
