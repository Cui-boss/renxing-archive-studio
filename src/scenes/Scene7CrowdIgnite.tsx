import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { DustParticles, GlowingMindSilhouette } from '../components/AtmospherePrimitives';
import { beatPulse } from '../timeline';

interface CrowdMember {
  x: number;
  y: number;
  scale: number;
  headphones: boolean;
  igniteAt?: number; // local frame when turning gold
  bubble?: string;
}

const CROWD: CrowdMember[] = [
  // Back row
  { x: 380, y: 505, scale: 0.48, headphones: false, igniteAt: 75, bubble: '举手之劳！' },
  { x: 750, y: 465, scale: 0.44, headphones: false },
  { x: 1175, y: 495, scale: 0.48, headphones: true, igniteAt: 88, bubble: '算我一个！' },
  { x: 1555, y: 525, scale: 0.52, headphones: true, igniteAt: 102, bubble: '顺路的事！' },
  // Mid row
  { x: 560, y: 690, scale: 0.66, headphones: true },
  { x: 965, y: 650, scale: 0.62, headphones: false, igniteAt: 115, bubble: '交给我吧！' },
  { x: 1375, y: 695, scale: 0.66, headphones: false },
  // Front row
  { x: 245, y: 865, scale: 0.88, headphones: true, igniteAt: 129, bubble: '我来帮你！' },
  { x: 1625, y: 875, scale: 0.86, headphones: false, igniteAt: 142, bubble: '小意思！' },
];

/**
 * Scene 7 (global frames 1584 - 1846, 52.80s - 61.53s):
 *  - 0..160f (52.80s-58.13s): Dramatic Elevated Crowd Igniting One-by-One into Warm Gold!
 *  - 161..262f (58.15s-61.53s): Heroic Golden Mind Close-up "帮完你的忙 / 他反倒更信任你了"
 */
