import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BoulevardMotes,
  BoulevardSunbeams,
  BystanderFigure,
  PovIncomingHelpHand,
  PovPointingHand,
  ScatteredItemsOnGround,
  SunlitBoulevardBackdrop,
} from '../components/PovWorldPrimitives';
import { ep08BeatPulse } from '../timeline';

/**
 * Scene 5 (36.23s - 49.97s, global f1087..f1499, local f0..f412):
 * FIRST-PERSON POV GOLDEN REWIND & BREAKTHROUGH CLIMAX! (Mode A — crisp bottom sub!)
 *  - Act 5A (local f0..f144, 36.23s - 41.03s):
 *      Bright golden rewind brings YOU right back to low ground POV facing the 6 frozen strangers.
 *      At f54, YOUR OWN right forearm & pointing index finger rise smoothly into bottom-right
 *      foreground and POINT DIRECTLY AT the guy in the SUNFLOWER YELLOW JACKET!
 *  - Act 5B (local f145..f278, 41.07s - 45.50s, EXACT 41.05s ACCENT at local f145!):
 *      Radiant 100% Golden Focus Beam snaps squarely onto the Yellow Jacket guy!
 *      His hesitant sideways eyes snap STRAIGHT INTO YOURS (direct eye contact with viewer!),
 *      he strides briskly toward the camera, kneels right before YOU, and reaches his warm
 *      steady hand directly into the center lens to pull YOU up!
 *  - Act 5C (local f279..f412, 45.53s - 49.97s):
 *      ICE-BREAKER DOMINO! Camera smoothly rises from ground back to standing eye-level POV
 *      as 3 previously frozen bystanders instantly thaw, smile brightly, and rush into the left & right
 *      edges of YOUR POV handing YOUR stacked papers & glowing tangerines back into YOUR hands!
 */
