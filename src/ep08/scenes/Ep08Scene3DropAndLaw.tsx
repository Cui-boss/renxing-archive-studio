import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BoulevardMotes,
  BoulevardSunbeams,
  BystanderSpotlightCrest,
} from '../components/PovWorldPrimitives';
import { ep08BeatPulse } from '../timeline';

/**
 * Scene 3 (16.67s - 24.83s, global f500..f745, local f0..f245):
 *  - Act 3A (local f0..f127, Mode A — crisp bottom subtitles!):
 *      EXACT 16.65s DROP! High-angle overhead sunlit plaza map centered on YOU!
 *      A complete glowing "100% 责任" golden orb shatters cleanly along 6 radial lines
 *      into six tiny, faint "1/6" cool-blue shards drifting out to each bystander!
 *  - Act 3B (local f128..f245, Mode B — 100% hidden bottom subtitle!):
 *      Monumental Bright Sunlit Law Naming 《旁观者效应》 + BystanderSpotlightCrest!
 */
export const Ep08Scene3DropAndLaw: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = 500 + frame;
  const beat = ep08BeatPulse(globalFrame);

  const isLawNaming = frame >= 128;

  // =========================================================================
  // ACT 3A (local f0..f127): OVERHEAD RESPONSIBILITY SHATTER (100% -> 6 x 1/6)
  // =========================================================================
  if (!isLawNaming) {
    // Drop micro impact recoil on local f0..f8
    const dropRecoil =
      frame < 10 ? Math.sin(frame * 1.9) * (10 - frame) * 1.1 : 0;

    // f0..f16: Bright 100% orb pulses cleanly -> f16..f68: Shatters cleanly outward to 6 bystanders!
    const shatterT = interpolate(frame, [16, 56], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });

    const ringRadius = 318;
    const bystanders = [
      { ang: -145, color: '#768ca4', stroke: '#4d6176' },
      { ang: -90, color: '#8ca2b4', stroke: '#5d7386' },
      { ang: -35, color: '#f4b830', stroke: '#b87c10', isYellow: true },
      { ang: 25, color: '#95a1ad', stroke: '#626f7c' },
      { ang: 90, color: '#5c728c', stroke: '#3c4e64' },
      { ang: 150, color: '#7f99b3', stroke: '#536c86' },
    ];

    const centerOrbScale = interpolate(shatterT, [0, 0.32, 0.6], [1.08, 0.72, 0.55], {
      extrapolateRight: 'clamp',
    });
    const centerOrbOpacity = interpolate(shatterT, [0, 0.28, 0.52], [1, 0.48, 0], {
      extrapolateRight: 'clamp',
    });

    return (
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 84% 80% at 50% 46%, #f6f9fc 0%, #e7eef6 64%, #d6e2ee 100%)',
          overflow: 'hidden',
          transform: `translateY(${dropRecoil}px)`,
        }}
      >
        <BoulevardSunbeams warmth={0.25} opacity={0.38} />
        <BoulevardMotes frame={frame} warm={false} count={14} />

        {/* Architectural Overhead Plaza Cobblestone Grid + Shatter Visualization */}
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          <defs>
            <radialGradient id="ep08-orb-gold" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff7dc" />
              <stop offset="52%" stopColor="#f5bc42" />
              <stop offset="100%" stopColor="#d88218" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ep08-shard-blue" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#d2e4f7" />
              <stop offset="65%" stopColor="#7ca1c4" />
              <stop offset="100%" stopColor="#587b9e" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle plaza radial paving rings centered on YOU (960, 490) */}
          <g transform="translate(960, 480)">
            <circle cx="0" cy="0" r="460" fill="none" stroke="#c0cfdf" strokeWidth="2" opacity="0.55" />
            <circle cx="0" cy="0" r="318" fill="none" stroke="#a6bdd4" strokeWidth="2.4" strokeDasharray="10 10" opacity="0.72" />
            <circle cx="0" cy="0" r="158" fill="none" stroke="#c0cfdf" strokeWidth="1.8" opacity="0.52" />

            {/* Scattered white sheets & bright tangerines around YOU from bird's-eye view! */}
            <rect x="-86" y="-42" width="44" height="32" rx="3" fill="#fffdf8" stroke="#c8bc9e" strokeWidth="2" transform="rotate(-18 -64 -26)" />
            <rect x="44" y="-58" width="44" height="32" rx="3" fill="#fffdf8" stroke="#c8bc9e" strokeWidth="2" transform="rotate(24 66 -42)" />
            <rect x="38" y="42" width="44" height="32" rx="3" fill="#fffdf8" stroke="#c8bc9e" strokeWidth="2" transform="rotate(-12 60 58)" />
            <circle cx="-68" cy="48" r="13" fill="#f38624" stroke="#c45a0e" strokeWidth="2" />
            <circle cx="78" cy="14" r="12" fill="#f38624" stroke="#c45a0e" strokeWidth="2" />
            <circle cx="-18" cy="-76" r="11" fill="#f38624" stroke="#c45a0e" strokeWidth="2" />

            {/* 6 Radial Split Lines + Traveling 1/6 Cold Shards + Overhead Bystander Figures */}
            {bystanders.map((b, i) => {
              const rad = (b.ang * Math.PI) / 180;
              const bx = Math.cos(rad) * ringRadius;
              const by = Math.sin(rad) * ringRadius;
              const shardDist = 52 + shatterT * (ringRadius - 118);
              const sx = Math.cos(rad) * shardDist;
              const sy = Math.sin(rad) * shardDist;

              // Label position slightly outward from each bystander
              const lx = Math.cos(rad) * (ringRadius + 78);
              const ly = Math.sin(rad) * (ringRadius + 64);

              return (
                <g key={i}>
                  {/* Radial split hairline */}
                  <line
                    x1="0"
                    y1="0"
                    x2={bx * shatterT}
                    y2={by * shatterT}
                    stroke="#7894b2"
                    strokeWidth="3"
                    strokeDasharray="10 9"
                    opacity={0.76 * shatterT}
                  />

                  {/* Tiny dim 1/6 responsibility shard drifting outward to bystander! */}
                  {shatterT > 0.04 && (
                    <g transform={`translate(${sx}, ${sy})`}>
                      <circle cx="0" cy="0" r={38 - shatterT * 12} fill="url(#ep08-shard-blue)" opacity="0.65" />
                      <circle cx="0" cy="0" r="16" fill="#eef5fc" stroke="#6c8dad" strokeWidth="2.5" />
                    </g>
                  )}

                  {/* Overhead-view Bystander Shoulders & Head facing slightly away/frozen */}
                  <g transform={`translate(${bx}, ${by}) rotate(${b.ang + 90})`}>
                    <ellipse cx="0" cy="6" rx="46" ry="26" fill="rgba(50,64,82,0.14)" />
                    <rect
                      x="-44"
                      y="-18"
                      width="88"
                      height="36"
                      rx="18"
                      fill={b.color}
                      stroke={b.stroke}
                      strokeWidth="3.2"
                    />
                    <circle cx="0" cy="0" r="22" fill="#2f2722" stroke="#1e1815" strokeWidth="2" />
                    {/* Subtle shoulder highlight */}
                    <circle cx="-6" cy="-7" r="6" fill="#ffffff" opacity="0.16" />
                  </g>

                  {/* Crisp 1/6 Fraction Badge floating cleanly next to each frozen bystander */}
                  {shatterT > 0.45 && (
                    <g
                      transform={`translate(${lx}, ${ly})`}
                      opacity={interpolate(shatterT, [0.45, 0.85], [0, 1], { extrapolateRight: 'clamp' })}
                    >
                      <rect
                        x="-42"
                        y="-24"
                        width="84"
                        height="48"
                        rx="24"
                        fill="rgba(255, 253, 249, 0.94)"
                        stroke={b.isYellow ? '#d89b30' : '#8aa2bc'}
                        strokeWidth="2.2"
                      />
                      <text
                        x="0"
                        y="10"
                        textAnchor="middle"
                        fontFamily="Georgia, serif"
                        fontWeight="900"
                        fontSize="30"
                        fill={b.isYellow ? '#b66f14' : '#4a6480'}
                      >
                        1/6
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Center Overhead YOU (Cream Sweater + Head + Crisp "你" tag!) */}
            <g>
              <ellipse cx="0" cy="8" rx="46" ry="30" fill="rgba(96,74,48,0.16)" />
              <rect x="-42" y="-20" width="84" height="40" rx="20" fill="#f5e7d0" stroke="#b59874" strokeWidth="3.2" />
              <circle cx="0" cy="-2" r="23" fill="#3b2c25" />
              {shatterT > 0.45 && (
                <g
                  transform="translate(0, 48)"
                  opacity={interpolate(shatterT, [0.45, 0.75], [0, 1], { extrapolateRight: 'clamp' })}
                >
                  <rect x="-26" y="-17" width="52" height="34" rx="17" fill="#fffaf0" stroke="#d88e24" strokeWidth="2.2" />
                  <text
                    x="0"
                    y="9"
                    textAnchor="middle"
                    fontFamily="var(--font-sans)"
                    fontWeight="900"
                    fontSize="24"
                    fill="#b8630e"
                  >
                    你
                  </text>
                </g>
              )}
            </g>

            {/* Luminous 100% Responsibility Orb in Center (Starts Full & Radiant, Cleanly Vanishes on Shatter!) */}
            {centerOrbOpacity > 0.01 && (
              <g transform={`scale(${centerOrbScale + beat * 0.05})`} opacity={centerOrbOpacity}>
                <circle cx="0" cy="0" r="136" fill="url(#ep08-orb-gold)" />
                <circle cx="0" cy="0" r="76" fill="#fffaf0" stroke="#dc8b22" strokeWidth="4.5" />
                <text
                  x="0"
                  y="14"
                  textAnchor="middle"
                  fontFamily="Georgia, serif"
                  fontWeight="900"
                  fontSize="44"
                  fill="#b8630e"
                >
                  100%
                </text>
              </g>
            )}

            {/* Shatter Crack Flash Ring right around f16..f30 */}
            {frame >= 15 && frame <= 36 && (
              <circle
                cx="0"
                cy="0"
                r={interpolate(frame, [15, 36], [70, 290])}
                fill="none"
                stroke="#d68b24"
                strokeWidth={interpolate(frame, [15, 36], [7, 1])}
                opacity={interpolate(frame, [15, 36], [0.85, 0])}
              />
            )}
          </g>
        </svg>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // ACT 3B (local f128..f245): MONUMENTAL BRIGHT LAW NAMING (Mode B — 0 sub!)
  // =========================================================================
  const fLaw = frame - 128;
  const titleSpring = spring({ frame: fLaw, fps, config: { damping: 14, stiffness: 155 } });
  const subSpring = spring({ frame: Math.max(0, fLaw - 14), fps, config: { damping: 16, stiffness: 140 } });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 88% 80% at 50% 42%, #fffcf5 0%, #f5ebd7 64%, #e9d6b2 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <BoulevardSunbeams warmth={1} opacity={0.46} />
      <BoulevardMotes frame={frame} warm count={18} />

      {/* Clean Architectural Concentric Halo Behind Law Title */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.30 }}
      >
        <circle cx="960" cy="540" r="370" fill="none" stroke="#cf9a4d" strokeWidth="2.5" strokeDasharray="10 10" />
        <circle cx="960" cy="540" r="460" fill="none" stroke="#cf9a4d" strokeWidth="1.5" />
      </svg>

      {/* Custom Bystander Spotlight Emblem */}
      <div
        style={{
          marginBottom: 24,
          transform: `scale(${interpolate(titleSpring, [0, 1], [0.76, 1])})`,
          opacity: titleSpring,
        }}
      >
        <BystanderSpotlightCrest size={156} activePulse={beat} />
      </div>

      {/* Category Pill */}
      <div
        style={{
          padding: '8px 30px',
          borderRadius: 999,
          background: 'rgba(216, 134, 32, 0.14)',
          border: '1.5px solid rgba(212, 132, 30, 0.45)',
          fontFamily: 'var(--font-sans)',
          fontWeight: 700,
          fontSize: 30,
          letterSpacing: '0.22em',
          color: '#b0610e',
          marginBottom: 26,
          opacity: titleSpring,
        }}
      >
        社会心理学经典定律
      </div>

      {/* Monumental Law Title */}
      <div
        style={{
          fontFamily: 'var(--font-serif)',
          fontWeight: 900,
          fontSize: 138,
          letterSpacing: '0.16em',
          color: '#231a12',
          lineHeight: 1.1,
          transform: `scale(${interpolate(titleSpring, [0, 1], [0.9, 1])})`,
          opacity: titleSpring,
        }}
      >
        旁观者效应
      </div>

      {/* English Subtitle Rule */}
      <div
        style={{
          marginTop: 18,
          display: 'flex',
          alignItems: 'center',
          gap: 22,
          fontFamily: 'Georgia, serif',
          fontWeight: 700,
          fontSize: 28,
          letterSpacing: '0.28em',
          color: '#b87018',
          opacity: titleSpring,
        }}
      >
        <span style={{ width: 64, height: 2, background: '#d89236' }} />
        <span>BYSTANDER EFFECT</span>
        <span style={{ width: 64, height: 2, background: '#d89236' }} />
      </div>

      {/* One-Sentence Crisp Essence Definition */}
      <div
        style={{
          marginTop: 46,
          padding: '18px 52px',
          borderRadius: 20,
          background: 'rgba(255, 253, 248, 0.90)',
          border: '2px solid rgba(210, 162, 92, 0.46)',
          boxShadow: '0 16px 40px rgba(132, 92, 38, 0.12)',
          fontFamily: 'var(--font-serif)',
          fontWeight: 700,
          fontSize: 48,
          letterSpacing: '0.08em',
          color: '#2e241b',
          opacity: subSpring,
          transform: `translateY(${(1 - subSpring) * 20}px)`,
        }}
      >
        人越多，每个人都以为
        <span style={{ color: '#c83434', fontWeight: 900 }}>“别人会去帮”</span>
      </div>
    </AbsoluteFill>
  );
};
