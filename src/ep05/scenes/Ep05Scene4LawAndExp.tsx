import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BlazingText, ImpactFlash } from '../../components/CinemaVfx';
import { ep05BeatPulse } from '../timeline';
import { AtelierCanvas } from '../components/AtelierCanvas';
import { PrecisionGear } from '../components/ClockworkPrimitives';

/**
 * Scene 4 (global frames 746..988, local 0..242, 24.85s - 32.95s):
 * LAW NAMING + HARVARD CLASSIC IKEA BOX EXPERIMENT (Mode B: Bottom Subtitles 100% HIDDEN!)
 *  - 4A (local 0..108):   Monumental Law Naming ("这叫 / 宜家效应 / IKEA EFFECT")
 *                         cradled between slow-turning brass horology gears in dark-gold negative space.
 *  - 4B (local 109..242): Clean, high-impact visual proof of Norton, Mochon & Ariely (2012):
 *                         Pre-assembled box ($0.48) vs. Self-assembled box ($0.78 -> +63% valuation!).
 */
export const Ep05Scene4LawAndExp: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 746 + local;
  const { fps } = useVideoConfig();
  const pulse = ep05BeatPulse(globalFrame);

  // =========================================================================
  // SUB-SCENE 4A (local 0..108): Monumental Law Naming — 宜家效应
  // =========================================================================
  if (local < 109) {
    const enterP = spring({ frame: local, fps, config: { damping: 16, stiffness: 120 } });
    const titleP = spring({ frame: Math.max(0, local - 10), fps, config: { damping: 15, stiffness: 130 } });
    const frameW = interpolate(local, [0, 32], [620, 1180], { extrapolateRight: 'clamp' });
    const fadeOut = interpolate(local, [101, 108], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <AbsoluteFill style={{ backgroundColor: '#030406', overflow: 'hidden', opacity: fadeOut }}>
        <AtelierCanvas
          frame={globalFrame}
          warmth={0.92}
          gridOpacity={0.3}
          lampIntensity={0.88}
          lampX={960}
          tableY={null}
          moteCount={46}
        />

        {/* Delicate Brass Horology Flanking Gears — clear of center typography! */}
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <g opacity={0.44 * enterP}>
            <PrecisionGear x={210} y={540} outerR={230} teeth={22} spokes={6} rotation={local * 0.65} tone="gold" uid="s4a-gl" />
            <PrecisionGear x={1710} y={540} outerR={230} teeth={22} spokes={6} rotation={-local * 0.65} tone="gold" uid="s4a-gr" />
          </g>

          {/* Expanding Precision Architectural Brass Frame */}
          <rect
            x={960 - frameW / 2}
            y={270}
            width={frameW}
            height={540}
            rx={20}
            fill="rgba(16, 12, 6, 0.56)"
            stroke="#f2c45e"
            strokeOpacity={0.72}
            strokeWidth={2.2}
          />
          <rect
            x={960 - frameW / 2 + 16}
            y={286}
            width={frameW - 32}
            height={508}
            rx={12}
            fill="none"
            stroke="#f2c45e"
            strokeOpacity={0.28}
            strokeWidth={1.2}
          />
        </svg>

        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
            transform: `scale(${1 + pulse * 0.005})`,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: 48,
              letterSpacing: '0.26em',
              color: '#e8d4ac',
              opacity: enterP,
              transform: `translateY(${(1 - enterP) * 16}px)`,
            }}
          >
            这叫
          </div>

          <div
            style={{
              opacity: titleP,
              transform: `scale(${0.92 + 0.08 * titleP})`,
            }}
          >
            <BlazingText text="宜家效应" fontSize={148} tone="gold" />
          </div>

          <div
            style={{
              width: interpolate(local, [12, 46], [0, 480], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              height: 2,
              background:
                'linear-gradient(90deg, transparent, #f2c45e 22%, #fff4d2 50%, #f2c45e 78%, transparent)',
            }}
          />

          <div
            style={{
              fontFamily: 'Georgia, serif',
              fontStyle: 'italic',
              fontSize: 32,
              letterSpacing: '0.28em',
              color: '#ffe2a6',
              opacity: titleP,
            }}
          >
            IKEA EFFECT
          </div>
        </div>

        <ImpactFlash frame={local} at={0} color="rgba(255,220,136,0.52)" peakOpacity={0.4} />
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // SUB-SCENE 4B (local 109..242): Harvard Box Experiment — $0.48 vs $0.78 (+63%)
  // =========================================================================
  const t = local - 109; // 0..133
  const headerP = spring({ frame: t, fps, config: { damping: 16, stiffness: 120 } });
  const leftBarP = spring({ frame: Math.max(0, t - 14), fps, config: { damping: 16, stiffness: 110 } });
  const rightBarP = spring({ frame: Math.max(0, t - 44), fps, config: { damping: 14, stiffness: 125 } });
  const badgeP = spring({ frame: Math.max(0, t - 56), fps, config: { damping: 14, stiffness: 140 } });

  const leftH = 192 * leftBarP;
  const rightH = 313 * rightBarP; // exact 63% taller! (192 * 1.63 = 312.96)
  const baseLineY = 860;

  return (
    <AbsoluteFill style={{ backgroundColor: '#030406', overflow: 'hidden' }}>
      <AtelierCanvas
        frame={globalFrame}
        warmth={interpolate(t, [35, 70], [0.22, 0.9], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })}
        gridOpacity={0.32}
        lampIntensity={0.82}
        lampX={1190}
        tableY={baseLineY}
        moteCount={42}
      />

      {/* Top Clean Experiment Title (safely below top academic citation bar!) */}
      <div
        style={{
          position: 'absolute',
          top: 112,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          opacity: headerP,
          transform: `translateY(${(1 - headerP) * 16}px)`,
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 700,
            fontSize: 48,
            letterSpacing: '0.14em',
            color: '#efe7d6',
            textShadow: '0 4px 20px rgba(0,0,0,0.9)',
          }}
        >
          哈佛商学院 · 收纳盒实验
        </div>
      </div>

      {/* Minimalist High-Contrast Architectural Bar Visualization */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="s4b-coldBar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#587ca6" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#1b283a" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="s4b-goldBar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffd770" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#d89226" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#4f3108" stopOpacity="0.94" />
          </linearGradient>
          <radialGradient id="s4b-goldAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffd264" stopOpacity={0.34 * rightBarP} />
            <stop offset="100%" stopColor="#ffd264" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle golden glow pool behind self-assembled bar */}
        <ellipse cx={1230} cy={590} rx={360} ry={290} fill="url(#s4b-goldAura)" />

        {/* Horizontal dashed reference line from pre-assembled bar top across to right bar */}
        {leftBarP > 0.5 && (
          <line
            x1={520}
            y1={baseLineY - 192}
            x2={1410}
            y2={baseLineY - 192}
            stroke="#8cb2db"
            strokeOpacity={0.32}
            strokeWidth={1.6}
            strokeDasharray="10 10"
          />
        )}

        {/* LEFT BAR: Pre-Assembled Box ($0.48) */}
        <g>
          <rect
            x={565}
            y={baseLineY - leftH}
            width={250}
            height={Math.max(2, leftH)}
            rx={10}
            fill="url(#s4b-coldBar)"
            stroke="#8cb4e0"
            strokeOpacity={0.68}
            strokeWidth={2.2}
          />
          {/* Minimalist Box Icon etched inside left bar */}
          {leftBarP > 0.7 && (
            <g transform={`translate(690, ${baseLineY - 95})`} opacity={0.65}>
              <polygon points="0,-28 32,-12 0,4 -32,-12" fill="none" stroke="#c8e0f8" strokeWidth="2.2" />
              <polygon points="-32,-12 0,4 0,34 -32,18" fill="none" stroke="#c8e0f8" strokeWidth="2.2" />
              <polygon points="32,-12 0,4 0,34 32,18" fill="none" stroke="#c8e0f8" strokeWidth="2.2" />
            </g>
          )}
        </g>

        {/* RIGHT BAR: Self-Assembled Box ($0.78) */}
        {t >= 42 && (
          <g>
            <rect
              x={1105}
              y={baseLineY - rightH}
              width={250}
              height={Math.max(2, rightH)}
              rx={10}
              fill="url(#s4b-goldBar)"
              stroke="#fff2c2"
              strokeOpacity={0.94}
              strokeWidth={2.6}
            />
            {/* Miniature Glowing Gear Emblem inside self-assembled bar */}
            {rightBarP > 0.7 && (
              <PrecisionGear
                x={1230}
                y={baseLineY - 125}
                outerR={44}
                teeth={12}
                spokes={4}
                rotation={t * 1.1}
                tone="litGold"
                opacity={0.92}
                uid="s4b-g"
              />
            )}
          </g>
        )}
      </svg>

      {/* Crisp Large Price Readouts Above Bars */}
      <div
        style={{
          position: 'absolute',
          left: 565,
          width: 250,
          top: baseLineY - leftH - 76,
          textAlign: 'center',
          fontFamily: 'Georgia, serif',
          fontWeight: 700,
          fontSize: 54,
          color: '#b2cce8',
          opacity: leftBarP,
        }}
      >
        $0.48
      </div>

      {t >= 44 && (
        <div
          style={{
            position: 'absolute',
            left: 1105,
            width: 250,
            top: baseLineY - rightH - 80,
            textAlign: 'center',
            fontFamily: 'Georgia, serif',
            fontWeight: 700,
            fontSize: 58,
            color: '#ffe8a8',
            textShadow: '0 0 28px rgba(255,198,74,0.7)',
            opacity: rightBarP,
          }}
        >
          $0.78
        </div>
      )}

      {/* Giant Centered "+63%" Valuation Jump Callout cleanly positioned high above both bars (100px+ clearance!) */}
      {t >= 56 && (
        <div
          style={{
            position: 'absolute',
            left: 660,
            width: 600,
            top: 194,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            opacity: badgeP,
            transform: `scale(${0.86 + 0.14 * badgeP})`,
          }}
        >
          <BlazingText text="+63%" fontSize={106} tone="gold" />
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: 44,
              letterSpacing: '0.12em',
              color: '#fff4dc',
              textShadow: '0 4px 18px rgba(0,0,0,0.94)',
            }}
          >
            愿意多付 63% 溢价
          </div>
        </div>
      )}

      {/* Bottom Clean Column Labels Directly Below Table Horizon (48px legible on phone!) */}
      <div
        style={{
          position: 'absolute',
          left: 515,
          width: 350,
          top: baseLineY + 34,
          textAlign: 'center',
          fontFamily: 'var(--font-serif)',
          fontWeight: 700,
          fontSize: 48,
          letterSpacing: '0.12em',
          color: '#9db8d6',
          opacity: leftBarP,
        }}
      >
        现成成品
      </div>

      <div
        style={{
          position: 'absolute',
          left: 1055,
          width: 350,
          top: baseLineY + 34,
          textAlign: 'center',
          fontFamily: 'var(--font-serif)',
          fontWeight: 900,
          fontSize: 50,
          letterSpacing: '0.12em',
          color: '#ffd97e',
          textShadow: '0 0 24px rgba(255,194,72,0.52)',
          opacity: rightBarP,
        }}
      >
        亲手组装
      </div>

      <ImpactFlash frame={t} at={46} color="rgba(255,220,136,0.48)" peakOpacity={0.34} />
    </AbsoluteFill>
  );
};
