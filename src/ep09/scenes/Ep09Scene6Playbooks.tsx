import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  WarmthFloatingMotes,
  WarmthSunbeams,
  XiaolinCharacter,
} from '../components/AronsonStoryPrimitives';

/**
 * Scene 6 (50.00s - 59.47s, global f1500..f1784, local f0..f284):
 * TWO CRYSTAL-CLEAR EVERYDAY PLAYBOOK CARDS (Mode B — 100% hidden bottom sub!)
 *  - Playbook 01 (local f0..f141): 职场社交 · 七分底线 + 三分惊喜
 *  - Playbook 02 (local f142..f284): 亲密关系 · 细水长流，由慢渐暖
 */
export const Ep09Scene6Playbooks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isPlaybook2 = frame >= 142;

  // =========================================================================
  // PLAYBOOK 01 (local f0..f141): WORKPLACE & SOCIAL — 70% BASELINE + 30% SURPRISE
  // =========================================================================
  if (!isPlaybook2) {
    const cardIn = spring({ frame, fps, config: { damping: 15, stiffness: 145 } });
    const wrongIn = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 15, stiffness: 155 } });
    const rightIn = spring({ frame: Math.max(0, frame - 46), fps, config: { damping: 14, stiffness: 155 } });
    const riseProg = interpolate(frame, [58, 108], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });

    return (
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 88% 82% at 50% 44%, #fffdf7 0%, #f5ebd7 64%, #e9d7b5 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        <WarmthSunbeams warmth={1} opacity={0.40} />
        <WarmthFloatingMotes frame={frame} warm count={14} />

        <div
          style={{
            width: 1560,
            height: 780,
            borderRadius: 34,
            background: '#fffdf9',
            border: '3px solid #dc9738',
            boxShadow: '0 28px 76px rgba(146, 98, 34, 0.16), 0 0 0 10px rgba(244, 206, 134, 0.22)',
            padding: '48px 66px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transform: `scale(${interpolate(cardIn, [0, 1], [0.92, 1])})`,
            opacity: cardIn,
          }}
        >
          {/* Card Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 20,
                background: 'linear-gradient(135deg, #f3b32b 0%, #dc8316 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'Georgia, serif',
                fontWeight: 900,
                fontSize: 34,
                color: '#fffdf8',
              }}
            >
              01
            </div>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 900,
                fontSize: 54,
                letterSpacing: '0.1em',
                color: '#241a12',
              }}
            >
              职场社交 · 七分底线 + 三分惊喜
            </div>
          </div>

          {/* Two-Column Action Contrast */}
          <div style={{ display: 'flex', gap: 44, flex: 1, marginTop: 34, alignItems: 'stretch' }}>
            {/* Left Side: Wrong vs Right */}
            <div style={{ flex: 1.35, display: 'flex', flexDirection: 'column', gap: 28, justifyContent: 'center' }}>
              <div
                style={{
                  padding: '28px 34px',
                  borderRadius: 22,
                  background: '#f5f7fa',
                  border: '2px solid #c8d4e0',
                  opacity: wrongIn,
                  transform: `translateX(${(1 - wrongIn) * -32}px)`,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 700,
                    fontSize: 32,
                    color: '#9c4242',
                    marginBottom: 12,
                  }}
                >
                  <span>×</span>
                  <span>一上来有求必应</span>
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 700,
                    fontSize: 44,
                    color: '#5a6978',
                    lineHeight: 1.35,
                  }}
                >
                  把顺手帮忙熬成义务，停一次就结仇
                </div>
              </div>

              <div
                style={{
                  padding: '32px 36px',
                  borderRadius: 24,
                  background: 'linear-gradient(145deg, #fffaf0 0%, #fdecc8 100%)',
                  border: '3px solid #df8f20',
                  boxShadow: '0 16px 40px rgba(206, 134, 28, 0.18)',
                  opacity: rightIn,
                  transform: `translateY(${(1 - rightIn) * 28}px)`,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 700,
                    fontSize: 32,
                    color: '#b8620c',
                    marginBottom: 14,
                  }}
                >
                  <span>✓</span>
                  <span>温和设界，关键时搭把手</span>
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 900,
                    fontSize: 48,
                    lineHeight: 1.35,
                    color: '#231910',
                  }}
                >
                  守住<span style={{ color: '#c4640c' }}>七分礼貌底线</span>，
                  <br />
                  每次出手都是惊喜加分
                </div>
              </div>
            </div>

            {/* Right Side: Live Illustrated Xiaolin With Rising 70% -> 95% Arc */}
            <div
              style={{
                flex: 0.72,
                borderRadius: 26,
                background: 'radial-gradient(ellipse 90% 80% at 50% 40%, #fffaf0 0%, #f6e7c6 100%)',
                border: '2px solid rgba(216, 152, 54, 0.42)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-end',
                overflow: 'hidden',
                position: 'relative',
                opacity: rightIn,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 24,
                  padding: '8px 24px',
                  borderRadius: 999,
                  background: '#ffffff',
                  border: '2px solid #df8f20',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 700,
                  fontSize: 28,
                  color: '#b8620c',
                }}
              >
                好感跃升 {Math.round(70 + riseProg * 25)}%
              </div>
              <svg width="420" height="460" viewBox="0 0 420 460">
                {/* Rising background golden arrow with crisp sculpted arrowhead behind Xiaolin */}
                <path
                  d="M 54 378 Q 186 322 350 132"
                  fill="none"
                  stroke="#e8a236"
                  strokeWidth="8"
                  strokeLinecap="round"
                  opacity="0.44"
                  pathLength={100}
                  strokeDashoffset={100 * (1 - riseProg)}
                />
                {riseProg > 0.82 && (
                  <path
                    d="M 326 134 L 352 128 L 352 154"
                    fill="none"
                    stroke="#de8e1c"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={interpolate(riseProg, [0.82, 1], [0, 0.72])}
                  />
                )}
                <XiaolinCharacter
                  x={198}
                  y={316}
                  scale={0.86}
                  mood={riseProg > 0.55 ? 'helping_warm' : 'calm_boundary'}
                  frame={frame}
                />
              </svg>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // PLAYBOOK 02 (local f142..f284): INTIMATE RELATIONSHIPS — GROW WARM OVER TIME
  // =========================================================================
  const f2 = frame - 142;
  const card2In = spring({ frame: f2, fps, config: { damping: 15, stiffness: 145 } });
  const leftIn = spring({ frame: Math.max(0, f2 - 12), fps, config: { damping: 15, stiffness: 155 } });
  const rightIn = spring({ frame: Math.max(0, f2 - 42), fps, config: { damping: 14, stiffness: 160 } });
  const stairProg = interpolate(f2, [54, 114], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const STAGES = [
    { name: '初识', h: 52, col: '#f0ce8c' },
    { name: '默契', h: 86, col: '#eab254' },
    { name: '相伴', h: 122, col: '#e19228' },
    { name: '余生', h: 160, col: '#cf7010' },
  ];

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 88% 82% at 50% 44%, #fffdf7 0%, #f5ebd7 64%, #e9d7b5 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <WarmthSunbeams warmth={1} opacity={0.40} />
      <WarmthFloatingMotes frame={frame} warm count={14} />

      <div
        style={{
          width: 1560,
          height: 780,
          borderRadius: 34,
          background: '#fffdf9',
          border: '3px solid #dc9738',
          boxShadow: '0 28px 76px rgba(146, 98, 34, 0.16), 0 0 0 10px rgba(244, 206, 134, 0.22)',
          padding: '48px 66px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transform: `scale(${interpolate(card2In, [0, 1], [0.92, 1])})`,
          opacity: card2In,
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 20,
              background: 'linear-gradient(135deg, #f3b32b 0%, #dc8316 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Georgia, serif',
              fontWeight: 900,
              fontSize: 34,
              color: '#fffdf8',
            }}
          >
            02
          </div>
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 54,
              letterSpacing: '0.1em',
              color: '#241a12',
            }}
          >
            亲密关系 · 细水长流，由慢渐暖
          </div>
        </div>

        {/* Contrast Layout: High-Start Burnout vs Gradually Rising Warmth */}
        <div style={{ display: 'flex', gap: 46, flex: 1, marginTop: 34, alignItems: 'stretch' }}>
          {/* Left: Burnout */}
          <div
            style={{
              flex: 0.88,
              borderRadius: 26,
              background: '#f3f6fa',
              border: '2px solid #c6d3e1',
              padding: '34px 36px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              opacity: leftIn,
              transform: `translateY(${(1 - leftIn) * 24}px)`,
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: 32,
                color: '#9c4242',
              }}
            >
              × 开局透支 100%
            </div>

            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 900,
                fontSize: 44,
                color: '#46586b',
                lineHeight: 1.42,
              }}
            >
              高开低走，
              <br />
              回归日常就被误解冷淡
            </div>

            <div
              style={{
                padding: '16px 24px',
                borderRadius: 16,
                background: '#fdeeee',
                border: '2px dashed #df8f8f',
                fontFamily: 'Georgia, serif',
                fontWeight: 900,
                fontSize: 36,
                color: '#c43434',
                textAlign: 'center',
              }}
            >
              100% → 70%（失落）
            </div>
          </div>

          {/* Right: Warm Escalating Steps */}
          <div
            style={{
              flex: 1.25,
              borderRadius: 26,
              background: 'linear-gradient(155deg, #fffbf2 0%, #fdefcf 100%)',
              border: '3px solid #df8f20',
              boxShadow: '0 18px 46px rgba(196, 130, 28, 0.16)',
              padding: '32px 40px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              opacity: rightIn,
              transform: `translateY(${(1 - rightIn) * 24}px)`,
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: 32,
                color: '#b4600c',
              }}
            >
              ✓ 把偏爱和惊喜留给时间
            </div>

            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 900,
                fontSize: 44,
                color: '#251a10',
                lineHeight: 1.35,
              }}
            >
              在相处里<span style={{ color: '#c8640a' }}>越处越暖</span>，好感持续递增
            </div>

            {/* 4 Ascending Warmth Pillars: 初识 -> 默契 -> 相伴 -> 余生 */}
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: 22,
                height: 210,
                paddingTop: 12,
              }}
            >
              {STAGES.map((st, idx) => {
                const segProg = interpolate(stairProg, [idx * 0.2, idx * 0.2 + 0.42], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                return (
                  <div
                    key={st.name}
                    style={{
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        width: '100%',
                        height: Math.max(14, st.h * segProg),
                        borderRadius: '14px 14px 6px 6px',
                        background: st.col,
                        boxShadow:
                          idx === 3 ? '0 10px 24px rgba(207, 112, 16, 0.28)' : 'none',
                      }}
                    />
                    <div
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontWeight: 900,
                        fontSize: 30,
                        color: idx === 3 ? '#b85a08' : '#5e4934',
                      }}
                    >
                      {st.name}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
