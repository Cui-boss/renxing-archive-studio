import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BlazingText } from '../../components/CinemaVfx';
import { AbyssalWaterCanvas } from '../components/AbyssalWaterCanvas';
import { ep03BeatPulse } from '../timeline';

/**
 * Scene 4 (global frames 815..1043, local 0..228, 27.15s - 34.77s):
 * Law Reveal + Bespoke Physical Metaphor — THE BOTTOMLESS BLACK-GOLD HOURGLASS:
 *  - Left stage: An exquisite architectural hourglass whose upper bulb ("过去投入") steadily
 *    pours gleaming golden sand down through the waist — but the bottom bulb is shattered open,
 *    letting every grain drop endlessly into an unrecoverable black void!
 *  - Right stage: Crisp editorial typography "沉没成本效应 / SUNK COST FALLACY" + 3 clean
 *    48px axioms appearing one per beat (bottom subtitle hides at f949 for clean reading).
 */
export const Ep03Scene4LawReveal: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 815 + local;
  const { fps } = useVideoConfig();
  const pulse = ep03BeatPulse(globalFrame);

  const hgEnter = spring({ frame: local, fps, config: { damping: 16, stiffness: 115 } });
  const titleEnter = spring({ frame: Math.max(0, local - 6), fps, config: { damping: 15, stiffness: 130 } });

  const bullets = [
    { start: 58, text: '已经付出的  永远拿不回来', accent: 'cream' as const },
    { start: 106, text: '继续硬撑  只会越亏越惨', accent: 'crimson' as const },
    { start: 154, text: '止损不是认输  是救下未来', accent: 'gold' as const },
  ];

  // Upper sand slowly drains while bottom never fills (endlessly leaking into black void!)
  const upperSandLevel = interpolate(local, [0, 228], [0.82, 0.24]);

  // Deterministic falling sand particles leaking out the broken bottom into abyss
  const fallingGrains = Array.from({ length: 34 }).map((_, i) => {
    const h1 = Math.sin(i * 117.3 + 29.1) * 43758.5453;
    const h2 = Math.sin(i * 251.7 + 71.9) * 43758.5453;
    const r1 = h1 - Math.floor(h1);
    const r2 = h2 - Math.floor(h2);
    const prog = (r2 + local * (0.028 + r1 * 0.015)) % 1;
    // Start at hourglass waist (0, 0), fall through broken bottom (+195) down to (+340)
    const y = prog * 345;
    const spread = y > 185 ? (y - 185) * 0.28 : 4;
    const x = (r1 - 0.5) * 2 * spread;
    const opacity = y < 220 ? 0.92 : interpolate(y, [220, 345], [0.85, 0], { extrapolateRight: 'clamp' });
    const size = 1.8 + (i % 3) * 1.1;
    return { x, y, opacity, size };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#020408', overflow: 'hidden' }}>
      <AbyssalWaterCanvas
        frame={globalFrame}
        warmth={0.62}
        surfaceY={null}
        underwaterRays={0.42}
        bubbleCount={48}
        bubbleSpeed={0.65}
        bubbleOpacity={0.34}
      />

      {/* Left Stage: Handcrafted Architectural Bottomless Hourglass */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="ep03-hgAura" cx="50%" cy="46%" r="50%">
            <stop offset="0%" stopColor="#f5be58" stopOpacity={0.28 + pulse * 0.06} />
            <stop offset="55%" stopColor="#b57418" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ep03-brass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8c6323" />
            <stop offset="35%" stopColor="#ffe194" />
            <stop offset="70%" stopColor="#c99132" />
            <stop offset="100%" stopColor="#694715" />
          </linearGradient>
          <linearGradient id="ep03-sandGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff2c4" />
            <stop offset="55%" stopColor="#f5be52" />
            <stop offset="100%" stopColor="#c47d1c" />
          </linearGradient>
          <radialGradient id="ep03-voidPool" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.98" />
            <stop offset="68%" stopColor="#090605" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <clipPath id="ep03-upperBulbClip">
            <path d="M -112 -215 C -112 -98 -22 -48 -10 0 L 10 0 C 22 -48 112 -98 112 -215 Z" />
          </clipPath>
        </defs>

        <g
          transform={`translate(455, 495) scale(${0.88 + 0.12 * hgEnter})`}
          opacity={hgEnter}
        >
          {/* Ambient golden glow behind glass */}
          <ellipse cx="0" cy="-20" rx="290" ry="330" fill="url(#ep03-hgAura)" />

          {/* Abyssal black void swallowing leaked sand underneath the shattered bottom */}
          <ellipse cx="0" cy="340" rx="185" ry="42" fill="url(#ep03-voidPool)" />
          <ellipse
            cx="0"
            cy="340"
            rx="145"
            ry="22"
            fill="none"
            stroke="#ff6a76"
            strokeOpacity="0.34"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />

          {/* Top brass architectural cap & slender side pillars */}
          <rect x="-152" y="-248" width="304" height="18" rx="4" fill="url(#ep03-brass)" />
          <rect x="-136" y="-230" width="272" height="10" rx="2" fill="#23190c" stroke="#f5cb70" strokeOpacity="0.55" strokeWidth="1.2" />
          <rect x="-134" y="-220" width="8" height="415" rx="3" fill="url(#ep03-brass)" opacity="0.78" />
          <rect x="126" y="-220" width="8" height="415" rx="3" fill="url(#ep03-brass)" opacity="0.78" />

          {/* Upper Sand Reservoir (draining steadily downward) */}
          <g clipPath="url(#ep03-upperBulbClip)">
            <rect
              x="-120"
              y={-215 * upperSandLevel}
              width="240"
              height={220}
              fill="url(#ep03-sandGrad)"
              opacity="0.92"
            />
            {/* Concave funnel dimple on top of draining sand */}
            <ellipse cx="0" cy={-215 * upperSandLevel} rx="78" ry="12" fill="#ffe9a6" opacity="0.85" />
          </g>

          {/* Upper Glass Bulb Contour */}
          <path
            d="M -114 -218 C -114 -96 -22 -48 -10 0 L 10 0 C 22 -48 114 -96 114 -218 Z"
            fill="rgba(255, 240, 200, 0.05)"
            stroke="#f7d586"
            strokeOpacity="0.68"
            strokeWidth="2.4"
          />

          {/* Lower Glass Bulb — SHATTERED OPEN AT THE BOTTOM! */}
          <path
            d="M -10 0 C -22 48 -114 96 -114 196 L -82 178 L -54 202 L -28 184"
            fill="none"
            stroke="#f7d586"
            strokeOpacity="0.62"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 10 0 C 22 48 114 96 114 196 L 86 180 L 58 205 L 30 186"
            fill="none"
            stroke="#f7d586"
            strokeOpacity="0.62"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Subtle glass specular highlight lines */}
          <path
            d="M -86 -196 C -84 -124 -42 -78 -24 -26"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.28"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Continuous golden stream & leaking grains falling straight through the broken base into void */}
          <line x1="0" y1="0" x2="0" y2="215" stroke="#ffd878" strokeWidth="3.2" strokeOpacity="0.82" />
          {fallingGrains.map((g, idx) => (
            <circle
              key={idx}
              cx={g.x}
              cy={g.y}
              r={g.size}
              fill={g.y > 205 ? '#ff7d88' : '#ffe088'}
              opacity={g.opacity}
            />
          ))}

          {/* Floating glass shard fragments hovering near the cracked opening */}
          <polygon points="-42,216 -24,208 -30,232" fill="#f7d586" opacity="0.45" />
          <polygon points="36,214 54,226 32,236" fill="#f7d586" opacity="0.38" />

          {/* Clean top & bottom labels inside SVG coordinate space */}
          <text
            x="0"
            y="-274"
            textAnchor="middle"
            fill="#ffe4a4"
            fontSize="32"
            fontWeight="700"
            fontFamily="var(--font-serif)"
            letterSpacing="0.16em"
          >
            过去投入
          </text>
          <text
            x="0"
            y="386"
            textAnchor="middle"
            fill="#ff7b86"
            fontSize="30"
            fontWeight="700"
            fontFamily="var(--font-serif)"
            letterSpacing="0.18em"
            opacity="0.92"
          >
            无底损耗
          </text>
        </g>
      </svg>

      {/* Right Stage: Law Name + 3 Crisp Axioms */}
      <div
        style={{
          position: 'absolute',
          left: 830,
          right: 110,
          top: 175,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
        }}
      >
        <div
          style={{
            opacity: titleEnter,
            transform: `translateY(${(1 - titleEnter) * 28}px)`,
          }}
        >
          <BlazingText text="沉没成本效应" fontSize={106} tone="gold" />
          <div
            style={{
              fontFamily: 'Georgia, serif',
              fontStyle: 'italic',
              fontSize: 28,
              letterSpacing: '0.24em',
              color: '#f2cb76',
              opacity: 0.85,
              marginTop: 12,
            }}
          >
            SUNK COST FALLACY
          </div>
          <div
            style={{
              width: 560,
              height: 1.8,
              marginTop: 28,
              marginBottom: 42,
              background: 'linear-gradient(90deg, #f5c660 0%, rgba(245,198,96,0.18) 75%, transparent 100%)',
            }}
          />
        </div>

        {/* 3 Spacious High-Readability Axioms */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 30, width: '100%' }}>
          {bullets.map((b, idx) => {
            const bp = spring({
              frame: Math.max(0, local - b.start),
              fps,
              config: { damping: 16, stiffness: 135 },
            });
            if (local < b.start) return null;
            const barColor =
              b.accent === 'gold'
                ? '#ffd16b'
                : b.accent === 'crimson'
                ? '#ff6b76'
                : '#dfe8f2';
            const textColor =
              b.accent === 'gold'
                ? '#ffe092'
                : b.accent === 'crimson'
                ? '#ff828c'
                : '#f5f1e8';

            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 24,
                  padding: '22px 32px',
                  borderRadius: 14,
                  background:
                    b.accent === 'gold'
                      ? 'linear-gradient(90deg, rgba(248,190,72,0.16) 0%, rgba(16,13,9,0.52) 100%)'
                      : 'linear-gradient(90deg, rgba(255,255,255,0.05) 0%, rgba(10,13,18,0.42) 100%)',
                  borderLeft: `5px solid ${barColor}`,
                  opacity: bp,
                  transform: `translateX(${(1 - bp) * 44}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 900,
                    fontSize: 48,
                    letterSpacing: '0.06em',
                    color: textColor,
                    textShadow: '0 4px 18px rgba(0,0,0,0.9)',
                  }}
                >
                  {b.text}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
