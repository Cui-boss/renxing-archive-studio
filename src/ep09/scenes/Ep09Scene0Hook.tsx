import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

/**
 * Scene 0 (0.00s - 2.80s, global f0..f83):
 * PURE SCULPTED EDITORIAL KINETIC TYPOGRAPHY OPENING HOOK! (Mode B — 100% hidden bottom sub!)
 *  - Beat 0A (f0..f37, 0.00s - 1.23s): Crisp sunlit ivory canvas poses everyday gut-punch setup:
 *      "你帮了他 [99 次]，" / "唯独 [第 100 次] 没帮。"
 *  - Beat 0B (f38..f83, 1.27s - 2.80s): Sharp editorial shutter snap -> cool porcelain-slate canvas:
 *      "反直觉人性真相" / "为什么他" (144px deep ink) / "反而更恨你？" (122px vivid crimson-coral stamp!)
 */
export const Ep09Scene0Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isPhaseB = frame >= 38;

  // Phase A springs
  const topTagIn = spring({ frame, fps, config: { damping: 16, stiffness: 170 } });
  const line1In = spring({ frame: Math.max(0, frame - 3), fps, config: { damping: 14, stiffness: 175 } });
  const line2In = spring({ frame: Math.max(0, frame - 16), fps, config: { damping: 14, stiffness: 175 } });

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

  // Subtle typographic stamp micro-recoil on f46 ("反而更恨你？")
  const impactShakeY =
    frame >= 46 && frame <= 52 ? Math.sin((frame - 46) * 2.6) * (52 - frame) * 1.1 : 0;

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
      {/* Clean Editorial Registration Marks & Watermark Numeral */}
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
          <path d="M 88 128 L 88 88 L 128 88" />
          <path d="M 1792 88 L 1832 88 L 1832 128" />
          <path d="M 88 952 L 88 992 L 128 992" />
          <path d="M 1792 992 L 1832 992 L 1832 952" />
          <line x1="168" y1="158" x2="1752" y2="158" strokeOpacity="0.32" />
          <line x1="168" y1="922" x2="1752" y2="922" strokeOpacity="0.32" />
        </g>

        <text
          x="960"
          y={isPhaseB ? '710' : '700'}
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontWeight="900"
          fontSize={isPhaseB ? '500' : '440'}
          fill={isPhaseB ? '#c4d4e6' : '#e5d4b4'}
          opacity={isPhaseB ? 0.24 : 0.26}
        >
          {isPhaseB ? '100' : '99'}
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
          <span>人性落差测试</span>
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
          ARCHIVE · NO.09
        </div>
      </div>

      {/* PHASE 0A (f0..f37): 99 Times Helped vs 100th Time Missed */}
      {phaseAOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: phaseAOpacity,
            gap: 44,
          }}
        >
          {/* Line 1: "你帮了他 99 次，" */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 98,
              letterSpacing: '0.08em',
              color: '#221a13',
              opacity: line1In,
              transform: `translateY(${(1 - line1In) * 24}px)`,
            }}
          >
            <span>你帮了他</span>
            <span
              style={{
                padding: '6px 34px',
                borderRadius: 20,
                background: 'linear-gradient(135deg, #fffaf0 0%, #fde8bc 100%)',
                border: '3px solid #dc8b22',
                boxShadow: '0 14px 34px rgba(196, 126, 30, 0.18)',
                color: '#b8620c',
              }}
            >
              99 次
            </span>
            <span>，</span>
          </div>

          {/* Line 2: "唯独 第 100 次 没帮。" */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 98,
              letterSpacing: '0.08em',
              color: '#221a13',
              opacity: line2In,
              transform: `translateY(${(1 - line2In) * 24}px)`,
            }}
          >
            <span>唯独</span>
            <span
              style={{
                padding: '6px 34px',
                borderRadius: 20,
                background: 'linear-gradient(135deg, #f8fafd 0%, #dde6f0 100%)',
                border: '3px solid #6b84a0',
                boxShadow: '0 14px 34px rgba(68, 92, 122, 0.15)',
                color: '#34495e',
              }}
            >
              第 100 次
            </span>
            <span>没帮。</span>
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
            反直觉人性真相
          </div>

          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 146,
              letterSpacing: '0.16em',
              color: '#1b222c',
              lineHeight: 1.08,
              transform: `scale(${interpolate(bigLine1, [0, 1], [1.14, 1])})`,
              opacity: bigLine1,
            }}
          >
            为什么他
          </div>

          <div
            style={{
              width: `${680 * ruleExpand}px`,
              height: 5,
              borderRadius: 99,
              background:
                'linear-gradient(90deg, transparent 0%, #cf3434 20%, #cf3434 80%, transparent 100%)',
              marginTop: 22,
              marginBottom: 24,
            }}
          />

          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 128,
              letterSpacing: '0.12em',
              color: '#c82e2e',
              lineHeight: 1.12,
              textShadow: '0 10px 34px rgba(200, 46, 46, 0.16)',
              transform: `scale(${interpolate(bigLine2, [0, 1], [1.22, 1])}) translateY(${(1 - bigLine2) * 20}px)`,
              opacity: bigLine2,
            }}
          >
            反而更恨你？
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
