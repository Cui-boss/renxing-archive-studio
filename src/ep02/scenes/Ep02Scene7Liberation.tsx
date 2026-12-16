import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BlazingText,
  cameraShake,
  GoldenCosmosCanvas,
  ImpactFlash,
  SculptedStandingFigure,
} from '../../components/CinemaVfx';
import { ep02BeatPulse } from '../timeline';

const ANTIDOTES = [
  { num: '01', text: '你记得别人上周穿啥吗？', tag: '早忘了', at: 18 },
  { num: '02', text: '尴尬只占别人记忆 3 秒', tag: '3 秒归零', at: 64 },
  { num: '03', text: '大方自嘲一句立刻破冰', tag: '松弛拿捏', at: 110 },
];

/**
 * Scene 7 (global frames 1584..1846, local 0..262, 52.80s - 61.53s):
 *  - 7A (0..160):   3 Monumental 58px-66px Molten-Gold Antidote Bars slamming in on beats!
 *  - 7B (161..262): Sculpted standing silhouette stepping boldly into a towering blazing golden
 *                   archway light portal + 116px molten-gold headlines (bottom subtitle HIDDEN!)
 */
export const Ep02Scene7Liberation: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 1584 + local;
  const { fps } = useVideoConfig();
  const pulse = ep02BeatPulse(globalFrame);

  // =========================================================================
  // SUB-SCENE 7A: 3 Monumental Molten-Gold Antidote Slams (Huge phone-readable text!)
  // =========================================================================
  if (local < 161) {
    const shake = cameraShake(local, [
      { at: 18, power: 10, decay: 0.26 },
      { at: 64, power: 11, decay: 0.26 },
      { at: 110, power: 13, decay: 0.24 },
    ]);
    const latestAt = local >= 110 ? 110 : local >= 64 ? 64 : local >= 18 ? 18 : -1;
    const latestY = local >= 110 ? 685 : local >= 64 ? 485 : 285;

    return (
      <AbsoluteFill style={{ backgroundColor: '#020203', overflow: 'hidden' }}>
        <AbsoluteFill
          style={{
            transform: `translate(${shake.x}px, ${shake.y}px) scale(${1 + pulse * 0.012 + shake.zoom}) rotate(${shake.rot}deg)`,
          }}
        >
          <GoldenCosmosCanvas
            frame={globalFrame}
            warmth={1}
            horizonY={730}
            beams={[
              { x: 420, topX: 420, topW: 160, botW: 340, floorY: 830, color: 'gold', intensity: 0.85 },
              { x: 960, topX: 960, topW: 220, botW: 440, floorY: 830, color: 'gold', intensity: 1.15 },
              { x: 1500, topX: 1500, topW: 160, botW: 340, floorY: 830, color: 'gold', intensity: 0.85 },
            ]}
            sparkBurst={
              latestAt >= 0
                ? { x: 960, y: latestY, age: local - latestAt, color: 'gold', count: 95 }
                : undefined
            }
            emberDensity={260}
          />

          <div
            style={{
              position: 'absolute',
              left: 115,
              right: 115,
              top: 195,
              display: 'flex',
              flexDirection: 'column',
              gap: 44,
            }}
          >
            {ANTIDOTES.map((item) => {
              const active = local >= item.at;
              const p = active
                ? spring({ frame: local - item.at, fps, config: { damping: 13, stiffness: 175 } })
                : 0;

              return (
                <div
                  key={item.num}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '30px 44px',
                    borderRadius: 20,
                    background: active
                      ? 'linear-gradient(115deg, rgba(64,42,10,0.88) 0%, rgba(24,16,5,0.92) 100%)'
                      : 'rgba(14, 16, 22, 0.45)',
                    border: active
                      ? '2.5px solid #ffd570'
                      : '1.5px solid rgba(255,255,255,0.1)',
                    boxShadow: active
                      ? '0 0 65px rgba(255,192,68,0.34), 0 18px 42px rgba(0,0,0,0.85)'
                      : 'none',
                    opacity: active ? p : 0.25,
                    transform: active
                      ? `translateX(${(1 - p) * -60}px) scale(${1.04 - 0.04 * p})`
                      : 'translateX(0px)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
                    <BlazingText text={item.num} fontSize={58} tone="gold" />
                    <BlazingText
                      text={item.text}
                      fontSize={56}
                      tone={active ? 'cream' : 'ice'}
                    />
                  </div>
                  {active && (
                    <div
                      style={{
                        padding: '10px 28px',
                        borderRadius: 14,
                        background: 'rgba(255, 198, 78, 0.18)',
                        border: '2px solid #ffd570',
                        boxShadow: '0 0 28px rgba(255,196,76,0.45)',
                        flexShrink: 0,
                      }}
                    >
                      <BlazingText text={item.tag} fontSize={40} tone="gold" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <ImpactFlash frame={local} at={18} color="rgba(255,216,120,0.55)" peakOpacity={0.5} />
          <ImpactFlash frame={local} at={64} color="rgba(255,216,120,0.55)" peakOpacity={0.52} />
          <ImpactFlash frame={local} at={110} color="rgba(255,216,120,0.65)" peakOpacity={0.62} />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // SUB-SCENE 7B: Stepping Into the Towering Blazing Golden Portal!
  // =========================================================================
  const t = local - 161;
  const h1 = spring({ frame: t, fps, config: { damping: 13, stiffness: 170 } });
  const h2 = spring({ frame: Math.max(0, t - 27), fps, config: { damping: 13, stiffness: 170 } });
  const stepX = interpolate(t, [0, 70], [260, 445], { extrapolateRight: 'clamp' });
  const shake = cameraShake(t, [
    { at: 0, power: 14, decay: 0.22 },
    { at: 27, power: 11, decay: 0.24 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#020203', overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          transform: `translate(${shake.x}px, ${shake.y}px) scale(${1 + pulse * 0.014 + shake.zoom}) rotate(${shake.rot}deg)`,
        }}
      >
        <GoldenCosmosCanvas
          frame={globalFrame}
          warmth={1}
          horizonY={655}
          beams={[
            {
              x: 470,
              topX: 470,
              topW: 240,
              botW: 520,
              floorY: 810,
              color: 'gold',
              intensity: 1.5,
            },
          ]}
          horizonCrack={{ y: 810, color: 'gold', intensity: 0.88 }}
          sparkBurst={{ x: 470, y: 520, age: t, color: 'gold', count: 115 }}
          emberDensity={290}
        />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <linearGradient id="ep02-r7b-portal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fffdf4" stopOpacity="0.96" />
              <stop offset="55%" stopColor="#ffd36e" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#e8941e" stopOpacity="0.28" />
            </linearGradient>
          </defs>

          {/* Towering Blazing Golden Arched Portal */}
          <path
            d="M 285 810 L 285 375 A 185 185 0 0 1 655 375 L 655 810 Z"
            fill="url(#ep02-r7b-portal)"
          />
          <path
            d="M 285 810 L 285 375 A 185 185 0 0 1 655 375 L 655 810"
            fill="none"
            stroke="#fff7dc"
            strokeWidth="4.5"
          />

          {/* Sculpted Standing Figure Stepping Boldly Into the Golden Light */}
          <SculptedStandingFigure
            x={stepX}
            y={806}
            scale={1.24}
            pose="step"
            rimColor="#fff4d2"
            facing="right"
            uid="s7b-step"
          />
        </svg>

        {/* Right MONUMENTAL 116px Molten-Gold Liberation Punchline (Bottom subtitle HIDDEN!) */}
        <div
          style={{
            position: 'absolute',
            left: 775,
            right: 75,
            top: 305,
            display: 'flex',
            flexDirection: 'column',
            gap: 42,
          }}
        >
          <div
            style={{
              opacity: h1,
              transform: `translateY(${(1 - h1) * 34}px) scale(${1.14 - 0.14 * h1})`,
            }}
          >
            <BlazingText text="关掉头顶聚光灯" fontSize={118} tone="gold" />
          </div>
          {t >= 27 && (
            <div
              style={{
                opacity: h2,
                transform: `translateY(${(1 - h2) * 34}px) scale(${1.14 - 0.14 * h2})`,
              }}
            >
              <BlazingText text="世界瞬间宽敞了" fontSize={118} tone="cream" />
            </div>
          )}
        </div>

        <ImpactFlash frame={t} at={0} color="rgba(255,222,126,0.75)" peakOpacity={0.75} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
