import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BlazingText, cameraShake, ImpactFlash } from '../../components/CinemaVfx';
import { easeOutCubic } from '../../timeline';
import { MetroArchitectureCanvas } from '../components/MetroArchitectureCanvas';

interface CardInfo {
  titleLines: string[];
  en: string;
  symbol: string;
}

const DECK: CardInfo[] = [
  { titleLines: ['富兰克林', '效应'], en: 'Franklin Effect', symbol: '◈' },
  { titleLines: ['聚光灯', '效应'], en: 'Spotlight Effect', symbol: '✦' },
  { titleLines: ['电梯地铁', '理论'], en: 'Elevator & Subway', symbol: '⇅' },
  { titleLines: ['沉没成本', '效应'], en: 'Sunk Cost Fallacy', symbol: '❖' },
  { titleLines: ['留面子', '效应'], en: 'Door-in-the-Face', symbol: '◇' },
];

const SELECTED_IDX = 2;

/**
 * Scene 1 (0..119f, 0.00s - 3.97s):
 * Unified "人性档案 Archive" Black-Gold Card Draw Ritual — set inside a sleek brushed-steel
 * architectural elevator hall with subtle vertical golden seam spill (ZERO Ep02/Ep03 reuse!).
 * Single-focus discipline: opening subtitle exits at f86 BEFORE the f94 horizontal hero plaque slams in!
 */
