import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import {
  DaylightBeams,
  WhiteBearLawCrest,
} from '../components/WhiteBearStoryPrimitives';

/**
 * Scene 8 (67.60s - 69.80s, global f2028..f2093, exact 2.20s / 66 frames!):
 * End-of-Video Pause-to-Read Academic Source & Principle Card! (Mode B — zero bottom sub!)
 *  - Crisp 7-frame reveal, then holds 100% razor-sharp opacity through the VERY LAST FRAME
 *    (ZERO fade-out / fade-to-black so viewers can pause and screenshot cleanly!).
 */
export const Ep10Scene8ArchiveCard: React.FC = () => {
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
      <DaylightBeams mode="warm" opacity={0.34} />

      <div
        style={{
          width: 1580,
          minHeight: 840,
          borderRadius: 32,
          background: '#fffdf8',
          border: '3px solid #d69640',
          boxShadow:
            '0 28px 80px rgba(124, 88, 38, 0.16), 0 0 0 10px rgba(242, 206, 140, 0.22)',
          padding: '50px 78px 48px',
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
            人性档案 Archive · 第 10 期
          </div>
        </div>

        {/* Title Header + WhiteBearLawCrest */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '2px solid rgba(208, 166, 108, 0.36)',
            paddingBottom: 20,
            marginTop: 14,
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
              白熊效应
            </div>
            <div
              style={{
                fontFamily: 'Georgia, serif',
                fontWeight: 700,
                fontSize: 28,
                letterSpacing: '0.18em',
                color: '#b66c16',
              }}
            >
              WHITE BEAR EFFECT
            </div>
          </div>

          <WhiteBearLawCrest size={104} />
        </div>

        {/* Section 1: Core Principle */}
        <div style={{ marginTop: 22 }}>
          <div
            style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 700,
              fontSize: 30,
              letterSpacing: '0.12em',
              color: '#c46a14',
              marginBottom: 12,
            }}
          >
            【核心原理】
          </div>
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 600,
              fontSize: 33,
              lineHeight: 1.58,
              letterSpacing: '0.03em',
              color: '#2d231a',
            }}
          >
            心理学中的白熊效应又称
            <span style={{ color: '#c43838', fontWeight: 900 }}>
              「讽刺过程理论（Ironic Process Theory）」
            </span>
            ：当我们刻意压抑某个念头或情绪时，大脑潜意识的“监控系统”必须持续搜寻它是否出现，反而不断激活该念头，并在停止压抑后触发更强烈的反弹效应。与其强行对抗，不如用具体正向行动替换注意力，让监控系统自然关闭。
          </div>
        </div>

        {/* Section 2: Verified Academic Sources */}
        <div
          style={{
            marginTop: 22,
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
              marginBottom: 12,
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
              fontSize: 24,
              lineHeight: 1.5,
              color: '#3e3125',
            }}
          >
            <div>
              • <strong>Daniel M. Wegner, David J. Schneider, Samuel R. Carter &amp; Teri L. White (1987)</strong> ·{' '}
              <em>Paradoxical Effects of Thought Suppression</em>,{' '}
              <em>Journal of Personality and Social Psychology</em>, 53(1), 5–13（经典五分钟白熊按铃抑制实验，证实强行压抑不仅难以清零且在解禁后引发显著反弹；实验二亦证实单一专注替代目标可有效缓解反弹）。
            </div>
            <div>
              • <strong>Daniel M. Wegner (1994)</strong> ·{' '}
              <em>Ironic Processes of Mental Control</em>,{' '}
              <em>Psychological Review</em>, 101(1), 34–52（系统提出双系统“讽刺过程理论”模型）。
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
