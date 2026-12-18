import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BlazingText, cameraShake, ImpactFlash } from '../../components/CinemaVfx';
import { MetroArchitectureCanvas } from '../components/MetroArchitectureCanvas';
import { MetroCommuterSilhouette, OverheadPersonToken } from '../components/ElevatorPrimitives';

/**
 * Scene 6 (global frames 1396..1749, local 0..353, 46.53s - 58.30s):
 * REAL-LIFE MAPPING — ONE SINGLE VISUAL STORY PER BEAT, ZERO CLUTTERED MULTI-CARD GRIDS!
 * Bottom subtitles are 100% HIDDEN! Copy lives cleanly in the generous architectural sky above each visual.
 *  - 6A (0..174f, 46.53s-52.33s) Workplace & Opportunity:
 *      Overhead boardroom table with an empty illuminated head seat. While hesitant figures hold back,
 *      the seat stays dim ("机会面前，你越怕‘配不上’"). At 50.90s (local f131 / global f1527),
 *      the golden figure strides straight into the head seat and ignites the table ("敢先迈步的人，早已落座")!
 *  - 6B (175..353f, 52.37s-58.30s) Relationships & Boundaries:
 *      Left crimson pressure gradually compresses the retreating figure ("关系里，你越客气退让，越被压缩").
 *      At 55.60s (local f272 / global f1668), the figure plants feet and raises a blazing vertical golden boundary;
 *      crimson pressure evaporates instantly and space rebounds wide ("亮出底线，世界才会尊重你")!
 */
