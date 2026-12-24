import React from 'react';

/**
 * Episode 08 Bright Daylight Editorial Cinema — First-Person POV World & Cast Primitives
 * Built specifically for 《旁观者效应 (BYSTANDER EFFECT)》 First-Person POV immersion:
 *  - Sunlit sycamore boulevard with dynamic warm-gold <-> cool-slate emotional daylight
 *  - Expressive front-facing passersby (including the iconic Sunflower Yellow Jacket hero!)
 *    with animated eye-gaze direction (avoiding eyes left/right vs direct eye contact with YOU!)
 *  - First-person foreground hands (carrying folder+tangerines, pointing directly at Yellow Jacket,
 *    reaching out to receive help, sharing warm tangerines at golden hour)
 *  - ZERO SVG feTurbulence filters (fast GPU-friendly rendering, zero glow box artifacts!)
 */

export type PasserbyVariant =
  | 'sage_woman'
  | 'yellow_jacket'
  | 'slate_coat'
  | 'mist_hoodie'
  | 'stone_trench'
  | 'navy_cardigan'
  | 'denim_shirt';

export type PasserbyMood = 'neutral' | 'hesitant' | 'concerned' | 'focused' | 'warm_smile';
export type PasserbyPose = 'standing' | 'kneeling_reach' | 'stepping_forward' | 'holding_items' | 'waving';

/** Soft slanted daylight sunbeams — smoothly shifts from warm golden honey to cool overcast slate */
export const BoulevardSunbeams: React.FC<{
  warmth?: number; // 0 = cool crisp slate daylight, 1 = warm honey sunlight
  opacity?: number;
}> = ({ warmth = 1, opacity = 0.44 }) => {
  const isWarm = warmth >= 0.5;
  const beamColor = isWarm ? '#ffe6ad' : '#dce8f6';
  const id = `ep08-beam-${isWarm ? 'w' : 'c'}`;
  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={beamColor} stopOpacity={opacity} />
          <stop offset="62%" stopColor={beamColor} stopOpacity={opacity * 0.28} />
          <stop offset="100%" stopColor={beamColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points="140,0 560,0 1160,1080 540,1080" fill={`url(#${id})`} />
      <polygon points="880,0 1240,0 1760,1080 1320,1080" fill={`url(#${id})`} opacity="0.72" />
    </svg>
  );
};

/** Gentle sunlit floating dust motes (editorial film warmth, never noisy) */
export const BoulevardMotes: React.FC<{
  frame: number;
  warm?: boolean;
  count?: number;
}> = ({ frame, warm = true, count = 16 }) => {
  const color = warm ? '#f0b342' : '#89a7c8';
  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      {Array.from({ length: count }).map((_, i) => {
        const bx = ((i * 251 + 110) % 1760) + 80;
        const by = ((i * 179 + 90) % 860) + 80;
        const dx = Math.sin(frame * 0.024 + i * 1.3) * 18;
        const dy = Math.cos(frame * 0.019 + i * 1.8) * 14 - ((frame * 0.16 + i * 11) % 36);
        const r = 2.6 + (i % 4) * 1.1;
        const op = 0.2 + 0.26 * (0.5 + 0.5 * Math.sin(frame * 0.055 + i * 2.1));
        return <circle key={i} cx={bx + dx} cy={by + dy} r={r} fill={color} opacity={op} />;
      })}
    </svg>
  );
};

/**
 * Custom Episode 08 Signature Emblem: Bystander Spotlight Crest
 * 6 ring nodes around a central person — 5 muted slate nodes + 1 luminous sunflower-gold node
 * casting a clear golden focus ray straight to the center!
 */
export const BystanderSpotlightCrest: React.FC<{
  size?: number;
  activePulse?: number;
}> = ({ size = 140, activePulse = 0 }) => {
  const nodes = [0, 1, 2, 3, 4, 5].map((i) => {
    const ang = (-90 + i * 60) * (Math.PI / 180);
    return {
      x: 100 + Math.cos(ang) * 64,
      y: 100 + Math.sin(ang) * 64,
      isHero: i === 1, // Upper-right sunflower-gold hero node!
    };
  });
  const hero = nodes[1];
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: 'block' }}>
      <defs>
        <radialGradient id="ep08-crest-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f5b83c" stopOpacity="0.42" />
          <stop offset="65%" stopColor="#f5b83c" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#f5b83c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="88" fill="url(#ep08-crest-glow)" />
      {/* Outer hairline architectural ring */}
      <circle
        cx="100"
        cy="100"
        r="64"
        fill="none"
        stroke="#c59c63"
        strokeWidth="1.8"
        strokeDasharray="6 6"
        opacity="0.58"
      />
      {/* Faint cool dashed lines from 5 passive bystanders */}
      {nodes
        .filter((n) => !n.isHero)
        .map((n, idx) => (
          <line
            key={idx}
            x1={n.x}
            y1={n.y}
            x2="100"
            y2="100"
            stroke="#8ea3b8"
            strokeWidth="1.6"
            strokeDasharray="4 5"
            opacity="0.45"
          />
        ))}
      {/* Single radiant golden focus beam from Hero Yellow Node to Center! */}
      <line
        x1={hero.x}
        y1={hero.y}
        x2="100"
        y2="100"
        stroke="#e08a18"
        strokeWidth={4.8 + activePulse * 1.4}
        strokeLinecap="round"
      />
      {/* 5 Passive Bystander Dots */}
      {nodes
        .filter((n) => !n.isHero)
        .map((n, idx) => (
          <g key={idx}>
            <circle cx={n.x} cy={n.y} r="10.5" fill="#dce5ef" stroke="#7d93aa" strokeWidth="2.2" />
            <circle cx={n.x} cy={n.y} r="3.6" fill="#7d93aa" />
          </g>
        ))}
      {/* Hero Illuminated Sunflower-Gold Node */}
      <circle
        cx={hero.x}
        cy={hero.y}
        r={18 + activePulse * 3}
        fill="#f9cc58"
        opacity="0.34"
      />
      <circle cx={hero.x} cy={hero.y} r="13.5" fill="#f3b229" stroke="#fff8e3" strokeWidth="2.8" />
      <circle cx={hero.x} cy={hero.y} r="4.8" fill="#fffdf5" />
      {/* Center Protagonist ("YOU") */}
      <circle cx="100" cy="100" r="19" fill="#fff9ea" stroke="#d88620" strokeWidth="3.2" />
      <circle cx="100" cy="100" r="7.5" fill="#d88620" />
    </svg>
  );
};

