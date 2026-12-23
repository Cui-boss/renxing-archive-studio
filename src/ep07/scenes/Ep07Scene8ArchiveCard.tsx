import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { CobraCoinCrest, SandstoneSunbeams } from '../components/CobraStoryPrimitives';

/**
 * Scene 8 (67.60s - 69.80s, global f2028..f2093, exact 2.20s / 66 frames!):
 * End-of-Video Pause-to-Read Academic Source & Principle Card!
 *  - Crisp 7-frame reveal, then holds 100% razor-sharp opacity through the VERY LAST FRAME
 *    (ZERO fade-out / fade-to-black so viewers can pause and screenshot effortlessly!).
 */
export const Ep07Scene8ArchiveCard: React.FC = () => {
  const frame = useCurrentFrame();

  const cardReveal = interpolate(frame, [0, 7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cardScale = interpolate(frame, [0, 7], [0.97, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 90% 80% at 50% 42%, #faf3e4 0%, #f1e3ca 68%, #e4cfa9 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <SandstoneSunbeams mode="golden" opacity={0.34} />

      <div
        style={{
          width: 1580,
          minHeight: 840,
          borderRadius: 32,
          background: '#fffdf8',
          border: '3px solid #d69640',
          boxShadow:
            '0 28px 80px rgba(124, 88, 38, 0.16), 0 0 0 10px rgba(242, 206, 140, 0.22)',
          padding: '52px 78px 50px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          opacity: cardReveal,
          transform: `scale(${cardScale})`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 16,
            borderRadius: 22,
            border: '1.5px solid rgba(214, 150, 64, 0.34)',
            pointerEvents: 'none',
          }}
        />

        {/* Top Row: Pause-to-Read Badge + Brand Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              padding: '9px 26px',
              borderRadius: 999,
              background: 'rgba(214, 134, 34, 0.14)',
              border: '1.5px solid rgba(214, 134, 34, 0.44)',
              fontFamily: 'var(--font-sans)',
              fontWeight: 700,
              fontSize: 26,
              letterSpacing: '0.14em',
              color: '#b46210',
            }}
          >
            档案注脚 · 可暂停阅读
          </div>

          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: 26,
              letterSpacing: '0.12em',
              color: '#7d654b',
            }}
          >
            人性档案 Archive · 第 07 期
          </div>
        </div>

        {/* Title Header + Emerald-Gold Cobra Coin Crest */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '2px solid rgba(208, 166, 108, 0.36)',
            paddingBottom: 22,
            marginTop: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 26 }}>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 900,
                fontSize: 66,
                letterSpacing: '0.1em',
                color: '#241a12',
              }}
            >
              眼镜蛇效应
            </div>
            <div
              style={{
                fontFamily: 'Georgia, serif',
                fontWeight: 700,
                fontSize: 28,
                letterSpacing: '0.18em',
                color: '#297a56',
              }}
            >
              COBRA EFFECT
            </div>
          </div>

          <CobraCoinCrest size={102} />
        </div>

        {/* Section 1: Core Principle */}
        <div style={{ marginTop: 24 }}>
          <div
            style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 700,
              fontSize: 30,
              letterSpacing: '0.12em',
              color: '#c46a14',
              marginBottom: 14,
            }}
          >
            【核心原理】
          </div>
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 600,
              fontSize: 34,
              lineHeight: 1.6,
              letterSpacing: '0.03em',
              color: '#2d231a',
            }}
          >
            行为经济学中称为
            <span style={{ color: '#c43838', fontWeight: 900 }}>
              「逆向激励（Perverse Incentive）」
            </span>
            ：当奖励机制只针对“消除表面问题”，而非真正想要的长远结果时，趋利的人性会顺着规则钻空子、主动制造更多问题来套利，最终导致事与愿违、越治越糟。
          </div>
        </div>

        {/* Section 2: Verified Academic Sources */}
        <div
          style={{
            marginTop: 24,
            padding: '24px 32px',
            borderRadius: 18,
            background: '#faf4e8',
            border: '1.5px solid rgba(208, 166, 108, 0.36)',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 700,
              fontSize: 28,
              letterSpacing: '0.12em',
              color: '#9e621c',
              marginBottom: 14,
            }}
          >
            【学术出处】
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              fontFamily: 'var(--font-sans)',
              fontWeight: 500,
              fontSize: 26,
              lineHeight: 1.5,
              color: '#3e3125',
            }}
          >
            <div>
              • <strong>Horst Siebert (2001)</strong> ·{' '}
              <em>Der Kobra-Effekt: Wie man Irrwege der Wirtschaftspolitik vermeidet</em>
              （德国经济学家正式命名，以德里悬赏捕蛇反致蛇患失控案例阐释逆向激励）
            </div>
            <div>
              • <strong>相关制度设计定律</strong>：
              <strong>Charles Goodhart (1975) / Marilyn Strathern (1997)</strong> ·{' '}
              古德哈特定律（当一项衡量指标本身变成考核目标时，它就不再是好指标）
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
