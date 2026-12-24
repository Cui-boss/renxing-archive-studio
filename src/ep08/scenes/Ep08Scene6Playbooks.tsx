import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BoulevardMotes,
  BoulevardSunbeams,
  BystanderFigure,
} from '../components/PovWorldPrimitives';

/**
 * Scene 6 (50.00s - 59.47s, global f1500..f1784, local f0..f284):
 * TWO CRYSTAL-CLEAR EVERYDAY PLAYBOOK CARDS (Mode B — 100% hidden bottom sub!)
 * One scene = one crystal-clear visual lesson, huge phone-readable typography (>= 44px):
 *  - Playbook 01 (local f0..f141): 现实求助 · 锁定特征
 *      ❌ 对着人群喊“谁能帮帮我！”  ->  ✓ “穿黄外套的大哥，请帮我扶一下 / 打 120！”
 *  - Playbook 02 (local f142..f284): 职场推进 · 直接 @ 具体人
 *      ❌ 群里问“谁有空看下文档？”(已读 68 · 0 回复) -> ✓ “@林明 麻烦三点前帮看下第 2 页” -> Instant gold reply!
 */
export const Ep08Scene6Playbooks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isPlaybook2 = frame >= 142;

  // =========================================================================
  // PLAYBOOK 01 (local f0..f141): STREET SPECIFIC FEATURE CALLOUT
  // =========================================================================
  if (!isPlaybook2) {
    const cardIn = spring({ frame, fps, config: { damping: 15, stiffness: 145 } });
    const wrongIn = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 15, stiffness: 155 } });
    const rightIn = spring({ frame: Math.max(0, frame - 46), fps, config: { damping: 14, stiffness: 155 } });
    const heroStep = spring({ frame: Math.max(0, frame - 66), fps, config: { damping: 14, stiffness: 135 } });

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
        <BoulevardSunbeams warmth={1} opacity={0.40} />
        <BoulevardMotes frame={frame} warm count={14} />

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
              现实求助 · 锁定特征
            </div>
          </div>

          {/* Two-Column Action Contrast */}
          <div style={{ display: 'flex', gap: 44, flex: 1, marginTop: 34, alignItems: 'stretch' }}>
            {/* Left Side: Wrong vs Right Scripts */}
            <div style={{ flex: 1.35, display: 'flex', flexDirection: 'column', gap: 28, justifyContent: 'center' }}>
              {/* Wrong Way */}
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
                  <span>对着人群喊，人人都在等别人</span>
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 700,
                    fontSize: 48,
                    color: '#5a6978',
                    textDecoration: 'line-through',
                    textDecorationColor: '#c94c4c',
                    textDecorationThickness: '3px',
                  }}
                >
                  “谁能帮帮我！”
                </div>
              </div>

              {/* Right Way */}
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
                  <span>直视并锁定具体特征</span>
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 900,
                    fontSize: 52,
                    lineHeight: 1.32,
                    color: '#231910',
                  }}
                >
                  “<span style={{ color: '#c4640c' }}>穿黄外套的大哥</span>，
                  <br />
                  请帮我扶一下 / 打 120！”
                </div>
              </div>
            </div>

            {/* Right Side: Live Illustrated Yellow Jacket Hero Stepping Instantly Forward! */}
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
                100% 立刻上前
              </div>
              <svg width="420" height="460" viewBox="0 0 420 460">
                <BystanderFigure
                  x={210}
                  y={425}
                  scale={0.86 + heroStep * 0.14}
                  variant="yellow_jacket"
                  mood="warm_smile"
                  pose={heroStep > 0.5 ? 'stepping_forward' : 'standing'}
                  eyeLook={0}
                  frame={frame}
                  highlightGold={heroStep * 0.85}
                />
              </svg>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // PLAYBOOK 02 (local f142..f284): WORK GROUP DIRECT @ SPECIFIC PERSON!
  // =========================================================================
  const f2 = frame - 142;
  const card2In = spring({ frame: f2, fps, config: { damping: 15, stiffness: 145 } });
  const oldIn = spring({ frame: Math.max(0, f2 - 12), fps, config: { damping: 15, stiffness: 155 } });
  const sendIn = spring({ frame: Math.max(0, f2 - 42), fps, config: { damping: 14, stiffness: 160 } });
  const replyIn = spring({ frame: Math.max(0, f2 - 76), fps, config: { damping: 13, stiffness: 185 } });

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
      <BoulevardSunbeams warmth={1} opacity={0.40} />
      <BoulevardMotes frame={frame} warm count={14} />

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
            职场推进 · 直接 @ 具体人
          </div>
        </div>

        {/* Contrast Layout: Old Group Message vs Direct @ + Instant 1s Reply */}
        <div style={{ display: 'flex', gap: 46, flex: 1, marginTop: 34, alignItems: 'stretch' }}>
          {/* Left: Vague Group Callout -> Silence */}
          <div
            style={{
              flex: 0.88,
              borderRadius: 26,
              background: '#f3f6fa',
              border: '2px solid #c6d3e1',
              padding: '34px 34px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              opacity: oldIn,
              transform: `translateY(${(1 - oldIn) * 24}px)`,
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
              × 群里群发求助
            </div>

            <div
              style={{
                padding: '24px 28px',
                borderRadius: 20,
                background: '#ffffff',
                border: '1.5px solid #d5dfe9',
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                fontSize: 42,
                color: '#5c6b7a',
                lineHeight: 1.4,
              }}
            >
              “谁有空看下文档？”
            </div>

            <div
              style={{
                padding: '16px 26px',
                borderRadius: 16,
                background: '#fdeeee',
                border: '2px dashed #df8f8f',
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: 34,
                color: '#c43434',
                textAlign: 'center',
              }}
            >
              已读 68 · 0 回复
            </div>
          </div>

          {/* Right: Direct @ Specific Person -> Instant Warm Reply! */}
          <div
            style={{
              flex: 1.25,
              borderRadius: 26,
              background: 'linear-gradient(155deg, #fffbf2 0%, #fdefcf 100%)',
              border: '3px solid #df8f20',
              boxShadow: '0 18px 46px rgba(196, 130, 28, 0.16)',
              padding: '34px 38px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              opacity: sendIn,
              transform: `translateY(${(1 - sendIn) * 24}px)`,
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
              ✓ 明确姓名 + 明确小动作
            </div>

            {/* Sent Bubble */}
            <div
              style={{
                alignSelf: 'flex-end',
                maxWidth: '98%',
                padding: '24px 30px',
                borderRadius: '22px 6px 22px 22px',
                background: '#ffffff',
                border: '2px solid #df9b34',
                fontFamily: 'var(--font-serif)',
                fontWeight: 900,
                fontSize: 40,
                lineHeight: 1.35,
                whiteSpace: 'nowrap',
                color: '#231a12',
              }}
            >
              <span style={{ color: '#c8680e' }}>@林明</span> 麻烦三点前看下第 2 页
            </div>

            {/* Instant Golden Reply Bubble! */}
            <div
              style={{
                alignSelf: 'flex-start',
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                opacity: replyIn,
                transform: `scale(${interpolate(replyIn, [0, 1], [0.84, 1])})`,
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  background: '#f4b830',
                  border: '3px solid #fffdf8',
                  boxShadow: '0 6px 18px rgba(192, 126, 20, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 900,
                  fontSize: 28,
                  color: '#2a1d0c',
                }}
              >
                林明
              </div>
              <div
                style={{
                  padding: '20px 32px',
                  borderRadius: '6px 22px 22px 22px',
                  background: 'linear-gradient(135deg, #2d8a5e 0%, #3aa371 100%)',
                  boxShadow: '0 12px 30px rgba(45, 138, 94, 0.24)',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 700,
                  fontSize: 42,
                  color: '#ffffff',
                }}
              >
                收到！马上看 ✓
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