export const Scene7CrowdIgnite: React.FC = () => {
  const local = useCurrentFrame(); // 0 = global 1584
  const globalFrame = 1584 + local;
  const { fps } = useVideoConfig();
  const pulse = beatPulse(globalFrame);

  // Sub-scene A: 0..160 (52.80s - 58.13s) Elevated Crowd Ignition Cascade
  if (local < 161) {
    const litCount = CROWD.filter((m) => m.igniteAt !== undefined && local >= m.igniteAt).length;
    const warmBg = Math.min(1, litCount / 6);

    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 88% 76% at 50% 42%, ${
            warmBg > 0.2 ? '#1a1510' : '#0c1322'
          } 0%, #05070c 82%)`,
          overflow: 'hidden',
        }}
      >
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <filter id="crowdGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="12" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="goldPersonAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffc24e" stopOpacity="0.48" />
              <stop offset="55%" stopColor="#e88d22" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#e88d22" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="coldPersonAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#82b8f0" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#82b8f0" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="crowdTorsoGold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2e200c" stopOpacity="1" />
              <stop offset="68%" stopColor="#171108" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#070604" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="crowdTorsoCold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#161c2b" stopOpacity="1" />
              <stop offset="68%" stopColor="#0d111a" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#05070c" stopOpacity="0" />
            </linearGradient>
          </defs>

          {CROWD.map((m, idx) => {
            const isLit = m.igniteAt !== undefined && local >= m.igniteAt;
            const litSpring = isLit
              ? spring({ frame: local - (m.igniteAt ?? 0), fps, config: { damping: 14, stiffness: 150 } })
              : 0;
            const col = isLit ? '#ffbe49' : '#9cc8f5';
            const bob = Math.sin(globalFrame * 0.05 + idx * 1.3) * 3;

            return (
              <g
                key={idx}
                transform={`translate(${m.x}, ${m.y + bob}) scale(${m.scale * (1 + litSpring * 0.04)})`}
              >
                {/* Radial aura */}
                <circle
                  cx="0"
                  cy="-80"
                  r={isLit ? 270 : 180}
                  fill={isLit ? 'url(#goldPersonAura)' : 'url(#coldPersonAura)'}
                />

                {/* Shoulders (smooth fade into darkness at bottom — zero hard flat line!) */}
                <path
                  d="M -185 320 L -175 110 C -170 25 -120 -26 -48 -42 L -36 -66 L 36 -66 L 48 -42 C 120 -26 170 25 175 110 L 185 320 Z"
                  fill={isLit ? 'url(#crowdTorsoGold)' : 'url(#crowdTorsoCold)'}
                />
                {/* Rim stroke ONLY on upper shoulder arc */}
                <path
                  d="M -176 165 L -175 110 C -170 25 -120 -26 -48 -42 L -36 -66 L 36 -66 L 48 -42 C 120 -26 170 25 175 110 L 176 165"
                  fill="none"
                  stroke={col}
                  strokeOpacity={isLit ? 0.62 : 0.28}
                  strokeWidth="2.4"
                />

                {/* Optional headphones */}
                {m.headphones && (
                  <>
                    <path
                      d="M -82 -164 C -82 -244 82 -244 82 -164"
                      fill="none"
                      stroke="#141822"
                      strokeWidth="14"
                    />
                    <rect x="-94" y="-184" width="24" height="58" rx="10" fill="#10131c" stroke={col} strokeOpacity="0.45" strokeWidth="1.5" />
                    <rect x="70" y="-184" width="24" height="58" rx="10" fill="#10131c" stroke={col} strokeOpacity="0.45" strokeWidth="1.5" />
                  </>
                )}

                {/* Head */}
                <path
                  d="M -66 -166 C -66 -224 -36 -238 0 -238 C 36 -238 66 -224 66 -166 C 66 -112 46 -70 0 -68 C -46 -70 -66 -112 -66 -166 Z"
                  fill={isLit ? '#2c1f0c' : '#131824'}
                  stroke={col}
                  strokeOpacity={isLit ? 0.72 : 0.35}
                  strokeWidth="2.2"
                />

                {/* Glowing Eyes */}
                <g filter="url(#crowdGlow)">
                  <rect x="-40" y="-168" width="28" height="16" rx="3" fill={col} />
                  <rect x="12" y="-168" width="28" height="16" rx="3" fill={col} />
                </g>

                {/* Glowing Chest Phone */}
                <rect
                  x="-30"
                  y="32"
                  width="60"
                  height="108"
                  rx="7"
                  fill="#07090e"
                  stroke={col}
                  strokeWidth="2.5"
                  strokeOpacity={isLit ? 0.9 : 0.55}
                />
              </g>
            );
          })}
        </svg>

        {/* Warm Speech Bubbles Popping Overhead as Each Person Ignites */}
        {CROWD.map((m, idx) => {
          if (!m.bubble || m.igniteAt === undefined || local < m.igniteAt) return null;
          const p = spring({
            frame: local - m.igniteAt,
            fps,
            config: { damping: 12, stiffness: 185 },
          });
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: m.x,
                top: m.y - 265 * m.scale - 38,
                transform: `translate(-50%, -50%) scale(${0.55 + 0.45 * p})`,
                opacity: p,
                padding: '10px 22px',
                borderRadius: 14,
                background: 'linear-gradient(135deg, rgba(58,38,12,0.94), rgba(28,19,8,0.96))',
                border: '1.5px solid #ffd278',
                boxShadow: '0 0 28px rgba(255,190,68,0.45), 0 10px 26px rgba(0,0,0,0.75)',
                fontFamily: 'var(--font-sans)',
                fontSize: 22 + m.scale * 8,
                fontWeight: 700,
                color: '#fff6de',
                whiteSpace: 'nowrap',
              }}
            >
              {m.bubble}
            </div>
          );
        })}

        <DustParticles
          frame={globalFrame}
          count={46}
          color={litCount > 0 ? '#ffd074' : '#8dbef0'}
          opacity={0.25 + warmBg * 0.42}
          speed={0.85}
        />
      </AbsoluteFill>
    );
  }

  // Sub-scene B: 161..262 (58.15s - 61.53s) Heroic Golden Conclusion Punch!
  const t = local - 161;
  const h1 = spring({ frame: t, fps, config: { damping: 14, stiffness: 165 } });
  const h2 = spring({
    frame: Math.max(0, t - 27), // 59.05s accent!
    fps,
    config: { damping: 14, stiffness: 165 },
  });

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(ellipse 85% 80% at 24% 48%, #221606 0%, #070503 78%)',
      }}
    >
      <GlowingMindSilhouette frame={globalFrame} mood="gold" scale={1 + pulse * 0.012} />
      <DustParticles frame={globalFrame} count={58} color="#ffd478" opacity={0.55} speed={0.95} />

      <div
        style={{
          position: 'absolute',
          left: 810,
          top: 320,
          display: 'flex',
          flexDirection: 'column',
          gap: 34,
          fontFamily: 'var(--font-serif)',
          fontWeight: 900,
        }}
      >
        <div
          style={{
            fontSize: 94,
            letterSpacing: '0.1em',
            color: '#ffca62',
            opacity: h1,
            transform: `translateY(${(1 - h1) * 28}px) scale(${0.92 + 0.08 * h1})`,
            textShadow:
              '0 0 46px rgba(255, 184, 56, 0.72), 0 5px 18px rgba(0,0,0,0.9)',
          }}
        >
          帮完你的忙
        </div>
        {t >= 27 && (
          <div
            style={{
              fontSize: 82,
              letterSpacing: '0.08em',
              color: '#fff5dc',
              opacity: h2,
              transform: `translateY(${(1 - h2) * 28}px) scale(${0.92 + 0.08 * h2})`,
              textShadow:
                '0 0 42px rgba(255, 196, 84, 0.65), 0 5px 18px rgba(0,0,0,0.9)',
            }}
          >
            他反倒更信任你了
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