/**
 * Bright Sunlit Sycamore Boulevard Environment (First-Person Perspective!)
 * Supports vertical camera pitch (`horizonY`: e.g. 480 standing eye-level, 340 low ground-level looking UP,
 * 820 pitched sharply down looking at cobblestones during trip!)
 */
export const SunlitBoulevardBackdrop: React.FC<{
  horizonY?: number;
  warmth?: number; // 0 = cool bright overcast slate, 1 = sunlit morning gold, 1.3 = golden hour
  camShiftX?: number;
}> = ({ horizonY = 420, warmth = 1, camShiftX = 0 }) => {
  const skyTop = warmth < 0.45 ? '#d4e2f0' : warmth > 1.1 ? '#fce0a8' : '#d6eaf8';
  const skyBot = warmth < 0.45 ? '#eef3f8' : warmth > 1.1 ? '#fff4da' : '#fdf7e8';
  const groundTop = warmth < 0.45 ? '#e4eaf0' : warmth > 1.1 ? '#f5e1ba' : '#f4ead7';
  const groundBot = warmth < 0.45 ? '#cfd9e3' : warmth > 1.1 ? '#e5c68e' : '#e6d5b8';
  const buildingFill = warmth < 0.45 ? '#e7edf3' : warmth > 1.1 ? '#faecd4' : '#f8efe0';
  const buildingTrim = warmth < 0.45 ? '#c6d2df' : '#dfcaa5';
  const leafMain = warmth < 0.45 ? '#8ca89f' : warmth > 1.1 ? '#88a85e' : '#7db073';
  const leafLight = warmth < 0.45 ? '#acc2ba' : warmth > 1.1 ? '#b7c976' : '#a7cf8f';
  const stoneLine = warmth < 0.45 ? '#b4c2d0' : '#d2bc98';

  const vpX = 960 + camShiftX;

  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <defs>
        <linearGradient id={`ep08-sky-${Math.round(warmth * 10)}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="100%" stopColor={skyBot} />
        </linearGradient>
        <linearGradient id={`ep08-gnd-${Math.round(warmth * 10)}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={groundTop} />
          <stop offset="100%" stopColor={groundBot} />
        </linearGradient>
      </defs>

      {/* Bright Sky */}
      <rect x="0" y="0" width="1920" height={Math.max(0, horizonY + 8)} fill={`url(#ep08-sky-${Math.round(warmth * 10)})`} />

      {/* Warm Morning Sun Halo in upper left sky */}
      {warmth >= 0.45 && (
        <g opacity={warmth > 1.1 ? 0.85 : 0.62}>
          <circle cx={340 + camShiftX * 0.2} cy={Math.max(80, horizonY - 250)} r="150" fill="#ffe7ad" opacity="0.34" />
          <circle cx={340 + camShiftX * 0.2} cy={Math.max(80, horizonY - 250)} r="66" fill="#fff7dc" opacity="0.78" />
        </g>
      )}

      {/* Soft Distant City / Café Facades along Boulevard Edges */}
      <g transform={`translate(${camShiftX * 0.35}, ${horizonY - 420})`}>
        {/* Left sunlit cream facade */}
        <polygon points="-80,70 430,220 430,422 -80,422" fill={buildingFill} stroke={buildingTrim} strokeWidth="3" />
        {/* Café awning left */}
        <polygon points="80,295 360,322 360,350 80,336" fill={warmth < 0.45 ? '#96acc0' : '#d98c54'} opacity="0.82" />
        {/* Left arched windows */}
        {[120, 235].map((wx, i) => (
          <rect
            key={i}
            x={wx}
            y={180 + i * 24}
            width="62"
            height="86"
            rx="30"
            fill={warmth < 0.45 ? '#cfe0ee' : '#fff6df'}
            stroke={buildingTrim}
            strokeWidth="3"
          />
        ))}

        {/* Right sunlit cream facade */}
        <polygon points="2000,70 1490,220 1490,422 2000,422" fill={buildingFill} stroke={buildingTrim} strokeWidth="3" />
        {/* Right café awning */}
        <polygon points="1560,322 1840,295 1840,336 1560,350" fill={warmth < 0.45 ? '#8ca1b6' : '#c9934c'} opacity="0.8" />
        {[1615, 1730].map((wx, i) => (
          <rect
            key={i}
            x={wx}
            y={204 - i * 24}
            width="62"
            height="86"
            rx="30"
            fill={warmth < 0.45 ? '#cfe0ee' : '#fff6df'}
            stroke={buildingTrim}
            strokeWidth="3"
          />
        ))}

        {/* Sycamore Trees Framing the Street */}
        <g>
          {/* Left tree trunk & dappled foliage */}
          <path d="M 465 422 L 478 240 L 502 240 L 514 422 Z" fill="#9c7e62" />
          <circle cx="445" cy="185" r="105" fill={leafMain} />
          <circle cx="535" cy="195" r="92" fill={leafLight} />
          <circle cx="486" cy="128" r="88" fill={leafMain} opacity="0.92" />
          {/* Right tree trunk & foliage */}
          <path d="M 1406 422 L 1418 240 L 1442 240 L 1454 422 Z" fill="#9c7e62" />
          <circle cx="1395" cy="192" r="94" fill={leafLight} />
          <circle cx="1478" cy="182" r="106" fill={leafMain} />
          <circle cx="1434" cy="124" r="84" fill={leafMain} opacity="0.92" />
        </g>

        {/* Distant Boulevard Bench & Lampposts */}
        <line x1="650" y1="290" x2="650" y2="422" stroke="#6c757d" strokeWidth="6" />
        <circle cx="650" cy="285" r="12" fill="#fff8e0" stroke="#7d868e" strokeWidth="2.5" />
        <line x1="1270" y1="290" x2="1270" y2="422" stroke="#6c757d" strokeWidth="6" />
        <circle cx="1270" cy="285" r="12" fill="#fff8e0" stroke="#7d868e" strokeWidth="2.5" />
      </g>

      {/* Sunlit Cobblestone Boulevard Ground Plane */}
      <rect x="0" y={horizonY} width="1920" height={Math.max(0, 1080 - horizonY)} fill={`url(#ep08-gnd-${Math.round(warmth * 10)})`} />
      <line x1="0" y1={horizonY} x2="1920" y2={horizonY} stroke={stoneLine} strokeWidth="3" opacity="0.7" />

      {/* Perspective Paving Rays converging cleanly to horizon vanishing point */}
      {[-920, -520, -240, 0, 240, 520, 920].map((dx, i) => (
        <line
          key={i}
          x1={vpX + dx * 0.22}
          y1={horizonY}
          x2={vpX + dx * 1.48}
          y2={1080}
          stroke={stoneLine}
          strokeWidth={i === 3 ? 2 : 2.5}
          opacity={0.44}
        />
      ))}
      {/* Horizontal perspective stone seams (exponential perspective spacing!) */}
      {[0.06, 0.14, 0.25, 0.40, 0.59, 0.82].map((t, i) => {
        const y = horizonY + (1080 - horizonY) * t;
        return (
          <line
            key={i}
            x1="0"
            y1={y}
            x2="1920"
            y2={y}
            stroke={stoneLine}
            strokeWidth={1.6 + t * 2}
            opacity={0.34 + t * 0.22}
          />
        );
      })}

      {/* Soft Dappled Sunlight Patches on Cobblestones */}
      {warmth >= 0.5 && (
        <g opacity={warmth > 1.1 ? 0.34 : 0.24}>
          <ellipse cx={640 + camShiftX * 0.5} cy={horizonY + (1080 - horizonY) * 0.48} rx="220" ry="44" fill="#ffdf94" />
          <ellipse cx={1260 + camShiftX * 0.5} cy={horizonY + (1080 - horizonY) * 0.62} rx="260" ry="52" fill="#ffe4a4" />
          <ellipse cx={960 + camShiftX * 0.5} cy={horizonY + (1080 - horizonY) * 0.78} rx="310" ry="58" fill="#ffdf94" />
        </g>
      )}
    </svg>
  );
};

