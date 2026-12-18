import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BlazingText } from '../../components/CinemaVfx';
import { MetroArchitectureCanvas } from '../components/MetroArchitectureCanvas';

/**
 * Scene 4 (global frames 815..1043, local 0..228, 27.15s - 34.77s):
 * LAW REVEAL & ELASTICITY RULE — Architectural Door-Frame Expansion (Bottom Subtitles 100% HIDDEN!):
 *  - 4A (0..95f):   Two sleek vertical steel-gold door edges glide outward from a tight slit,
 *                   framing the clean monumental title: "这叫 / 电梯地铁理论 / ELEVATOR & SUBWAY THEORY".
 *  - 4B (96..228f): The vertical rails expand smoothly into a minimalist elasticity gauge showing
 *                   ONLY two ultra-legible contrasting lines — zero PPT bullets, zero visual fatigue!
 */
export const Ep04Scene4LawReveal: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 815 + local;
  const { fps } = useVideoConfig();

  // =========================================================================
  // SUB-SCENE 4A (0..95f): Expanding Architectural Frame Naming the Theory
  // =========================================================================
  if (local < 96) {
    const expandP = spring({ frame: local, fps, config: { damping: 16, stiffness: 100 } });
    const halfGap = interpolate(expandP, [0, 1], [28, 595]);
    const textP = spring({ frame: Math.max(0, local - 10), fps, config: { damping: 17, stiffness: 120 } });

    return (
      <AbsoluteFill style={{ backgroundColor: '#020305', overflow: 'hidden' }}>
        <MetroArchitectureCanvas
          frame={globalFrame}
          warmth={0.84}
          floorY={null}
          ceilingStrips={false}
          moteCount={40}
          brushedSheen={0.44}
        />

        {/* Expanding Minimalist Metal-Gold Door-Edge Frame */}
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <linearGradient id="s4a-rail" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f4c864" stopOpacity="0" />
              <stop offset="22%" stopColor="#f4c864" stopOpacity="0.88" />
              <stop offset="50%" stopColor="#fff6dc" stopOpacity="1" />
              <stop offset="78%" stopColor="#f4c864" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#f4c864" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Left & Right Expanding Door Edges */}
          <rect x={960 - halfGap - 4} y="160" width="4" height="760" fill="url(#s4a-rail)" />
          <rect x={960 + halfGap} y="160" width="4" height="760" fill="url(#s4a-rail)" />
          {/* Subtle Top & Bottom Architectural Bracket Hairlines */}
          <line
            x1={960 - halfGap}
            y1="230"
            x2={960 - halfGap + 56}
            y2="230"
            stroke="#ffd878"
            strokeOpacity="0.7"
            strokeWidth="2"
          />
          <line
            x1={960 + halfGap - 56}
            y1="230"
            x2={960 + halfGap}
            y2="230"
            stroke="#ffd878"
            strokeOpacity="0.7"
            strokeWidth="2"
          />
          <line
            x1={960 - halfGap}
            y1="850"
            x2={960 - halfGap + 56}
            y2="850"
            stroke="#ffd878"
            strokeOpacity="0.7"
            strokeWidth="2"
          />
          <line
            x1={960 + halfGap - 56}
            y1="850"
            x2={960 + halfGap}
            y2="850"
            stroke="#ffd878"
            strokeOpacity="0.7"
            strokeWidth="2"
          />
        </svg>

        {/* Centered Single-Focus Law Naming */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: textP,
            transform: `scale(${0.94 + 0.06 * textP})`,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: 46,
              letterSpacing: '0.28em',
              color: '#f2ca74',
              marginBottom: 22,
              opacity: 0.9,
            }}
          >
            这 叫
          </div>
          <BlazingText text="电梯地铁理论" fontSize={124} tone="gold" />
          <div
            style={{
              width: 480,
              height: 2,
              margin: '30px 0 24px 0',
              background:
                'linear-gradient(90deg, transparent, #f2c45e 22%, #fff4d2 50%, #f2c45e 78%, transparent)',
            }}
          />
          <div
            style={{
              fontFamily: 'Georgia, serif',
              fontStyle: 'italic',
              fontSize: 30,
              letterSpacing: '0.24em',
              color: '#e5d5b4',
            }}
          >
            ELEVATOR &amp; SUBWAY THEORY
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // SUB-SCENE 4B (96..228f): Architectural Elasticity Scale + Ultra-Clean Two-Line Contrast
  // =========================================================================
  const t = local - 96; // 0..132
  const row1P = spring({ frame: Math.max(0, t - 4), fps, config: { damping: 16, stiffness: 120 } });
  const row2P = spring({ frame: Math.max(0, t - 56), fps, config: { damping: 15, stiffness: 135 } });
  const expandBar = spring({ frame: Math.max(0, t - 54), fps, config: { damping: 16, stiffness: 95 } });

  const coldDim = t >= 56 ? interpolate(t, [56, 76], [1, 0.42], { extrapolateRight: 'clamp' }) : 1;

  return (
    <AbsoluteFill style={{ backgroundColor: '#020305', overflow: 'hidden' }}>
      <MetroArchitectureCanvas
        frame={globalFrame}
        warmth={interpolate(expandBar, [0, 1], [0.16, 0.92])}
        floorY={null}
        ceilingStrips={false}
        moteCount={38}
        brushedSheen={0.34}
      />

      {/* Minimalist Spatial Elasticity Bars Visually Demonstrating Tightening vs. Expanding Space */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Upper Tight Cold Gap Bracket */}
        <g opacity={row1P * coldDim}>
          <line x1="340" y1="395" x2="1580" y2="395" stroke="#547aa3" strokeOpacity="0.22" strokeWidth="2" />
          <rect x="870" y="391" width="180" height="8" rx="4" fill="#82b4e4" opacity="0.65" />
        </g>

        {/* Lower Wide Expanding Golden Space Bar */}
        {t >= 54 && (
          <g opacity={row2P}>
            <line x1="340" y1="735" x2="1580" y2="735" stroke="#f2c45e" strokeOpacity="0.24" strokeWidth="2" />
            <rect
              x={960 - interpolate(expandBar, [0, 1], [90, 580])}
              y="729"
              width={interpolate(expandBar, [0, 1], [180, 1160])}
              height="12"
              rx="6"
              fill="#ffd672"
              opacity="0.92"
            />
          </g>
        )}
      </svg>

      {/* Clean Upper Line: Cold Contraction */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 280,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 34,
          opacity: row1P * coldDim,
          transform: `translateY(${(1 - row1P) * 18}px)`,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 700,
            fontSize: 64,
            letterSpacing: '0.1em',
            color: '#b8cde0',
          }}
        >
          怯懦试探
        </span>
        <span style={{ fontSize: 48, color: '#6e8ead' }}>→</span>
        <span
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 700,
            fontSize: 64,
            letterSpacing: '0.1em',
            color: '#9db8d2',
          }}
        >
          世界向你收紧
        </span>
      </div>

      {/* Clean Lower Line: Golden Expansion (Takes Complete Visual Spotlight!) */}
      {t >= 54 && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 590,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 34,
            opacity: row2P,
            transform: `scale(${0.94 + 0.06 * row2P}) translateY(${(1 - row2P) * 20}px)`,
          }}
        >
          <BlazingText text="笃定迈步" fontSize={84} tone="gold" />
          <span style={{ fontSize: 58, color: '#ffe092' }}>→</span>
          <BlazingText text="周遭为你让路" fontSize={84} tone="gold" />
        </div>
      )}
    </AbsoluteFill>
  );
};
