import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BlazingText,
  cameraShake,
  GoldenCosmosCanvas,
  ImpactFlash,
} from '../../components/CinemaVfx';
import { easeOutCubic } from '../../timeline';

interface CardInfo {
  titleLines: string[];
  en: string;
  symbol: string;
}

const DECK: CardInfo[] = [
  { titleLines: ['富兰克林', '效应'], en: 'Franklin Effect', symbol: '◈' },
  { titleLines: ['以谢', '代歉'], en: "Thank, Don't Sorry", symbol: '❖' },
  { titleLines: ['聚光灯', '效应'], en: 'Spotlight Effect', symbol: '✦' },
  { titleLines: ['留面子', '效应'], en: 'Door-in-the-Face', symbol: '◇' },
  { titleLines: ['蔡格尼克', '效应'], en: 'Zeigarnik Effect', symbol: '✧' },
];

const SELECTED_IDX = 2;

/**
 * Scene 1 (0..119f, 0.00s - 3.97s) — BENCHMARK-GRADE 3D CARD DECK RITUAL
 * Features:
 *  - 2,000-grain 3D perspective glittering gold sand floor + volumetric god-ray cone
 *  - 56px blazing gold header "人性定律 ◆ 第 02 期"
 *  - Rapid scanning golden light beam on audio ticks -> lock at f68
 *  - Explosive 3D Y-axis card spin-flip at f94 with camera shake & 120-spark burst!
 */
