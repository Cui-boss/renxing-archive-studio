import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BlazingText, cameraShake, ImpactFlash } from '../../components/CinemaVfx';
import { ep05BeatPulse } from '../timeline';
import { AtelierCanvas } from '../components/AtelierCanvas';
import { BrassFountainPen, PrecisionGear } from '../components/ClockworkPrimitives';

/**
 * Scene 3 (global frames 500..745, local 0..245, 16.65s - 24.85s):
 * THE 16.65s TRAP DROP REVERSAL — PURE DIEGETIC TEXT-VISUAL FUSION (Bottom Subtitles 100% HIDDEN!)
 *  - 3A (local 0..124):   Master Golden Gear SNAPS into center socket -> wave of amber light ignites
 *                         ALL 6 surrounding gears into smooth, harmonious interlocking rotation!
 *                         Diegetic headline rests cleanly over soft dark-gold focal vignette:
 *                           "让他亲手改一笔" / "他就开始拼命帮你保过"
 *  - 3B (local 125..245): Architect Blueprint Drafting Table — Sculpted Brass Fountain Pen glides
 *                         across ONE single luminous golden line -> the entire cold technical blueprint
 *                         ignites into radiant molten amber-gold!
 *                           "不是方案变好了" / "而是里面有了他的心血"
 */
