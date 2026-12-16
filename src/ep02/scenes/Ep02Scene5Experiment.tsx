import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BlazingText,
  cameraShake,
  GoldenCosmosCanvas,
  ImpactFlash,
  LightningBolt,
} from '../../components/CinemaVfx';
import { ep02BeatPulse } from '../timeline';

/**
 * Scene 5 (global frames 1044..1199, local 0..155, 34.80s - 39.97s):
 * Empirical Authority — Cornell University 2000 Study:
 *  - 5A (0..74):   Benchmark 00:30 Style! Floating Neon-Outlined 3D Academic Plaque
 *                  (GILOVICH, MEDVEC & SAVITSKY · 2000) + Blazing Golden T-Shirt Relic!
 *  - 5B (75..155): MONUMENTAL 175px "46% ⚡ 23%" Lightning-Split Data Explosion!
 */
export const Ep02Scene5Experiment: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 1044 + local;
  const { fps } = useVideoConfig();
  const pulse = ep02BeatPulse(globalFrame);

  // =========================================================================
  // SUB-SCENE 5A: Floating 3D Neon Academic Plaque + Blazing Golden T-Shirt
  // =========================================================================
  if (local < 75) {
    const enter = spring({ frame: local, fps, config: { damping: 15, stiffness: 135 } });
    const tilt = interpolate(local, [0, 74], [-4.5, -1.8]);
    const zoom = interpolate(local, [0, 74], [0.96, 1.05]);

    return (
      <AbsoluteFill style={{ backgroundColor: '#020203', overflow: 'hidden' }}>
        <GoldenCosmosCanvas
          frame={globalFrame}
          warmth={0.62}
          horizonY={720}
          beams={[
            {
              x: 1470,
              topX: 1470,
              topW: 165,
              botW: 320,
              floorY: 790,
              color: 'gold',
              intensity: 1.25,
            },
          ]}
          emberDensity={240}
        />

        {/* Benchmark 00:30 Signature Floating Dark Neon-Outlined Academic Paper Plaque */}
        <div
          style={{
            position: 'absolute',
            left: 165,
            top: 235,
            width: 990,
            padding: '54px 66px',
            borderRadius: 16,
            background: 'rgba(8, 12, 20, 0.88)',
            border: '3px solid #d4ecff',
            boxShadow:
              '0 0 60px rgba(132, 198, 255, 0.42), inset 0 0 36px rgba(132, 198, 255, 0.14), 0 32px 72px rgba(0,0,0,0.92)',
            transform: `scale(${zoom * (0.85 + 0.15 * enter)}) rotate(${tilt}deg)`,
            opacity: enter,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: 24,
              letterSpacing: '0.26em',
              color: '#a8d4ff',
              fontWeight: 700,
              marginBottom: 22,
            }}
          >
            GILOVICH · MEDVEC · SAVITSKY · 2000
          </div>
          <div
            style={{
              width: '86%',
              height: 1.5,
              margin: '0 auto 30px auto',
              background: 'linear-gradient(90deg, transparent, #9ecfff, transparent)',
            }}
          />
          <div
            style={{
              fontFamily: 'Georgia, serif',
              fontStyle: 'italic',
              fontWeight: 700,
              fontSize: 48,
              lineHeight: 1.32,
              color: '#ffffff',
              textShadow: '0 0 24px rgba(164, 214, 255, 0.48)',
              marginBottom: 32,
            }}
          >
            The Spotlight Effect in Social Judgment:
            <br />
            An Egocentric Bias in Estimates of Salience
          </div>
          <div
            style={{
              width: '72%',
              height: 1,
              margin: '0 auto 22px auto',
              background: 'linear-gradient(90deg, transparent, rgba(164,214,255,0.6), transparent)',
            }}
          />
          <div
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: 22,
              letterSpacing: '0.12em',
              color: '#c2def8',
            }}
          >
            Journal of Personality and Social Psychology · 78 (2) · 211–222
          </div>
        </div>

        {/* Blazing Incandescent Golden T-Shirt Exhibit Floating in Light Beam on Right */}
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <linearGradient id="ep02-r5-shirt" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="48%" stopColor="#ffe184" />
              <stop offset="100%" stopColor="#e89a24" />
            </linearGradient>
            <filter id="ep02-r5-shirtGlow" x="-120%" y="-120%" width="340%" height="340%">
              <feGaussianBlur stdDeviation="18" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <g
            transform={`translate(1470, ${475 + Math.sin(local * 0.08) * 12}) scale(${1.95 * enter})`}
            filter="url(#ep02-r5-shirtGlow)"
          >
            <path
              d="M -42 -62 L -16 -62 C -10 -48 10 -48 16 -62 L 42 -62 L 82 -26 L 60 6 L 44 -8 L 44 74 L -44 74 L -44 -8 L -60 6 L -82 -26 Z"
              fill="url(#ep02-r5-shirt)"
              stroke="#fffbe8"
              strokeWidth="2.5"
            />
            <circle cx="0" cy="14" r="22" fill="#241706" opacity="0.85" />
            <text
              x="0"
              y="22"
              textAnchor="middle"
              fill="#ffe48f"
              fontSize="20"
              fontWeight="900"
              fontFamily="Georgia, serif"
            >
              BM
            </text>
          </g>
        </svg>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // SUB-SCENE 5B: MONUMENTAL 175px "46% ⚡ 23%" Lightning-Split Data Explosion!
  // =========================================================================
  const t = local - 75; // 0..80
  const leftP = spring({ frame: t, fps, config: { damping: 14, stiffness: 155 } });
  const strikeAt = 22; // exact 38.05s beat hit!
  const boltP = interpolate(t, [strikeAt - 2, strikeAt + 5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rightP = spring({
    frame: Math.max(0, t - strikeAt),
    fps,
    config: { damping: 12, stiffness: 175 },
  });
  const shake = cameraShake(t, [
    { at: 0, power: 7, decay: 0.28 },
    { at: strikeAt, power: 18, decay: 0.2 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#020203', overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          transform: `translate(${shake.x}px, ${shake.y}px) scale(${1 + pulse * 0.015 + shake.zoom}) rotate(${shake.rot}deg)`,
        }}
      >
        <GoldenCosmosCanvas
          frame={globalFrame}
          warmth={t >= strikeAt ? 1 : 0.25}
          horizonY={690}
          beams={[
            {
              x: 495,
              topX: 495,
              topW: 165,
              botW: 320,
              floorY: 790,
              color: 'crimson',
              intensity: 0.88,
            },
            ...(t >= strikeAt
              ? [
                  {
                    x: 1425,
                    topX: 1425,
                    topW: 195,
                    botW: 390,
                    floorY: 790,
                    color: 'gold' as const,
                    intensity: 1.45,
                  },
                ]
              : []),
          ]}
          sparkBurst={
            t >= strikeAt
              ? { x: 960, y: 460, age: t - strikeAt, color: 'gold', count: 130 }
              : undefined
          }
          emberDensity={260}
        />

        {/* Center Blazing Vertical Golden Lightning Bolt Slicing 46% in Half! */}
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <LightningBolt
            x1={960}
            y1={120}
            x2={960}
            y2={815}
            progress={boltP}
            frame={globalFrame}
            color="gold"
            jaggedness={34}
            segments={16}
            thickness={7}
            seed={46}
          />
        </svg>

        {/* Left Colossal 175px "46%" */}
        <div
          style={{
            position: 'absolute',
            left: 495,
            top: 430,
            transform: `translate(-50%, -50%) scale(${0.84 + 0.16 * leftP})`,
            opacity: leftP,
            textAlign: 'center',
          }}
        >
          <BlazingText text={`${Math.round(46 * leftP)}%`} fontSize={178} tone="crimson" />
          <div style={{ marginTop: 14 }}>
            <BlazingText text="以为被看见" fontSize={48} tone="ice" />
          </div>
        </div>

        {/* Right Colossal 185px "23%" + Blazing "直接腰斩一半" */}
        {t >= strikeAt && (
          <div
            style={{
              position: 'absolute',
              left: 1425,
              top: 430,
              transform: `translate(-50%, -50%) scale(${1.22 - 0.22 * rightP})`,
              opacity: rightP,
              textAlign: 'center',
            }}
          >
            <BlazingText text={`${Math.round(23 * rightP)}%`} fontSize={188} tone="gold" />
            <div style={{ marginTop: 14 }}>
              <BlazingText text="实际注意到的" fontSize={48} tone="cream" />
            </div>
          </div>
        )}

        {t >= strikeAt + 7 && (
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 750,
              transform: `translate(-50%, -50%) scale(${0.82 + 0.18 * rightP})`,
              opacity: rightP,
            }}
          >
            <BlazingText text="直接腰斩一半" fontSize={62} tone="gold" />
          </div>
        )}

        <ImpactFlash frame={t} at={strikeAt} color="rgba(255,222,128,0.88)" peakOpacity={0.85} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
