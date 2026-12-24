import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BoulevardMotes,
  BoulevardSunbeams,
  BystanderFigure,
  SunlitBoulevardBackdrop,
} from '../components/PovWorldPrimitives';

/**
 * Scene 7 (59.50s - 67.57s, global f1785..f2027, local f0..f242):
 * FIRST-PERSON POV GOLDEN HOUR FINALE & CLOSING APHORISM! (Mode B — 100% hidden bottom sub!)
 *  - Warm dappled late-afternoon golden sunlight fills the sycamore boulevard
 *  - Standing eye-level POV: smiling Yellow Jacket Hero & thawed friendly neighbors look
 *    STRAIGHT INTO YOUR EYES with genuine warmth & friendly waves!
 *  - YOUR own foreground hands hold two bright glowing tangerines forward to share thank-you warmth!
 *  - Upper sky editorial space reveals the sculptural 2-beat aphorism landing right on the
 *    65.25s warm bass resolution (local f172)!
 */
export const Ep08Scene7Finale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isBeat2 = frame >= 158;
  const beat1In = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 16, stiffness: 120 } });
  const beat1Out = interpolate(frame, [144, 158], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const beat2In = spring({ frame: Math.max(0, frame - 160), fps, config: { damping: 14, stiffness: 140 } });

  // Gentle breathing camera warmth & foreground tangerine sharing hand rise
  const shareHandsIn = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 15, stiffness: 110 } });
  const slowZoom = interpolate(frame, [0, 242], [1, 1.045], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#fcecc8' }}>
      <AbsoluteFill style={{ transform: `scale(${slowZoom})` }}>
        <SunlitBoulevardBackdrop horizonY={475} warmth={1.26} />
        <BoulevardSunbeams warmth={1.26} opacity={0.56} />
        <BoulevardMotes frame={frame} warm count={24} />

        {/* Smiling Warm Neighbors & Yellow Jacket Hero Looking Directly Into YOUR Eyes! */}
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          {/* Left friendly neighbor waving warmly */}
          <BystanderFigure
            x={545}
            y={945}
            scale={1.08}
            variant="mist_hoodie"
            mood="warm_smile"
            pose="waving"
            eyeLook={0}
            frame={frame}
          />

          {/* Right friendly neighbor smiling warmly */}
          <BystanderFigure
            x={1375}
            y={945}
            scale={1.08}
            variant="slate_coat"
            mood="warm_smile"
            pose="standing"
            eyeLook={0}
            frame={frame}
          />

          {/* Center Hero: Sunflower Yellow Jacket Guy smiling warmly straight into YOUR eyes! */}
          <BystanderFigure
            x={960}
            y={970}
            scale={1.24}
            variant="yellow_jacket"
            mood="warm_smile"
            pose="waving"
            eyeLook={0}
            frame={frame}
            highlightGold={0.78}
          />

          {/* FIRST-PERSON POV: YOUR Foreground Hands Holding Out Bright Warm Tangerines as a Thank-You! */}
          <g
            transform={`translate(960, ${972 + (1 - shareHandsIn) * 180})`}
            opacity={shareHandsIn}
          >
            {/* Left sleeve & open palm */}
            <path
              d="M -310 170 L -155 4 C -126 -24 -76 -26 -54 2 L -20 46 L -145 190 Z"
              fill="#f5e7d0"
              stroke="#b39672"
              strokeWidth="4"
            />
            <ellipse cx="-68" cy="22" rx="68" ry="44" fill="#f7d3b0" stroke="#c08a60" strokeWidth="3.5" />
            {/* Right sleeve & open palm */}
            <path
              d="M 310 170 L 155 4 C 126 -24 76 -26 54 2 L 20 46 L 145 190 Z"
              fill="#f5e7d0"
              stroke="#b39672"
              strokeWidth="4"
            />
            <ellipse cx="68" cy="22" rx="68" ry="44" fill="#f7d3b0" stroke="#c08a60" strokeWidth="3.5" />

            {/* Two Luminous Golden Tangerines Offered Warmly Forward */}
            <g transform="translate(-54, -14)">
              <circle cx="0" cy="0" r="46" fill="#f48924" stroke="#c45c0e" strokeWidth="3.2" />
              <ellipse cx="-14" cy="-16" rx="15" ry="9" fill="#ffc97a" opacity="0.74" />
              <path d="M 0 -44 Q 18 -64 28 -48 Q 14 -38 0 -44 Z" fill="#5da250" stroke="#3c7333" strokeWidth="1.8" />
            </g>
            <g transform="translate(56, -8)">
              <circle cx="0" cy="0" r="44" fill="#f2811e" stroke="#c45c0e" strokeWidth="3.2" />
              <ellipse cx="-14" cy="-15" rx="14" ry="8" fill="#ffc97a" opacity="0.74" />
              <path d="M 0 -42 Q -18 -60 -26 -45 Q -12 -36 0 -42 Z" fill="#5da250" stroke="#3c7333" strokeWidth="1.8" />
            </g>
          </g>
        </svg>
      </AbsoluteFill>

      {/* Soft Upper Sunlit Mist Veil so Closing Aphorism Reads with Monumental Clarity */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 410,
          background:
            'linear-gradient(180deg, rgba(255,250,238,0.92) 0%, rgba(255,248,232,0.72) 66%, rgba(255,248,232,0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Beat 1 Closing Aphorism (local f8..f158) */}
      {beat1Out > 0.01 && (
        <div
          style={{
            position: 'absolute',
            top: 112,
            left: 120,
            right: 120,
            textAlign: 'center',
            opacity: beat1In * beat1Out,
            transform: `translateY(${(1 - beat1In) * 20}px)`,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: 54,
              letterSpacing: '0.1em',
              color: '#4c3a28',
              marginBottom: 16,
            }}
          >
            人群从来不是真的冷漠
          </div>
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 72,
              letterSpacing: '0.1em',
              color: '#241a12',
            }}
          >
            只是都在等
            <span style={{ color: '#c4680e' }}>第一个迈出脚步的人</span>
          </div>
        </div>
      )}

      {/* Beat 2 Final Monumental Resolution Aphorism (lands right on 65.25s warm bass drop!) */}
      {isBeat2 && (
        <div
          style={{
            position: 'absolute',
            top: 102,
            left: 110,
            right: 110,
            textAlign: 'center',
            opacity: beat2In,
            transform: `scale(${interpolate(beat2In, [0, 1], [0.92, 1])})`,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 64,
              letterSpacing: '0.1em',
              color: '#2c2118',
              marginBottom: 18,
            }}
          >
            求助时，指向<span style={{ color: '#c4680e' }}>具体的人</span>
          </div>
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 70,
              letterSpacing: '0.1em',
              color: '#221810',
            }}
          >
            遇到事，成为<span style={{ color: '#c4680e' }}>先走出去的那个人</span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