/**
 * Scattered Papers & Bright Glossy Tangerines across the Sunlit Cobblestones!
 */
export const ScatteredItemsOnGround: React.FC<{
  progress?: number; // 0 = near bottom edge, 1 = scattered outward
  yOffset?: number;
}> = ({ progress = 1, yOffset = 0 }) => {
  const papers = [
    { x0: 820, y0: 980, x1: 560, y1: 790, r: -18 },
    { x0: 940, y0: 960, x1: 880, y1: 830, r: 11 },
    { x0: 1050, y0: 990, x1: 1240, y1: 805, r: 24 },
    { x0: 900, y0: 1010, x1: 720, y1: 885, r: -8 },
    { x0: 1020, y0: 1000, x1: 1120, y1: 895, r: 16 },
  ];
  const tangerines = [
    { x0: 850, y0: 990, x1: 660, y1: 842, r: 24 },
    { x0: 980, y0: 970, x1: 1045, y1: 850, r: 26 },
    { x0: 1080, y0: 1010, x1: 1320, y1: 865, r: 22 },
    { x0: 910, y0: 1020, x1: 835, y1: 918, r: 28 },
  ];

  return (
    <g transform={`translate(0, ${yOffset})`}>
      {/* Kraft file folder lying open */}
      <g
        transform={`translate(${960 + (620 - 960) * progress}, ${980 + (860 - 980) * progress}) rotate(${-14 * progress})`}
      >
        <ellipse cx="0" cy="24" rx="82" ry="18" fill="rgba(82,66,46,0.16)" />
        <polygon points="-76,-16 68,-26 84,18 -64,28" fill="#d9b27c" stroke="#9e7644" strokeWidth="2.5" />
        <polygon points="-66,-10 58,-18 68,10 -54,18" fill="#fffdf7" stroke="#c8b89a" strokeWidth="1.8" />
      </g>

      {/* Scattered crisp A4 pages */}
      {papers.map((p, idx) => {
        const px = p.x0 + (p.x1 - p.x0) * progress;
        const py = p.y0 + (p.y1 - p.y0) * progress;
        return (
          <g key={idx} transform={`translate(${px}, ${py}) rotate(${p.r * progress})`}>
            <polygon points="-58,-22 52,-28 66,22 -48,28" fill="rgba(72,58,42,0.12)" transform="translate(4, 7)" />
            <polygon points="-58,-22 52,-28 66,22 -48,28" fill="#fffef9" stroke="#cfc2ab" strokeWidth="2" />
            <line x1="-38" y1="-10" x2="34" y2="-14" stroke="#b9c3ce" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="-35" y1="2" x2="40" y2="-2" stroke="#d0d7de" strokeWidth="3" strokeLinecap="round" />
            <line x1="-32" y1="14" x2="18" y2="11" stroke="#d0d7de" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      })}

      {/* Glossy bright orange tangerines with fresh green leaf! */}
      {tangerines.map((t, idx) => {
        const tx = t.x0 + (t.x1 - t.x0) * progress;
        const ty = t.y0 + (t.y1 - t.y0) * progress;
        return (
          <g key={idx} transform={`translate(${tx}, ${ty})`}>
            <ellipse cx="4" cy={t.r * 0.72} rx={t.r * 0.95} ry={t.r * 0.34} fill="rgba(76,56,34,0.20)" />
            <circle cx="0" cy="0" r={t.r} fill="#f28524" stroke="#c85c0e" strokeWidth="2.4" />
            <ellipse cx={-t.r * 0.3} cy={-t.r * 0.32} rx={t.r * 0.32} ry={t.r * 0.2} fill="#ffbe68" opacity="0.72" />
            {/* Tiny fresh leaf */}
            <path
              d={`M 0 ${-t.r + 2} Q 12 ${-t.r - 12} 18 ${-t.r - 2} Q 8 ${-t.r + 3} 0 ${-t.r + 2} Z`}
              fill="#5fa352"
              stroke="#3d7334"
              strokeWidth="1.5"
            />
          </g>
        );
      })}
    </g>
  );
};

/**
 * FIRST-PERSON POV: YOUR OWN Hands Carrying Manila Folder & Bright Tangerines (Bottom Foreground!)
 */
export const PovHandsCarrying: React.FC<{
  bobY?: number;
  dropSpread?: number; // 0 = holding neatly, 1 = flying open during stumble!
}> = ({ bobY = 0, dropSpread = 0 }) => {
  const leftShiftX = -dropSpread * 210;
  const rightShiftX = dropSpread * 210;
  const dropY = dropSpread * 160;
  const folderDropY = dropSpread * 240;

  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      {/* Carried Kraft Folder & Tangerine Bag in center-bottom POV */}
      <g transform={`translate(960, ${885 + bobY + folderDropY}) rotate(${dropSpread * -14})`} opacity={Math.max(0, 1 - dropSpread * 1.1)}>
        <rect x="-200" y="-92" width="400" height="220" rx="14" fill="#d9b27c" stroke="#9d7340" strokeWidth="4" />
        {/* Crisp white documents poking out top of folder */}
        <rect x="-175" y="-122" width="350" height="80" rx="6" fill="#fffdf8" stroke="#d5c6ad" strokeWidth="2.5" />
        <line x1="-130" y1="-98" x2="110" y2="-98" stroke="#bac4ce" strokeWidth="6" strokeLinecap="round" />
        <line x1="-130" y1="-78" x2="70" y2="-78" stroke="#d2d9e0" strokeWidth="5" strokeLinecap="round" />
        {/* Bright fresh tangerines nestled in arm */}
        <circle cx="-68" cy="-106" r="38" fill="#f38624" stroke="#c85d0f" strokeWidth="3" />
        <ellipse cx="-80" cy="-120" rx="12" ry="7" fill="#ffc470" opacity="0.72" />
        <circle cx="18" cy="-114" r="42" fill="#f58f29" stroke="#c85d0f" strokeWidth="3" />
        <ellipse cx="4" cy="-129" rx="14" ry="8" fill="#ffc470" opacity="0.72" />
        <path d="M 18 -154 Q 36 -172 44 -156 Q 30 -148 18 -154 Z" fill="#5da250" />
        <circle cx="96" cy="-102" r="35" fill="#ee7f1e" stroke="#c85d0f" strokeWidth="3" />
      </g>

      {/* YOUR Left Forearm & Hand (Cream Knit Cardigan Sleeve) */}
      <g transform={`translate(${660 + leftShiftX}, ${965 + bobY + dropY}) rotate(${-18 - dropSpread * 18})`}>
        <path
          d="M -220 190 L -60 -12 C -32 -44 12 -46 38 -20 L 92 22 C 110 38 104 66 82 78 L 20 82 L -96 225 Z"
          fill="#f4e6cf"
          stroke="#b89d79"
          strokeWidth="4"
        />
        {/* Sculpted warm skin palm & fingers gripping folder */}
        <path
          d="M 18 -18 C 46 -46 92 -38 112 -14 C 128 6 122 36 102 52 C 80 68 42 64 20 42 Z"
          fill="#f7d3b4"
          stroke="#c6916a"
          strokeWidth="3.5"
        />
      </g>

      {/* YOUR Right Forearm & Hand (Cream Knit Cardigan Sleeve) */}
      <g transform={`translate(${1260 + rightShiftX}, ${965 + bobY + dropY}) scale(-1, 1) rotate(${-18 - dropSpread * 18})`}>
        <path
          d="M -220 190 L -60 -12 C -32 -44 12 -46 38 -20 L 92 22 C 110 38 104 66 82 78 L 20 82 L -96 225 Z"
          fill="#f4e6cf"
          stroke="#b89d79"
          strokeWidth="4"
        />
        <path
          d="M 18 -18 C 46 -46 92 -38 112 -14 C 128 6 122 36 102 52 C 80 68 42 64 20 42 Z"
          fill="#f7d3b4"
          stroke="#c6916a"
          strokeWidth="3.5"
        />
      </g>
    </svg>
  );
};

