import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BoulevardMotes,
  BoulevardSunbeams,
  BystanderFigure,
  PovHandsCarrying,
  PovIncomingHelpHand,
  ScatteredItemsOnGround,
  SunlitBoulevardBackdrop,
} from '../components/PovWorldPrimitives';

/**
 * Scene 2 (6.13s - 16.63s, global f184..f499, local f0..f315):
 * TRUE FIRST-PERSON POV BOULEVARD STORY (Mode A — crisp bottom subtitles!)
 *  - Act 2A (local f0..f161): YOU walk down sunny sycamore street holding folder + tangerines
 *      -> f24 TRIP! Camera pitches downward, papers & tangerines fly out across cobblestones
 *      -> f48 Camera looks UP from ground level: ONLY 1 passerby (sage_woman) sees YOU,
 *         runs straight toward lens, kneels down & extends her warm helping hand straight to YOU!
 *  - Act 2B (local f162..f315): Clean cut — SAME first-person fall & scattered items on cobblestones
 *      -> f192 Camera looks UP from ground level: NOW 6 tall passersby surround YOU in a semicircle
 *         (5 in cool slate/mist/stone/navy/denim + 1 guy in iconic SUNFLOWER YELLOW JACKET!)
 *      -> Daylight cools to crisp bright slate -> ALL 6 freeze, shift heads & eyes LEFT <-> RIGHT
 *         glancing awkwardly at each other, avoiding eye contact with YOU! ZERO hands reach down!
 */
