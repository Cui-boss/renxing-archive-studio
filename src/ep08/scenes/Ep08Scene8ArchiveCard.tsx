import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import {
  BoulevardSunbeams,
  BystanderSpotlightCrest,
} from '../components/PovWorldPrimitives';

/**
 * Scene 8 (67.60s - 69.80s, global f2028..f2093, exact 2.20s / 66 frames!):
 * End-of-Video Pause-to-Read Academic Source & Principle Card! (Mode B — zero bottom sub!)
 *  - Crisp 7-frame reveal, then holds 100% razor-sharp opacity through the VERY LAST FRAME
 *    (ZERO fade-out / fade-to-black so viewers can pause and screenshot cleanly!).
 */
export const Ep08Scene8ArchiveCard: React.FC = () => {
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
      <BoulevardSunbeams warmth={1} opacity={0.34} />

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
            人性档案 Archive · 第 08 期
          </div>
        </div>

        {/* Title Header + Bystander Spotlight Crest */}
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
              旁观者效应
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
              BYSTANDER EFFECT
            </div>
          </div>

          <BystanderSpotlightCrest size={104} />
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
            社会心理学中核心机制为
            <span style={{ color: '#c43838', fontWeight: 900 }}>
              「责任分散（Diffusion of Responsibility）」
            </span>
            ：当现场人数增多时，每个人分摊到的心理责任随之被摊薄，潜意识默认“别人会去处理”，从而引发群体观望与集体沉默；一旦明确锁定具体个体，责任重新聚焦，沉默便会迅速瓦解。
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
              fontSize: 25,
              lineHeight: 1.48,
              color: '#3e3125',
            }}
          >
            <div>
              • <strong>John M. Darley &amp; Bibb Latané (1968)</strong> ·{' '}
              <em>Bystander Intervention in Emergencies: Diffusion of Responsibility</em>,{' '}
              <em>Journal of Personality and Social Psychology</em>, 8(4), 377–383
              （经典紧急施救实验：独自在场施救率 <strong>85%</strong>，1 位旁观者在场降至{' '}
              <strong>62%</strong>，4 位旁观者在场骤降至 <strong>31%</strong>）
            </div>
            <div>
              • <strong>Bibb Latané &amp; John M. Darley (1968)</strong> ·{' '}
              <em>Group Inhibition of Bystander Intervention in Emergencies</em>,{' '}
              <em>Journal of Personality and Social Psychology</em>, 10(3), 215–221
              （经典烟雾房间实验进一步证实群体观望抑制）
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