/**
 * FIRST-PERSON POV: YOUR OWN Right Forearm & Index Finger Pointing Directly at Yellow Jacket Guy!
 * Refined sculpted anatomy with natural curled middle/ring/pinky fingers & sunlit highlight.
 */
export const PovPointingHand: React.FC<{
  progress?: number; // 0 = offscreen bottom-right, 1 = clearly extended pointing toward center-right!
  tipX?: number;
  tipY?: number;
}> = ({ progress = 1, tipX = 1085, tipY = 640 }) => {
  if (progress <= 0.01) return null;
  const offX = (1 - progress) * 280;
  const offY = (1 - progress) * 320;
  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <g transform={`translate(${tipX + offX}, ${tipY + offY})`}>
        {/* Soft foreground drop shadow */}
        <path
          d="M 46 34 L 310 270 L 420 440 L 180 460 L 24 140 Z"
          fill="rgba(60, 44, 28, 0.14)"
          transform="translate(14, 18)"
        />
        {/* Cream knit sweater cuff & forearm */}
        <path
          d="M 188 152 L 455 385 L 330 485 L 106 244 Z"
          fill="#f5e7d0"
          stroke="#b39672"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {/* Knit cuff ribbing lines */}
        <line x1="162" y1="186" x2="216" y2="138" stroke="#c8ad89" strokeWidth="4" strokeLinecap="round" />
        <line x1="180" y1="204" x2="234" y2="156" stroke="#c8ad89" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        {/* Back of hand & palm */}
        <path
          d="M 114 242 C 74 205 64 156 88 126 C 110 98 158 100 194 136 L 210 156 Z"
          fill="#f6cfa9"
          stroke="#c28c62"
          strokeWidth="4"
        />
        {/* Sculpted curled middle, ring & pinky finger folds */}
        <path
          d="M 88 148 C 66 154 64 180 82 190 C 96 198 114 190 118 176"
          fill="#f2c49b"
          stroke="#c28c62"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M 98 174 C 78 182 78 206 96 214 C 110 220 126 212 130 198"
          fill="#efbe94"
          stroke="#c28c62"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Thumb resting naturally above index base */}
        <path
          d="M 104 114 C 102 74 130 58 158 76 C 178 88 180 116 168 134"
          fill="#f8d4b2"
          stroke="#c28c62"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        {/* Clearly extended Index Finger pointing directly at the Yellow Jacket Guy (tip at 0, 0!) */}
        <path
          d="M 96 130 L -6 26 C -18 14 -12 -6 4 -8 C 18 -10 30 -2 42 10 L 146 106 Z"
          fill="#f9d8b8"
          stroke="#c28c62"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Subtle knuckle crease & fingernail highlight */}
        <path d="M 46 56 Q 58 46 68 50" fill="none" stroke="#cf9a72" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="6" cy="8" rx="10" ry="6.5" transform="rotate(-40 6 8)" fill="#fff2e4" opacity="0.78" />
      </g>
    </svg>
  );
};