export const Ep08Scene5PovBreakthrough: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = 1087 + frame;
  const beat = ep08BeatPulse(globalFrame);

  // =========================================================================
  // ACT 5A & 5B (local f0..f278): YOU POINT AT YELLOW JACKET -> HE RUNS TO YOU!
  // =========================================================================
  if (frame < 279) {
    const rewindFlash = interpolate(frame, [0, 14, 28], [0.85, 0.28, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    // YOUR pointing hand rises cleanly at f52..f144, then gently recedes as he runs in!
    const pointEnter = spring({
      frame: Math.max(0, frame - 52),
      fps,
      config: { damping: 14, stiffness: 135 },
    });
    const pointExit = interpolate(frame, [168, 188], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const pointProgress = pointEnter * pointExit;

    // Exact 41.05s ACCENT lock at local f145!
    const lockActive = frame >= 145;
    const lockSpring = spring({
      frame: Math.max(0, frame - 145),
      fps,
      config: { damping: 13, stiffness: 165 },
    });

    // Camera smoothly pans & gently pushes toward the Yellow Jacket guy once locked!
    const camShiftX = interpolate(frame, [68, 175], [0, -145], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    });
    const warmth = interpolate(frame, [135, 185], [0.22, 1.12], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    // Yellow Jacket guy steps boldly forward (f176..f222) and kneels reaching straight to YOU (f222..f278)!
    const runForward = interpolate(frame, [174, 224], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
    const kneelNow = frame >= 222;
    const helpHandIn = spring({
      frame: Math.max(0, frame - 226),
      fps,
      config: { damping: 14, stiffness: 130 },
    });

    // Yellow Jacket coordinates move smoothly from semicircle slot (1125, 830) straight to center lens (960, 935)!
    const heroX = interpolate(runForward, [0, 1], [1125 + camShiftX, 960]);
    const heroY = interpolate(runForward, [0, 1], [830, 932]);
    const heroScale = interpolate(runForward, [0, 1], [0.98, 1.44]);

    // Other 5 bystanders fade gently outward & start turning eyes toward the Yellow Jacket hero!
    const others = [
      { x: 325, y: 895, scale: 1.06, variant: 'slate_coat' as const },
      { x: 565, y: 845, scale: 0.96, variant: 'mist_hoodie' as const },
      { x: 815, y: 815, scale: 0.90, variant: 'stone_trench' as const },
      { x: 1385, y: 850, scale: 0.96, variant: 'navy_cardigan' as const },
      { x: 1615, y: 895, scale: 1.06, variant: 'denim_shirt' as const },
    ];
    const othersDim = interpolate(runForward, [0, 1], [1, 0.56]);

    return (
      <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#f5ebd6' }}>
        <SunlitBoulevardBackdrop horizonY={325} warmth={warmth} camShiftX={camShiftX} />
        <BoulevardSunbeams warmth={warmth} opacity={0.46} />
        <BoulevardMotes frame={frame} warm={warmth >= 0.5} count={16} />

        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          <defs>
            <linearGradient id="ep08-focus-beam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffe188" stopOpacity="0.62" />
              <stop offset="68%" stopColor="#f5be44" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#f5be44" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* The 5 Other Bystanders (still hesitant before f145, then watching Yellow Jacket move!) */}
          <g opacity={othersDim}>
            {others.map((o, idx) => (
              <BystanderFigure
                key={idx}
                x={o.x + camShiftX}
                y={o.y}
                scale={o.scale}
                variant={o.variant}
                mood={lockActive ? 'neutral' : 'hesitant'}
                pose="standing"
                eyeLook={lockActive ? (o.x < 1125 ? 0.85 : -0.85) : idx % 2 === 0 ? 0.8 : -0.8}
                frame={frame}
              />
            ))}
          </g>

          {/* Radiant 100% Golden Vertical Focus Beam Dropping Onto Yellow Jacket Hero at f145! */}
          {lockActive && (
            <g opacity={lockSpring * (1 - runForward * 0.45)}>
              <polygon
                points={`${heroX - 110},0 ${heroX + 110},0 ${heroX + 190},920 ${heroX - 190},920`}
                fill="url(#ep08-focus-beam)"
              />
              {/* Crisp expanding target focus ring & "100%" golden responsibility badge tracking his head cleanly! */}
              <circle
                cx={heroX}
                cy={heroY - (kneelNow ? 275 : 365) * heroScale}
                r={76 + beat * 8}
                fill="none"
                stroke="#e08d16"
                strokeWidth="4"
                strokeDasharray="12 8"
              />
              <g transform={`translate(${heroX}, ${heroY - (kneelNow ? 382 : 472) * heroScale})`}>
                <rect
                  x="-64"
                  y="-28"
                  width="128"
                  height="54"
                  rx="27"
                  fill="#fffaf0"
                  stroke="#df8d1a"
                  strokeWidth="3.2"
                />
                <text
                  x="0"
                  y="10"
                  textAnchor="middle"
                  fontFamily="Georgia, serif"
                  fontWeight="900"
                  fontSize="32"
                  fill="#c0660c"
                >
                  100%
                </text>
              </g>
            </g>
          )}

          {/* Crisp Dotted Pointer Sight-Line Connecting YOUR Pointing Tip to Yellow Jacket! */}
          {frame >= 74 && frame < 180 && (
            <line
              x1="1086"
              y1="642"
              x2={heroX + 12}
              y2={heroY - 265}
              stroke="#df8c1a"
              strokeWidth="4"
              strokeDasharray="12 10"
              opacity={interpolate(frame, [74, 92, 165, 180], [0, 0.82, 0.82, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })}
            />
          )}

          {/* HERO: SUNFLOWER YELLOW JACKET GUY — Eyes snap straight into YOURS -> runs forward -> kneels & smiles! */}
          <BystanderFigure
            x={heroX}
            y={heroY}
            scale={heroScale}
            variant="yellow_jacket"
            mood={!lockActive ? 'hesitant' : kneelNow ? 'warm_smile' : 'focused'}
            pose={!lockActive ? 'standing' : kneelNow ? 'kneeling_reach' : 'stepping_forward'}
            eyeLook={lockActive ? 0 : -0.85}
            frame={frame}
            highlightGold={lockActive ? lockSpring : 0}
          />

          {/* Scattered papers & tangerines near bottom ground */}
          <ScatteredItemsOnGround progress={1} yOffset={42} />

          {/* Yellow Jacket's Warm Steady Hand Extending Straight Toward YOUR Eyes! */}
          {frame >= 226 && (
            <PovIncomingHelpHand
              progress={helpHandIn}
              sleeveColor="#f4b830"
              sleeveStroke="#b87b10"
            />
          )}
        </svg>

        {/* FIRST-PERSON POV: YOUR OWN Right Forearm & Hand Pointing Directly at Yellow Jacket! */}
        <PovPointingHand progress={pointProgress} tipX={1086} tipY={642} />

        {/* Soft luminous golden rewind flash at entrance */}
        {rewindFlash > 0.01 && (
          <AbsoluteFill
            style={{
              background: 'radial-gradient(circle at 50% 50%, #fffaf0 0%, #f9d88b 100%)',
              opacity: rewindFlash,
              pointerEvents: 'none',
            }}
          />
        )}
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // ACT 5C (local f279..f412): ICE-BREAKER DOMINO — EVERYONE THAWS & HELPS YOU UP!
  // =========================================================================
  const f3 = frame - 279; // 0..133
  // POV rises smoothly from low ground level (325) back up to comfortable standing eye-level (455)!
  const riseHorizonY = interpolate(f3, [0, 42], [335, 455], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const leftHelperIn = spring({ frame: Math.max(0, f3 - 18), fps, config: { damping: 14, stiffness: 120 } });
  const rightHelperIn = spring({ frame: Math.max(0, f3 - 34), fps, config: { damping: 14, stiffness: 120 } });
  const thirdHelperIn = spring({ frame: Math.max(0, f3 - 52), fps, config: { damping: 15, stiffness: 115 } });

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#faf1dc' }}>
      <SunlitBoulevardBackdrop horizonY={riseHorizonY} warmth={1.18} />
      <BoulevardSunbeams warmth={1.18} opacity={0.50} />
      <BoulevardMotes frame={frame} warm count={20} />

      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        {/* Background thawed passerby smiling & waving warmly */}
        <g opacity={thirdHelperIn}>
          <BystanderFigure
            x={1450 - (1 - thirdHelperIn) * 140}
            y={825}
            scale={0.96}
            variant="navy_cardigan"
            mood="warm_smile"
            pose="waving"
            eyeLook={0}
            frame={frame}
          />
        </g>

        {/* Left thawed passerby stepping right into YOUR POV holding your neatly stacked papers! */}
        <g opacity={leftHelperIn}>
          <BystanderFigure
            x={510 - (1 - leftHelperIn) * 220}
            y={885}
            scale={1.14}
            variant="mist_hoodie"
            mood="warm_smile"
            pose="holding_items"
            eyeLook={0}
            frame={frame}
          />
        </g>

        {/* Center Hero: Sunflower Yellow Jacket standing right before YOU with a bright reassuring smile! */}
        <BystanderFigure
          x={960}
          y={905}
          scale={1.22}
          variant="yellow_jacket"
          mood="warm_smile"
          pose="holding_items"
          eyeLook={0}
          frame={frame}
          highlightGold={0.62}
        />

        {/* Right thawed passerby stepping in holding bright tangerines & smiling at YOU! */}
        <g opacity={rightHelperIn}>
          <BystanderFigure
            x={1360 + (1 - rightHelperIn) * 240}
            y={895}
            scale={1.12}
            variant="slate_coat"
            mood="warm_smile"
            pose="holding_items"
            eyeLook={0}
            frame={frame}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