export const Ep04Scene6RealLife: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 1396 + local;
  const { fps } = useVideoConfig();

  // =========================================================================
  // SUB-SCENE 6A (0..174f): Workplace Table — Claiming the Empty Core Seat at f131 (50.90s)
  // =========================================================================
  if (local < 175) {
    const enter = spring({ frame: local, fps, config: { damping: 18, stiffness: 115 } });
    const claimAt = 131; // global frame 1527 = 50.90s strong accent!
    const isClaimed = local >= claimAt;
    const claimP = spring({
      frame: Math.max(0, local - claimAt),
      fps,
      config: { damping: 15, stiffness: 130 },
    });
    const shake = cameraShake(local, [{ at: claimAt, power: 8, decay: 0.25 }]);

    const text1Op = interpolate(local, [8, 22, claimAt - 8, claimAt], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    // Golden protagonist moves decisively from outer shadow (x=280) straight to the head seat (x=548)
    const walkerX = isClaimed
      ? interpolate(claimP, [0, 1], [310, 540])
      : 310 + Math.sin(local * 0.08) * 14;

    const sideSeats = [
      { x: 760, y: 458, rot: 180 },
      { x: 960, y: 458, rot: 180 },
      { x: 1160, y: 458, rot: 180 },
      { x: 760, y: 782, rot: 0 },
      { x: 960, y: 782, rot: 0 },
      { x: 1160, y: 782, rot: 0 },
    ];

    return (
      <AbsoluteFill style={{ backgroundColor: '#020305', overflow: 'hidden', opacity: enter }}>
        <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px) scale(${1 + shake.zoom})` }}>
          <MetroArchitectureCanvas
            frame={globalFrame}
            warmth={isClaimed ? 0.92 : 0.1}
            floorY={null}
            ceilingStrips={false}
            moteCount={36}
            brushedSheen={0.24}
          />

          <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
            <defs>
              <radialGradient id="s6a-tableGlow" cx="25%" cy="50%" r="65%">
                <stop offset="0%" stopColor="#ffd672" stopOpacity={isClaimed ? 0.42 : 0.08} />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Expanding Golden Ripple When Core Seat Is Claimed */}
            {isClaimed && (
              <circle
                cx="540"
                cy="620"
                r={50 + claimP * 440}
                fill="none"
                stroke="#ffe08e"
                strokeWidth="3"
                opacity={Math.max(0, 1 - claimP * 1.05) * 0.72}
              />
            )}

            {/* Sleek Architectural Executive Boardroom Table */}
            <rect
              x="640"
              y="520"
              width="740"
              height="200"
              rx="22"
              fill="#0b0f17"
              stroke={isClaimed ? '#f5cb6e' : '#587fa6'}
              strokeWidth={isClaimed ? 2.6 : 1.8}
              strokeOpacity={isClaimed ? 0.85 : 0.42}
            />
            <rect x="640" y="520" width="740" height="200" rx="22" fill="url(#s6a-tableGlow)" />

            {/* Subtle Center Table Detail Line */}
            <line
              x1="710"
              y1="620"
              x2="1310"
              y2="620"
              stroke={isClaimed ? '#ffd87a' : '#6c92b8'}
              strokeOpacity="0.24"
              strokeWidth="1.5"
            />

            {/* Empty Highlighted Head Seat at Left End (x=540, y=620) */}
            <rect
              x="498"
              y="572"
              width="84"
              height="96"
              rx="16"
              fill={isClaimed ? '#241807' : '#0b1019'}
              stroke={isClaimed ? '#ffe08e' : '#eab949'}
              strokeWidth={isClaimed ? 3 : 2}
              strokeOpacity={isClaimed ? 0.96 : 0.42 + Math.sin(local * 0.14) * 0.16}
              strokeDasharray={isClaimed ? undefined : '8 6'}
            />

            {/* Silent Surrounding Colleagues Along Top & Bottom of Table */}
            {sideSeats.map((s, idx) => (
              <OverheadPersonToken
                key={idx}
                x={s.x}
                y={s.y}
                rotation={s.rot}
                scale={1.06}
                tone={isClaimed ? 'yielding' : 'cold'}
                opacity={isClaimed ? 0.86 : 0.68}
                uid={`s6a-s-${idx}`}
              />
            ))}

            {/* Protagonist Stepping Decisively Into the Head Seat */}
            <OverheadPersonToken
              x={walkerX}
              y={620}
              rotation={90}
              scale={1.26}
              tone={isClaimed ? 'gold' : 'cold'}
              glow={isClaimed ? 1.0 : 0.18}
              uid="s6a-hero"
            />
          </svg>

          {/* SINGLE DIEGETIC HEADLINE IN CLEAN SKY ABOVE TABLE (Never Two Sentences At Once!) */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 155,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {!isClaimed && (
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 700,
                  fontSize: 66,
                  letterSpacing: '0.09em',
                  color: '#dce8f4',
                  textShadow: '0 4px 24px rgba(0,0,0,0.95)',
                  opacity: text1Op,
                }}
              >
                机会面前，你越怕“配不上”
              </div>
            )}

            {isClaimed && (
              <div
                style={{
                  opacity: claimP,
                  transform: `scale(${0.92 + 0.08 * claimP})`,
                }}
              >
                <BlazingText text="敢先迈步的人，早已落座" fontSize={86} tone="gold" />
              </div>
            )}
          </div>

          <ImpactFlash frame={local} at={claimAt} color="rgba(255,224,142,0.68)" peakOpacity={0.56} />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // SUB-SCENE 6B (175..353f): Relationship Boundaries — Golden Line Stops Compression at f272 (55.60s)
  // =========================================================================
  const t = local - 175; // 0..178
  const standAt = 97; // global frame 1668 = 55.60s!
  const isStanding = t >= standAt;
  const standP = spring({
    frame: Math.max(0, t - standAt),
    fps,
    config: { damping: 14, stiffness: 140 },
  });
  const shake = cameraShake(t, [{ at: standAt, power: 9, decay: 0.25 }]);

  // Boundary X position: encroaching crimson pushes rightward from x=760 to x=1260, then rebounds to x=960!
  const boundaryX = isStanding
    ? interpolate(standP, [0, 1], [1260, 960])
    : interpolate(t, [0, standAt], [760, 1260], { extrapolateRight: 'clamp' });

  const heroX = isStanding
    ? interpolate(standP, [0, 1], [1480, 1260])
    : interpolate(t, [0, standAt], [1220, 1480], { extrapolateRight: 'clamp' });

  const text1Op = interpolate(t, [6, 20, standAt - 8, standAt], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#020305', overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px) scale(${1 + shake.zoom})` }}>
        <MetroArchitectureCanvas
          frame={globalFrame}
          warmth={isStanding ? 0.92 : 0.04}
          crimsonTint={isStanding ? (1 - standP) * 0.45 : interpolate(t, [0, standAt], [0.22, 0.56])}
          floorY={820}
          ceilingStrips={true}
          moteCount={38}
          brushedSheen={0.34}
        />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <linearGradient id="s6b-redField" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ff4656" stopOpacity={isStanding ? 0.04 * (1 - standP) : 0.16} />
              <stop offset="85%" stopColor="#ff4656" stopOpacity={isStanding ? 0.1 * (1 - standP) : 0.28} />
              <stop offset="100%" stopColor="#ff6874" stopOpacity={isStanding ? 0 : 0.44} />
            </linearGradient>
            <linearGradient id="s6b-goldField" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ffd878" stopOpacity="0.28" />
              <stop offset="48%" stopColor="#ffd46e" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#ffd46e" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="s6b-vertFeather" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="28%" stopColor="#ffffff" stopOpacity="0.88" />
              <stop offset="88%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.35" />
            </linearGradient>
            <mask id="s6b-fieldMask">
              <rect x="0" y="290" width="1920" height="540" fill="url(#s6b-vertFeather)" />
            </mask>
            <linearGradient id="s6b-wallBeam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffe192" stopOpacity="0" />
              <stop offset="22%" stopColor="#ffe192" stopOpacity="0.96" />
              <stop offset="85%" stopColor="#fff6dc" stopOpacity="1" />
              <stop offset="100%" stopColor="#ffd670" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id="s6b-wallAuraH" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ffd670" stopOpacity="0" />
              <stop offset="50%" stopColor="#ffd670" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#ffd670" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Left Encroaching Crimson Pressure Zone (Softly Feathered Top — ZERO hard box edge!) */}
          <rect x="0" y="290" width={boundaryX} height="530" fill="url(#s6b-redField)" mask="url(#s6b-fieldMask)" />

          {/* Right Reclaimed Golden Territory After Standing Firm (Feathered Volumetric Mist!) */}
          {isStanding && (
            <rect
              x={boundaryX}
              y="290"
              width={1920 - boundaryX}
              height="530"
              fill="url(#s6b-goldField)"
              mask="url(#s6b-fieldMask)"
              opacity={standP}
            />
          )}

          {/* Encroaching Pressure Silhouettes on Far Left (Retreat Back When Golden Wall Rises) */}
          {[0, 1].map((idx) => (
            <MetroCommuterSilhouette
              key={idx}
              x={boundaryX - 180 - idx * 135 - (isStanding ? standP * 190 : 0)}
              y={820}
              scale={1.15 - idx * 0.08}
              pose="stand"
              rimColor={isStanding ? '#889ab0' : '#ff6c78'}
              rimOpacity={isStanding ? 0.35 : 0.72}
              fillColor="#08070b"
              opacity={isStanding ? 0.45 : 0.82}
              uid={`s6b-p-${idx}`}
            />
          ))}

          {/* Vertical Dividing Boundary Wall: Red Dashed Pressure -> Blazing Feathered Gold Light Column! */}
          {isStanding && (
            <rect
              x={boundaryX - 42}
              y="290"
              width="84"
              height="530"
              fill="url(#s6b-wallAuraH)"
              mask="url(#s6b-fieldMask)"
              opacity={standP}
            />
          )}
          <line
            x1={boundaryX}
            y1="295"
            x2={boundaryX}
            y2="820"
            stroke={isStanding ? 'url(#s6b-wallBeam)' : '#ff6874'}
            strokeWidth={isStanding ? 5.5 : 2.8}
            strokeDasharray={isStanding ? undefined : '12 10'}
            strokeOpacity={isStanding ? 1 : 0.75}
          />

          {/* Protagonist Silhouette: Retreating -> Plants Feet Upright & Radiant Gold! */}
          <MetroCommuterSilhouette
            x={heroX}
            y={820}
            scale={1.28}
            pose={isStanding ? 'stand' : 'hesitate'}
            facing="left"
            rimColor={isStanding ? '#ffe08e' : '#96c4ee'}
            rimOpacity={isStanding ? 0.98 : 0.78}
            fillColor="#06070b"
            uid="s6b-hero"
          />
        </svg>

        {/* SINGLE DIEGETIC HEADLINE IN CLEAN SKY ABOVE SPACE DIAGRAM */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 155,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {!isStanding && (
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                fontSize: 64,
                letterSpacing: '0.08em',
                color: '#f2dfe2',
                textShadow: '0 4px 24px rgba(0,0,0,0.95)',
                opacity: text1Op,
              }}
            >
              关系里，你越客气退让，越被压缩
            </div>
          )}

          {isStanding && (
            <div
              style={{
                opacity: standP,
                transform: `scale(${0.92 + 0.08 * standP})`,
              }}
            >
              <BlazingText text="亮出底线，世界才会尊重你" fontSize={86} tone="gold" />
            </div>
          )}
        </div>

        <ImpactFlash frame={t} at={standAt} color="rgba(255,224,142,0.68)" peakOpacity={0.58} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