export const Ep05Scene3DropIgnite: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 500 + local;
  const { fps } = useVideoConfig();
  const pulse = ep05BeatPulse(globalFrame);

  // =========================================================================
  // SUB-SCENE 3A (local 0..124): DROP! Golden Gear Locks & Ignites Clockwork Cathedral
  // =========================================================================
  if (local < 125) {
    const lockSnap = spring({ frame: local, fps, config: { damping: 13, stiffness: 195 } });
    const shake = cameraShake(local, [{ at: 0, power: 10, decay: 0.26 }]);

    // Expanding brass shockwave ring on exact f0 Drop
    const ringR = interpolate(local, [0, 34], [90, 960], { extrapolateRight: 'clamp' });
    const ringOp = interpolate(local, [0, 10, 34], [0.95, 0.72, 0], { extrapolateRight: 'clamp' });

    // Interlocking mechanical rotation after lock (teeth ratio mathematically balanced!)
    // Center master gear: 14 teeth CW; inner 4 gears: 16 teeth CCW; outer 2 gears: 14 teeth CW
    const spinDeg = local * 1.45;
    const innerIgnite = interpolate(local, [4, 18], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const outerIgnite = interpolate(local, [12, 28], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    const line1P = spring({
      frame: Math.max(0, local - 18),
      fps,
      config: { damping: 16, stiffness: 130 },
    });
    const line2P = spring({
      frame: Math.max(0, local - 48),
      fps,
      config: { damping: 15, stiffness: 140 },
    });

    const gears = [
      { x: 762, y: 356, r: 122, teeth: 16, spokes: 5, rot: 12 - spinDeg * (14 / 16), lit: innerIgnite },
      { x: 1158, y: 356, r: 122, teeth: 16, spokes: 5, rot: -8 - spinDeg * (14 / 16), lit: innerIgnite },
      { x: 762, y: 584, r: 122, teeth: 16, spokes: 5, rot: 20 - spinDeg * (14 / 16), lit: innerIgnite },
      { x: 1158, y: 584, r: 122, teeth: 16, spokes: 5, rot: 4 - spinDeg * (14 / 16), lit: innerIgnite },
      { x: 564, y: 470, r: 108, teeth: 14, spokes: 5, rot: 15 + spinDeg, lit: outerIgnite },
      { x: 1356, y: 470, r: 108, teeth: 14, spokes: 5, rot: -15 + spinDeg, lit: outerIgnite },
    ];

    return (
      <AbsoluteFill style={{ backgroundColor: '#030406', overflow: 'hidden' }}>
        <AbsoluteFill
          style={{
            transform: `translate(${shake.x}px, ${shake.y}px) scale(${1 + shake.zoom + pulse * 0.007})`,
          }}
        >
          <AtelierCanvas
            frame={globalFrame}
            warmth={interpolate(local, [0, 26], [0.55, 0.98], { extrapolateRight: 'clamp' })}
            gridOpacity={0.34}
            lampIntensity={0.94}
            lampX={960}
            tableY={null}
            moteCount={58}
          />

          {/* Full Igniting Clockwork Cathedral shifted cleanly downward below upper headline */}
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
            <g transform="translate(960, 685) scale(0.9) translate(-960, -470)">
              {/* Precision Brass Horology Frame Rings */}
              <circle
                cx={960}
                cy={470}
                r={405}
                fill="none"
                stroke="#f5c962"
                strokeOpacity={0.32 + pulse * 0.14}
                strokeWidth="2"
                strokeDasharray="8 10"
              />
              <circle
                cx={960}
                cy={470}
                r={432}
                fill="none"
                stroke="#ffe194"
                strokeOpacity="0.22"
                strokeWidth="1.2"
              />

              {/* Concentric Brass Ignition Shockwave Ring */}
              {ringOp > 0.01 && (
                <circle
                  cx={960}
                  cy={470}
                  r={ringR}
                  fill="none"
                  stroke="#ffe28e"
                  strokeWidth={4.5}
                  strokeOpacity={ringOp}
                />
              )}

              {/* All 6 Surrounding Interlocking Gears springing to golden life */}
              {gears.map((g, idx) => (
                <PrecisionGear
                  key={idx}
                  x={g.x}
                  y={g.y}
                  outerR={g.r}
                  teeth={g.teeth}
                  spokes={g.spokes}
                  rotation={g.rot}
                  tone={g.lit > 0.45 ? 'gold' : 'cold'}
                  glowOpacity={g.lit * (0.55 + pulse * 0.25)}
                  opacity={0.94}
                  uid={`s3a-g-${idx}`}
                />
              ))}

              {/* Center Radiant Master Golden Gear Locked Tight & Driving the Whole Engine */}
              <g transform={`translate(960, 470) scale(${0.92 + 0.08 * lockSnap})`}>
                <PrecisionGear
                  x={0}
                  y={0}
                  outerR={112}
                  teeth={14}
                  spokes={5}
                  rotation={spinDeg}
                  tone="litGold"
                  glowOpacity={0.95 + pulse * 0.2}
                  uid="s3a-master"
                />
              </g>
            </g>
          </svg>

          {/* Seamless atmospheric focal scrim (reaches 0% alpha well inside bounds — ZERO edge seam!) */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 0,
              height: 540,
              background:
                'radial-gradient(ellipse 68% 46% at 50% 44%, rgba(6,5,3,0.72) 0%, rgba(6,5,3,0.34) 55%, rgba(6,5,3,0) 100%)',
              pointerEvents: 'none',
            }}
          />

          {/* DIEGETIC HEADLINE — Single Visual Focus (ZERO Bottom Subtitle, ZERO Gear Overlap!) */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 130,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 18,
              pointerEvents: 'none',
            }}
          >
            {local >= 18 && (
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 900,
                  fontSize: 64,
                  letterSpacing: '0.14em',
                  color: '#fff7e8',
                  textShadow: '0 4px 26px rgba(0,0,0,0.98), 0 0 24px rgba(255,220,140,0.35)',
                  opacity: line1P,
                  transform: `translateY(${(1 - line1P) * 22}px)`,
                }}
              >
                让他亲手改一笔
              </div>
            )}

            {local >= 48 && (
              <div
                style={{
                  opacity: line2P,
                  transform: `scale(${0.92 + 0.08 * line2P}) translateY(${(1 - line2P) * 20}px)`,
                }}
              >
                <BlazingText text="他就开始拼命帮你保过" fontSize={92} tone="gold" />
              </div>
            )}
          </div>

          <ImpactFlash frame={local} at={0} color="rgba(255,220,132,0.72)" peakOpacity={0.65} />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // SUB-SCENE 3B (local 125..245): Single Golden Pen Stroke Ignites the Entire Architect Blueprint!
  // =========================================================================
  const t = local - 125; // 0..120
  const strokeDraw = interpolate(t, [8, 36], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const igniteWave = interpolate(t, [30, 58], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const penOpacity = interpolate(t, [4, 10, 44, 58], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const line1P = spring({ frame: Math.max(0, t - 26), fps, config: { damping: 16, stiffness: 125 } });
  const line2P = spring({ frame: Math.max(0, t - 52), fps, config: { damping: 15, stiffness: 135 } });
  const shake = cameraShake(t, [{ at: 32, power: 6.5, decay: 0.28 }]);

  // Fountain pen glides across the missing golden chord (x: 680 -> 1240, y: 690)
  const penX = interpolate(strokeDraw, [0, 1], [680, 1240]);
  const penY = 690 - Math.sin(strokeDraw * Math.PI) * 18;

  const bpStroke = igniteWave > 0.35 ? '#f5c964' : '#6b94c4';
  const bpOpacity = 0.34 + igniteWave * 0.56;

  return (
    <AbsoluteFill style={{ backgroundColor: '#030406', overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          transform: `translate(${shake.x}px, ${shake.y}px) scale(${1 + shake.zoom + pulse * 0.005})`,
        }}
      >
        <AtelierCanvas
          frame={globalFrame}
          warmth={0.28 + igniteWave * 0.7}
          gridOpacity={0.36}
          lampIntensity={0.84}
          lampX={960}
          tableY={null}
          moteCount={50}
          blueprintWash={0.35 + igniteWave * 0.65}
        />

        {/* Architectural Blueprint Sheet Centered in Lower-Mid Stage */}
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <radialGradient id="s3b-bpGlow" cx="50%" cy="62%" r="48%">
              <stop offset="0%" stopColor="#ffd468" stopOpacity={0.34 * igniteWave} />
              <stop offset="60%" stopColor="#d88f22" stopOpacity={0.12 * igniteWave} />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx={960} cy={690} rx={680} ry={280} fill="url(#s3b-bpGlow)" />

          {/* Clean Architectural Blueprint Sheet Container */}
          <rect
            x={340}
            y={470}
            width={1240}
            height={440}
            rx={14}
            fill={igniteWave > 0.4 ? '#151008' : '#09101a'}
            fillOpacity={0.86}
            stroke={bpStroke}
            strokeOpacity={bpOpacity}
            strokeWidth={2.4}
          />
          <rect
            x={360}
            y={490}
            width={1200}
            height={400}
            rx={8}
            fill="none"
            stroke={bpStroke}
            strokeOpacity={bpOpacity * 0.48}
            strokeWidth={1.2}
          />

          {/* Blueprint Technical Architecture Geometry that turns molten gold after the pen stroke */}
          <g stroke={bpStroke} strokeOpacity={bpOpacity} fill="none">
            <circle cx={620} cy={690} r={118} strokeWidth={1.8} strokeDasharray="8 6" />
            <circle cx={620} cy={690} r={74} strokeWidth={1.4} />
            <circle cx={1300} cy={690} r={118} strokeWidth={1.8} strokeDasharray="8 6" />
            <circle cx={1300} cy={690} r={74} strokeWidth={1.4} />
            <polygon points="960,520 1170,690 960,860 750,690" strokeWidth={1.8} />
            <line x1={430} y1={560} x2={1490} y2={560} strokeWidth={1} strokeOpacity={bpOpacity * 0.4} />
            <line x1={430} y1={820} x2={1490} y2={820} strokeWidth={1} strokeOpacity={bpOpacity * 0.4} />
            {/* Precision Blueprint Measurement Nodes */}
            {[
              [620, 690],
              [960, 520],
              [960, 860],
              [1300, 690],
            ].map(([nx, ny], idx) => (
              <circle
                key={idx}
                cx={nx}
                cy={ny}
                r={6}
                fill={igniteWave > 0.4 ? '#ffe294' : '#7ba6d8'}
                stroke="none"
              />
            ))}
          </g>

          {/* The ONE Decisive Golden Co-Creator Stroke Drawn by the Fountain Pen */}
          <path
            d={`M 680 690 Q 960 662 ${penX.toFixed(1)} ${penY.toFixed(1)}`}
            fill="none"
            stroke="#ffd464"
            strokeWidth={11}
            strokeOpacity={0.34}
            strokeLinecap="round"
          />
          <path
            d={`M 680 690 Q 960 662 ${penX.toFixed(1)} ${penY.toFixed(1)}`}
            fill="none"
            stroke="#fff7dc"
            strokeWidth={4}
            strokeLinecap="round"
          />

          {/* Sculpted Obsidian & Gold-Nib Fountain Pen */}
          {penOpacity > 0.01 && (
            <BrassFountainPen tipX={penX} tipY={penY} angleDeg={-34} scale={1.12} opacity={penOpacity} uid="s3b-pen" />
          )}
        </svg>

        {/* DIEGETIC HEADLINE — Centered Cleanly Above the Illuminated Blueprint (ZERO Bottom Subtitle!) */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 158,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: 60,
              letterSpacing: '0.14em',
              color: '#fff6e4',
              textShadow: '0 4px 24px rgba(0,0,0,0.96)',
              opacity: line1P,
              transform: `translateY(${(1 - line1P) * 20}px)`,
            }}
          >
            不是方案变好了
          </div>

          <div
            style={{
              opacity: line2P,
              transform: `scale(${0.92 + 0.08 * line2P}) translateY(${(1 - line2P) * 18}px)`,
            }}
          >
            <BlazingText text="而是里面有了他的心血" fontSize={94} tone="gold" />
          </div>
        </div>

        <ImpactFlash frame={t} at={32} color="rgba(255,222,138,0.52)" peakOpacity={0.42} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
