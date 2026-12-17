import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AbyssalWaterCanvas } from '../components/AbyssalWaterCanvas';
import {
  AbyssalHumanSilhouette,
  IronChainLine,
  WeatheredIronAnchor,
} from '../components/AnchorPrimitives';

/**
 * Scene 2 (global frames 120..544, local 0..424, 4.00s - 18.13s):
 * Pure Abyssal Weight & Silent Suffocation (Restrained Chiaroscuro, ZERO cheap VFX):
 *  - 2A (0..149):   Wide deep-sea silhouette clinging tightly to a heavy iron chain & colossal anchor
 *                   dragging downward while the sunlit surface drifts further away overhead.
 *  - 2B (150..299): Three heavy sunken depth plaques descending on parallel chains:
 *                   "熬了三年的错工作" / "早就不爱的烂关系" / "难看到极点的烂电影".
 *  - 2C (300..424): Taut close-up of the strained iron chain glowing dull crimson under unbearable weight,
 *                   delivering the gut-punch question right before the 18.15s Drop!
 */
export const Ep03Scene2Abyss: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 120 + local;
  const { fps } = useVideoConfig();

  // =========================================================================
  // SUB-SCENE 2A (0..149f): Deep-Sea Silhouette Dragged Down by Heavy Anchor
  // =========================================================================
  if (local < 150) {
    const fadeIn = interpolate(local, [0, 14], [0, 1], { extrapolateRight: 'clamp' });
    const sinkOffset = interpolate(local, [0, 149], [0, 108]);
    const surfaceDrift = interpolate(local, [0, 149], [142, 68]);
    const anchorSway = Math.sin(local * 0.04) * 3.5;

    return (
      <AbsoluteFill style={{ backgroundColor: '#020408', overflow: 'hidden', opacity: fadeIn }}>
        <AbyssalWaterCanvas
          frame={globalFrame}
          warmth={0.04}
          crimsonTint={interpolate(local, [70, 149], [0, 0.22], { extrapolateLeft: 'clamp' })}
          surfaceY={surfaceDrift}
          underwaterRays={interpolate(local, [0, 149], [0.95, 0.55])}
          bubbleCount={95}
          bubbleSpeed={1.25}
          bubbleOpacity={0.62}
        />

        {/* Subtle depth scale ticks along left & right edges (cinematic abyssal instrument feel) */}
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <g opacity="0.28">
            {Array.from({ length: 12 }).map((_, i) => {
              const y = ((i * 95 - sinkOffset * 1.4) % 1080 + 1080) % 1080;
              return (
                <g key={i}>
                  <line x1="76" y1={y} x2={i % 2 === 0 ? 116 : 98} y2={y} stroke="#88c2f0" strokeWidth="1.5" />
                  <line x1="1844" y1={y} x2={i % 2 === 0 ? 1804 : 1822} y2={y} stroke="#88c2f0" strokeWidth="1.5" />
                </g>
              );
            })}
          </g>

          {/* Heavy Chain connecting clinging silhouette hands to colossal iron anchor (well clear above subtitle!) */}
          <IronChainLine
            x1={960}
            y1={368 + sinkOffset * 0.85}
            x2={960 + anchorSway * 2}
            y2={585 + sinkOffset * 0.62}
            linkLength={30}
            thickness={6}
            rimColor={local > 85 ? '#d96c74' : '#7cb8e8'}
            rimOpacity={0.72}
            tremor={local > 90 ? 0.9 : 0}
            frame={globalFrame}
          />

          {/* Colossal Weathered Iron Anchor pulling into the dark abyss (cleanly above y=880!) */}
          <WeatheredIronAnchor
            x={960 + anchorSway * 2}
            y={665 + sinkOffset * 0.62}
            scale={0.94}
            rotation={anchorSway * 0.6}
            rimColor={local > 85 ? '#d96c74' : '#7cb8e8'}
            rimOpacity={0.78}
            uid="s2a"
          />

          {/* Clinging human silhouette dragged steadily deeper */}
          <AbyssalHumanSilhouette
            x={962}
            y={270 + sinkOffset * 0.85}
            scale={1.06}
            pose="clinging"
            rimColor={local > 95 ? '#e07a82' : '#8ec7f6'}
            rimOpacity={0.86}
            frame={globalFrame}
            uid="s2a-hum"
          />
        </svg>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // SUB-SCENE 2B (150..299f): Three Sunken Life Plaques Dragged Down on Chains
  // =========================================================================
  if (local < 300) {
    const t = local - 150; // 0..149
    const plaques = [
      {
        start: 4,
        x: 430,
        targetY: 420,
        depth: '-120m',
        title: '熬了三年的',
        highlight: '错工作',
      },
      {
        start: 52,
        x: 960,
        targetY: 505,
        depth: '-360m',
        title: '早就不爱的',
        highlight: '烂关系',
      },
      {
        start: 100,
        x: 1490,
        targetY: 590,
        depth: '-680m',
        title: '难看到极点的',
        highlight: '烂电影',
      },
    ];

    return (
      <AbsoluteFill style={{ backgroundColor: '#020408', overflow: 'hidden' }}>
        <AbyssalWaterCanvas
          frame={globalFrame}
          warmth={0.0}
          crimsonTint={interpolate(t, [0, 149], [0.16, 0.42])}
          surfaceY={null}
          underwaterRays={0.48}
          bubbleCount={80}
          bubbleSpeed={1.35}
          bubbleOpacity={0.55}
        />

        {/* Parallel Heavy Vertical Iron Chains suspending the three sunken life plaques */}
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          {plaques.map((p, idx) => {
            const pProg = spring({
              frame: Math.max(0, t - p.start),
              fps,
              config: { damping: 16, stiffness: 95, mass: 1.2 },
            });
            if (t < p.start) return null;
            const curY = interpolate(pProg, [0, 1], [-180, p.targetY]) + Math.sin(t * 0.05 + idx) * 4;
            return (
              <g key={idx}>
                <IronChainLine
                  x1={p.x}
                  y1={-30}
                  x2={p.x}
                  y2={curY - 120}
                  linkLength={30}
                  thickness={5.5}
                  rimColor={idx === 2 ? '#e6646e' : '#80b5df'}
                  rimOpacity={0.62}
                  frame={globalFrame}
                />
                {/* Chain shackle bolt at top of plaque */}
                <circle
                  cx={p.x}
                  cy={curY - 122}
                  r="10"
                  fill="#0b0f17"
                  stroke={idx === 2 ? '#e86872' : '#85b9e2'}
                  strokeWidth="2.5"
                />
              </g>
            );
          })}
        </svg>

        {/* Three Sculpted Obsidian Sunken Weight Plaques */}
        {plaques.map((p, idx) => {
          const pProg = spring({
            frame: Math.max(0, t - p.start),
            fps,
            config: { damping: 16, stiffness: 95, mass: 1.2 },
          });
          if (t < p.start) return null;
          const curY = interpolate(pProg, [0, 1], [-180, p.targetY]) + Math.sin(t * 0.05 + idx) * 4;
          const isDeepest = idx === 2;

          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: p.x,
                top: curY,
                width: 448,
                padding: '34px 32px 36px 32px',
                transform: 'translate(-50%, -50%)',
                borderRadius: 16,
                background:
                  'linear-gradient(170deg, rgba(16, 22, 34, 0.92) 0%, rgba(7, 10, 16, 0.96) 100%)',
                border: isDeepest
                  ? '2px solid rgba(242, 92, 104, 0.68)'
                  : '1.8px solid rgba(132, 186, 232, 0.45)',
                boxShadow: isDeepest
                  ? '0 24px 60px rgba(0,0,0,0.88), 0 0 42px rgba(226, 62, 76, 0.22)'
                  : '0 24px 60px rgba(0,0,0,0.86), 0 0 36px rgba(84, 152, 220, 0.16)',
                textAlign: 'center',
                opacity: Math.min(1, pProg * 1.4),
              }}
            >
              <div
                style={{
                  fontFamily: 'Georgia, serif',
                  fontSize: 22,
                  letterSpacing: '0.22em',
                  color: isDeepest ? '#ff7c86' : '#8bc2ec',
                  opacity: 0.85,
                  marginBottom: 14,
                }}
              >
                {p.depth}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 700,
                  fontSize: 44,
                  color: '#dce5f0',
                  letterSpacing: '0.06em',
                  lineHeight: 1.32,
                }}
              >
                {p.title}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 900,
                  fontSize: 58,
                  color: isDeepest ? '#ff6a76' : '#ffd276',
                  letterSpacing: '0.08em',
                  marginTop: 6,
                  textShadow: isDeepest
                    ? '0 0 26px rgba(255,82,98,0.52)'
                    : '0 0 24px rgba(255,198,86,0.42)',
                }}
              >
                {p.highlight}
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // SUB-SCENE 2C (300..424f): Taut Strained Iron Chain Close-Up + Riser into DROP!
  // =========================================================================
  const t = local - 300; // 0..124
  const tension = interpolate(t, [0, 124], [0.2, 1.0]);
  const zoom = interpolate(t, [0, 124], [1.0, 1.12]);
  const textIn = spring({ frame: Math.max(0, t - 12), fps, config: { damping: 16, stiffness: 120 } });

  return (
    <AbsoluteFill style={{ backgroundColor: '#020408', overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: '50% 48%' }}>
        <AbyssalWaterCanvas
          frame={globalFrame}
          warmth={0}
          crimsonTint={0.35 + tension * 0.5}
          surfaceY={null}
          underwaterRays={0.28}
          bubbleCount={55}
          bubbleSpeed={1.6}
          bubbleOpacity={0.42}
        />

        {/* Colossal Close-Up Taut Iron Chain Trembling Right Through Center */}
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <radialGradient id="ep03-stressGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ff4a58" stopOpacity={0.18 + tension * 0.36} />
              <stop offset="55%" stopColor="#b81c2c" stopOpacity={0.08 + tension * 0.14} />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle crimson stress aura around the center chain link about to snap */}
          <circle cx="960" cy="495" r={220 + tension * 120} fill="url(#ep03-stressGlow)" />

          {/* Heavy vertical chain taut top-to-bottom */}
          <IronChainLine
            x1={960}
            y1={-40}
            x2={960}
            y2={1120}
            linkLength={64}
            thickness={12}
            rimColor={t > 75 ? '#ff6470' : '#b85c66'}
            rimOpacity={0.55 + tension * 0.38}
            tremor={tension * 3.8}
            frame={globalFrame}
          />

          {/* Faint thin golden horizontal cut-preview hairline gathering intensity at the very last 18 frames */}
          {t > 104 && (
            <line
              x1={960 - interpolate(t, [104, 124], [0, 320])}
              y1={495}
              x2={960 + interpolate(t, [104, 124], [0, 320])}
              y2={495}
              stroke="#ffe29a"
              strokeWidth={interpolate(t, [104, 124], [1, 4.5])}
              strokeOpacity={interpolate(t, [104, 124], [0.1, 0.95])}
            />
          )}
        </svg>

        {/* Stark Dramatic Question Flanking the Taut Chain */}
        <div
          style={{
            position: 'absolute',
            left: 110,
            top: 410,
            width: 720,
            textAlign: 'right',
            opacity: textIn,
            transform: `translateX(${(1 - textIn) * -32}px)`,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 64,
              color: '#f2ece2',
              letterSpacing: '0.08em',
              textShadow: '0 6px 28px rgba(0,0,0,0.95)',
            }}
          >
            已经付出这么多
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            right: 110,
            top: 500,
            width: 720,
            textAlign: 'left',
            opacity: interpolate(t, [34, 54], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            transform: `translateX(${interpolate(t, [34, 54], [32, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 64,
              color: '#ff6c78',
              letterSpacing: '0.08em',
              textShadow: '0 0 32px rgba(255,72,88,0.55), 0 6px 28px rgba(0,0,0,0.95)',
            }}
          >
            现在放手全白费了？
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
