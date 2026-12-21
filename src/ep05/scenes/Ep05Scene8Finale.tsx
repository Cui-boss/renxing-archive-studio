import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BlazingText, ImpactFlash } from '../../components/CinemaVfx';
import { AtelierCanvas } from '../components/AtelierCanvas';
import { PrecisionGear } from '../components/ClockworkPrimitives';

/**
 * Scene 8 (global frames 1710..2129, local 0..419, 57.00s - 71.00s):
 * TWO-MOVEMENT CINEMATIC FINALE SYNCED TO THE 63.2s SNARE ROLL & 65.25s WARM BASS DROP!
 *  - 8A (local 0..247, 57.00s - 65.23s, Mode A: Pure Macro Escapement + 2 crisp bottom subtitles exiting f226):
 *      Extreme horological macro close-up of a massive golden wheel advancing tick-by-tick toward
 *      perfect alignment with the final pinion tooth as the snare builds tension.
 *  - 8B (local 248..419, 65.25s - 71.00s, Mode B: Bottom Subtitles 100% HIDDEN!):
 *      At exact local f248 (global f1958 = 65.25s warm bass resolution), the final tooth glides
 *      serenely home; the camera settles over calm dark-gold negative space crowning ONE monumental aphorism:
 *        "让人深爱的，从来不是完美本身"
 *        "而是他亲手参与过的痕迹"
 */