/**
 * FIRST-PERSON POV: A Warm Caring Hand Extending Forward From the Helper's Own Right Shoulder
 * Toward the Bottom-Center Lens — Smoothly Connected & 100% CLEAR OF THE HELPER'S SMILING FACE!
 */
export const PovIncomingHelpHand: React.FC<{
  progress?: number; // 0 = starting near shoulder, 1 = warmly extended right in front of YOUR eyes!
  sleeveColor?: string;
  sleeveStroke?: string;
}> = ({ progress = 1, sleeveColor = '#f4b938', sleeveStroke = '#b87d14' }) => {
  if (progress <= 0.01) return null;
  const sc = 0.64 + progress * 0.40;
  // Smoothly anchored near helper's lower-right torso/shoulder, reaching forward-down toward center lens!
  const hx = 1018 - progress * 46;
  const hy = 724 + progress * 62;
  return (
    <g transform={`translate(${hx}, ${hy}) scale(${sc})`} opacity={Math.min(1, progress * 1.45)}>
      {/* Soft warm sunlight glow beneath open palm */}
      <circle cx="-18" cy="18" r="132" fill="#ffe190" opacity={0.30 * progress} />
      {/* Natural curved forearm sleeve emerging cleanly from helper's own right shoulder/side (zero detached cut!) */}
      <path
        d="M 40 -36 C 72 -58 98 -82 88 -108 C 76 -124 44 -106 24 -76 L 54 34 C 88 18 112 -22 104 -68 C 98 -96 86 -110 82 -106"
        fill={sleeveColor}
        stroke={sleeveStroke}
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* Warm wrist */}
      <path
        d="M 32 -32 L 72 24 L 44 42 L 10 -18 Z"
        fill="#f2c49c"
        stroke="#c0885c"
        strokeWidth="3.2"
      />
      {/* Open palm-up reassuring hand reaching straight toward viewer */}
      <path
        d="M 40 -28 C 10 -52 -46 -50 -74 -20 C -98 8 -96 52 -64 76 C -32 98 22 92 52 56 C 72 32 66 -10 40 -28 Z"
        fill="#f8d4b0"
        stroke="#c0885c"
        strokeWidth="4"
      />
      {/* Gentle welcoming fingers curved forward-left toward YOU */}
      <rect x="-120" y="-32" width="58" height="22" rx="11" transform="rotate(-14 -90 -21)" fill="#f9d9b9" stroke="#c0885c" strokeWidth="3.2" />
      <rect x="-134" y="-6" width="66" height="23" rx="11.5" transform="rotate(-5 -100 6)" fill="#f9d9b9" stroke="#c0885c" strokeWidth="3.2" />
      <rect x="-128" y="22" width="64" height="23" rx="11.5" transform="rotate(6 -96 34)" fill="#f9d9b9" stroke="#c0885c" strokeWidth="3.2" />
      <rect x="-110" y="48" width="54" height="21" rx="10.5" transform="rotate(16 -82 58)" fill="#f9d9b9" stroke="#c0885c" strokeWidth="3.2" />
      {/* Warm open thumb resting along upper rim */}
      <path
        d="M -22 -42 C -50 -74 -88 -68 -90 -42 C -92 -26 -74 -16 -54 -20"
        fill="#f9d8b7"
        stroke="#c0885c"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      {/* Soft palm crease warmth lines */}
      <path d="M -34 -10 Q -44 18 -26 42" fill="none" stroke="#cf9970" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M -14 -6 Q -22 18 -8 38" fill="none" stroke="#cf9970" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );
};

