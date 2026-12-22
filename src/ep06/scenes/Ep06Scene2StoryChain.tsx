import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BossCharacter,
  ChildCharacter,
  DadCharacter,
  DaylightSunbeams,
  EmotionWaveBridge,
  MomCharacter,
  OrangeCat,
  SunlitDustMotes,
} from '../components/StoryCharacters';

/**
 * Scene 2 (4.00s - 18.13s, f120..f544, local 0..424):
 * Pure Bright Daylight Interpersonal Storytelling — ZERO floating explanatory cards!
 *  - Act 2A (0..114): Bright Glass Office — Boss scolds Dad -> Dad swallows hurt politely
 *  - Act 2B (115..222): Bright Dining Room — Dad comes home & snaps at Mom holding hot dinner
 *  - Act 2C (223..327): Bright Study Desk — Mom carries tension & snaps at Child doing homework
 *  - Act 2D (328..424): Bright Sunlit Hallway — Hurt Child shoves the Orange Cat -> builds into Drop!
 */
export const Ep06Scene2StoryChain: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // =========================================================================
  // ACT 2A (local 0..114): Bright Glass Office — Boss scolds Dad
  // =========================================================================
  if (frame < 115) {
    const f = frame;
    const zoom = interpolate(f, [0, 114], [1.0, 1.045], { extrapolateRight: 'clamp' });
    const waveProg = interpolate(f, [22, 62], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const enterSpring = spring({ frame: f, fps, config: { damping: 16, stiffness: 110 } });

    return (
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, #e7f0f8 0%, #f3f7fb 58%, #dde6ef 100%)',
          overflow: 'hidden',
        }}
      >
        <DaylightSunbeams warmth={0.2} opacity={0.42} />
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ transform: `scale(${zoom})`, transformOrigin: '52% 48%' }}
        >
          {/* Bright High-Rise Office Panoramic Window & Pale Daylight Skyline */}
          <rect x="140" y="92" width="1640" height="530" rx="12" fill="#d9eaf7" stroke="#b8cde0" strokeWidth="6" />
          {/* Soft daylight clouds & distant city silhouettes */}
          <rect x="210" y="340" width="140" height="282" fill="#c3d8eb" />
          <rect x="380" y="260" width="190" height="362" fill="#bad2e7" />
          <rect x="610" y="380" width="130" height="242" fill="#c6dbed" />
          <rect x="1180" y="290" width="210" height="332" fill="#bad2e7" />
          <rect x="1430" y="350" width="170" height="272" fill="#c3d8eb" />
          <ellipse cx="460" cy="180" rx="110" ry="28" fill="#ffffff" opacity="0.72" />
          <ellipse cx="1320" cy="200" rx="140" ry="32" fill="#ffffff" opacity="0.68" />
          {/* Window mullions */}
          <line x1="680" y1="92" x2="680" y2="622" stroke="#b8cde0" strokeWidth="6" />
          <line x1="1240" y1="92" x2="1240" y2="622" stroke="#b8cde0" strokeWidth="6" />

          {/* Clean minimalist office clock (18:30 — overtime cue!) */}
          <g transform="translate(960, 174)">
            <circle cx="0" cy="0" r="44" fill="#ffffff" stroke="#8da4ba" strokeWidth="4" />
            <line x1="0" y1="0" x2="0" y2="-26" stroke="#3c4d60" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="0" y1="0" x2="16" y2="12" stroke="#c94444" strokeWidth="3" strokeLinecap="round" />
            <circle cx="0" cy="0" r="4" fill="#3c4d60" />
          </g>

          {/* Bright Office Floor & Potted Monstera */}
          <rect x="0" y="690" width="1920" height="390" fill="#e6ecf2" />
          <line x1="0" y1="690" x2="1920" y2="690" stroke="#c7d5e2" strokeWidth="3" />
          <g transform="translate(260, 620)">
            <rect x="-26" y="30" width="52" height="58" rx="6" fill="#d9c6b0" />
            <ellipse cx="-24" cy="-6" rx="28" ry="18" transform="rotate(-24 -24 -6)" fill="#7ca584" />
            <ellipse cx="22" cy="-14" rx="30" ry="18" transform="rotate(20 22 -14)" fill="#6a9472" />
            <ellipse cx="0" cy="-36" rx="22" ry="30" fill="#84ad8c" />
          </g>

          {/* Office Desk between Boss and Dad */}
          <g transform="translate(880, 646)">
            <rect x="-270" y="0" width="440" height="22" rx="6" fill="#c7b299" />
            <rect x="-245" y="22" width="18" height="175" fill="#9c8a76" />
            <rect x="125" y="22" width="18" height="175" fill="#9c8a76" />
            {/* Messy stack of documents + red pen mark */}
            <rect x="-120" y="-18" width="94" height="18" rx="3" fill="#ffffff" stroke="#b9c6d4" strokeWidth="2" />
            <rect x="-112" y="-30" width="84" height="12" rx="2" fill="#fff5f5" stroke="#d96b6b" strokeWidth="2" />
            {/* Laptop & coffee cup */}
            <polygon points="30,0 110,0 130,-48 56,-48" fill="#899cb0" />
            <rect x="20" y="-6" width="102" height="6" rx="2" fill="#6f8296" />
          </g>

          {/* Boss on Left (pointing sternly) */}
          <BossCharacter
            x={interpolate(enterSpring, [0, 1], [540, 620])}
            y={616}
            scale={1.16}
            frame={f}
            pointing={f > 14 ? 1 : 0.3}
          />

          {/* Dad on Right (facing left, hunched & swallowing anger with tight forced smile!) */}
          <DadCharacter
            x={interpolate(enterSpring, [0, 1], [1340, 1260])}
            y={624}
            scale={1.14}
            flipX
            mood="scolded"
            frame={f}
          />

          {/* Visible coral pressure/anger wave traveling from Boss to Dad (lands cleanly in front of face) */}
          <EmotionWaveBridge
            x1={790}
            y1={408}
            x2={1162}
            y2={428}
            progress={waveProg}
            variant="anger"
            frame={f}
          />

          {/* Subtle cool slate cloud settling onto Dad's shoulders after impact */}
          {f > 54 && (
            <g
              opacity={interpolate(f, [54, 80], [0, 0.52], { extrapolateRight: 'clamp' })}
              transform={`translate(1260, ${346 + Math.sin(f * 0.1) * 4})`}
            >
              <ellipse cx="0" cy="0" rx="76" ry="26" fill="#7c93ad" />
              <ellipse cx="-32" cy="-10" rx="36" ry="20" fill="#8ca3bc" />
              <ellipse cx="32" cy="-8" rx="34" ry="18" fill="#8ca3bc" />
            </g>
          )}
        </svg>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // ACT 2B (local 115..222): Bright Dining Room — Dad snaps at Mom holding hot dinner
  // =========================================================================
  if (frame < 223) {
    const f = frame - 115; // 0..107
    const snapMoment = 46; // Dad snaps sharply at f=46
    const dadWalkX = interpolate(f, [0, 34], [470, 640], { extrapolateRight: 'clamp' });
    const waveProg = interpolate(f, [snapMoment, snapMoment + 34], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const zoom = interpolate(f, [0, 107], [1.0, 1.04], { extrapolateRight: 'clamp' });

    return (
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, #faf3e5 0%, #f5ead6 62%, #e8d7bc 100%)',
          overflow: 'hidden',
        }}
      >
        <DaylightSunbeams warmth={f < snapMoment ? 0.9 : 0.3} opacity={0.36} />
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ transform: `scale(${zoom})`, transformOrigin: '55% 48%' }}
        >
          {/* Bright Cozy Dining Room Wall + Wooden Doorway on Left */}
          <rect x="130" y="130" width="230" height="580" rx="8" fill="#dec8a6" stroke="#b99c74" strokeWidth="6" />
          <rect x="155" y="160" width="180" height="230" rx="4" fill="#d3ba94" />
          <circle cx="332" cy="435" r="9" fill="#c9933b" />

          {/* Sunlit Kitchen Window on Right */}
          <rect x="1280" y="120" width="440" height="340" rx="12" fill="#fff6df" stroke="#d4bd9b" strokeWidth="8" />
          <line x1="1500" y1="120" x2="1500" y2="460" stroke="#d4bd9b" strokeWidth="6" />
          <line x1="1280" y1="290" x2="1720" y2="290" stroke="#d4bd9b" strokeWidth="6" />

          {/* Warm Pendant Lamp */}
          <line x1="1080" y1="0" x2="1080" y2="170" stroke="#8a745c" strokeWidth="4" />
          <path d="M 1005 225 C 1005 170 1038 158 1080 158 C 1122 158 1155 170 1155 225 Z" fill="#f0c77c" stroke="#c89444" strokeWidth="3" />
          <ellipse cx="1080" cy="226" rx="64" ry="12" fill="#fff4cf" />

          {/* Oak Floor */}
          <rect x="0" y="710" width="1920" height="370" fill="#ebd9be" />
          <line x1="0" y1="710" x2="1920" y2="710" stroke="#cfb692" strokeWidth="3" />

          {/* Wooden Dining Table with Steaming Dinner Dishes */}
          <g transform="translate(1080, 646)">
            <rect x="-230" y="0" width="460" height="24" rx="8" fill="#c99056" />
            <rect x="-200" y="24" width="20" height="170" fill="#a8733f" />
            <rect x="180" y="24" width="20" height="170" fill="#a8733f" />
            {/* Table dishes */}
            <ellipse cx="-80" cy="-6" rx="48" ry="12" fill="#fffdf8" stroke="#d9c6aa" strokeWidth="2" />
            <ellipse cx="-80" cy="-10" rx="34" ry="8" fill="#82b36e" />
            <ellipse cx="64" cy="-6" rx="52" ry="12" fill="#fffdf8" stroke="#d9c6aa" strokeWidth="2" />
            <ellipse cx="64" cy="-10" rx="36" ry="8" fill="#e69254" />
            {/* Warm soup pot */}
            <rect x="-26" y="-34" width="52" height="34" rx="10" fill="#e07b54" />
            <path d="M -26 -30 Q 0 -46 26 -30" fill="#f0946e" />
          </g>

          {/* Cool tension cloud trailing behind Dad from the office! */}
          <g
            opacity={0.48}
            transform={`translate(${dadWalkX - 24}, ${352 + Math.sin(f * 0.1) * 4})`}
          >
            <ellipse cx="0" cy="0" rx="74" ry="26" fill="#7c93ad" />
            <ellipse cx="-28" cy="-10" rx="34" ry="18" fill="#8ca3bc" />
            <ellipse cx="32" cy="-8" rx="30" ry="18" fill="#8ca3bc" />
          </g>

          {/* Dad entering left -> snaps sharply at Mom */}
          <DadCharacter
            x={dadWalkX}
            y={626}
            scale={1.14}
            mood={f >= snapMoment ? 'snapping' : 'tense'}
            frame={f}
            showBriefcase
          />

          {/* Mom standing warmly by dinner table -> freezes hurt when snapped at! */}
          <MomCharacter
            x={1320}
            y={634}
            scale={1.12}
            flipX
            mood={f >= snapMoment + 20 ? 'hurt' : 'welcoming'}
            frame={f}
            holdingBowl
          />

          {/* Sharp Coral Anger Wave jumps from Dad to Mom */}
          <EmotionWaveBridge
            x1={790}
            y1={418}
            x2={1228}
            y2={432}
            progress={waveProg}
            variant="anger"
            frame={f}
          />
        </svg>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // ACT 2C (local 223..327): Bright Kids' Study Desk — Mom snaps at Child
  // =========================================================================
  if (frame < 328) {
    const f = frame - 223; // 0..104
    const scoldMoment = 36;
    const waveProg = interpolate(f, [scoldMoment, scoldMoment + 34], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const zoom = interpolate(f, [0, 104], [1.0, 1.045], { extrapolateRight: 'clamp' });

    return (
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, #f3f6f9 0%, #f8f2e7 60%, #e7dcc8 100%)',
          overflow: 'hidden',
        }}
      >
        <DaylightSunbeams warmth={0.5} opacity={0.34} />
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ transform: `scale(${zoom})`, transformOrigin: '54% 52%' }}
        >
          {/* Sunny Kids' Bedroom Wall — Corkboard with Cute Drawings & Bookshelf */}
          <rect x="240" y="130" width="320" height="220" rx="12" fill="#e6c89a" stroke="#b9935f" strokeWidth="6" />
          <rect x="274" y="160" width="96" height="118" rx="4" fill="#fffdf8" transform="rotate(-4 320 218)" />
          <circle cx="322" cy="212" r="24" fill="#f7c85c" />
          <rect x="404" y="172" width="120" height="106" rx="4" fill="#fffdf8" transform="rotate(3 464 225)" />
          <path d="M 430 242 L 456 202 L 484 242 Z" fill="#7cb286" />

          {/* Bright Window Behind Study Desk */}
          <rect x="1140" y="110" width="520" height="390" rx="14" fill="#eef6fc" stroke="#d0bea2" strokeWidth="8" />
          <line x1="1400" y1="110" x2="1400" y2="500" stroke="#d0bea2" strokeWidth="6" />

          {/* Floor */}
          <rect x="0" y="720" width="1920" height="360" fill="#eadbc2" />
          <line x1="0" y1="720" x2="1920" y2="720" stroke="#cdb794" strokeWidth="3" />

          {/* Mom carries slate tension cloud from dining room & scolds Child */}
          <g opacity={0.48} transform={`translate(660, ${356 + Math.sin(f * 0.1) * 4})`}>
            <ellipse cx="0" cy="0" rx="70" ry="24" fill="#7c93ad" />
            <ellipse cx="-26" cy="-10" rx="32" ry="18" fill="#8ca3bc" />
            <ellipse cx="28" cy="-8" rx="30" ry="16" fill="#8ca3bc" />
          </g>
          <MomCharacter
            x={670}
            y={666}
            scale={1.14}
            mood="scolding"
            frame={f}
          />

          {/* Kids' Study Chair & Seated Child */}
          <rect x="1115" y="646" width="110" height="18" rx="6" fill="#c7955d" />
          <rect x="1126" y="664" width="14" height="145" fill="#a87946" />
          <rect x="1202" y="664" width="14" height="145" fill="#a87946" />
          <ChildCharacter
            x={1185}
            y={628}
            scale={1.16}
            mood={f >= scoldMoment + 18 ? 'teary' : 'studying'}
            frame={f}
            seated
          />

          {/* Kids' Wooden Study Desk + Open Math Notebook + Yellow Lamp */}
          <g transform="translate(1390, 622)">
            <rect x="-150" y="0" width="380" height="22" rx="6" fill="#d5a36a" />
            <rect x="-130" y="22" width="18" height="175" fill="#b3824c" />
            <rect x="192" y="22" width="18" height="175" fill="#b3824c" />
            {/* Open workbook */}
            <polygon points="-98,0 -8,0 4,-20 -82,-20" fill="#ffffff" stroke="#c5d2de" strokeWidth="2" />
            <polygon points="-8,0 82,0 94,-20 4,-20" fill="#fffaf0" stroke="#c5d2de" strokeWidth="2" />
            {/* Warm study lamp */}
            <rect x="130" y="-12" width="56" height="12" rx="5" fill="#e6b049" />
            <path d="M 158 -12 L 166 -92 L 128 -114" fill="none" stroke="#c49134" strokeWidth="7" strokeLinecap="round" />
            <path d="M 102 -106 L 146 -132 L 154 -94 Z" fill="#f3c55c" />
          </g>

          {/* Coral Anger Wave jumping from Mom to Child */}
          <EmotionWaveBridge
            x1={790}
            y1={460}
            x2={1145}
            y2={495}
            progress={waveProg}
            variant="anger"
            frame={f}
          />
        </svg>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // ACT 2D (local 328..424): Bright Sunlit Hallway — Hurt Child kicks Orange Cat!
  // Builds emotional tension straight into 18.15s (global f545) DROP!
  // =========================================================================
  const f = frame - 328; // 0..96
  const kickMoment = 40; // global f488
  const catStartle = f >= kickMoment + 4;
  const catSlideX = interpolate(f, [kickMoment + 4, kickMoment + 26], [1160, 1345], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const waveProg = interpolate(f, [kickMoment - 2, kickMoment + 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Gentle push-in toward the startled little orange cat right before Drop
  const zoom = interpolate(f, [0, 52, 96], [1.0, 1.03, 1.12], { extrapolateRight: 'clamp' });
  const panX = interpolate(f, [52, 96], [0, -70], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #faf3e4 0%, #f5e9d3 64%, #e5cfa9 100%)',
        overflow: 'hidden',
      }}
    >
      <DaylightSunbeams warmth={0.85} opacity={0.42} />
      <SunlitDustMotes frame={frame} warm count={12} />
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{
          transform: `translateX(${panX}px) scale(${zoom})`,
          transformOrigin: '64% 66%',
        }}
      >
        {/* Bright Cream Hallway Wainscoting Wall & Warm Sunlit Floor */}
        <rect x="0" y="540" width="1920" height="170" fill="#f3e6cf" />
        <line x1="0" y1="540" x2="1920" y2="540" stroke="#dbc5a2" strokeWidth="4" />
        <rect x="0" y="710" width="1920" height="370" fill="#e8cfa8" />
        <line x1="0" y1="710" x2="1920" y2="710" stroke="#c8a97b" strokeWidth="4" />
        {/* Warm sunlit window patch falling across oak floor */}
        <polygon points="880,710 1560,710 1760,960 720,960" fill="#fff5d9" opacity="0.56" />

        {/* Potted plant & cozy woven cat mat in corner */}
        <g transform="translate(1540, 628)">
          <rect x="-32" y="24" width="64" height="62" rx="8" fill="#d98962" />
          <ellipse cx="-26" cy="-12" rx="30" ry="18" transform="rotate(-24 -26 -12)" fill="#7aa67b" />
          <ellipse cx="26" cy="-18" rx="32" ry="18" transform="rotate(24 26 -18)" fill="#6a956c" />
          <ellipse cx="0" cy="-42" rx="22" ry="34" fill="#86b287" />
        </g>
        <ellipse cx="1365" cy="798" rx="110" ry="26" fill="#d7b68a" stroke="#c09b6c" strokeWidth="3" />

        {/* Slate tension cloud still hovering over the hurt Child */}
        <g opacity={0.44} transform={`translate(760, ${412 + Math.sin(f * 0.1) * 3})`}>
          <ellipse cx="0" cy="0" rx="64" ry="22" fill="#7c93ad" />
          <ellipse cx="-22" cy="-8" rx="28" ry="16" fill="#8ca3bc" />
          <ellipse cx="24" cy="-6" rx="26" ry="14" fill="#8ca3bc" />
        </g>

        {/* Child shoving / kicking toward the innocent cat */}
        <ChildCharacter
          x={765}
          y={624}
          scale={1.22}
          mood={f >= kickMoment - 6 ? 'kicking' : 'teary'}
          frame={f}
        />

        {/* Little Plump Orange Tabby Cat — curious -> startled! */}
        <OrangeCat
          x={catSlideX}
          y={742}
          scale={1.52}
          mood={catStartle ? 'startled' : 'curious'}
          frame={f}
        />

        {/* Coral shockwave traveling from child's kick toward the cat (lands cleanly clear of cat's face) */}
        <EmotionWaveBridge
          x1={842}
          y1={752}
          x2={catSlideX - 84}
          y2={724}
          progress={waveProg}
          variant="anger"
          frame={f}
        />

        {/* Startled little exclamation lines above cat head when kicked */}
        {catStartle && (
          <g
            transform={`translate(${catSlideX - 48}, 648)`}
            opacity={interpolate(f, [kickMoment + 4, kickMoment + 14, kickMoment + 50], [0, 1, 0.85], {
              extrapolateRight: 'clamp',
            })}
          >
            <line x1="-18" y1="-22" x2="-28" y2="-40" stroke="#d94848" strokeWidth="5" strokeLinecap="round" />
            <line x1="2" y1="-28" x2="2" y2="-50" stroke="#d94848" strokeWidth="5" strokeLinecap="round" />
            <line x1="22" y1="-22" x2="32" y2="-40" stroke="#d94848" strokeWidth="5" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
