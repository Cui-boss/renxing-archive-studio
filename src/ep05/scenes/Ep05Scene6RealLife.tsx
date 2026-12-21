import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BlazingText, ImpactFlash } from '../../components/CinemaVfx';
import { ep05BeatPulse } from '../timeline';
import { AtelierCanvas } from '../components/AtelierCanvas';
import { PrecisionGear } from '../components/ClockworkPrimitives';

/**
 * Scene 6 (global frames 1232..1469, local 0..237, 41.05s - 49.00s):
 * REAL-LIFE APPLICATIONS — ONE SCENE, ONE FOCUS (Mode B: Bottom Subtitles 100% HIDDEN!)
 * ZERO multi-card PPT clutter!
 *  - 6A (local 0..119):   职场汇报 — A 90%-complete circular precision console with ONE glowing 10%
 *                         rotary brass tuning dial; rotating the dial into place ignites the entire ring!
 *                         Diegetic copy: "职场汇报" / "留 10% 空白，请他定调"
 *  - 6B (local 120..237): 亲密关系 — Two sculpted gears glide toward center and mesh seamlessly into
 *                         warm interlocking motion.
 *                         Diegetic copy: "亲密关系" / "别独自全包圆，邀他共同完成"
 */
export const Ep05Scene6RealLife: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 1232 + local;
  const { fps } = useVideoConfig();
  const pulse = ep05BeatPulse(globalFrame);

  // =========================================================================
  // SUB-SCENE 6A (local 0..119): Workplace — 90% Ready + 10% Boss Decision Dial
  // =========================================================================
  if (local < 120) {
    const enterP = spring({ frame: local, fps, config: { damping: 16, stiffness: 120 } });
    // Rotary dial clicks cleanly from position A (-36deg) to locked position B (+36deg) at local f54 (42.85s!)
    const turnP = spring({ frame: Math.max(0, local - 46), fps, config: { damping: 14, stiffness: 135 } });
    const knobDeg = interpolate(turnP, [0, 1], [-38, 36]);
    const locked = interpolate(turnP, [0.55, 1], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const fadeOut = interpolate(local, [113, 119], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    // 10 circular segments around center (960, 645, r=215): 9 already ready, 10th ignites when dial locks!
    const segments = Array.from({ length: 10 }, (_, idx) => {
      const a0 = -90 + idx * 36 + 3;
      const a1 = -90 + (idx + 1) * 36 - 3;
      const rad = (d: number) => (d * Math.PI) / 180;
      const R = 225;
      const x1 = 960 + Math.cos(rad(a0)) * R;
      const y1 = 645 + Math.sin(rad(a0)) * R;
      const x2 = 960 + Math.cos(rad(a1)) * R;
      const y2 = 645 + Math.sin(rad(a1)) * R;
      return { idx, d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}` };
    });

    return (
      <AbsoluteFill style={{ backgroundColor: '#030406', overflow: 'hidden', opacity: fadeOut }}>
        <AtelierCanvas
          frame={globalFrame}
          warmth={0.35 + locked * 0.62}
          gridOpacity={0.3}
          lampIntensity={0.86}
          lampX={960}
          tableY={null}
          moteCount={46}
        />

        {/* Centered Single-Focus Diegetic Headline ABOVE the Rotary Console */}
        <div
          style={{
            position: 'absolute',
            top: 136,
            left: 0,
            right: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
            opacity: enterP,
            transform: `translateY(${(1 - enterP) * 18}px)`,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: 44,
              letterSpacing: '0.26em',
              color: '#f2c86c',
            }}
          >
            职场汇报
          </div>
          <BlazingText text="留 10% 空白，请他定调" fontSize={88} tone="gold" />
        </div>

        {/* Precision Brass 90%+10% Rotary Dial Console */}
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <radialGradient id="s6a-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffd468" stopOpacity={0.32 + locked * 0.28} />
              <stop offset="100%" stopColor="#ffd468" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="s6a-knob" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3c2a10" />
              <stop offset="100%" stopColor="#120d06" />
            </linearGradient>
          </defs>

          <circle cx={960} cy={645} r={330} fill="url(#s6a-glow)" />

          {/* 9 Pre-Completed Segments + 1 Golden Decision Segment */}
          {segments.map((seg) => {
            const isLast10 = seg.idx === 0; // Top-right 10% slot
            const strokeCol = isLast10
              ? locked > 0.35
                ? '#fff2be'
                : '#ffd468'
              : locked > 0.45
              ? '#f4c65e'
              : '#6a8eb5';
            const strokeOp = isLast10 ? (locked > 0.35 ? 1 : 0.48) : locked > 0.45 ? 0.92 : 0.56;
            return (
              <path
                key={seg.idx}
                d={seg.d}
                fill="none"
                stroke={strokeCol}
                strokeWidth={isLast10 ? 18 : 13}
                strokeOpacity={strokeOp}
                strokeLinecap="round"
                strokeDasharray={isLast10 && locked < 0.35 ? '10 10' : undefined}
              />
            );
          })}

          {/* Machined Rotary Brass Knob in Center */}
          <g transform={`translate(960, 645) scale(${1 + pulse * 0.012})`}>
            <circle cx={0} cy={0} r={144} fill="url(#s6a-knob)" stroke="#f3c460" strokeWidth={3} strokeOpacity={0.85} />
            <circle cx={0} cy={0} r={120} fill="none" stroke="#ffe59e" strokeOpacity={0.35} strokeWidth={1.5} strokeDasharray="4 7" />

            {/* Turning Pointer Needle */}
            <g transform={`rotate(${knobDeg.toFixed(2)})`}>
              <line x1={0} y1={-36} x2={0} y2={-110} stroke="#fff4d2" strokeWidth={5} strokeLinecap="round" />
              <circle cx={0} cy={-110} r={7} fill="#ffe082" />
            </g>

            {/* Clean Center Metric ("90% -> 100%") */}
            <text
              x={0}
              y={16}
              textAnchor="middle"
              fill={locked > 0.45 ? '#fff6d8' : '#e6c888'}
              fontFamily="Georgia, serif"
              fontWeight="700"
              fontSize="48"
            >
              {locked > 0.5 ? '100%' : '90%'}
            </text>
          </g>
        </svg>

        <ImpactFlash frame={local} at={52} color="rgba(255,222,138,0.52)" peakOpacity={0.38} />
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // SUB-SCENE 6B (local 120..237): Relationship — Twin Gears Glide & Mesh Together!
  // =========================================================================
  const t = local - 120; // 0..117
  const fadeIn = interpolate(t, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
  // Twin gears glide smoothly together and lock into meshing rotation at t=45 (46.55s!)
  const meshP = spring({ frame: Math.max(0, t - 12), fps, config: { damping: 16, stiffness: 95 } });
  const gapOffset = interpolate(meshP, [0, 1], [140, 0]);
  const meshGlow = interpolate(meshP, [0.7, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rotDeg = t > 34 ? (t - 34) * 1.35 : 0;

  // Gear radii 155 each => ideal center-to-center distance ≈ 286 (x = 960 ± 143)
  const leftX = 817 - gapOffset;
  const rightX = 1103 + gapOffset;

  return (
    <AbsoluteFill style={{ backgroundColor: '#030406', overflow: 'hidden', opacity: fadeIn }}>
      <AtelierCanvas
        frame={globalFrame}
        warmth={0.42 + meshGlow * 0.54}
        gridOpacity={0.28}
        lampIntensity={0.86}
        lampX={960}
        tableY={null}
        moteCount={50}
      />

      {/* Centered Single-Focus Diegetic Headline ABOVE Twin Meshing Gears */}
      <div
        style={{
          position: 'absolute',
          top: 136,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
          opacity: fadeIn,
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 700,
            fontSize: 44,
            letterSpacing: '0.26em',
            color: '#f2c86c',
          }}
        >
          亲密关系
        </div>
        <BlazingText text="别独自全包圆，邀他共同完成" fontSize={84} tone="gold" />
      </div>

      {/* Sculpted Twin Interlocking Gears Meshing in Warm Amber Resonance */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="s6b-meshSpark" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff3c8" stopOpacity={0.78 * meshGlow} />
            <stop offset="45%" stopColor="#f2b644" stopOpacity={0.28 * meshGlow} />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Warm Resonance Spark Right Where the Two Gear Teeth Interlock */}
        <circle cx={960} cy={650} r={195} fill="url(#s6b-meshSpark)" />

        <PrecisionGear
          x={leftX}
          y={650}
          outerR={155}
          teeth={16}
          spokes={5}
          rotation={rotDeg}
          tone={meshGlow > 0.45 ? 'gold' : 'cold'}
          glowOpacity={0.35 + meshGlow * 0.5}
          uid="s6b-l"
        />
        <PrecisionGear
          x={rightX}
          y={650}
          outerR={155}
          teeth={16}
          spokes={5}
          rotation={11.25 - rotDeg}
          tone="litGold"
          glowOpacity={0.62 + meshGlow * 0.4}
          uid="s6b-r"
        />
      </svg>

      <ImpactFlash frame={t} at={44} color="rgba(255,222,138,0.48)" peakOpacity={0.36} />
    </AbsoluteFill>
  );
};
