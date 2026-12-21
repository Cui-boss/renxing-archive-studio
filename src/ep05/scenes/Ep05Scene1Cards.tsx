import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BlazingText, cameraShake, ImpactFlash } from '../../components/CinemaVfx';
import { easeOutCubic } from '../../timeline';
import { AtelierCanvas } from '../components/AtelierCanvas';
import { PrecisionGear } from '../components/ClockworkPrimitives';

interface CardInfo {
  titleLines: string[];
  en: string;
  symbol: string;
}

const DECK: CardInfo[] = [
  { titleLines: ['富兰克林', '效应'], en: 'Franklin Effect', symbol: '◈' },
  { titleLines: ['聚光灯', '效应'], en: 'Spotlight Effect', symbol: '✦' },
  { titleLines: ['宜家', '效应'], en: 'IKEA Effect', symbol: '⚙' },
  { titleLines: ['沉没成本', '效应'], en: 'Sunk Cost Fallacy', symbol: '❖' },
  { titleLines: ['电梯地铁', '理论'], en: 'Elevator & Subway', symbol: '⇅' },
];

const SELECTED_IDX = 2;

/**
 * Scene 1 (global frames 83..183, local 0..100, 2.77s - 6.13s):
 * Unified "人性档案 Archive" Black-Gold 5-Card Draw Ritual — set inside our bespoke
 * Obsidian Horology Atelier with faint revolving brass gear silhouettes (ZERO reuse of Ep02/03/04!).
 * Mode B (Single-Track): Bottom subtitle is 100% HIDDEN across the entire draw ritual.
 */
