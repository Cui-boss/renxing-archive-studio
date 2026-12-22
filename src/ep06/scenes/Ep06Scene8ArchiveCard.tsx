import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { DaylightSunbeams, OrangeCat } from '../components/StoryCharacters';

/**
 * Scene 8 (66.80s - 69.00s, f2004..f2069, exact 2.20s!):
 * User-Requested End-of-Video Pause-to-Read Academic Source & Principle Card!
 *  - Fast crisp 7-frame reveal, then holds 100% razor-sharp opacity through the VERY LAST FRAME
 *    (ZERO fade-out / fade-to-black so viewers can pause effortlessly at any point in the last 2s!).
 *  - Bright editorial archival index card matching the episode's unified sunlit warmth.
 */
export const Ep06Scene8ArchiveCard: React.FC = () => {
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
      <DaylightSunbeams warmth={1} opacity={0.34} />

      {/* Main Editorial Archival Index Card */}
      <div
        style={{
          width: 1580,
          minHeight: 840,
          borderRadius: 32,
          background: '#fffdf8',
          border: '3px solid #d69640',
          boxShadow:
            '0 28px 80px rgba(124, 88, 38, 0.16), 0 0 0 10px rgba(242, 206, 140, 0.22)',
          padding: '54px 78px 52px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          opacity: cardReveal,
          transform: `scale(${cardScale})`,
        }}
      >
        {/* Subtle inner hairline frame */}
        <div
          style={{
            position: 'absolute',
            inset: 16,
            borderRadius: 22,
            border: '1.5px solid rgba(214, 150, 64, 0.34)',
            pointerEvents: 'none',
          }}
        />

        {/* Top Row: Pause-to-Read Badge + Brand Footer Label */}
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
            人性档案 Archive · 第 06 期
          </div>
        </div>

        {/* Title Header + Tiny Purring Cat Emblem */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '2px solid rgba(208, 166, 108, 0.36)',
            paddingBottom: 24,
            marginTop: 18,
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
              踢猫效应
            </div>
            <div
              style={{
                fontFamily: 'Georgia, serif',
                fontWeight: 700,
                fontSize: 28,
                letterSpacing: '0.18em',
                color: '#b57428',
              }}
            >
              KICK THE CAT EFFECT
            </div>
          </div>

          <svg width="132" height="92" viewBox="-74 -58 148 110">
            <OrangeCat x={8} y={14} scale={0.95} mood="purring" frame={2004 + frame} />
          </svg>
        </div>

        {/* Section 1: Concise Principle Explanation */}
        <div style={{ marginTop: 26 }}>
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
              lineHeight: 1.62,
              letterSpacing: '0.03em',
              color: '#2d231a',
            }}
          >
            心理学中称为
            <span style={{ color: '#c43838', fontWeight: 900 }}>
              「替代性攻击（Displaced Aggression）」
            </span>
            ：当个体因外界挫折产生愤怒，却因地位或风险无法向原始对象宣泄时，会无意识地将负面情绪转移给更安全、更弱小或更亲近的对象，形成层层向下传导的情绪链条。
          </div>
        </div>

        {/* Section 2: Verified Academic Sources */}
        <div
          style={{
            marginTop: 26,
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
              fontSize: 27,
              lineHeight: 1.5,
              color: '#3e3125',
            }}
          >
            <div>
              • <strong>Dollard, Doob, Miller, Mowrer &amp; Sears (1939)</strong> ·{' '}
              <em>Frustration and Aggression</em>（挫折-攻击假说）
            </div>
            <div>
              • <strong>Marcus-Newhall, Pedersen, Carlson &amp; Miller (2000)</strong> ·{' '}
              <em>Journal of Personality and Social Psychology</em>, 78(4), 670–689
              （替代性攻击元分析研究，证实该效应稳健显著，平均效应量 r = +0.54）
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
