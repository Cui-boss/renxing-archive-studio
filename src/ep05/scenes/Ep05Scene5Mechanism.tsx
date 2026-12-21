import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AtelierCanvas } from '../components/AtelierCanvas';
import { BrassFountainPen, PrecisionGear, SealedMonolith } from '../components/ClockworkPrimitives';

/**
 * Scene 5 (global frames 989..1231, local 0..242, 32.95s - 41.05s):
 * PSYCHOLOGICAL MECHANISM — PURE PHYSICAL METAPHOR (Mode A: 66px Bottom Subtitles ONLY!)
 * Minimal 3-char role indicator ("评审者" vs "共创者") acts as diegetic spatial tag — ZERO explanation cards!
 *  - 5A (local 0..119):   Sealed Cold Monolith behind a cold glass barrier; right silhouette projects
 *                         detached crimson critic reticle beams ("评审者").
 *  - 5B (local 120..242): Brass Fountain Pen connects a golden thread from the silhouette directly into
 *                         the turning brass gear core ("共创者") — both pulse as ONE warm organism!
 */
export const Ep05Scene5Mechanism: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 989 + local;
  const { fps } = useVideoConfig();

  // =========================================================================
  // SUB-SCENE 5A (local 0..119): Critic State — Cold Glass Barrier + Red Reticle
  // =========================================================================
  if (local < 120) {
    const enterP = spring({ frame: local, fps, config: { damping: 16, stiffness: 110 } });
    const scanPhase = Math.sin(local * 0.14);
    const reticleY = 470 + scanPhase * 68;
    const fadeOut = interpolate(local, [112, 119], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <AbsoluteFill style={{ backgroundColor: '#030406', overflow: 'hidden', opacity: fadeOut }}>
        <AtelierCanvas
          frame={globalFrame}
          warmth={0.08}
          gridOpacity={0.28}
          lampIntensity={0.68}
          lampX={620}
          tableY={735}
          moteCount={34}
        />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          {/* Left Sealed 100% Object */}
          <g opacity={enterP}>
            <SealedMonolith
              x={600}
              y={540}
              scale={1.08}
              rejectProgress={0.55 + 0.25 * Math.abs(scanPhase)}
              show100Tag={true}
              uid="s5a-box"
            />
          </g>

          {/* Cold Frosted Vertical Glass Divider Separating Object & Critic */}
          <line
            x1={960}
            y1={195}
            x2={960}
            y2={735}
            stroke="#7ca6d4"
            strokeOpacity={0.48}
            strokeWidth={3}
          />
          <line
            x1={960}
            y1={195}
            x2={960}
            y2={735}
            stroke="#a2ccf8"
            strokeOpacity={0.14}
            strokeWidth={22}
          />

          {/* Crimson Critic Inspection Rays shooting from Right Silhouette toward Left Cube */}
          <g opacity={0.75 * enterP}>
            <line
              x1={1285}
              y1={425}
              x2={600}
              y2={reticleY}
              stroke="#ff5c6c"
              strokeWidth={2.2}
              strokeDasharray="10 8"
              strokeOpacity={0.78}
            />
            <circle
              cx={600}
              cy={reticleY}
              r={58}
              fill="none"
              stroke="#ff6270"
              strokeWidth={2.4}
              strokeDasharray="12 8"
            />
            <circle cx={600} cy={reticleY} r={6} fill="#ff6270" />
          </g>

          {/* Detached Observer / Critic Silhouette (Right side, cold slate rim, bottom fades cleanly into table) */}
          <g transform="translate(1355, 735)" opacity={enterP}>
            <path
              d="M -112 0 C -106 -145 -68 -205 -20 -224 L -12 -254 C -32 -274 -36 -312 -26 -344 C -14 -380 24 -392 52 -376 C 78 -360 88 -320 78 -282 L 66 -254 L 82 -224 C 128 -205 156 -145 162 0 Z"
              fill="#070a10"
            />
            <path
              d="M -108 -34 C -102 -144 -66 -205 -20 -224 L -12 -254 C -32 -274 -36 -312 -26 -344 C -14 -380 24 -392 52 -376"
              fill="none"
              stroke="#ff7884"
              strokeOpacity="0.68"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>
        </svg>

        {/* Minimal 3-Char Diegetic Role Marker Above Silhouette (Zero Sentences!) */}
        <div
          style={{
            position: 'absolute',
            left: 1220,
            width: 310,
            top: 252,
            textAlign: 'center',
            fontFamily: 'var(--font-serif)',
            fontWeight: 700,
            fontSize: 48,
            letterSpacing: '0.18em',
            color: '#ff8a94',
            textShadow: '0 0 24px rgba(255,84,102,0.42)',
            opacity: enterP,
          }}
        >
          评审者
        </div>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // SUB-SCENE 5B (local 120..242): Co-Creator State — Golden Thread Connects Gear & Heart!
  // =========================================================================
  const t = local - 120; // 0..122
  const fadeIn = interpolate(t, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
  const linkProg = spring({ frame: Math.max(0, t - 6), fps, config: { damping: 16, stiffness: 95 } });
  const spin = t * 1.4;

  // Luminous golden tether connects right co-creator chest (1320, 530) directly to left brass gear hub (665, 455)!
  const penX = interpolate(linkProg, [0, 1], [1160, 665]);
  const penY = interpolate(linkProg, [0, 1], [520, 455]) - Math.sin(linkProg * Math.PI) * 52;
  const penOp = interpolate(t, [0, 12, 46, 62], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Exact quadratic Bezier point for the traveling light bead (P0=(1320,530), P1=(990,415), P2=(665,455))
  const u = 0.5 + 0.5 * Math.sin(t * 0.085);
  const om = 1 - u;
  const beadX = om * om * 1320 + 2 * om * u * 990 + u * u * 665;
  const beadY = om * om * 530 + 2 * om * u * 415 + u * u * 455;

  return (
    <AbsoluteFill style={{ backgroundColor: '#030406', overflow: 'hidden', opacity: fadeIn }}>
      <AtelierCanvas
        frame={globalFrame}
        warmth={0.35 + linkProg * 0.62}
        gridOpacity={0.32}
        lampIntensity={0.86}
        lampX={960}
        tableY={735}
        moteCount={48}
      />

      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="s5b-heartGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffe496" stopOpacity={0.78 * linkProg} />
            <stop offset="55%" stopColor="#e89c28" stopOpacity={0.22 * linkProg} />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Left Radiant Brass Gear Core Turning Smoothly with Exact Tooth-to-Tooth Clearance (dist=225px!) */}
        <PrecisionGear
          x={485}
          y={590}
          outerR={112}
          teeth={14}
          spokes={5}
          rotation={-spin * (16 / 14)}
          tone="gold"
          glowOpacity={0.52 * linkProg}
          uid="s5b-g1"
        />
        <PrecisionGear
          x={665}
          y={455}
          outerR={136}
          teeth={16}
          spokes={5}
          rotation={spin}
          tone="litGold"
          glowOpacity={0.88 * linkProg}
          uid="s5b-g2"
        />

        {/* Luminous Golden Ownership Thread Linking the Gear Hub Directly to Co-Creator's Heart */}
        <path
          d={`M 1320 530 Q 990 415 ${penX.toFixed(1)} ${penY.toFixed(1)}`}
          fill="none"
          stroke="#ffd466"
          strokeWidth={10}
          strokeOpacity={0.28 * linkProg}
          strokeLinecap="round"
        />
        <path
          d={`M 1320 530 Q 990 415 ${penX.toFixed(1)} ${penY.toFixed(1)}`}
          fill="none"
          stroke="#fff6d6"
          strokeWidth={3.2}
          strokeOpacity={0.94 * linkProg}
          strokeLinecap="round"
        />

        {/* Traveling golden light pulse bead strictly locked onto the Bezier curve */}
        {linkProg > 0.75 && (
          <circle
            cx={beadX}
            cy={beadY}
            r={8.5}
            fill="#fff8df"
          />
        )}

        {/* Right Warm-Gold Co-Creator Silhouette */}
        <g transform="translate(1355, 735)">
          <path
            d="M -112 0 C -106 -145 -68 -205 -20 -224 L -12 -254 C -32 -274 -36 -312 -26 -344 C -14 -380 24 -392 52 -376 C 78 -360 88 -320 78 -282 L 66 -254 L 82 -224 C 128 -205 156 -145 162 0 Z"
            fill="#0d0a06"
          />
          <path
            d="M -108 -34 C -102 -144 -66 -205 -20 -224 L -12 -254 C -32 -274 -36 -312 -26 -344 C -14 -380 24 -392 52 -376"
            fill="none"
            stroke="#ffe194"
            strokeOpacity={0.9}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Subtle warm heart resonance node inside chest */}
          <circle cx={-35} cy={-205} r={58} fill="url(#s5b-heartGlow)" />
          <circle cx={-35} cy={-205} r={9} fill="#fff4cf" opacity={linkProg} />
        </g>

        {penOp > 0.01 && (
          <BrassFountainPen tipX={penX} tipY={penY} angleDeg={-24} scale={1.08} opacity={penOp} uid="s5b-pen" />
        )}
      </svg>

      {/* Minimal 3-Char Diegetic Role Marker Above Co-Creator */}
      <div
        style={{
          position: 'absolute',
          left: 1220,
          width: 310,
          top: 252,
          textAlign: 'center',
          fontFamily: 'var(--font-serif)',
          fontWeight: 900,
          fontSize: 50,
          letterSpacing: '0.18em',
          color: '#ffd97e',
          textShadow: '0 0 28px rgba(255,196,72,0.65)',
        }}
      >
        共创者
      </div>
    </AbsoluteFill>
  );
};