export const Ep02Scene1Cards: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fanProgress = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 16, stiffness: 115, mass: 0.9 },
  });

  const lockProgress = spring({
    frame: Math.max(0, frame - 68),
    fps,
    config: { damping: 13, stiffness: 150 },
  });

  const slamProgress = spring({
    frame: Math.max(0, frame - 94),
    fps,
    config: { damping: 14, stiffness: 175, mass: 0.8 },
  });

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
    [68, 2],
  ];
  let spotlightIdx = 2;
  for (const [f, idx] of scanSchedule) {
    if (frame >= f) spotlightIdx = idx;
  }

  const cardSlotX = (idx: number) => 960 + (idx - 2) * 305;
  const beamX = frame < 26 ? 960 : frame >= 94 ? 960 : cardSlotX(spotlightIdx);

  const shake = cameraShake(frame, [
    { at: 20, power: 5 },
    { at: 68, power: 7 },
    { at: 94, power: 16, decay: 0.22 },
  ]);

  const sceneOut = interpolate(frame, [113, 119], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 3D Y-axis spin-flip of the hero plaque from f94..f108 (mirroring benchmark 00:03!)
  const flipRotY = interpolate(frame, [93, 107], [92, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: sceneOut, overflow: 'hidden', backgroundColor: '#020203' }}>
      <AbsoluteFill
        style={{
          transform: `translate(${shake.x}px, ${shake.y}px) scale(${1 + shake.zoom}) rotate(${shake.rot}deg)`,
        }}
      >
        {/* 3D Perspective Glittering Gold Sand Floor + Volumetric God-Ray */}
        <GoldenCosmosCanvas
          frame={frame}
          warmth={1}
          horizonY={570}
          beams={[
            {
              x: beamX,
              topX: beamX,
              topW: frame >= 94 ? 320 : 195,
              botW: frame >= 94 ? 580 : 340,
              floorY: 770,
              color: 'gold',
              intensity: frame >= 94 ? 1.15 : 1.32,
            },
          ]}
          sparkBurst={
            frame >= 94
              ? { x: 960, y: 500, age: frame - 94, color: 'gold', count: 120 }
              : undefined
          }
          emberDensity={240}
        />

        {/* Top Monumental Gold Title: 人性定律 ◆ 第 02 期 (Benchmark 56px scale!) */}
        <div
          style={{
            position: 'absolute',
            top: 44,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 20,
            opacity: interpolate(frame, [0, 10], [0.4, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          <BlazingText text="人性定律" fontSize={54} tone="gold" />
          <span
            style={{
              color: '#ffbe42',
              fontSize: 32,
              filter: 'drop-shadow(0 0 18px rgba(255,188,64,0.9))',
            }}
          >
            ◆
          </span>
          <BlazingText text="第 02 期" fontSize={54} tone="gold" />
        </div>

        {/* Phase 0 (0..26f): Ornate Stacked Gold Card Deck Back */}
        {frame < 27 && (
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '51%',
              transform: `translate(-50%, -50%) scale(${interpolate(frame, [0, 16, 27], [0.94, 1.05, 0.98])})`,
              opacity: interpolate(frame, [20, 26], [1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            {[-26, -15, -6].map((dx, i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: dx,
                  top: -i * 2,
                  width: 295,
                  height: 430,
                  borderRadius: 20,
                  background: '#120d06',
                  border: '2px solid rgba(255, 204, 96, 0.55)',
                  boxShadow: '0 22px 55px rgba(0,0,0,0.9)',
                }}
              />
            ))}
            <svg
              width="295"
              height="430"
              viewBox="0 0 280 416"
              style={{
                position: 'relative',
                borderRadius: 20,
                boxShadow: '0 0 80px rgba(255,192,72,0.62), 0 24px 60px rgba(0,0,0,0.92)',
              }}
            >
              <defs>
                <pattern id="ep02-r1-lat" width="22" height="22" patternUnits="userSpaceOnUse">
                  <path
                    d="M 11 0 L 22 11 L 11 22 L 0 11 Z"
                    fill="none"
                    stroke="#f7c862"
                    strokeOpacity="0.52"
                    strokeWidth="1.2"
                  />
                </pattern>
                <linearGradient id="ep02-r1-bg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#2c1d0a" />
                  <stop offset="50%" stopColor="#0f0a04" />
                  <stop offset="100%" stopColor="#2e1e09" />
                </linearGradient>
              </defs>
              <rect width="280" height="416" rx="18" fill="url(#ep02-r1-bg)" stroke="#ffd676" strokeWidth="3" />
              <rect x="14" y="14" width="252" height="388" rx="12" fill="url(#ep02-r1-lat)" stroke="#f6c458" strokeWidth="1.5" />
              <circle cx="140" cy="208" r="58" fill="#120c05" stroke="#ffd87a" strokeWidth="2.8" />
              <path
                d="M 140 172 C 152 172 158 182 157 194 C 156 203 149 208 149 214 L 156 238 L 124 238 L 131 214 C 131 208 124 203 123 194 C 122 182 128 172 140 172 Z"
                fill="#ffd87a"
              />
            </svg>
          </div>
        )}

        {/* Phase 1 & 2 (20..119f): 5 Fanned Cards -> Scatter on Impact */}
        {frame >= 20 && (
          <div style={{ position: 'absolute', inset: 0, perspective: 1300 }}>
            {DECK.map((card, idx) => {
              const isSelected = idx === SELECTED_IDX;
              const isLit = idx === spotlightIdx && frame >= 26 && frame < 94;
              const slotOffset = (idx - 2) * 305;

              const scatterVecs = [
                { x: -680, y: -270, rot: -48, rotY: 65 },
                { x: -610, y: 310, rot: 32, rotY: -55 },
                { x: 0, y: 0, rot: 0, rotY: 0 },
                { x: 680, y: -250, rot: 42, rotY: -60 },
                { x: 590, y: 310, rot: -36, rotY: 55 },
              ];
              const sv = scatterVecs[idx];
              const scatterT = easeOutCubic((frame - 94) / 20);

              const x =
                960 +
                slotOffset * fanProgress +
                (!isSelected && frame >= 94 ? sv.x * scatterT : 0);
              const y =
                510 +
                (isSelected && frame >= 68 ? -18 * lockProgress : 0) +
                (!isSelected && frame >= 94 ? sv.y * scatterT : 0);
              const scale = isSelected
                ? 1.04 + 0.14 * lockProgress
                : 0.96 - (frame >= 68 ? 0.04 * lockProgress : 0) - (frame >= 94 ? 0.16 * scatterT : 0);
              const rotateZ = !isSelected && frame >= 94 ? sv.rot * scatterT : 0;
              const rotateY = !isSelected && frame >= 94 ? sv.rotY * scatterT : 0;

              const cardOpacity = isSelected
                ? interpolate(frame, [92, 95], [1, 0], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  })
                : interpolate(frame, [20, 25, 94, 118], [0, 1, 0.9, 0.25], {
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
                    width: 266,
                    height: 396,
                    transform: `translate(-50%, -50%) scale(${scale}) rotateZ(${rotateZ}deg) rotateY(${rotateY}deg)`,
                    opacity: cardOpacity,
                    borderRadius: 18,
                    background: isLit
                      ? 'linear-gradient(165deg, #6e4a12 0%, #382307 48%, #5e3d0e 100%)'
                      : 'linear-gradient(165deg, #16181f 0%, #090b0f 65%, #111319 100%)',
                    border: isLit
                      ? '3px solid #fff2ba'
                      : '1.8px solid rgba(235, 226, 206, 0.42)',
                    boxShadow: isLit
                      ? '0 0 95px rgba(255, 206, 86, 0.92), inset 0 0 55px rgba(255, 224, 130, 0.45)'
                      : '0 24px 48px rgba(0, 0, 0, 0.88)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '26px 18px 28px 18px',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      inset: 10,
                      borderRadius: 11,
                      border: isLit
                        ? '1.5px solid rgba(255, 240, 185, 0.78)'
                        : '1px solid rgba(255, 255, 255, 0.14)',
                      pointerEvents: 'none',
                    }}
                  />
                  <div
                    style={{
                      fontSize: 26,
                      color: isLit ? '#fff6cc' : 'rgba(224,218,204,0.6)',
                    }}
                  >
                    {card.symbol}
                  </div>
                  <div
                    style={{
                      textAlign: 'center',
                      fontFamily: 'var(--font-serif)',
                      fontWeight: 900,
                      fontSize: 44,
                      lineHeight: 1.3,
                      letterSpacing: '0.1em',
                      color: isLit ? '#ffffff' : 'rgba(242, 238, 228, 0.88)',
                      textShadow: isLit
                        ? '0 0 36px rgba(255, 214, 102, 0.95), 0 3px 12px rgba(0,0,0,0.85)'
                        : '0 2px 10px rgba(0,0,0,0.85)',
                    }}
                  >
                    {card.titleLines.map((ln, li) => (
                      <div key={li}>{ln}</div>
                    ))}
                  </div>
                  <div style={{ textAlign: 'center', width: '100%' }}>
                    <div
                      style={{
                        width: 74,
                        height: 1.5,
                        margin: '0 auto 10px auto',
                        background: isLit
                          ? 'linear-gradient(90deg, transparent, #fff0ba, transparent)'
                          : 'linear-gradient(90deg, transparent, rgba(255,255,255,0.32), transparent)',
                      }}
                    />
                    <div
                      style={{
                        fontFamily: 'Georgia, serif',
                        fontStyle: 'italic',
                        fontSize: 16,
                        color: isLit ? '#fff4d4' : 'rgba(210,206,196,0.52)',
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

        {/* Phase 3 (94..119f): Explosive 3D Spin-Flip Hero Golden Plaque! */}
        {frame >= 93 && (
          <div style={{ position: 'absolute', inset: 0, perspective: 1400 }}>
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: 1180,
                height: 620,
                transform: `translate(-50%, -50%) scale(${0.82 + 0.18 * slamProgress}) rotateY(${flipRotY}deg)`,
                borderRadius: 24,
                background:
                  'radial-gradient(ellipse 80% 75% at 50% 48%, #2e1d08 0%, #120c05 58%, #070503 100%)',
                border: '3px solid #ffd570',
                boxShadow:
                  '0 0 120px rgba(255, 192, 68, 0.58), inset 0 0 70px rgba(255, 196, 76, 0.2), 0 36px 90px rgba(0,0,0,0.95)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}
            >
              {/* Diagonal molten sheen sweep */}
              <div
                style={{
                  position: 'absolute',
                  inset: -80,
                  background:
                    'linear-gradient(115deg, transparent 35%, rgba(255,236,170,0.24) 50%, transparent 65%)',
                  transform: `translateX(${interpolate(frame, [94, 118], [-720, 780])}px)`,
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 18,
                  borderRadius: 14,
                  border: '1.5px solid rgba(255, 214, 118, 0.62)',
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: 40,
                  fontSize: 36,
                  color: '#ffd773',
                  filter: 'drop-shadow(0 0 22px rgba(255,204,88,0.9))',
                }}
              >
                ✦
              </div>
              <BlazingText text="聚光灯效应" fontSize={132} tone="gold" style={{ marginTop: 14 }} />
              <div
                style={{
                  width: 420,
                  height: 2,
                  margin: '26px 0 22px 0',
                  background:
                    'linear-gradient(90deg, transparent, #ffd266 25%, #fff5d2 50%, #ffd266 75%, transparent)',
                }}
              />
              <div
                style={{
                  fontFamily: 'Georgia, serif',
                  fontStyle: 'italic',
                  fontSize: 34,
                  letterSpacing: '0.26em',
                  color: '#ffe3a8',
                  textShadow: '0 0 22px rgba(255, 196, 78, 0.55)',
                }}
              >
                SPOTLIGHT EFFECT
              </div>
            </div>
          </div>
        )}

        <ImpactFlash frame={frame} at={94} color="rgba(255,228,146,0.85)" peakOpacity={0.82} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