export const Ep04Scene1Cards: React.FC = () => {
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
    config: { damping: 14, stiffness: 148 },
  });

  const slamProgress = spring({
    frame: Math.max(0, frame - 94),
    fps,
    config: { damping: 15, stiffness: 170, mass: 0.85 },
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
    { at: 68, power: 4.5, decay: 0.28 },
    { at: 94, power: 10, decay: 0.24 },
  ]);

  const sceneOut = interpolate(frame, [113, 119], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const flipRotY = interpolate(frame, [93, 107], [86, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: sceneOut, overflow: 'hidden', backgroundColor: '#020305' }}>
      <AbsoluteFill
        style={{
          transform: `translate(${shake.x}px, ${shake.y}px) scale(${1 + shake.zoom})`,
        }}
      >
        {/* Bespoke Brushed-Steel Urban Hall Backdrop */}
        <MetroArchitectureCanvas
          frame={frame}
          warmth={0.82}
          floorY={748}
          doorSpill={{
            width: frame >= 94 ? 540 : 120,
            intensity: frame >= 94 ? 0.72 : 0.34,
            color: 'gold',
          }}
          ceilingStrips={true}
          moteCount={48}
          brushedSheen={0.62}
        />

        {/* Subtle overhead scanning beam locking onto active card */}
        <div
          style={{
            position: 'absolute',
            left: beamX,
            top: -80,
            width: frame >= 94 ? 640 : 330,
            height: 920,
            transform: 'translateX(-50%)',
            background:
              'radial-gradient(ellipse 52% 60% at 50% 35%, rgba(255,212,116,0.32) 0%, rgba(232,162,48,0.10) 56%, rgba(0,0,0,0) 100%)',
            filter: 'blur(22px)',
            pointerEvents: 'none',
          }}
        />

        {/* Top Monumental Gold Series Header: 人性定律 ◆ 第 04 期 */}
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
            opacity: interpolate(frame, [0, 10], [0.45, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          <BlazingText text="人性定律" fontSize={54} tone="gold" />
          <span
            style={{
              color: '#f2be5c',
              fontSize: 30,
              filter: 'drop-shadow(0 0 16px rgba(242,190,92,0.8))',
            }}
          >
            ◆
          </span>
          <BlazingText text="第 04 期" fontSize={54} tone="gold" />
        </div>

        {/* Phase 0 (0..26f): Ornate Stacked Black-Gold Card Back with Minimalist Sliding-Door Crest */}
        {frame < 27 && (
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: `translate(-50%, -50%) scale(${interpolate(frame, [0, 16, 27], [0.94, 1.04, 0.98])})`,
              opacity: interpolate(frame, [20, 26], [1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            {[-24, -14, -5].map((dx, i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: dx,
                  top: -i * 2,
                  width: 292,
                  height: 424,
                  borderRadius: 20,
                  background: '#0d0b08',
                  border: '2px solid rgba(242, 194, 98, 0.46)',
                  boxShadow: '0 22px 54px rgba(0,0,0,0.9)',
                }}
              />
            ))}
            <svg
              width="292"
              height="424"
              viewBox="0 0 280 416"
              style={{
                position: 'relative',
                borderRadius: 20,
                boxShadow: '0 0 70px rgba(245,184,72,0.42), 0 24px 60px rgba(0,0,0,0.92)',
              }}
            >
              <defs>
                <linearGradient id="ep04-cardBg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#261a0a" />
                  <stop offset="52%" stopColor="#0a0907" />
                  <stop offset="100%" stopColor="#221608" />
                </linearGradient>
              </defs>
              <rect width="280" height="416" rx="18" fill="url(#ep04-cardBg)" stroke="#f6cb6e" strokeWidth="2.8" />
              <rect x="16" y="16" width="248" height="384" rx="12" fill="none" stroke="#e8b452" strokeOpacity="0.52" strokeWidth="1.4" />
              {/* Architectural double-door crest on card back */}
              <rect x="86" y="138" width="48" height="140" rx="4" fill="#120e08" stroke="#f5cb70" strokeWidth="2" />
              <rect x="146" y="138" width="48" height="140" rx="4" fill="#120e08" stroke="#f5cb70" strokeWidth="2" />
              <line x1="140" y1="126" x2="140" y2="290" stroke="#ffe7a6" strokeWidth="2.6" />
              <path d="M 104 208 L 120 198 M 104 208 L 120 218" stroke="#ffd87a" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M 176 208 L 160 198 M 176 208 L 160 218" stroke="#ffd87a" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>
        )}

        {/* Phase 1 & 2 (20..119f): 5 Fanned Black-Gold Series Cards */}
        {frame >= 20 && (
          <div style={{ position: 'absolute', inset: 0, perspective: 1300 }}>
            {DECK.map((card, idx) => {
              const isSelected = idx === SELECTED_IDX;
              const isLit = idx === spotlightIdx && frame >= 26 && frame < 94;
              const slotOffset = (idx - 2) * 305;

              const scatterVecs = [
                { x: -640, y: -220, rot: -38, rotY: 55 },
                { x: -580, y: 270, rot: 26, rotY: -45 },
                { x: 0, y: 0, rot: 0, rotY: 0 },
                { x: 640, y: -210, rot: 36, rotY: -50 },
                { x: 560, y: 270, rot: -28, rotY: 45 },
              ];
              const sv = scatterVecs[idx];
              const scatterT = easeOutCubic((frame - 94) / 20);

              const x =
                960 +
                slotOffset * fanProgress +
                (!isSelected && frame >= 94 ? sv.x * scatterT : 0);
              const y =
                495 +
                (isSelected && frame >= 68 ? -18 * lockProgress : 0) +
                (!isSelected && frame >= 94 ? sv.y * scatterT : 0);
              const scale = isSelected
                ? 1.04 + 0.12 * lockProgress
                : 0.96 - (frame >= 68 ? 0.04 * lockProgress : 0) - (frame >= 94 ? 0.16 * scatterT : 0);
              const rotateZ = !isSelected && frame >= 94 ? sv.rot * scatterT : 0;
              const rotateY = !isSelected && frame >= 94 ? sv.rotY * scatterT : 0;

              const cardOpacity = isSelected
                ? interpolate(frame, [92, 95], [1, 0], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  })
                : interpolate(frame, [20, 25, 94, 118], [0, 1, 0.88, 0.16], {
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
                    height: 392,
                    transform: `translate(-50%, -50%) scale(${scale}) rotateZ(${rotateZ}deg) rotateY(${rotateY}deg)`,
                    opacity: cardOpacity,
                    borderRadius: 18,
                    background: isLit
                      ? 'linear-gradient(165deg, #5e3f10 0%, #2c1c06 50%, #4d320b 100%)'
                      : 'linear-gradient(165deg, #141923 0%, #070a0f 68%, #0f131c 100%)',
                    border: isLit
                      ? '2.8px solid #ffe8a6'
                      : '1.6px solid rgba(226, 218, 200, 0.36)',
                    boxShadow: isLit
                      ? '0 0 85px rgba(248, 194, 78, 0.78), inset 0 0 48px rgba(255, 220, 126, 0.34)'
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
                        ? '1.4px solid rgba(255, 234, 174, 0.72)'
                        : '1px solid rgba(255, 255, 255, 0.12)',
                      pointerEvents: 'none',
                    }}
                  />
                  <div
                    style={{
                      fontSize: 26,
                      color: isLit ? '#fff2c4' : 'rgba(218,214,202,0.58)',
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
                      color: isLit ? '#ffffff' : 'rgba(238, 234, 224, 0.86)',
                      textShadow: isLit
                        ? '0 0 32px rgba(255, 208, 96, 0.88), 0 3px 12px rgba(0,0,0,0.85)'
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
                        width: 72,
                        height: 1.4,
                        margin: '0 auto 10px auto',
                        background: isLit
                          ? 'linear-gradient(90deg, transparent, #ffebb0, transparent)'
                          : 'linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent)',
                      }}
                    />
                    <div
                      style={{
                        fontFamily: 'Georgia, serif',
                        fontStyle: 'italic',
                        fontSize: 15,
                        color: isLit ? '#fff0cc' : 'rgba(204,200,192,0.48)',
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

        {/* Phase 3 (94..119f): Monumental Horizontal Black-Gold Reveal Plaque (Bottom Subtitle Already Exited!) */}
        {frame >= 93 && (
          <div style={{ position: 'absolute', inset: 0, perspective: 1400 }}>
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: 1220,
                height: 580,
                transform: `translate(-50%, -50%) scale(${0.84 + 0.16 * slamProgress}) rotateY(${flipRotY}deg)`,
                borderRadius: 24,
                background:
                  'radial-gradient(ellipse 82% 76% at 50% 48%, #291b09 0%, #100b06 58%, #060504 100%)',
                border: '2.8px solid #f4ca68',
                boxShadow:
                  '0 0 110px rgba(246, 184, 64, 0.46), inset 0 0 65px rgba(248, 190, 74, 0.16), 0 36px 90px rgba(0,0,0,0.95)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: -80,
                  background:
                    'linear-gradient(115deg, transparent 36%, rgba(255,236,174,0.22) 50%, transparent 64%)',
                  transform: `translateX(${interpolate(frame, [94, 118], [-740, 820])}px)`,
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 18,
                  borderRadius: 14,
                  border: '1.4px solid rgba(246, 204, 110, 0.56)',
                  pointerEvents: 'none',
                }}
              />
              <BlazingText text="电梯地铁理论" fontSize={126} tone="gold" style={{ marginTop: 8 }} />
              <div
                style={{
                  width: 460,
                  height: 2,
                  margin: '26px 0 22px 0',
                  background:
                    'linear-gradient(90deg, transparent, #f2c45e 25%, #fff3cc 50%, #f2c45e 75%, transparent)',
                }}
              />
              <div
                style={{
                  fontFamily: 'Georgia, serif',
                  fontStyle: 'italic',
                  fontSize: 30,
                  letterSpacing: '0.24em',
                  color: '#ffe0a2',
                  textShadow: '0 0 20px rgba(246, 188, 72, 0.45)',
                }}
              >
                ELEVATOR &amp; SUBWAY THEORY
              </div>
            </div>
          </div>
        )}

        <ImpactFlash frame={frame} at={94} color="rgba(255,222,140,0.68)" peakOpacity={0.62} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
