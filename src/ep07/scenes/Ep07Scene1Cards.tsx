import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CobraCoinCrest, DaylightMotes, SandstoneSunbeams } from '../components/CobraStoryPrimitives';

const DECK_CARDS = [
  { num: '02', title: '聚光灯效应', en: 'SPOTLIGHT' },
  { num: '04', title: '电梯地铁理论', en: 'ELEVATOR' },
  { num: '05', title: '宜家效应', en: 'IKEA EFFECT' },
  { num: '06', title: '踢猫效应', en: 'KICK THE CAT' },
  { num: '07', title: '眼镜蛇效应', en: 'COBRA EFFECT', hero: true },
];

/**
 * Scene 1 (2.80s - 6.13s, global f84..f183, local f0..f99):
 * Bright Morning Ivory-Gold 5-Card Draw Ritual! (Mode B — 100% hidden bottom subtitle)
 *  - local f0..f68: 5 sunlit cream-parchment & gold cards fan out cleanly; scan locks onto NO.07 《眼镜蛇效应》 at f56.
 *  - local f72..f99: Monumental Bright Sunlit Horizontal Hero Plaque locks cleanly with CobraCoinCrest!
 */
export const Ep07Scene1Cards: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scanIdx = interpolate(
    frame,
    [10, 20, 30, 40, 50, 58],
    [0, 1, 2, 3, 4, 4],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const lockProgress = spring({
    frame: Math.max(0, frame - 54),
    fps,
    config: { damping: 14, stiffness: 135 },
  });

  const plaqueReveal = spring({
    frame: Math.max(0, frame - 72),
    fps,
    config: { damping: 15, stiffness: 150 },
  });

  const deckExitOpacity = interpolate(frame, [68, 76], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 84% 72% at 50% 34%, #fffaf0 0%, #f6ecd9 58%, #ebd9b4 100%)',
        overflow: 'hidden',
      }}
    >
      <SandstoneSunbeams mode="warm" opacity={0.44} />
      <DaylightMotes frame={frame} count={16} />

      {/* Subtle architectural arch linework */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.22 }}
      >
        <rect x="210" y="92" width="1500" height="860" rx="30" fill="none" stroke="#c89e64" strokeWidth="2.8" />
        <path d="M 520 952 L 520 340 Q 960 110 1400 340 L 1400 952" fill="none" stroke="#c89e64" strokeWidth="2" />
      </svg>

      {/* Top Series Header during 5-card draw */}
      <div
        style={{
          position: 'absolute',
          top: 86,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 18,
          opacity: deckExitOpacity,
          fontFamily: 'var(--font-serif)',
          fontWeight: 700,
          fontSize: 32,
          letterSpacing: '0.24em',
          color: '#6b5134',
        }}
      >
        <span style={{ width: 64, height: 1.5, background: '#c99342', opacity: 0.7 }} />
        <span>人性定律 · 档案抽卡</span>
        <span style={{ width: 64, height: 1.5, background: '#c99342', opacity: 0.7 }} />
      </div>

      {/* 5 Bright Cream-Ivory & Brushed-Gold Series Cards */}
      {deckExitOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            paddingTop: 24,
            opacity: deckExitOpacity,
          }}
        >
          {DECK_CARDS.map((card, i) => {
            const fanIn = spring({
              frame: Math.max(0, frame - i * 2),
              fps,
              config: { damping: 14, stiffness: 135 },
            });
            const rel = i - 2; // -2, -1, 0, +1, +2
            const distToScan = Math.abs(scanIdx - i);
            const isHighlighted = distToScan < 0.45;
            const isLockedHero = Boolean(card.hero) && frame >= 54;

            const baseX = rel * 290 * fanIn;
            const baseY =
              Math.abs(rel) * 18 -
              (isHighlighted ? 26 : 0) -
              (isLockedHero ? lockProgress * 22 : 0);
            const rot = rel * 4.0 * (1 - (isLockedHero ? lockProgress : 0));
            const sc =
              (isLockedHero ? 1 + lockProgress * 0.14 : isHighlighted ? 1.05 : 0.96) *
              (frame >= 56 && !card.hero
                ? interpolate(frame, [56, 68], [1, 0.92], { extrapolateRight: 'clamp' })
                : 1);
            const dimOther =
              frame >= 56 && !card.hero
                ? interpolate(frame, [56, 68], [1, 0.36], { extrapolateRight: 'clamp' })
                : 1;

            return (
              <div
                key={card.num}
                style={{
                  position: 'absolute',
                  width: 252,
                  height: 392,
                  transform: `translate(${baseX}px, ${baseY}px) rotate(${rot}deg) scale(${sc})`,
                  opacity: fanIn * dimOther,
                  borderRadius: 22,
                  background: isLockedHero
                    ? 'linear-gradient(160deg, #fffdf8 0%, #fef2d6 60%, #f6dca6 100%)'
                    : 'linear-gradient(165deg, #fffcf6 0%, #f5ebd8 100%)',
                  border: isLockedHero
                    ? '3px solid #d48322'
                    : isHighlighted
                    ? '2.5px solid #d8963e'
                    : '1.8px solid rgba(176, 138, 86, 0.46)',
                  boxShadow: isLockedHero
                    ? '0 22px 54px rgba(196, 126, 36, 0.28), 0 0 0 6px rgba(242, 184, 78, 0.24)'
                    : isHighlighted
                    ? '0 16px 36px rgba(154, 108, 44, 0.20)'
                    : '0 10px 26px rgba(120, 96, 62, 0.12)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '28px 18px 28px',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    inset: 10,
                    borderRadius: 15,
                    border: isLockedHero
                      ? '1px solid rgba(212, 131, 34, 0.44)'
                      : '1px solid rgba(176, 138, 86, 0.22)',
                    pointerEvents: 'none',
                  }}
                />
                <div
                  style={{
                    fontFamily: 'Georgia, serif',
                    fontSize: 21,
                    letterSpacing: '0.18em',
                    color: isLockedHero ? '#247350' : '#9c7c52',
                    fontWeight: 700,
                  }}
                >
                  NO.{card.num}
                </div>

                <div
                  style={{
                    writingMode: 'vertical-rl',
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 900,
                    fontSize: card.title.length <= 5 ? 40 : 34,
                    letterSpacing: '0.16em',
                    color: isLockedHero ? '#241a12' : '#4a3c2f',
                    lineHeight: 1.1,
                  }}
                >
                  {card.title}
                </div>

                <div
                  style={{
                    fontFamily: 'Georgia, serif',
                    fontSize: 13,
                    letterSpacing: '0.18em',
                    color: isLockedHero ? '#b66b1a' : '#a88c68',
                    fontWeight: 600,
                  }}
                >
                  {card.en}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Bright Sunlit Horizontal Hero Plaque Reveal (local f72..f99) */}
      {frame >= 70 && (
        <AbsoluteFill
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              width: 1220,
              height: 500,
              borderRadius: 34,
              background: 'linear-gradient(155deg, #fffdf9 0%, #fcf4e4 62%, #f7e6c4 100%)',
              border: '3px solid #d68a2b',
              boxShadow:
                '0 32px 84px rgba(146, 98, 36, 0.18), 0 0 0 10px rgba(244, 198, 114, 0.20)',
              transform: `scale(${interpolate(plaqueReveal, [0, 1], [0.85, 1], {
                easing: Easing.out(Easing.cubic),
              })})`,
              opacity: interpolate(plaqueReveal, [0, 0.35], [0, 1], {
                extrapolateRight: 'clamp',
              }),
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 16,
                borderRadius: 24,
                border: '1.5px solid rgba(214, 138, 43, 0.36)',
                pointerEvents: 'none',
              }}
            />

            {/* Iconic Emerald-Gold Cobra & Coin Crest at right corner */}
            <div style={{ position: 'absolute', right: 44, bottom: 38, opacity: 0.94 }}>
              <CobraCoinCrest size={146} />
            </div>

            <div
              style={{
                padding: '8px 28px',
                borderRadius: 999,
                background: 'rgba(214, 138, 43, 0.14)',
                border: '1px solid rgba(214, 138, 43, 0.42)',
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                fontSize: 28,
                letterSpacing: '0.2em',
                color: '#b86412',
                marginBottom: 22,
              }}
            >
              人性定律 ◆ 第 07 期
            </div>

            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 900,
                fontSize: 126,
                letterSpacing: '0.14em',
                color: '#251a12',
                lineHeight: 1.1,
              }}
            >
              眼镜蛇效应
            </div>

            <div
              style={{
                marginTop: 22,
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                fontFamily: 'Georgia, serif',
                fontSize: 26,
                letterSpacing: '0.28em',
                color: '#297a56',
                fontWeight: 700,
              }}
            >
              <span style={{ width: 52, height: 1.5, background: '#d48d36' }} />
              <span>COBRA EFFECT</span>
              <span style={{ width: 52, height: 1.5, background: '#d48d36' }} />
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