export const Ep05Scene8Finale: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 1710 + local;
  const { fps } = useVideoConfig();

  // =========================================================================
  // SUB-SCENE 8A (local 0..247): Macro Golden Escapement Advancing Tick by Tick
  // =========================================================================
  if (local < 248) {
    const fadeIn = interpolate(local, [0, 14], [0, 1], { extrapolateRight: 'clamp' });
    // Stepped horological tick motion (every 24 frames = 0.8s!) transitioning into smooth snare tension after f186
    const tickIdx = Math.floor(local / 24);
    const tickFrac = (local % 24) / 24;
    const smoothTick = tickIdx + Math.min(1, Math.pow(tickFrac / 0.28, 2));
    const macroWheelDeg = smoothTick * 9.5;

    // Snare roll resonance build from local f186 (63.2s) -> f247 (65.23s)
    const snareBuild = interpolate(local, [186, 245], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const pinionGap = interpolate(local, [0, 186, 247], [155, 42, 8], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const slowPush = interpolate(local, [0, 247], [1.0, 1.07]);

    return (
      <AbsoluteFill style={{ backgroundColor: '#030406', overflow: 'hidden', opacity: fadeIn }}>
        <AbsoluteFill style={{ transform: `scale(${slowPush})`, transformOrigin: '50% 48%' }}>
          <AtelierCanvas
            frame={globalFrame}
            warmth={0.52 + snareBuild * 0.44}
            gridOpacity={0.28}
            lampIntensity={0.78 + snareBuild * 0.22}
            lampX={960}
            tableY={null}
            moteCount={46}
          />

          <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
            <defs>
              <radialGradient id="s8a-coreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffe599" stopOpacity={0.28 + snareBuild * 0.46} />
                <stop offset="55%" stopColor="#d88f22" stopOpacity={0.12 + snareBuild * 0.18} />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Warm growing resonance aura right at the meeting point */}
            <circle cx={960} cy={475} r={260 + snareBuild * 130} fill="url(#s8a-coreGlow)" />

            {/* Left Monumental 90% Horology Great Wheel (Machined Antique Brass) */}
            <PrecisionGear
              x={625}
              y={475}
              outerR={340}
              teeth={26}
              spokes={6}
              rotation={macroWheelDeg}
              tone="gold"
              glowOpacity={0.42 + snareBuild * 0.35}
              uid="s8a-big"
            />

            {/* Right Missing 10% Golden Master Pinion Gliding Steadily into Final Engagement */}
            <PrecisionGear
              x={1130 + pinionGap}
              y={475}
              outerR={175}
              teeth={16}
              spokes={5}
              rotation={-macroWheelDeg * (26 / 16)}
              tone="litGold"
              glowOpacity={0.76 + snareBuild * 0.35}
              uid="s8a-small"
            />

            {/* Delicate Precision Concentric Alignment Rings */}
            <circle
              cx={960}
              cy={475}
              r={185 - snareBuild * 55}
              fill="none"
              stroke="#ffe28e"
              strokeOpacity={0.2 + snareBuild * 0.52}
              strokeWidth={1.8}
              strokeDasharray="8 10"
            />
          </svg>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // SUB-SCENE 8B (local 248..419, 65.25s - 71.00s): Serene Golden Atelier Closing Aphorism!
  // =========================================================================
  const t = local - 248; // 0..171
  const lockP = spring({ frame: t, fps, config: { damping: 18, stiffness: 95 } });
  const line1P = spring({ frame: Math.max(0, t - 12), fps, config: { damping: 18, stiffness: 100 } });
  const line2P = spring({ frame: Math.max(0, t - 30), fps, config: { damping: 18, stiffness: 96 } });
  const slowDrift = interpolate(t, [0, 171], [1.0, 1.032]);
  const calmSpin = t * 0.58;

  return (
    <AbsoluteFill style={{ backgroundColor: '#030406', overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `scale(${slowDrift})`, transformOrigin: '50% 56%' }}>
        <AtelierCanvas
          frame={globalFrame}
          warmth={0.98}
          gridOpacity={0.22}
          lampIntensity={0.92}
          lampX={960}
          tableY={null}
          moteCount={56}
        />

        {/* Serene Lower-Horizon Golden Clockwork Heart Turning Calmly in Harmony */}
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <radialGradient id="s8b-horizonGlow" cx="50%" cy="84%" r="54%">
              <stop offset="0%" stopColor="#ffdfa0" stopOpacity="0.46" />
              <stop offset="45%" stopColor="#d4891e" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx={960} cy={880} rx={760} ry={340} fill="url(#s8b-horizonGlow)" />

          {/* Calm Interlocking Three-Gear Crown Resting Peacefully Along Lower Horizon (exact tooth clearance!) */}
          <g opacity={0.86 * lockP}>
            <PrecisionGear x={674} y={920} outerR={172} teeth={18} spokes={5} rotation={-calmSpin * (14 / 18)} tone="gold" glowOpacity={0.44} uid="s8b-gl" />
            <PrecisionGear x={1246} y={920} outerR={172} teeth={18} spokes={5} rotation={-calmSpin * (14 / 18)} tone="gold" glowOpacity={0.44} uid="s8b-gr" />
            <PrecisionGear x={960} y={842} outerR={140} teeth={14} spokes={5} rotation={calmSpin} tone="litGold" glowOpacity={0.88} uid="s8b-gc" />
          </g>

          {/* Subtle Concentric Golden Halo Framing the Clockwork Horizon */}
          <circle
            cx={960}
            cy={842}
            r={290}
            fill="none"
            stroke="#f5c962"
            strokeOpacity="0.22"
            strokeWidth="1.6"
            strokeDasharray="6 12"
          />
        </svg>

        {/* ONE Monumental Sculptural Two-Line Closing Aphorism Crowning the Open Dark-Gold Sky */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 235,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 28,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: 60,
              letterSpacing: '0.14em',
              color: '#fff6e4',
              textShadow: '0 4px 26px rgba(0,0,0,0.96)',
              opacity: line1P,
              transform: `translateY(${(1 - line1P) * 18}px)`,
            }}
          >
            让人深爱的，从来不是完美本身
          </div>

          <div
            style={{
              opacity: line2P,
              transform: `scale(${0.94 + 0.06 * line2P}) translateY(${(1 - line2P) * 16}px)`,
            }}
          >
            <BlazingText text="而是他亲手参与过的痕迹" fontSize={98} tone="gold" />
          </div>

          <div
            style={{
              width: interpolate(t, [26, 76], [0, 560], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              height: 2,
              marginTop: 6,
              background:
                'linear-gradient(90deg, transparent, #f4c660 24%, #fff5d6 50%, #f4c660 76%, transparent)',
            }}
          />
        </div>

        <ImpactFlash frame={t} at={0} color="rgba(255,224,146,0.58)" peakOpacity={0.44} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