export const Ep05Scene1Cards: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 83 + local;
  const { fps } = useVideoConfig();

  const fanProgress = spring({
    frame: Math.max(0, local - 6),
    fps,
    config: { damping: 16, stiffness: 125, mass: 0.85 },
  });

  // Lock onto 宜家效应 at local f64 (global f147 = 4.90s)
  const lockProgress = spring({
    frame: Math.max(0, local - 64),
    fps,
    config: { damping: 14, stiffness: 155 },
  });

  // Horizontal Hero Plaque reveal at local f79 (global f162 = 5.40s)
  const slamProgress = spring({
    frame: Math.max(0, local - 79),
    fps,
    config: { damping: 15, stiffness: 175, mass: 0.82 },
  });

  const scanSchedule: Array<[number, number]> = [
    [14, 0],
    [22, 1],
    [28, 2],
    [33, 3],
    [38, 4],
    [43, 3],
    [48, 2],
    [53, 1],
    [58, 3],
    [64, 2],
  ];
  let spotlightIdx = 2;
  for (const [f, idx] of scanSchedule) {
    if (local >= f) spotlightIdx = idx;
  }

  const cardSlotX = (idx: number) => 960 + (idx - 2) * 305;
  const beamX = local < 14 ? 960 : local >= 79 ? 960 : cardSlotX(spotlightIdx);

  const shake = cameraShake(local, [
    { at: 64, power: 4.5, decay: 0.28 },
    { at: 79, power: 9.5, decay: 0.24 },
  ]);

  const sceneIn = interpolate(local, [0, 6], [0, 1], { extrapolateRight: 'clamp' });
  const sceneOut = interpolate(local, [95, 100], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const flipRotY = interpolate(local, [78, 90], [84, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        opacity: sceneIn * sceneOut,
        overflow: 'hidden',
        backgroundColor: '#030406',
      }}
    >
      <AbsoluteFill
        style={{
          transform: `translate(${shake.x}px, ${shake.y}px) scale(${1 + shake.zoom})`,
        }}
      >
        <AtelierCanvas
          frame={globalFrame}
          warmth={0.86}
          gridOpacity={0.28}
          lampIntensity={0.82}
          lampX={beamX}
          tableY={null}
          moteCount={46}
        />

        {/* Faint Horology Brass Gear Silhouettes turning quietly in the background */}
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0, opacity: 0.26, pointerEvents: 'none' }}
        >
          <PrecisionGear
            x={260}
            y={880}
            outerR={250}
            teeth={22}
            spokes={6}
            rotation={local * 0.35}
            tone="gold"
            uid="s1-bg1"
          />
          <PrecisionGear
            x={1680}
            y={220}
            outerR={220}
            teeth={20}
            spokes={5}
            rotation={-local * 0.42}
            tone="gold"
            uid="s1-bg2"
          />
        </svg>

        {/* Soft overhead warm scanning beam */}
        <div
          style={{
            position: 'absolute',
            left: beamX,
            top: -80,
            width: local >= 79 ? 660 : 340,
            height: 940,
            transform: 'translateX(-50%)',
            background:
              'radial-gradient(ellipse 52% 60% at 50% 36%, rgba(255,212,116,0.32) 0%, rgba(232,162,48,0.10) 56%, rgba(0,0,0,0) 100%)',
            filter: 'blur(22px)',
            pointerEvents: 'none',
          }}
        />

        {/* Top Monumental Gold Series Header: 人性定律 ◆ 第 05 期 */}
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
            opacity: interpolate(local, [0, 8], [0.4, 1], { extrapolateRight: 'clamp' }),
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
          <BlazingText text="第 05 期" fontSize={54} tone="gold" />
        </div>

        {/* Phase 0 (0..12f): Ornate Black-Gold Clockwork-Crest Stacked Deck */}
        {local < 14 && (
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: `translate(-50%, -50%) scale(${interpolate(local, [0, 8, 14], [0.94, 1.04, 0.98])})`,
              opacity: interpolate(local, [8, 13], [1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            <svg
              width="292"
              height="424"
              viewBox="0 0 280 416"
              style={{
                borderRadius: 20,
                boxShadow: '0 0 70px rgba(245,184,72,0.42), 0 24px 60px rgba(0,0,0,0.92)',
              }}
            >
              <rect width="280" height="416" rx="18" fill="#140f08" stroke="#f6cb6e" strokeWidth="2.8" />
              <rect x="16" y="16" width="248" height="384" rx="12" fill="none" stroke="#e8b452" strokeOpacity="0.5" strokeWidth="1.4" />
              <PrecisionGear x={140} y={208} outerR={62} teeth={14} spokes={5} rotation={local * 2.5} tone="litGold" uid="s1-crest" />
            </svg>
          </div>
        )}

        {/* Phase 1 & 2 (6..100f): 5 Fanned Black-Gold Series Cards */}
        {local >= 6 && (
          <div style={{ position: 'absolute', inset: 0, perspective: 1300 }}>
            {DECK.map((card, idx) => {
              const isSelected = idx === SELECTED_IDX;
              const isLit = idx === spotlightIdx && local >= 14 && local < 79;
              const slotOffset = (idx - 2) * 305;

              const scatterVecs = [
                { x: -640, y: -220, rot: -36, rotY: 50 },
                { x: -580, y: 260, rot: 24, rotY: -45 },
                { x: 0, y: 0, rot: 0, rotY: 0 },
                { x: 640, y: -210, rot: 34, rotY: -50 },
                { x: 560, y: 260, rot: -26, rotY: 45 },
              ];
              const sv = scatterVecs[idx];
              const scatterT = easeOutCubic((local - 79) / 18);

              const x =
                960 +
                slotOffset * fanProgress +
                (!isSelected && local >= 79 ? sv.x * scatterT : 0);
              const y =
                545 +
                (isSelected && local >= 64 ? -18 * lockProgress : 0) +
                (!isSelected && local >= 79 ? sv.y * scatterT : 0);
              const scale = isSelected
                ? 1.04 + 0.12 * lockProgress
                : 0.96 - (local >= 64 ? 0.04 * lockProgress : 0) - (local >= 79 ? 0.16 * scatterT : 0);
              const rotateZ = !isSelected && local >= 79 ? sv.rot * scatterT : 0;
              const rotateY = !isSelected && local >= 79 ? sv.rotY * scatterT : 0;

              const cardOpacity = isSelected
                ? interpolate(local, [77, 80], [1, 0], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  })
                : interpolate(local, [6, 11, 79, 98], [0, 1, 0.88, 0.16], {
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
                      fontSize: 28,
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
                      fontSize: 46,
                      lineHeight: 1.32,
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

        {/* Phase 3 (79..100f): Monumental Horizontal Black-Gold Reveal Plaque */}
        {local >= 78 && (
          <div style={{ position: 'absolute', inset: 0, perspective: 1400 }}>
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '52%',
                width: 1200,
                height: 560,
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
                  transform: `translateX(${interpolate(local, [79, 99], [-720, 820])}px)`,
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
              <BlazingText text="宜家效应" fontSize={142} tone="gold" style={{ marginTop: 6 }} />
              <div
                style={{
                  width: 440,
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
                  fontSize: 32,
                  letterSpacing: '0.28em',
                  color: '#ffe0a2',
                  textShadow: '0 0 20px rgba(246, 188, 72, 0.45)',
                }}
              >
                IKEA EFFECT
              </div>
            </div>
          </div>
        )}

        <ImpactFlash frame={local} at={79} color="rgba(255,222,140,0.68)" peakOpacity={0.58} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
