import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { DustParticles } from '../components/AtmospherePrimitives';
import { easeOutCubic } from '../timeline';

interface CardInfo {
  titleLines: string[];
  en: string;
  symbol: string;
}

const DECK: CardInfo[] = [
  { titleLines: ['坎宁安', '定律'], en: "Cunningham's Law", symbol: '◈' },
  { titleLines: ['以谢', '代歉'], en: "Thank, Don't Sorry", symbol: '❖' },
  { titleLines: ['富兰克林', '效应'], en: 'Ben Franklin Effect', symbol: '✦' },
  { titleLines: ['抢先', '自曝'], en: 'Stealing Thunder', symbol: '◇' },
  { titleLines: ['弃评', '求策'], en: 'Advice over Feedback', symbol: '✧' },
];

const SELECTED_IDX = 2; // Center card: 富兰克林效应

/**
 * Scene 1 (0 - 119f, 0.00s - 3.97s):
 * Iconic Black-Gold Tarot/Poker Card Deck Intro with golden sand waterfall,
 * scanning spotlight beam synced to audio ticks, and horizontal plaque reveal at f95 (3.18s).
 */
export const Scene1CardIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase timings aligned strictly with Ep4 audio energy profile:
  // 0..24f: Stacked ornate card back rising in golden sand beam
  // 24..67f: 5 cards fan out, golden spotlight scans across cards on audio ticks
  // 68..94f: Beam locks on 富兰克林效应 (f68 = 2.25s!)
  // 95..119f: BOOM (f95 = 3.18s!) other 4 cards scatter in 3D, selected card morphs to horizontal hero plaque

  const fanProgress = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 16, stiffness: 110, mass: 0.9 },
  });

  const lockProgress = spring({
    frame: Math.max(0, frame - 68),
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  const slamProgress = spring({
    frame: Math.max(0, frame - 94),
    fps,
    config: { damping: 15, stiffness: 165, mass: 0.85 },
  });

  // Spotlight scan position synced to Ep4 tick accents: f33, 38, 41, 44, 48, 51, 54, 61, 68
  const scanSchedule: Array<[number, number]> = [
    [26, 0],
    [33, 1],
    [38, 2],
    [41, 3],
    [44, 4],
    [48, 3],
    [51, 2],
    [54, 1],
    [60, 3],
    [65, 4],
    [68, 2], // Final lock on center card 富兰克林效应!
  ];

  let spotlightIdx = 2;
  for (let i = 0; i < scanSchedule.length; i++) {
    if (frame >= scanSchedule[i][0]) {
      spotlightIdx = scanSchedule[i][1];
    }
  }

  // Smooth X position of spotlight shaft
  const cardSlotX = (idx: number) => 960 + (idx - 2) * 282;
  const beamTargetX = frame < 26 ? 960 : cardSlotX(spotlightIdx);
  const beamOpacity = interpolate(frame, [0, 12, 92, 102], [0.85, 0.92, 0.95, 0.25], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Scene fade out gently at end (f113..119)
  const sceneOut = interpolate(frame, [113, 119], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Hero plaque reveal progress
  const plaqueOpacity = interpolate(frame, [94, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 72% 62% at 50% 52%, #1d1407 0%, #090704 54%, #020203 100%)',
        opacity: sceneOut,
        overflow: 'hidden',
      }}
    >
      {/* Top Centered Episode Title: 人性定律 ◆ 精选篇 */}
      <div
        style={{
          position: 'absolute',
          top: 52,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 18,
          fontFamily: 'var(--font-serif)',
          fontWeight: 700,
          fontSize: 38,
          letterSpacing: '0.18em',
          color: '#efe7d5',
          textShadow: '0 0 26px rgba(242, 187, 88, 0.35), 0 3px 12px rgba(0,0,0,0.9)',
          opacity: interpolate(frame, [0, 14], [0.3, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        <span>人性定律</span>
        <span style={{ color: '#f2b84b', fontSize: 22 }}>◆</span>
        <span>精选篇</span>
      </div>

      {/* Golden Overhead Volumetric Light Waterfall */}
      <div
        style={{
          position: 'absolute',
          left: beamTargetX - 180,
          top: -60,
          width: 360,
          height: 920,
          background:
            'linear-gradient(180deg, rgba(255,212,118,0.52) 0%, rgba(245,175,62,0.28) 45%, rgba(235,148,38,0.06) 88%, rgba(0,0,0,0) 100%)',
          filter: 'blur(26px)',
          opacity: beamOpacity,
          pointerEvents: 'none',
        }}
      />

      {/* Golden Sand Floor Pool & Specular Reflection */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 720,
          transform: 'translateX(-50%)',
          width: 1460,
          height: 220,
          borderRadius: '50%',
          background:
            'radial-gradient(ellipse 65% 55% at 50% 40%, rgba(250,196,88,0.34) 0%, rgba(210,136,34,0.12) 52%, rgba(0,0,0,0) 80%)',
          filter: 'blur(14px)',
          opacity: interpolate(frame, [0, 20, 96, 118], [0.85, 1, 0.72, 0.5], {
            extrapolateRight: 'clamp',
          }),
        }}
      />

      {/* Falling Golden Sand Waterfall Particles */}
      <DustParticles
        frame={frame}
        count={85}
        color="#ffd478"
        opacity={0.78}
        speed={2.2}
        direction="down"
        bounds={{ x0: beamTargetX - 170, x1: beamTargetX + 170, y0: 0, y1: 820 }}
      />
      {/* Sparkling Golden Floor Sand Dust */}
      <DustParticles
        frame={frame}
        count={90}
        color="#f6bd54"
        opacity={0.62}
        speed={0.45}
        direction="drift"
        bounds={{ x0: 280, x1: 1640, y0: 690, y1: 840 }}
      />

      {/* PHASE 0 (f0..f24): Ornate Stacked Card Deck Back before fanning out */}
      {frame < 28 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '51%',
            transform: `translate(-50%, -50%) scale(${interpolate(frame, [0, 16, 28], [0.92, 1.02, 0.96])})`,
            opacity: interpolate(frame, [20, 27], [1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          {/* Stack thickness cards behind */}
          {[-28, -16, -6].map((dx, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: dx,
                top: -i * 2,
                width: 280,
                height: 416,
                borderRadius: 18,
                background: '#0f0c08',
                border: '1.5px solid rgba(235,188,92,0.45)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.85)',
              }}
            />
          ))}
          {/* Front ornate card back */}
          <svg
            width="280"
            height="416"
            viewBox="0 0 280 416"
            style={{
              position: 'relative',
              borderRadius: 18,
              boxShadow: '0 0 55px rgba(246,192,86,0.4), 0 24px 60px rgba(0,0,0,0.9)',
            }}
          >
            <defs>
              <pattern id="goldLattice" width="22" height="22" patternUnits="userSpaceOnUse">
                <path
                  d="M 11 0 L 22 11 L 11 22 L 0 11 Z"
                  fill="none"
                  stroke="#e8ba62"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />
              </pattern>
              <linearGradient id="cardBackBg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1b150c" />
                <stop offset="50%" stopColor="#0b0907" />
                <stop offset="100%" stopColor="#1d150a" />
              </linearGradient>
            </defs>
            <rect width="280" height="416" rx="18" fill="url(#cardBackBg)" stroke="#f3c96e" strokeWidth="2.5" />
            <rect x="14" y="14" width="252" height="388" rx="12" fill="url(#goldLattice)" stroke="#e7b95e" strokeWidth="1.2" />
            <rect x="24" y="24" width="232" height="368" rx="8" fill="none" stroke="#f5ce79" strokeOpacity="0.6" strokeWidth="1" />
            {/* Center ornate medallion */}
            <circle cx="140" cy="208" r="56" fill="#0d0a06" stroke="#f3c96e" strokeWidth="2.2" />
            <circle cx="140" cy="208" r="46" fill="none" stroke="#e2b053" strokeOpacity="0.55" strokeWidth="1" />
            <path
              d="M 140 174 C 151 174 157 183 156 194 C 155 203 148 208 148 214 L 155 236 L 125 236 L 132 214 C 132 208 125 203 124 194 C 123 183 129 174 140 174 Z"
              fill="#f3c86f"
            />
          </svg>
        </div>
      )}

      {/* PHASE 1 & 2 (f20..f119): 5 Fanned Cards -> Scatter at f95 */}
      {frame >= 20 && (
        <div style={{ position: 'absolute', inset: 0, perspective: 1300 }}>
          {DECK.map((card, idx) => {
            const isSelected = idx === SELECTED_IDX;
            const isLit = idx === spotlightIdx && frame >= 26 && frame < 95;
            const slotOffset = (idx - 2) * 282;

            // Scatter trajectories for non-selected cards after f94
            const scatterVecs = [
              { x: -640, y: -260, rot: -42, rotY: 55 },
              { x: -580, y: 310, rot: 28, rotY: -45 },
              { x: 0, y: 0, rot: 0, rotY: 0 },
              { x: 640, y: -240, rot: 36, rotY: -50 },
              { x: 560, y: 310, rot: -32, rotY: 45 },
            ];
            const sv = scatterVecs[idx];
            const scatterT = easeOutCubic((frame - 94) / 22);

            const x =
              960 +
              slotOffset * fanProgress +
              (!isSelected && frame >= 94 ? sv.x * scatterT : 0);
            const y =
              530 +
              (isSelected && frame >= 68 ? -16 * lockProgress : 0) +
              (!isSelected && frame >= 94 ? sv.y * scatterT : 0);
            const scale = isSelected
              ? 1 + 0.14 * lockProgress
              : 0.96 - (frame >= 68 ? 0.04 * lockProgress : 0) - (frame >= 94 ? 0.18 * scatterT : 0);
            const rotateZ = !isSelected && frame >= 94 ? sv.rot * scatterT : (idx - 2) * 0.8 * fanProgress;
            const rotateY = !isSelected && frame >= 94 ? sv.rotY * scatterT : 0;

            const cardOpacity = isSelected
              ? interpolate(frame, [93, 97], [1, 0], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })
              : interpolate(frame, [20, 26, 94, 118], [0, 1, 0.85, 0.28], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });

            if (cardOpacity <= 0.01) return null;

            return (
              <div
                key={card.en}
                style={{
                  position: 'absolute',
                  left: x,
                  top: y,
                  width: 248,
                  height: 368,
                  transform: `translate(-50%, -50%) scale(${scale}) rotateZ(${rotateZ}deg) rotateY(${rotateY}deg)`,
                  opacity: cardOpacity,
                  borderRadius: 16,
                  background: isLit
                    ? 'linear-gradient(165deg, #3c2b12 0%, #1c1409 48%, #2e200b 100%)'
                    : 'linear-gradient(165deg, #15171d 0%, #090b0f 65%, #111319 100%)',
                  border: isLit
                    ? '2.5px solid #ffe094'
                    : '1.5px solid rgba(226, 220, 206, 0.34)',
                  boxShadow: isLit
                    ? '0 0 65px rgba(255, 202, 92, 0.72), inset 0 0 36px rgba(255, 206, 102, 0.32)'
                    : '0 22px 45px rgba(0, 0, 0, 0.82)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '24px 18px 28px 18px',
                }}
              >
                {/* Inner hairline border */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 10,
                    borderRadius: 10,
                    border: isLit
                      ? '1px solid rgba(255, 224, 148, 0.65)'
                      : '1px solid rgba(255, 255, 255, 0.12)',
                    pointerEvents: 'none',
                  }}
                />

                {/* Top symbol */}
                <div
                  style={{
                    fontSize: 22,
                    color: isLit ? '#ffe196' : 'rgba(220,214,200,0.58)',
                    textShadow: isLit ? '0 0 16px rgba(255,214,112,0.85)' : 'none',
                  }}
                >
                  {card.symbol}
                </div>

                {/* Title */}
                <div
                  style={{
                    textAlign: 'center',
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 700,
                    fontSize: 38,
                    lineHeight: 1.32,
                    letterSpacing: '0.1em',
                    color: isLit ? '#fff7e0' : 'rgba(235, 232, 224, 0.82)',
                    textShadow: isLit
                      ? '0 0 28px rgba(255, 204, 96, 0.85), 0 2px 10px rgba(0,0,0,0.85)'
                      : '0 2px 8px rgba(0,0,0,0.85)',
                  }}
                >
                  {card.titleLines.map((ln, li) => (
                    <div key={li}>{ln}</div>
                  ))}
                </div>

                {/* Subtle divider + English name */}
                <div style={{ textAlign: 'center', width: '100%' }}>
                  <div
                    style={{
                      width: 66,
                      height: 1,
                      margin: '0 auto 10px auto',
                      background: isLit
                        ? 'linear-gradient(90deg, transparent, #ffd67a, transparent)'
                        : 'linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent)',
                    }}
                  />
                  <div
                    style={{
                      fontFamily: 'Georgia, serif',
                      fontStyle: 'italic',
                      fontSize: 14,
                      letterSpacing: '0.04em',
                      color: isLit ? 'rgba(255,232,178,0.9)' : 'rgba(205,202,194,0.48)',
                    }}
                  >
                    {card.en}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* PHASE 3 (f94..f119): Iconic Horizontal Golden Plaque Hero Slam! */}
      {frame >= 94 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 1120,
            height: 620,
            transform: `translate(-50%, -50%) scale(${0.76 + 0.24 * slamProgress})`,
            opacity: plaqueOpacity,
            borderRadius: 24,
            background:
              'radial-gradient(ellipse 80% 75% at 50% 48%, #281b09 0%, #100b05 58%, #070604 100%)',
            border: '2.5px solid #f2c464',
            boxShadow:
              '0 0 95px rgba(246, 188, 72, 0.42), inset 0 0 65px rgba(246, 188, 72, 0.14), 0 36px 90px rgba(0,0,0,0.92)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {/* Specular diagonal light sheen sweeping across plaque */}
          <div
            style={{
              position: 'absolute',
              inset: -80,
              background:
                'linear-gradient(115deg, transparent 35%, rgba(255,226,154,0.16) 50%, transparent 65%)',
              transform: `translateX(${interpolate(frame, [94, 118], [-680, 740])}px)`,
              pointerEvents: 'none',
            }}
          />

          {/* Inner double ornamental hairline border */}
          <div
            style={{
              position: 'absolute',
              inset: 18,
              borderRadius: 14,
              border: '1px solid rgba(245, 200, 106, 0.5)',
              pointerEvents: 'none',
            }}
          />

          {/* Top emblem */}
          <div
            style={{
              position: 'absolute',
              top: 44,
              fontSize: 30,
              color: '#f5c767',
              textShadow: '0 0 18px rgba(245,199,103,0.75)',
            }}
          >
            ✦
          </div>

          {/* Monumental Chinese Title */}
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 108,
              letterSpacing: '0.16em',
              color: '#fff6de',
              textShadow:
                '0 0 42px rgba(248, 194, 78, 0.65), 0 5px 18px rgba(0,0,0,0.9)',
              marginTop: 12,
            }}
          >
            富兰克林效应
          </div>

          {/* Golden ornamental divider */}
          <div
            style={{
              width: 380,
              height: 1.5,
              margin: '28px 0 24px 0',
              background:
                'linear-gradient(90deg, transparent, #f5c662 25%, #fff0c2 50%, #f5c662 75%, transparent)',
            }}
          />

          {/* English Subtitle */}
          <div
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: 30,
              letterSpacing: '0.26em',
              color: 'rgba(244, 214, 152, 0.88)',
              textShadow: '0 0 18px rgba(244, 192, 82, 0.35)',
            }}
          >
            BEN FRANKLIN EFFECT
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