export const Ep08Scene2PovStreet: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isAct2B = frame >= 162;

  // =========================================================================
  // ACT 2A (local f0..f161): ONLY 1 PASSERBY PRESENT -> IMMEDIATE WARM RESCUE
  // =========================================================================
  if (!isAct2B) {
    // Walking camera bob (f0..f23), stumble tilt (f24..f44), low ground POV looking UP (f45..f161)
    const walkBobY = frame < 24 ? Math.sin(frame * 0.48) * 14 : 0;
    const tripDrop = interpolate(frame, [22, 34], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.quad),
    });
    const cameraRoll =
      frame >= 22 && frame < 52
        ? interpolate(frame, [22, 30, 42, 52], [0, -7.5, 3.2, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        : 0;
    // Horizon moves DOWN when looking at feet during trip, then LOWERS to y=330 as YOU look UP from cobblestones!
    const horizonY = interpolate(frame, [0, 22, 34, 54, 161], [460, 460, 740, 340, 340], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    });

    const scatterProgress = interpolate(frame, [24, 46], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });

    // Lone passerby runs immediately toward camera (f54 -> f106), then kneels & reaches warm hand directly to lens!
    const rushProgress = interpolate(frame, [56, 102], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
    const kneelStart = frame >= 100;
    const handReach = spring({
      frame: Math.max(0, frame - 104),
      fps,
      config: { damping: 14, stiffness: 120 },
    });

    const womanScale = interpolate(rushProgress, [0, 1], [0.78, 1.38]);
    const womanX = interpolate(rushProgress, [0, 1], [1040, 960]);
    const womanY = interpolate(rushProgress, [0, 1], [775, 920]);

    return (
      <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#f7efd9' }}>
        <AbsoluteFill
          style={{
            transform: `rotate(${cameraRoll}deg) scale(${1 + Math.abs(cameraRoll) * 0.015})`,
          }}
        >
          <SunlitBoulevardBackdrop horizonY={horizonY} warmth={1.08} />
          <BoulevardSunbeams warmth={1} opacity={0.44} />
          <BoulevardMotes frame={frame} warm count={14} />

          {/* Clean Top Minimalist Context Pill (2-3 chars only — zero dual-track text!) */}
          {frame >= 54 && (
            <div
              style={{
                position: 'absolute',
                top: 96,
                left: 0,
                right: 0,
                display: 'flex',
                justifyContent: 'center',
                opacity: interpolate(frame, [54, 64], [0, 1], { extrapolateRight: 'clamp' }),
              }}
            >
              <div
                style={{
                  padding: '10px 30px',
                  borderRadius: 999,
                  background: 'rgba(255, 250, 238, 0.92)',
                  border: '2px solid #dfa03c',
                  boxShadow: '0 8px 24px rgba(176, 118, 28, 0.16)',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 700,
                  fontSize: 32,
                  letterSpacing: '0.16em',
                  color: '#b0630e',
                }}
              >
                现场只有 · 1 位路人
              </div>
            </div>
          )}

          {/* Main POV SVG Layer */}
          <svg
            width="1920"
            height="1080"
            viewBox="0 0 1920 1080"
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
          >
            {/* Scattered folder, papers & bright tangerines on sunlit cobblestones */}
            {frame >= 24 && (
              <ScatteredItemsOnGround
                progress={scatterProgress}
                yOffset={interpolate(frame, [34, 54], [60, -10], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })}
              />
            )}

            {/* Lone Kind Passerby — immediately spots YOU, rushes straight toward lens, kneels & smiles warmly! */}
            {frame >= 44 && (
              <BystanderFigure
                x={womanX}
                y={womanY}
                scale={womanScale}
                variant="sage_woman"
                mood={kneelStart ? 'warm_smile' : 'concerned'}
                pose={kneelStart ? 'kneeling_reach' : 'stepping_forward'}
                eyeLook={0}
                frame={frame}
                highlightGold={kneelStart ? handReach * 0.65 : 0.2}
              />
            )}

            {/* Her warm caring hand reaching straight out toward the camera (toward YOU!) */}
            {frame >= 104 && (
              <PovIncomingHelpHand
                progress={handReach}
                sleeveColor="#6c9d83"
                sleeveStroke="#466f59"
              />
            )}
          </svg>

          {/* YOUR First-Person Foreground Hands carrying folder & tangerines (fly apart during trip!) */}
          {frame < 46 && <PovHandsCarrying bobY={walkBobY} dropSpread={tripDrop} />}
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // ACT 2B (local f162..f315): SAME FALL, NOW 6 PASSERSBY SURROUND YOU & FREEZE!
  // =========================================================================
  const f2 = frame - 162; // 0..153
  const trip2Drop = interpolate(f2, [4, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const roll2 =
    f2 < 30
      ? interpolate(f2, [0, 10, 22, 30], [0, -6.5, 2.5, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;
  // Quickly pitch from trip down to low ground POV looking UP at the 6 towering strangers!
  const horizon2Y = interpolate(f2, [0, 14, 34, 153], [690, 720, 325, 325], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const scatter2 = interpolate(f2, [4, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Sunlight chills smoothly into crisp cool daylight-slate as everyone freezes!
  const chillWarmth = interpolate(f2, [34, 68], [0.85, 0.18], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Synchronized awkward sideways eye-glances! Look left, then right, then left — NEVER straight at YOU!
  const glanceWave =
    f2 < 46
      ? 0
      : Math.sin((f2 - 46) * 0.14) *
        interpolate(f2, [46, 62], [0, 1], { extrapolateRight: 'clamp' });

  // 6 passersby standing in a crisp low-angle semicircle looking down around YOU
  // Notice: Index 3 (x=1145) is our iconic SUNFLOWER YELLOW JACKET guy — unmistakable visual anchor!
  const crowd: Array<{
    x: number;
    y: number;
    scale: number;
    variant:
      | 'slate_coat'
      | 'mist_hoodie'
      | 'stone_trench'
      | 'yellow_jacket'
      | 'navy_cardigan'
      | 'denim_shirt';
    lookBias: number;
  }> = [
    { x: 325, y: 895, scale: 1.06, variant: 'slate_coat', lookBias: 1 },
    { x: 565, y: 845, scale: 0.96, variant: 'mist_hoodie', lookBias: -1 },
    { x: 815, y: 815, scale: 0.90, variant: 'stone_trench', lookBias: 1 },
    { x: 1125, y: 830, scale: 0.98, variant: 'yellow_jacket', lookBias: -1 },
    { x: 1385, y: 850, scale: 0.96, variant: 'navy_cardigan', lookBias: 1 },
    { x: 1615, y: 895, scale: 1.06, variant: 'denim_shirt', lookBias: -1 },
  ];

  // Subtle POV breathing stillness tension as nobody steps forward
  const subtleZoom = interpolate(f2, [42, 153], [1, 1.045], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#e6edf4' }}>
      <AbsoluteFill
        style={{
          transform: `rotate(${roll2}deg) scale(${subtleZoom + Math.abs(roll2) * 0.015})`,
        }}
      >
        <SunlitBoulevardBackdrop horizonY={horizon2Y} warmth={chillWarmth} />
        <BoulevardSunbeams warmth={chillWarmth} opacity={0.36} />
        <BoulevardMotes frame={frame} warm={chillWarmth >= 0.5} count={14} />

        {/* Minimalist Top Context Pill */}
        {f2 >= 30 && (
          <div
            style={{
              position: 'absolute',
              top: 96,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              opacity: interpolate(f2, [30, 42], [0, 1], { extrapolateRight: 'clamp' }),
            }}
          >
            <div
              style={{
                padding: '10px 30px',
                borderRadius: 999,
                background: 'rgba(246, 250, 255, 0.92)',
                border: '2px solid #8aa2bc',
                boxShadow: '0 8px 24px rgba(58, 78, 102, 0.14)',
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: 32,
                letterSpacing: '0.16em',
                color: '#394f68',
              }}
            >
              周围站着 · 6 位路人
            </div>
          </div>
        )}

        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          {/* The 6 Standing Passersby looking awkwardly sideways at each other — NOT stepping forward! */}
          {f2 >= 24 &&
            crowd.map((person, idx) => {
              const popIn = spring({
                frame: Math.max(0, f2 - 24 - idx * 2),
                fps,
                config: { damping: 16, stiffness: 140 },
              });
              const eyeDir = Math.max(-1, Math.min(1, glanceWave * person.lookBias * 1.15));
              return (
                <g key={idx} opacity={popIn}>
                  <BystanderFigure
                    x={person.x}
                    y={person.y}
                    scale={person.scale}
                    variant={person.variant}
                    mood={f2 >= 44 ? 'hesitant' : 'neutral'}
                    pose="standing"
                    eyeLook={eyeDir}
                    frame={frame}
                  />
                </g>
              );
            })}

          {/* Crisp Horizontal Side-Glance Dashed Arcs Passing Between Bystanders (1-second visual cue!) */}
          {f2 >= 58 && (
            <g
              opacity={interpolate(f2, [58, 74], [0, 0.85], { extrapolateRight: 'clamp' })}
              stroke="#6782a0"
              strokeWidth="3.2"
              strokeDasharray="10 9"
              fill="none"
            >
              <path d="M 380 465 Q 455 430 515 450" />
              <path d="M 620 455 Q 705 422 765 445" />
              <path d="M 865 448 Q 975 415 1065 445" />
              <path d="M 1185 448 Q 1275 418 1335 450" />
              <path d="M 1445 455 Q 1510 428 1560 460" />
              {/* Tiny horizontal glance-arrow arrowheads */}
              {[515, 765, 1065, 1335, 1560].map((ax, i) => (
                <circle key={i} cx={ax} cy={i === 0 || i === 3 ? 450 : i === 4 ? 460 : 445} r="5.5" fill="#6782a0" stroke="none" />
              ))}
            </g>
          )}

          {/* Scattered papers & bright tangerines lying untouched right in front of YOUR eyes */}
          <ScatteredItemsOnGround progress={scatter2} yOffset={36} />
        </svg>

        {f2 < 24 && <PovHandsCarrying bobY={0} dropSpread={trip2Drop} />}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
