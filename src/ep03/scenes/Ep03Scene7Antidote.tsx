import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BlazingText } from '../../components/CinemaVfx';
import { AbyssalWaterCanvas } from '../components/AbyssalWaterCanvas';

/**
 * Scene 7 (global frames 1584..1846, local 0..262, 52.80s - 61.53s):
 * Actionable Sober Framework — THE THREE ZERO-RESET QUESTIONS -> GOLDEN DAWN HORIZON:
 *  - 7A (0..166):   Three spacious dark-gold glass editorial cards arrive sequentially on the beat,
 *                   ultra-crisp 44px–46px Songti typography, zero particle clutter (subtitle hides at local 49!).
 *  - 7B (167..262): Pure cinema exhale — a serene golden dawn sun rises above a mirror-calm sea,
 *                   paired with calm sculptural typography "今天，就是你余生的第一天".
 */
export const Ep03Scene7Antidote: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 1584 + local;
  const { fps } = useVideoConfig();

  // =========================================================================
  // SUB-SCENE 7A (0..166f): Three Clean Sober Self-Check Cards
  // =========================================================================
  if (local < 167) {
    const cards = [
      {
        start: 18,
        num: '01',
        question: '如果今天重新开始，我还会选它吗？',
        verdict: '不选 → 立刻停',
      },
      {
        start: 66,
        num: '02',
        question: '我留下来是因为未来，还是因为不甘？',
        verdict: '不甘 → 是陷阱',
      },
      {
        start: 114,
        num: '03',
        question: '把过去当成学费，今天就是起点。',
        verdict: '清零 → 轻装走',
      },
    ];

    return (
      <AbsoluteFill style={{ backgroundColor: '#020408', overflow: 'hidden' }}>
        <AbyssalWaterCanvas
          frame={globalFrame}
          warmth={0.78}
          surfaceY={null}
          underwaterRays={0.48}
          bubbleCount={48}
          bubbleSpeed={0.6}
          bubbleOpacity={0.34}
        />

        {/* Top Clean Section Eyebrow */}
        <div
          style={{
            position: 'absolute',
            top: 96,
            left: 0,
            right: 0,
            textAlign: 'center',
            opacity: interpolate(local, [0, 14], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 48,
              letterSpacing: '0.16em',
              color: '#ffe094',
              textShadow: '0 4px 20px rgba(0,0,0,0.9)',
            }}
          >
            归零止损 · 清醒三问
          </div>
        </div>

        {/* 3 Spacious Dark-Gold Glass Cards (y = 200..825, clean safe margins all around!) */}
        <div
          style={{
            position: 'absolute',
            left: 140,
            right: 140,
            top: 205,
            display: 'flex',
            flexDirection: 'column',
            gap: 34,
          }}
        >
          {cards.map((c, idx) => {
            const p = spring({
              frame: Math.max(0, local - c.start),
              fps,
              config: { damping: 16, stiffness: 132 },
            });
            if (local < c.start) return null;

            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '38px 46px',
                  borderRadius: 18,
                  background:
                    'linear-gradient(105deg, rgba(28, 21, 12, 0.90) 0%, rgba(11, 13, 18, 0.94) 100%)',
                  border: '1.8px solid rgba(244, 198, 98, 0.56)',
                  boxShadow:
                    '0 22px 54px rgba(0,0,0,0.84), inset 0 0 36px rgba(246,192,76,0.08)',
                  opacity: p,
                  transform: `translateY(${(1 - p) * 28}px)`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
                  <div
                    style={{
                      fontFamily: 'Georgia, serif',
                      fontWeight: 900,
                      fontSize: 54,
                      color: '#f5c660',
                      minWidth: 74,
                      textShadow: '0 0 22px rgba(245,198,96,0.45)',
                    }}
                  >
                    {c.num}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontWeight: 900,
                      fontSize: 46,
                      letterSpacing: '0.04em',
                      color: '#fff8ea',
                      textShadow: '0 3px 14px rgba(0,0,0,0.9)',
                    }}
                  >
                    {c.question}
                  </div>
                </div>

                {/* Right Golden Action Pill */}
                <div
                  style={{
                    padding: '14px 28px',
                    borderRadius: 12,
                    background: 'rgba(246, 194, 78, 0.16)',
                    border: '1.6px solid rgba(255, 214, 114, 0.72)',
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 900,
                    fontSize: 38,
                    letterSpacing: '0.06em',
                    color: '#ffd978',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {c.verdict}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // SUB-SCENE 7B (167..262f): Serene Golden Dawn Waterline + Monumental Exhale
  // =========================================================================
  const t = local - 167; // 0..95
  const titleP = spring({ frame: Math.max(0, t - 4), fps, config: { damping: 18, stiffness: 105 } });
  const sunY = interpolate(t, [0, 95], [690, 595]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#020408', overflow: 'hidden' }}>
      <AbyssalWaterCanvas
        frame={globalFrame}
        warmth={1.0}
        surfaceY={635}
        underwaterRays={0}
        bubbleCount={34}
        bubbleSpeed={0.45}
        bubbleOpacity={0.28}
        dawnSun={{ x: 960, y: sunY, radius: 155, intensity: 0.96 }}
        waterRipple={{ x: 960, y: 695, age: t + 10, intensity: 0.72 }}
      />

      {/* Quiet Sculptural Dawn Aphorism Floating in Open Dark-Gold Sky (Subtitles Hidden!) */}
      <div
        style={{
          position: 'absolute',
          top: 235,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
          opacity: titleP,
          transform: `translateY(${(1 - titleP) * 26}px)`,
        }}
      >
        <BlazingText text="今天，就是你余生的第一天" fontSize={98} tone="gold" />
        <div
          style={{
            width: interpolate(t, [8, 48], [0, 560], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            height: 2,
            background:
              'linear-gradient(90deg, transparent, #f5c660 24%, #fff4d2 50%, #f5c660 76%, transparent)',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