/**
 * Expressive Editorial Front-Facing Passerby Character (Anatomical Proportions + Animated Eye Gaze!)
 * Origin (0, 0) = feet center on ground! Head sits around y = -370, shoulders around y = -295.
 */
export const BystanderFigure: React.FC<{
  x: number;
  y: number;
  scale?: number;
  variant: PasserbyVariant;
  mood?: PasserbyMood;
  pose?: PasserbyPose;
  eyeLook?: number; // -1 = glancing hard left, 0 = direct eye contact with YOU, +1 = glancing hard right
  headTilt?: number;
  frame?: number;
  highlightGold?: number; // 0..1 golden spotlight aura on the Yellow Jacket hero!
}> = ({
  x,
  y,
  scale = 1,
  variant,
  mood = 'neutral',
  pose = 'standing',
  eyeLook = 0,
  headTilt = 0,
  frame = 0,
  highlightGold = 0,
}) => {
  const paletteMap: Record<
    PasserbyVariant,
    {
      coat: string;
      coatStroke: string;
      shirt: string;
      pants: string;
      hair: string;
      longHair?: boolean;
      glasses?: boolean;
      scarf?: string;
    }
  > = {
    sage_woman: {
      coat: '#6c9d83',
      coatStroke: '#466f59',
      shirt: '#fff9ed',
      pants: '#58626e',
      hair: '#3a2b24',
      longHair: true,
    },
    yellow_jacket: {
      // ICONIC SUNFLOWER YELLOW JACKET HERO — unmistakable visual anchor!
      coat: '#f4b830',
      coatStroke: '#b97b10',
      shirt: '#fffdf7',
      pants: '#3a495c',
      hair: '#2b2420',
    },
    slate_coat: {
      coat: '#768ca4',
      coatStroke: '#4e6278',
      shirt: '#eef3f8',
      pants: '#44505e',
      hair: '#322b28',
      glasses: true,
    },
    mist_hoodie: {
      coat: '#8ca2b4',
      coatStroke: '#5d7386',
      shirt: '#e8eff5',
      pants: '#4b5563',
      hair: '#43352c',
      longHair: true,
    },
    stone_trench: {
      coat: '#95a1ad',
      coatStroke: '#626f7c',
      shirt: '#f4f6f8',
      pants: '#464e58',
      hair: '#2a2829',
    },
    navy_cardigan: {
      coat: '#5c728c',
      coatStroke: '#3c4e64',
      shirt: '#eef2f6',
      pants: '#3b4554',
      hair: '#3b2d26',
      longHair: true,
    },
    denim_shirt: {
      coat: '#7f99b3',
      coatStroke: '#536c86',
      shirt: '#f5f8fb',
      pants: '#4c5766',
      hair: '#2d2622',
    },
  };

  const p = paletteMap[variant];
  const breathe = Math.sin(frame * 0.08 + x * 0.01) * 2.2;
  const isKneeling = pose === 'kneeling_reach';
  const isStepping = pose === 'stepping_forward';
  const isWaving = pose === 'waving';
  const isHolding = pose === 'holding_items';

  // Eye pupil offset for unmistakable sideways hesitation vs direct eye contact!
  const pupilDx = eyeLook * 6.5;
  const browLift = mood === 'concerned' ? -3.5 : mood === 'focused' ? -2 : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Soft Ground Cast Shadow */}
      <ellipse
        cx="0"
        cy="4"
        rx={isKneeling ? 88 : 66}
        ry="15"
        fill={highlightGold > 0.3 ? 'rgba(208, 134, 24, 0.24)' : 'rgba(54, 66, 82, 0.16)'}
      />

      {/* Radiant Golden Aura when locked onto Yellow Jacket Hero */}
      {highlightGold > 0.02 && (
        <ellipse
          cx="0"
          cy="-210"
          rx={125 + highlightGold * 24}
          ry={225 + highlightGold * 25}
          fill="#ffdf84"
          opacity={0.34 * highlightGold}
        />
      )}

      {/* LEGS & SHOES (Grounded cleanly at y = 0) */}
      {!isKneeling ? (
        <g>
          {/* Left leg */}
          <path
            d={`M -34 -168 L ${isStepping ? -44 : -34} -14 L ${isStepping ? -16 : -8} -14 L -6 -168 Z`}
            fill={p.pants}
            stroke="#2a313b"
            strokeWidth="2.5"
          />
          {/* Right leg */}
          <path
            d={`M 6 -168 L ${isStepping ? 18 : 8} -14 L ${isStepping ? 48 : 34} -14 L 34 -168 Z`}
            fill={p.pants}
            stroke="#2a313b"
            strokeWidth="2.5"
          />
          {/* Clean sneakers/shoes */}
          <ellipse cx={isStepping ? -30 : -22} cy="-6" rx="22" ry="9.5" fill="#fffdf8" stroke="#5b626b" strokeWidth="2.5" />
          <ellipse cx={isStepping ? 34 : 22} cy="-6" rx="22" ry="9.5" fill="#fffdf8" stroke="#5b626b" strokeWidth="2.5" />
        </g>
      ) : (
        /* Kneeling crouching posture toward YOU */
        <g>
          <path
            d="M -46 -110 C -62 -64 -58 -16 -24 -10 L 38 -10 C 66 -16 64 -64 46 -110 Z"
            fill={p.pants}
            stroke="#2a313b"
            strokeWidth="2.6"
          />
          <ellipse cx="-44" cy="-6" rx="22" ry="10" fill="#fffdf8" stroke="#5b626b" strokeWidth="2.5" />
          <ellipse cx="44" cy="-6" rx="22" ry="10" fill="#fffdf8" stroke="#5b626b" strokeWidth="2.5" />
        </g>
      )}

      {/* TORSO, ARMS & HEAD GROUP (Drops lower cleanly when kneeling) */}
      <g transform={`translate(0, ${(isKneeling ? 92 : 0) + breathe})`}>
        {/* Back long hair layer for female characters */}
        {p.longHair && (
          <path
            d="M -46 -372 C -54 -320 -52 -284 -36 -270 L 36 -270 C 52 -284 54 -320 46 -372 Z"
            fill={p.hair}
          />
        )}

        {/* Torso / Jacket */}
        <path
          d="M -56 -298 C -52 -316 -28 -324 0 -324 C 28 -324 52 -316 56 -298 L 52 -164 L -52 -164 Z"
          fill={p.coat}
          stroke={p.coatStroke}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Crisp inner white shirt V-neck + jacket lapels */}
        <polygon points="-18,-324 18,-324 0,-252" fill={p.shirt} />
        <line x1="0" y1="-252" x2="0" y2="-164" stroke={p.coatStroke} strokeWidth="2.6" />
        {/* Yellow jacket distinctive crisp pockets & collar zip accent! */}
        {variant === 'yellow_jacket' && (
          <g>
            <rect x="-40" y="-228" width="24" height="24" rx="4" fill="#e2a11c" stroke="#b3750e" strokeWidth="2" />
            <rect x="16" y="-228" width="24" height="24" rx="4" fill="#e2a11c" stroke="#b3750e" strokeWidth="2" />
            <path d="M -26 -324 L -10 -302 L 0 -314 L 10 -302 L 26 -324" fill="none" stroke="#fff7df" strokeWidth="3" />
          </g>
        )}

        {/* ARMS BY POSE */}
        {pose === 'standing' && (
          <g>
            {/* Slightly stiff / tucked hesitant arms */}
            <path
              d="M -54 -298 C -72 -255 -68 -204 -54 -176 L -38 -182 C -46 -210 -46 -252 -38 -282 Z"
              fill={p.coat}
              stroke={p.coatStroke}
              strokeWidth="2.8"
            />
            <circle cx="-46" cy="-174" r="11" fill="#f6d0ac" stroke="#bf8a60" strokeWidth="2.2" />
            <path
              d="M 54 -298 C 72 -255 68 -204 54 -176 L 38 -182 C 46 -210 46 -252 38 -282 Z"
              fill={p.coat}
              stroke={p.coatStroke}
              strokeWidth="2.8"
            />
            <circle cx="46" cy="-174" r="11" fill="#f6d0ac" stroke="#bf8a60" strokeWidth="2.2" />
          </g>
        )}

        {isStepping && (
          <g>
            {/* Dynamic forward-striding arms */}
            <path
              d="M -54 -298 C -80 -258 -76 -212 -52 -192 L -36 -202 C -52 -224 -52 -256 -40 -284 Z"
              fill={p.coat}
              stroke={p.coatStroke}
              strokeWidth="2.8"
            />
            <circle cx="-45" cy="-194" r="12" fill="#f6d0ac" stroke="#bf8a60" strokeWidth="2.2" />
            {/* Right arm beginning to reach forward toward camera */}
            <path
              d="M 52 -298 C 82 -264 84 -218 48 -196 L 36 -212 C 58 -230 56 -258 40 -282 Z"
              fill={p.coat}
              stroke={p.coatStroke}
              strokeWidth="2.8"
            />
            <circle cx="42" cy="-200" r="13" fill="#f7d2ae" stroke="#bf8a60" strokeWidth="2.4" />
          </g>
        )}

        {isKneeling && (
          <g>
            {/* Both arms leaning forward warmly toward YOU! */}
            <path
              d="M -52 -294 C -74 -250 -64 -202 -28 -186 L -18 -204 C -44 -216 -48 -248 -36 -278 Z"
              fill={p.coat}
              stroke={p.coatStroke}
              strokeWidth="2.8"
            />
            <path
              d="M 52 -294 C 74 -248 64 -198 22 -184 L 12 -204 C 40 -216 48 -246 36 -278 Z"
              fill={p.coat}
              stroke={p.coatStroke}
              strokeWidth="2.8"
            />
            <circle cx="-22" cy="-192" r="14" fill="#f8d4b2" stroke="#bf8a60" strokeWidth="2.4" />
            <circle cx="18" cy="-192" r="15" fill="#f8d4b2" stroke="#bf8a60" strokeWidth="2.4" />
          </g>
        )}

        {isHolding && (
          <g>
            {/* Friendly arms holding your stacked papers & tangerines forward! */}
            <path
              d="M -52 -294 C -72 -252 -62 -214 -26 -206 L -20 -224 C -44 -232 -48 -254 -36 -280 Z"
              fill={p.coat}
              stroke={p.coatStroke}
              strokeWidth="2.8"
            />
            <path
              d="M 52 -294 C 72 -252 62 -214 26 -206 L 20 -224 C 44 -232 48 -254 36 -280 Z"
              fill={p.coat}
              stroke={p.coatStroke}
              strokeWidth="2.8"
            />
            {/* Held neat stack of white sheets & orange tangerine */}
            <rect x="-34" y="-228" width="68" height="36" rx="5" fill="#fffdf8" stroke="#c8ba9f" strokeWidth="2.2" />
            <circle cx="16" cy="-228" r="14" fill="#f28524" stroke="#c85c0e" strokeWidth="2" />
            <circle cx="-26" cy="-212" r="11" fill="#f8d4b2" stroke="#bf8a60" strokeWidth="2.2" />
            <circle cx="26" cy="-212" r="11" fill="#f8d4b2" stroke="#bf8a60" strokeWidth="2.2" />
          </g>
        )}

        {isWaving && (
          <g>
            <path
              d="M -54 -298 C -72 -255 -68 -204 -54 -176 L -38 -182 C -46 -210 -46 -252 -38 -282 Z"
              fill={p.coat}
              stroke={p.coatStroke}
              strokeWidth="2.8"
            />
            <circle cx="-46" cy="-174" r="11" fill="#f6d0ac" stroke="#bf8a60" strokeWidth="2.2" />
            {/* Cheerful waving right arm */}
            <g transform={`translate(50, -296) rotate(${-132 + Math.sin(frame * 0.24) * 14})`}>
              <path d="M -10 0 L 10 0 L 12 88 L -12 88 Z" fill={p.coat} stroke={p.coatStroke} strokeWidth="2.8" />
              <circle cx="0" cy="96" r="13" fill="#f8d4b2" stroke="#bf8a60" strokeWidth="2.4" />
            </g>
          </g>
        )}

        {/* NECK & EXPRESSIVE HEAD */}
        <g transform={`translate(0, -326) rotate(${headTilt + eyeLook * 4})`}>
          <rect x="-12" y="-12" width="24" height="24" rx="8" fill="#f1c59e" />
          {/* Ears */}
          <circle cx="-38" cy="-42" r="8.5" fill="#f3c9a4" stroke="#c7956d" strokeWidth="2" />
          <circle cx="38" cy="-42" r="8.5" fill="#f3c9a4" stroke="#c7956d" strokeWidth="2" />
          {/* Sculpted face oval */}
          <ellipse cx="0" cy="-46" rx="38" ry="44" fill="#fae0c6" stroke="#cca07a" strokeWidth="2.6" />
          {/* Warm editorial blush cheeks when smiling */}
          {(mood === 'warm_smile' || mood === 'concerned') && (
            <g opacity="0.42">
              <ellipse cx="-21" cy="-34" rx="8" ry="4.5" fill="#ee8d78" />
              <ellipse cx="21" cy="-34" rx="8" ry="4.5" fill="#ee8d78" />
            </g>
          )}
          {/* Hair cap & bangs */}
          <path
            d="M -41 -52 C -42 -84 -22 -96 2 -96 C 26 -96 42 -82 41 -52 C 30 -66 14 -72 -6 -68 C -22 -64 -32 -56 -41 -52 Z"
            fill={p.hair}
          />

          {/* EXPRESSIVE EYES WITH ANIMATED GAZE DIRECTION! */}
          {/* White sclera */}
          <ellipse cx="-14" cy="-46" rx="8.5" ry="6.2" fill="#ffffff" />
          <ellipse cx="14" cy="-46" rx="8.5" ry="6.2" fill="#ffffff" />
          {/* Dark irises shifting smoothly left / center / right */}
          <circle cx={-14 + pupilDx} cy="-46" r="4.2" fill="#231c18" />
          <circle cx={14 + pupilDx} cy="-46" r="4.2" fill="#231c18" />
          {/* Crisp bright catchlight */}
          <circle cx={-12.5 + pupilDx} cy="-47.5" r="1.5" fill="#ffffff" />
          <circle cx={15.5 + pupilDx} cy="-47.5" r="1.5" fill="#ffffff" />

          {/* Optional neat glasses */}
          {p.glasses && (
            <g stroke="#3e4652" strokeWidth="2.2" fill="none">
              <circle cx="-14" cy="-46" r="11" />
              <circle cx="14" cy="-46" r="11" />
              <line x1="-3" y1="-46" x2="3" y2="-46" />
            </g>
          )}

          {/* Expressive Eyebrows */}
          {mood === 'hesitant' && (
            <g stroke={p.hair} strokeWidth="3" strokeLinecap="round" fill="none">
              <path d="M -23 -58 Q -14 -62 -6 -57" />
              <path d="M 6 -57 Q 14 -62 23 -58" />
            </g>
          )}
          {mood === 'concerned' && (
            <g stroke={p.hair} strokeWidth="3.2" strokeLinecap="round" fill="none">
              <path d={`M -23 ${-55 + browLift} L -6 ${-60 + browLift}`} />
              <path d={`M 23 ${-55 + browLift} L 6 ${-60 + browLift}`} />
            </g>
          )}
          {(mood === 'focused' || mood === 'warm_smile' || mood === 'neutral') && (
            <g stroke={p.hair} strokeWidth="3" strokeLinecap="round" fill="none">
              <path d={`M -23 ${-58 + browLift} Q -14 ${-63 + browLift} -6 ${-58 + browLift}`} />
              <path d={`M 6 ${-58 + browLift} Q 14 ${-63 + browLift} 23 ${-58 + browLift}`} />
            </g>
          )}

          {/* Expressive Mouth */}
          {mood === 'warm_smile' && (
            <path d="M -11 -26 Q 0 -15 11 -26" fill="none" stroke="#994b3b" strokeWidth="3.2" strokeLinecap="round" />
          )}
          {mood === 'concerned' && (
            <ellipse cx="0" cy="-23" rx="6" ry="5" fill="#b45a4a" opacity="0.88" />
          )}
          {mood === 'hesitant' && (
            <path d="M -9 -23 Q 0 -26 9 -22" fill="none" stroke="#7d594b" strokeWidth="2.8" strokeLinecap="round" />
          )}
          {mood === 'focused' && (
            <path d="M -9 -25 Q 0 -19 9 -25" fill="none" stroke="#8a4c3d" strokeWidth="3" strokeLinecap="round" />
          )}
          {mood === 'neutral' && (
            <line x1="-8" y1="-23" x2="8" y2="-23" stroke="#7d594b" strokeWidth="2.8" strokeLinecap="round" />
          )}
        </g>
      </g>
    </g>
  );
};
