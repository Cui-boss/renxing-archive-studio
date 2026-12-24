import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

/**
 * Scene 0 (0.00s - 2.80s, global f0..f83):
 * PURE SCULPTED EDITORIAL KINETIC TYPOGRAPHY OPENING HOOK! (Mode B — 100% hidden bottom sub!)
 * Designed per user's direct creative request:
 *  - ZERO cluttered illustrations — museum-grade Swiss/Kinfolk sunlit magazine poster design
 *  - Pulls the viewer immediately into FIRST-PERSON POV ("假如此刻 · 你当街摔倒")
 *  - Beat 0A (f0..f37, 0.00s - 1.23s): Crisp sunlit ivory canvas poses instant mental trap:
 *      "假如此刻 · 你当街摔倒" / "你希望身边站着  [1 个人]  还是  [10 个人] ？"
 *  - Beat 0B (f38..f83, 1.27s - 2.80s): Sharp editorial shutter snap -> cool porcelain-slate canvas:
 *      "答案恰恰相反" / "人 越 多" (144px deep ink) / "越没人伸手。" (118px vivid crimson-coral stamp!)
 */
export const Ep08Scene0Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isPhaseB = frame >= 38;

  // Phase A springs
  const topTagIn = spring({ frame, fps, config: { damping: 16, stiffness: 170 } });
  const qLine1In = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 15, stiffness: 165 } });
  const opt1In = spring({ frame: Math.max(0, frame - 11), fps, config: { damping: 13, stiffness: 185 } });
  const opt10In = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 13, stiffness: 185 } });

  // Phase A crisp exit just before the shutter snap
  const phaseAOpacity = interpolate(frame, [34, 38], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Phase B kinetic reversal springs (starts on f38!)
  const fB = Math.max(0, frame - 38);
  const bgSnap = interpolate(frame, [36, 41], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bigLine1 = spring({ frame: fB, fps, config: { damping: 13, stiffness: 210 } });
  const bigLine2 = spring({ frame: Math.max(0, fB - 8), fps, config: { damping: 12, stiffness: 225 } });
  const ruleExpand = interpolate(fB, [6, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Subtle typographic stamp micro-recoil on f46 ("越没人伸手。")
  const impactShakeY =
    frame >= 46 && frame <= 52 ? Math.sin((frame - 46) * 2.6) * (52 - frame) * 1.1 : 0;

  // Subtle breathing red editorial indicator dot
  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.28);

  return (
    <AbsoluteFill
      style={{
        background:
          bgSnap < 0.5
            ? 'radial-gradient(ellipse 88% 82% at 50% 44%, #fffcf5 0%, #f6eddc 65%, #ecdec3 100%)'
            : 'radial-gradient(ellipse 86% 80% at 50% 44%, #f7f9fc 0%, #e7eef6 64%, #d6e1ee 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Clean Editorial Registration Corner Marks & Hairline Frame */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <g
          stroke={isPhaseB ? '#7a90a8' : '#bfa075'}
          strokeWidth="2.2"
          fill="none"
          opacity="0.52"
        >
          {/* Four architectural registration L-corners */}
          <path d="M 88 128 L 88 88 L 128 88" />
          <path d="M 1792 88 L 1832 88 L 1832 128" />
          <path d="M 88 952 L 88 992 L 128 992" />
          <path d="M 1792 992 L 1832 992 L 1832 952" />
          {/* Ultra-subtle fine inner editorial baseline */}
          <line x1="168" y1="158" x2="1752" y2="158" strokeOpacity="0.32" />
          <line x1="168" y1="922" x2="1752" y2="922" strokeOpacity="0.32" />
        </g>

        {/* Subtle giant watermarked editorial numeral behind text for magazine depth */}
        <text
          x="960"
          y={isPhaseB ? '720' : '695'}
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontWeight="900"
          fontSize={isPhaseB ? '560' : '460'}
          fill={isPhaseB ? '#c4d4e6' : '#e5d4b4'}
          opacity={isPhaseB ? 0.24 : 0.26}
        >
          {isPhaseB ? '0' : '08'}
        </text>
      </svg>

      {/* Top Editorial Micro-Header */}
      <div
        style={{
          position: 'absolute',
          top: 96,
          left: 168,
          right: 168,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: topTagIn,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            fontFamily: 'var(--font-sans)',
            fontWeight: 700,
            fontSize: 26,
            letterSpacing: '0.22em',
            color: isPhaseB ? '#c83434' : '#9c661c',
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: isPhaseB ? '#d43636' : '#d8841e',
              opacity: pulse,
              display: 'inline-block',
            }}
          />
          <span>第一视角测试</span>
        </div>

        <div
          style={{
            fontFamily: 'Georgia, serif',
            fontWeight: 700,
            fontSize: 24,
            letterSpacing: '0.24em',
            color: isPhaseB ? '#5e738c' : '#8a7254',
          }}
        >
          ARCHIVE · NO.08
        </div>
      </div>

      {/* PHASE 0A (f0..f37): First-Person Mental Trap Question */}
      {phaseAOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: phaseAOpacity,
            paddingTop: 12,
          }}
        >
          {/* Kicker Pill */}
          <div
            style={{
              padding: '10px 32px',
              borderRadius: 999,
              background: 'rgba(216, 134, 32, 0.12)',
              border: '1.5px solid rgba(206, 128, 30, 0.40)',
              fontFamily: 'var(--font-sans)',
              fontWeight: 700,
              fontSize: 36,
              letterSpacing: '0.22em',
              color: '#a85f10',
              marginBottom: 38,
              transform: `translateY(${(1 - topTagIn) * 20}px)`,
            }}
          >
            假如此刻 · 你当街摔倒
          </div>

          {/* Main Line 1 */}
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 94,
              letterSpacing: '0.10em',
              color: '#221a13',
              lineHeight: 1.2,
              marginBottom: 36,
              transform: `translateY(${(1 - qLine1In) * 26}px)`,
              opacity: qLine1In,
            }}
          >
            你希望身边站着
          </div>

          {/* Stark Dual-Choice Comparison Line 2 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 36,
            }}
          >
            {/* Choice 1: "1 个人" */}
            <div
              style={{
                padding: '14px 44px',
                borderRadius: 22,
                background: 'linear-gradient(135deg, #fffaf0 0%, #fde9bd 100%)',
                border: '3px solid #dc8b22',
                boxShadow: '0 16px 38px rgba(196, 126, 30, 0.20)',
                fontFamily: 'var(--font-serif)',
                fontWeight: 900,
                fontSize: 108,
                letterSpacing: '0.06em',
                color: '#b8620c',
                transform: `scale(${interpolate(opt1In, [0, 1], [0.82, 1])})`,
                opacity: opt1In,
              }}
            >
              1 个人
            </div>

            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                fontSize: 58,
                color: '#7a6855',
                opacity: opt10In,
              }}
            >
              还是
            </div>

            {/* Choice 2: "10 个人" */}
            <div
              style={{
                padding: '14px 44px',
                borderRadius: 22,
                background: 'linear-gradient(135deg, #f8fafd 0%, #dde6f0 100%)',
                border: '3px solid #6b84a0',
                boxShadow: '0 16px 38px rgba(68, 92, 122, 0.15)',
                fontFamily: 'var(--font-serif)',
                fontWeight: 900,
                fontSize: 108,
                letterSpacing: '0.06em',
                color: '#34495e',
                transform: `scale(${interpolate(opt10In, [0, 1], [0.82, 1])})`,
                opacity: opt10In,
              }}
            >
              10 个人？
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 0B (f38..f83): SHARP EDITORIAL SHUTTER REVERSAL! */}
      {isPhaseB && (
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `translateY(${impactShakeY}px)`,
          }}
        >
          {/* Crisp dark pill */}
          <div
            style={{
              padding: '10px 36px',
              borderRadius: 999,
              background: '#222b36',
              fontFamily: 'var(--font-sans)',
              fontWeight: 700,
              fontSize: 34,
              letterSpacing: '0.26em',
              color: '#f8fafd',
              marginBottom: 34,
              opacity: bigLine1,
              transform: `translateY(${(1 - bigLine1) * -18}px)`,
            }}
          >
            答案恰恰相反
          </div>

          {/* Monumental Line 1: "人 越 多" */}
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 152,
              letterSpacing: '0.18em',
              color: '#1b222c',
              lineHeight: 1.08,
              transform: `scale(${interpolate(bigLine1, [0, 1], [1.14, 1])})`,
              opacity: bigLine1,
            }}
          >
            人越多
          </div>

          {/* Razor-sharp expanding editorial crimson rule */}
          <div
            style={{
              width: `${680 * ruleExpand}px`,
              height: 5,
              borderRadius: 99,
              background: 'linear-gradient(90deg, transparent 0%, #cf3434 20%, #cf3434 80%, transparent 100%)',
              marginTop: 22,
              marginBottom: 24,
            }}
          />

          {/* Monumental Line 2: "越没人伸手。" */}
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 124,
              letterSpacing: '0.12em',
              color: '#c82e2e',
              lineHeight: 1.12,
              textShadow: '0 10px 34px rgba(200, 46, 46, 0.16)',
              transform: `scale(${interpolate(bigLine2, [0, 1], [1.22, 1])}) translateY(${(1 - bigLine2) * 20}px)`,
              opacity: bigLine2,
            }}
          >
            越没人伸手。
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
