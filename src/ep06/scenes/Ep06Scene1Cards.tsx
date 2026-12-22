import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { DaylightSunbeams, OrangeCat, SunlitDustMotes } from '../components/StoryCharacters';

const DECK_CARDS = [
  { num: '01', title: '富兰克林效应', en: 'BEN FRANKLIN' },
  { num: '02', title: '聚光灯效应', en: 'SPOTLIGHT' },
  { num: '03', title: '沉没成本效应', en: 'SUNK COST' },
  { num: '06', title: '踢猫效应', en: 'KICK THE CAT', hero: true },
  { num: '05', title: '宜家效应', en: 'IKEA EFFECT' },
];

/**
 * Scene 1 (0.00s - 3.97s, f0..f119):
 * Bright Sunlit Morning Ivory-Gold 5-Card Draw Ritual (100% Unified Bright Style!)
 *  - f0..f86: 5 cream-parchment & brushed-gold series cards fan out cleanly under morning sunbeams,
 *    sunlight beam scans & locks onto Card 06 《踢猫效应》 at f68.
 *  - f94..f119: Clean horizontal bright sunlit hero plaque locks on 3.20s accent (bottom sub already hidden!).
 */
export const Ep06Scene1Cards: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Sunlight scan sweeps smoothly across the 5 cards and locks onto index 3 (踢猫效应) at f68
  const scanIdx = interpolate(
    frame,
    [16, 28, 40, 52, 64, 70],
    [0, 1, 2, 4, 3, 3],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const lockProgress = spring({
    frame: Math.max(0, frame - 66),
    fps,
    config: { damping: 14, stiffness: 130 },
  });

  // Hero plaque transition at f92..f119 (synced to 3.20s / f96 strong musical accent!)
  const plaqueReveal = spring({
    frame: Math.max(0, frame - 92),
    fps,
    config: { damping: 15, stiffness: 140 },
  });
  const deckExitOpacity = interpolate(frame, [88, 98], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 84% 72% at 50% 34%, #fffaf0 0%, #f6ecd9 58%, #ebdcb8 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Warm sunlit window beams & floating motes */}
      <DaylightSunbeams warmth={1} opacity={0.46} />
      <SunlitDustMotes frame={frame} warm count={18} />

      {/* Subtle sunlit morning window frame silhouette in soft background */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.24 }}
      >
        <rect x="220" y="90" width="1480" height="820" rx="28" fill="none" stroke="#c8a26a" strokeWidth="3" />
        <line x1="960" y1="90" x2="960" y2="910" stroke="#c8a26a" strokeWidth="2" />
        <line x1="220" y1="500" x2="1700" y2="500" stroke="#c8a26a" strokeWidth="2" />
      </svg>

      {/* Top subtle series header during card draw */}
      <div
        style={{
          position: 'absolute',
          top: 74,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 18,
          opacity: deckExitOpacity,
          fontFamily: 'var(--font-serif)',
          fontWeight: 700,
          fontSize: 30,
          letterSpacing: '0.24em',
          color: '#6b5338',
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
            paddingBottom: 60,
            opacity: deckExitOpacity,
          }}
        >
          {DECK_CARDS.map((card, i) => {
            const fanIn = spring({
              frame: Math.max(0, frame - i * 3),
              fps,
              config: { damping: 14, stiffness: 120 },
            });
            const rel = i - 2; // -2, -1, 0, +1, +2
            const distToScan = Math.abs(scanIdx - i);
            const isHighlighted = distToScan < 0.45;
            const isLockedHero = Boolean(card.hero) && frame >= 66;

            const baseX = rel * 288 * fanIn;
            const baseY = Math.abs(rel) * 18 - (isHighlighted ? 26 : 0) - (isLockedHero ? lockProgress * 22 : 0);
            const rot = rel * 4.2 * (1 - (isLockedHero ? lockProgress : 0));
            const sc = (isLockedHero ? 1 + lockProgress * 0.14 : isHighlighted ? 1.05 : 0.96) *
              (frame >= 68 && !card.hero ? interpolate(frame, [68, 84], [1, 0.92], { extrapolateRight: 'clamp' }) : 1);
            const dimOther =
              frame >= 68 && !card.hero
                ? interpolate(frame, [68, 84], [1, 0.36], { extrapolateRight: 'clamp' })
                : 1;

            return (
              <div
                key={card.num}
                style={{
                  position: 'absolute',
                  width: 248,
                  height: 376,
                  transform: `translate(${baseX}px, ${baseY}px) rotate(${rot}deg) scale(${sc})`,
                  opacity: fanIn * dimOther,
                  borderRadius: 22,
                  background: isLockedHero
                    ? 'linear-gradient(160deg, #fffdf8 0%, #fff3da 62%, #f8dfae 100%)'
                    : 'linear-gradient(165deg, #fffcf6 0%, #f5ebd8 100%)',
                  border: isLockedHero
                    ? '3px solid #d48322'
                    : isHighlighted
                    ? '2.5px solid #d8963e'
                    : '1.8px solid rgba(176, 138, 86, 0.46)',
                  boxShadow: isLockedHero
                    ? '0 22px 54px rgba(196, 126, 36, 0.28), 0 0 0 6px rgba(242, 184, 78, 0.22)'
                    : isHighlighted
                    ? '0 16px 36px rgba(154, 108, 44, 0.20)'
                    : '0 10px 26px rgba(120, 96, 62, 0.12)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '26px 18px 28px',
                }}
              >
                {/* Inner hairline frame */}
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
                    fontSize: 20,
                    letterSpacing: '0.18em',
                    color: isLockedHero ? '#c46c14' : '#9c7c52',
                    fontWeight: 700,
                  }}
                >
                  NO.{card.num}
                </div>

                {/* Vertical Chinese Law Title */}
                <div
                  style={{
                    writingMode: 'vertical-rl',
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 900,
                    fontSize: card.title.length <= 4 ? 42 : 34,
                    letterSpacing: '0.18em',
                    color: isLockedHero ? '#2a1d12' : '#4a3c2f',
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

      {/* Bright Sunlit Horizontal Hero Plaque Reveal (f92..f119, synced to 3.20s accent!) */}
      {frame >= 90 && (
        <AbsoluteFill
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              width: 1180,
              height: 490,
              borderRadius: 34,
              background: 'linear-gradient(155deg, #fffdf9 0%, #fcf4e4 62%, #f7e6c4 100%)',
              border: '3px solid #d68a2b',
              boxShadow:
                '0 32px 84px rgba(146, 98, 36, 0.18), 0 0 0 10px rgba(244, 198, 114, 0.20)',
              transform: `scale(${interpolate(plaqueReveal, [0, 1], [0.84, 1], {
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
            {/* Inner delicate double border */}
            <div
              style={{
                position: 'absolute',
                inset: 16,
                borderRadius: 24,
                border: '1.5px solid rgba(214, 138, 43, 0.36)',
                pointerEvents: 'none',
              }}
            />

            {/* Soft sunlit little orange cat peek emblem at bottom-right of plaque */}
            <svg
              width="220"
              height="160"
              viewBox="-110 -80 220 160"
              style={{ position: 'absolute', right: 34, bottom: 18, opacity: 0.92 }}
            >
              <OrangeCat x={10} y={24} scale={1.15} mood="curious" frame={frame} />
            </svg>

            {/* Episode Tag Pill */}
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
              人性定律 ◆ 第 06 期
            </div>

            {/* Monumental Hero Title */}
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 900,
                fontSize: 132,
                letterSpacing: '0.16em',
                color: '#251a12',
                lineHeight: 1.1,
              }}
            >
              踢猫效应
            </div>

            {/* English Subtitle */}
            <div
              style={{
                marginTop: 22,
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                fontFamily: 'Georgia, serif',
                fontSize: 26,
                letterSpacing: '0.28em',
                color: '#a86b24',
                fontWeight: 700,
              }}
            >
              <span style={{ width: 52, height: 1.5, background: '#d48d36' }} />
              <span>KICK THE CAT EFFECT</span>
              <span style={{ width: 52, height: 1.5, background: '#d48d36' }} />
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
