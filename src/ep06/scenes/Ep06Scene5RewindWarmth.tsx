import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  ChildCharacter,
  DadCharacter,
  DaylightSunbeams,
  EmotionWaveBridge,
  MomCharacter,
  OrangeCat,
  SunlitDustMotes,
} from '../components/StoryCharacters';

/**
 * Scene 5 (37.70s - 50.87s, f1131..f1526, local 0..395):
 * MODE A — Bright Rewind & Heartwarming Positive Domino Chain!
 *  - Part 5A (0..149): Bright Hallway outside wooden front door — Dad rests hand on brass handle,
 *      closes eyes, takes a calm 3-second deep breath; gray tension cloud lifts & dissolves outside!
 *  - Part 5B-1 (150..229, 42.70s accent!): Door opens into golden sunlight -> Dad smiles warmly at Mom!
 *  - Part 5B-2 (230..309): Mom brings warm milk & pats Child's head in sunny study room!
 *  - Part 5B-3 (310..395): Happy Child kneels gently and hugs the purring Orange Cat!
 */
export const Ep06Scene5RewindWarmth: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // =========================================================================
  // PART 5A (local 0..149): Outside the Front Door — 3-Second Deep Breath!
  // =========================================================================
  if (frame < 150) {
    const f = frame;
    // Brief bright rewind flash at f=0..12
    const rewindFlash = interpolate(f, [0, 6, 14], [0.55, 0.25, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    // Tension cloud lifts away & dissolves cleanly between f=36 and f=125!
    const cloudLift = interpolate(f, [36, 128], [0, -165], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const cloudOpacity = interpolate(f, [36, 122], [0.52, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    // Golden warmth gradually illuminates hallway as he exhales calmly
    const warmthProgress = interpolate(f, [28, 138], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    // Calm rhythmic breathing ring radius
    const breathWave = 0.5 + 0.5 * Math.sin((f - 20) * 0.09);
    const breathR = 72 + breathWave * 48;
    const countNum = f < 56 ? '3' : f < 96 ? '2' : '1';
    const countOp = interpolate(f, [18, 28, 134, 146], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, ${
            warmthProgress > 0.5 ? '#fdf6e7' : '#eef3f8'
          } 0%, #f8efe0 64%, #e8d5b8 100%)`,
          overflow: 'hidden',
        }}
      >
        <DaylightSunbeams warmth={0.4 + warmthProgress * 0.6} opacity={0.32 + warmthProgress * 0.22} />
        <SunlitDustMotes frame={1131 + f} warm count={14} />

        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          {/* Bright Apartment Hallway Wall & Warm Oak Front Door (lifted cleanly above bottom subtitle!) */}
          <rect x="0" y="675" width="1920" height="405" fill="#e8d4b5" />
          <line x1="0" y1="675" x2="1920" y2="675" stroke="#cbb089" strokeWidth="3.5" />

          {/* Sunlit Hallway Corridor Window on Left */}
          <rect x="190" y="120" width="280" height="380" rx="14" fill="#fff7e2" stroke="#d5bc98" strokeWidth="7" />
          <line x1="330" y1="120" x2="330" y2="500" stroke="#d5bc98" strokeWidth="5" />
          <line x1="190" y1="310" x2="470" y2="310" stroke="#d5bc98" strokeWidth="5" />

          {/* Warm Wooden Home Front Door on Right */}
          <g transform="translate(1060, 88)">
            {/* Door outer casing */}
            <rect x="-20" y="-14" width="440" height="604" rx="12" fill="#c79e6c" />
            {/* Main oak door leaf */}
            <rect x="0" y="6" width="400" height="582" rx="6" fill="#dfb682" stroke="#b58852" strokeWidth="4" />
            {/* Decorative wood panels */}
            <rect x="44" y="50" width="312" height="206" rx="8" fill="#d6aa74" stroke="#bc9059" strokeWidth="3" />
            <rect x="44" y="308" width="312" height="226" rx="8" fill="#d6aa74" stroke="#bc9059" strokeWidth="3" />
            {/* Warm golden light peeking softly from the door seam! */}
            <rect
              x="-6"
              y="6"
              width="8"
              height="582"
              fill="#ffe49e"
              opacity={0.35 + warmthProgress * 0.55}
            />
            {/* Warm Brass Door Handle (aligned squarely with Dad's resting hand!) */}
            <circle cx="42" cy="378" r="28" fill="#f3c668" opacity={0.32 + breathWave * 0.34} />
            <rect x="34" y="366" width="54" height="16" rx="8" fill="#d99b38" stroke="#a66f1d" strokeWidth="2" />
            <circle cx="42" cy="374" r="11" fill="#e8b04c" stroke="#a66f1d" strokeWidth="2" />
          </g>

          {/* Cozy Doormat & Potted Olive Tree */}
          <ellipse cx="1220" cy="706" rx="165" ry="26" fill="#c99f6e" />
          <g transform="translate(1610, 582)">
            <rect x="-32" y="30" width="64" height="68" rx="8" fill="#d68c64" />
            <ellipse cx="-26" cy="-14" rx="30" ry="18" transform="rotate(-24 -26 -14)" fill="#7ca87d" />
            <ellipse cx="28" cy="-20" rx="30" ry="18" transform="rotate(24 28 -20)" fill="#6d996e" />
            <ellipse cx="0" cy="-46" rx="22" ry="34" fill="#89b58a" />
          </g>

          {/* Expanding Golden Calm Breathing Rings centered behind Dad */}
          <g transform="translate(918, 480)" opacity={0.32 + warmthProgress * 0.65}>
            <circle cx="0" cy="0" r={breathR} fill="none" stroke="#e29828" strokeWidth="4.5" opacity="0.62" />
            <circle cx="0" cy="0" r={breathR * 1.45} fill="none" stroke="#edb24c" strokeWidth="3" opacity="0.44" />
            <circle cx="0" cy="0" r={breathR * 1.9} fill="#ffe49e" opacity="0.22" />
          </g>

          {/* Dad standing right outside the door, hand resting directly ON the brass handle, eyes peacefully closed */}
          <DadCharacter
            x={924}
            y={594}
            scale={1.22}
            mood="breathing"
            frame={f}
            showBriefcase
          />

          {/* Gray Office Tension Cloud Floating Upward & Dissolving Outside the Door! */}
          {cloudOpacity > 0.01 && (
            <g opacity={cloudOpacity} transform={`translate(895, ${278 + cloudLift})`}>
              <ellipse cx="0" cy="0" rx="78" ry="28" fill="#8399b2" />
              <ellipse cx="-32" cy="-12" rx="36" ry="20" fill="#95abc2" />
              <ellipse cx="32" cy="-10" rx="34" ry="18" fill="#95abc2" />
            </g>
          )}

          {/* Subtle Golden 3-2-1 Pause Medallion on Door */}
          {countOp > 0.01 && (
            <g transform="translate(1260, 252)" opacity={countOp}>
              <circle cx="0" cy="0" r="56" fill="#fffaf0" stroke="#e29c36" strokeWidth="4" />
              <text
                x="0"
                y="21"
                textAnchor="middle"
                style={{
                  fontFamily: 'Georgia, serif',
                  fontWeight: 700,
                  fontSize: 64,
                  fill: '#c87314',
                }}
              >
                {countNum}
              </text>
            </g>
          )}
        </svg>

        {/* Soft bright white-cream rewind glint */}
        {rewindFlash > 0.01 && (
          <AbsoluteFill style={{ backgroundColor: '#fffbf2', opacity: rewindFlash }} />
        )}
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // PART 5B-1 (local 150..229, 42.70s accent!): Golden Doorway -> Dad Smiles at Mom!
  // =========================================================================
  if (frame < 230) {
    const f = frame - 150; // 0..79
    const enterSp = spring({ frame: f, fps, config: { damping: 16, stiffness: 120 } });
    const waveProg = interpolate(f, [14, 48], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, #fff8e6 0%, #fcf0d6 60%, #efd7ae 100%)',
          overflow: 'hidden',
        }}
      >
        <DaylightSunbeams warmth={1} opacity={0.56} />
        <SunlitDustMotes frame={1281 + f} warm count={18} />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          {/* Open Wooden Doorway Flooded with Warm Golden Afternoon Sun */}
          <rect x="130" y="130" width="240" height="580" rx="8" fill="#fff2cc" stroke="#cfa166" strokeWidth="6" />
          <polygon points="370,130 680,130 920,710 370,710" fill="#ffe9ad" opacity="0.34" />

          {/* Sunlit Kitchen Window */}
          <rect x="1280" y="120" width="440" height="340" rx="12" fill="#fff8e0" stroke="#dbb985" strokeWidth="8" />
          <line x1="1500" y1="120" x2="1500" y2="460" stroke="#dbb985" strokeWidth="6" />
          <line x1="1280" y1="290" x2="1720" y2="290" stroke="#dbb985" strokeWidth="6" />

          {/* Warm Pendant Lamp */}
          <line x1="1080" y1="0" x2="1080" y2="170" stroke="#997c56" strokeWidth="4" />
          <path d="M 1005 225 C 1005 170 1038 158 1080 158 C 1122 158 1155 170 1155 225 Z" fill="#f5ca74" stroke="#cc943c" strokeWidth="3" />
          <ellipse cx="1080" cy="226" rx="64" ry="12" fill="#fff9e2" />

          {/* Oak Floor */}
          <rect x="0" y="710" width="1920" height="370" fill="#f0dbb9" />
          <line x1="0" y1="710" x2="1920" y2="710" stroke="#d4b483" strokeWidth="3.5" />

          {/* Dining Table with Steaming Dinner */}
          <g transform="translate(1080, 646)">
            <rect x="-230" y="0" width="460" height="24" rx="8" fill="#cf9354" />
            <rect x="-200" y="24" width="20" height="170" fill="#ae763d" />
            <rect x="180" y="24" width="20" height="170" fill="#ae763d" />
            <ellipse cx="-80" cy="-6" rx="48" ry="12" fill="#fffdf8" stroke="#dcc6a2" strokeWidth="2" />
            <ellipse cx="-80" cy="-10" rx="34" ry="8" fill="#84b86e" />
            <ellipse cx="64" cy="-6" rx="52" ry="12" fill="#fffdf8" stroke="#dcc6a2" strokeWidth="2" />
            <ellipse cx="64" cy="-10" rx="36" ry="8" fill="#eb9452" />
            <rect x="-26" y="-34" width="52" height="34" rx="10" fill="#e67e54" />
          </g>

          {/* Dad steps in radiating warmth & smiling gently! */}
          <DadCharacter
            x={interpolate(enterSp, [0, 1], [540, 665])}
            y={652}
            scale={1.16}
            mood="warm"
            frame={f}
            showBriefcase
          />

          {/* Mom smiling brightly with glowing golden warmth */}
          <MomCharacter
            x={1320}
            y={660}
            scale={1.14}
            flipX
            mood="warm"
            frame={f}
            holdingBowl
          />

          {/* Golden Warmth Ripple Bridging Dad -> Mom */}
          <EmotionWaveBridge
            x1={795}
            y1={450}
            x2={1245}
            y2={455}
            progress={waveProg}
            variant="warmth"
            frame={f}
          />
        </svg>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // PART 5B-2 (local 230..309): Sunny Study Room -> Mom Smiles & Pats Child's Head!
  // =========================================================================
  if (frame < 310) {
    const f = frame - 230; // 0..79
    const waveProg = interpolate(f, [12, 46], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, #fff9ea 0%, #fbf0da 60%, #eed9b6 100%)',
          overflow: 'hidden',
        }}
      >
        <DaylightSunbeams warmth={1} opacity={0.52} />
        <SunlitDustMotes frame={1361 + f} warm count={16} />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          {/* Corkboard & Golden Window */}
          <rect x="240" y="130" width="320" height="220" rx="12" fill="#e8c896" stroke="#bf9459" strokeWidth="6" />
          <rect x="274" y="160" width="96" height="118" rx="4" fill="#fffdf8" transform="rotate(-4 320 218)" />
          <circle cx="322" cy="212" r="24" fill="#f7c85c" />
          <rect x="404" y="172" width="120" height="106" rx="4" fill="#fffdf8" transform="rotate(3 464 225)" />
          <path d="M 430 242 L 456 202 L 484 242 Z" fill="#7eb888" />

          <rect x="1140" y="110" width="520" height="390" rx="14" fill="#fff8e0" stroke="#d9ba8c" strokeWidth="8" />
          <line x1="1400" y1="110" x2="1400" y2="500" stroke="#d9ba8c" strokeWidth="6" />

          <rect x="0" y="720" width="1920" height="360" fill="#efdcb9" />
          <line x1="0" y1="720" x2="1920" y2="720" stroke="#d4b587" strokeWidth="3.5" />

          {/* Mom smiling gently and reaching warmly toward Child */}
          <MomCharacter x={795} y={664} scale={1.14} mood="warm" frame={f} />

          {/* Child beaming happily at desk */}
          <rect x="1115" y="646" width="110" height="18" rx="6" fill="#cc975c" />
          <rect x="1126" y="664" width="14" height="145" fill="#ad7b44" />
          <rect x="1202" y="664" width="14" height="145" fill="#ad7b44" />
          <ChildCharacter x={1185} y={626} scale={1.16} mood="happy" frame={f} seated />

          {/* Study Desk with Warm Glass of Milk */}
          <g transform="translate(1390, 622)">
            <rect x="-150" y="0" width="380" height="22" rx="6" fill="#d9a568" />
            <rect x="-130" y="22" width="18" height="175" fill="#b8844c" />
            <rect x="192" y="22" width="18" height="175" fill="#b8844c" />
            <polygon points="-98,0 -8,0 4,-20 -82,-20" fill="#ffffff" stroke="#d5c6ae" strokeWidth="2" />
            {/* Warm glass of milk */}
            <rect x="40" y="-44" width="34" height="44" rx="6" fill="#fffdf8" stroke="#d8b989" strokeWidth="2.5" />
            <rect x="44" y="-28" width="26" height="24" rx="3" fill="#fff3d6" />
            {/* Yellow lamp */}
            <rect x="130" y="-12" width="56" height="12" rx="5" fill="#e8b24a" />
            <path d="M 158 -12 L 166 -92 L 128 -114" fill="none" stroke="#c89434" strokeWidth="7" strokeLinecap="round" />
            <path d="M 102 -106 L 146 -132 L 154 -94 Z" fill="#f7ca5e" />
          </g>

          {/* Warm Golden Wave Mom -> Child */}
          <EmotionWaveBridge
            x1={880}
            y1={465}
            x2={1145}
            y2={495}
            progress={waveProg}
            variant="warmth"
            frame={f}
          />
        </svg>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // PART 5B-3 (local 310..395): Sunlit Floor -> Child Kneels & Hugs Purring Orange Cat!
  // =========================================================================
  const f = frame - 310; // 0..85
  const waveProg = interpolate(f, [10, 44], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const zoom = interpolate(f, [0, 85], [1.0, 1.06], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #fff9ea 0%, #f9ebd0 62%, #ebd1a4 100%)',
        overflow: 'hidden',
      }}
    >
      <DaylightSunbeams warmth={1} opacity={0.58} />
      <SunlitDustMotes frame={1441 + f} warm count={20} />
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ transform: `scale(${zoom})`, transformOrigin: '56% 64%' }}
      >
        {/* Warm Wainscoting Wall & Sun-Drenched Oak Floor */}
        <rect x="0" y="540" width="1920" height="170" fill="#f7e9cf" />
        <line x1="0" y1="540" x2="1920" y2="540" stroke="#dfc49a" strokeWidth="4" />
        <rect x="0" y="710" width="1920" height="370" fill="#edd3a7" />
        <line x1="0" y1="710" x2="1920" y2="710" stroke="#cfa974" strokeWidth="4" />
        <polygon points="620,710 1520,710 1740,980 460,980" fill="#fff7dd" opacity="0.65" />

        {/* Cozy Cat Rug & Plant */}
        <ellipse cx="1170" cy="804" rx="165" ry="34" fill="#e5c391" stroke="#cba269" strokeWidth="3" />
        <g transform="translate(1540, 628)">
          <rect x="-32" y="24" width="64" height="62" rx="8" fill="#dd8d64" />
          <ellipse cx="-26" cy="-12" rx="30" ry="18" transform="rotate(-24 -26 -12)" fill="#7ca87d" />
          <ellipse cx="26" cy="-18" rx="32" ry="18" transform="rotate(24 26 -18)" fill="#6d996e" />
          <ellipse cx="0" cy="-42" rx="22" ry="34" fill="#89b58a" />
        </g>

        {/* Happy Child genuinely kneeling/crouching warmly right beside the Orange Cat! */}
        <ChildCharacter x={885} y={718} scale={1.26} mood="happy" frame={f} crouching />

        {/* Plump Orange Cat purring blissfully right beside Child's gentle hand! */}
        <OrangeCat x={1158} y={744} scale={1.58} mood="purring" frame={f} />

        {/* Warm Golden Ripple Child -> Cat (lands softly clear of cat's ears) */}
        <EmotionWaveBridge
          x1={985}
          y1={722}
          x2={1068}
          y2={694}
          progress={waveProg}
          variant="warmth"
          frame={f}
        />
      </svg>
    </AbsoluteFill>
  );
};
