import React from 'react';

/**
 * Episode 07 Bright Sunlit Editorial Comedy Cast & World Primitives — 《眼镜蛇效应 (COBRA EFFECT)》
 * Distinct Wes-Anderson sunlit sandstone / mint / honey-gold palette & all-new cast!
 * Clean natural proportions, planted feet, tactile props, zero dark-horror or cluttered VFX.
 */

export type CobraMood = 'peek' | 'happy' | 'hatching' | 'swarm';
export type GovernorMood = 'startled' | 'smug' | 'furious' | 'panic';
export type VillagerMood = 'trading' | 'scheming' | 'feeding' | 'shrugging';

/** Slanted bright daylight beams — warm sandstone gold OR crisp cool sky steel-blue */
export const SandstoneSunbeams: React.FC<{
  mode?: 'warm' | 'cool' | 'golden';
  opacity?: number;
}> = ({ mode = 'warm', opacity = 0.42 }) => {
  const beamColor =
    mode === 'cool' ? '#d4e6f7' : mode === 'golden' ? '#ffe099' : '#fff0c8';
  const id = `ep07-beam-${mode}`;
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
          <stop offset="65%" stopColor={beamColor} stopOpacity={opacity * 0.24} />
          <stop offset="100%" stopColor={beamColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points="140,0 520,0 1080,1080 480,1080" fill={`url(#${id})`} />
      <polygon points="860,0 1200,0 1740,1080 1260,1080" fill={`url(#${id})`} opacity="0.72" />
    </svg>
  );
};

/** Gentle sunlit dust motes (editorial charm, never noisy clutter) */
export const DaylightMotes: React.FC<{
  frame: number;
  cool?: boolean;
  count?: number;
}> = ({ frame, cool = false, count = 16 }) => {
  const color = cool ? '#7ea6cc' : '#e6a83c';
  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      {Array.from({ length: count }).map((_, i) => {
        const bx = ((i * 251 + 110) % 1760) + 80;
        const by = ((i * 181 + 95) % 860) + 80;
        const dx = Math.sin(frame * 0.024 + i * 1.5) * 16;
        const dy = Math.cos(frame * 0.02 + i * 1.8) * 13 - ((frame * 0.16 + i * 11) % 38);
        const r = 2.5 + (i % 4) * 1.0;
        const op = 0.2 + 0.24 * (0.5 + 0.5 * Math.sin(frame * 0.06 + i * 2.3));
        return <circle key={i} cx={bx + dx} cy={by + dy} r={r} fill={color} opacity={op} />;
      })}
    </svg>
  );
};

/** Gleaming Embossed Brass-Gold Bounty Coin */
export const GoldCoin: React.FC<{
  x: number;
  y: number;
  r?: number;
  label?: string;
  shinePhase?: number;
}> = ({ x, y, r = 24, label = '¥', shinePhase = 0 }) => {
  const tilt = 0.88 + 0.12 * Math.cos(shinePhase);
  return (
    <g transform={`translate(${x}, ${y}) scale(${tilt}, 1)`}>
      <circle cx="2" cy="4" r={r} fill="#a86a12" opacity="0.32" />
      <circle cx="0" cy="0" r={r} fill="#f2b838" stroke="#c77e12" strokeWidth={Math.max(2, r * 0.12)} />
      <circle
        cx="0"
        cy="0"
        r={r * 0.78}
        fill="#ffd563"
        stroke="#d68b18"
        strokeWidth={Math.max(1.2, r * 0.07)}
      />
      {/* Specular gleam */}
      <ellipse
        cx={-r * 0.26}
        cy={-r * 0.28}
        rx={r * 0.28}
        ry={r * 0.14}
        fill="#fff8dc"
        opacity="0.72"
        transform="rotate(-28)"
      />
      {label && (
        <text
          x="0"
          y={r * 0.32}
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontWeight="900"
          fontSize={r * 0.92}
          fill="#995808"
        >
          {label}
        </text>
      )}
    </g>
  );
};

/**
 * Charming Stylized Storybook Emerald-Gold Cobra!
 * Clean friendly-cheeky editorial silhouette (rounded hood, gold belly stripes, expressive eyes)
 * Origin (0,0) sits at coiled base resting on ground/crate.
 */
export const LittleCobra: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  mood?: CobraMood;
  frame?: number;
  seed?: number;
}> = ({ x, y, scale = 1, flipX = false, mood = 'happy', frame = 0, seed = 0 }) => {
  const sway = Math.sin(frame * 0.14 + seed * 1.7) * (mood === 'swarm' ? 9 : 4.5);
  const bob = Math.abs(Math.sin(frame * 0.18 + seed * 1.1)) * (mood === 'swarm' ? 6 : 2);
  const tongueOut = Math.sin(frame * 0.26 + seed * 2.1) > 0.35;

  return (
    <g transform={`translate(${x}, ${y - bob}) scale(${flipX ? -scale : scale}, ${scale})`}>
      {/* Soft ground contact shadow */}
      <ellipse cx="0" cy="6" rx="34" ry="8" fill="#5e7868" opacity="0.22" />

      {/* Coiled lower body */}
      <ellipse cx="0" cy="-2" rx="30" ry="12" fill="#2d7a58" stroke="#1e563e" strokeWidth="2.4" />
      <ellipse cx="2" cy="-11" rx="22" ry="9" fill="#37916a" stroke="#1e563e" strokeWidth="2.2" />
      {/* Tail tip */}
      <path
        d="M -26 -2 C -42 -6 -44 -20 -34 -24"
        fill="none"
        stroke="#2d7a58"
        strokeWidth="7"
        strokeLinecap="round"
      />

      {/* Rising Neck & Iconic Cobra Hood */}
      <g transform={`rotate(${sway}, 0, -14)`}>
        {/* Flared emerald hood */}
        <path
          d="M -4 -14 C -10 -34 -26 -46 -22 -64 C -18 -78 -8 -84 4 -84 C 16 -84 26 -76 26 -60 C 26 -44 14 -34 10 -14 Z"
          fill="#359369"
          stroke="#1d563e"
          strokeWidth="2.6"
        />
        {/* Warm cream-gold ribbed chest/belly */}
        <path
          d="M -6 -15 C -8 -36 -11 -56 2 -72 C 12 -56 10 -36 6 -15 Z"
          fill="#f6e3a8"
        />
        <line x1="-6" y1="-30" x2="6" y2="-30" stroke="#cfa452" strokeWidth="2" />
        <line x1="-6" y1="-42" x2="6" y2="-42" stroke="#cfa452" strokeWidth="2" />
        <line x1="-5" y1="-54" x2="5" y2="-54" stroke="#cfa452" strokeWidth="2" />

        {/* Subtle golden hood spectacle accents */}
        <circle cx="-13" cy="-58" r="3.2" fill="#f3c458" opacity="0.85" />
        <circle cx="17" cy="-58" r="3.2" fill="#f3c458" opacity="0.85" />

        {/* Rounded cute cobra head */}
        <ellipse cx="4" cy="-76" rx="16" ry="12" fill="#3da676" stroke="#1d563e" strokeWidth="2.4" />
        {/* Expressive eyes */}
        <circle cx="0" cy="-78" r="4.2" fill="#fffdf6" />
        <circle cx="12" cy="-78" r="4.2" fill="#fffdf6" />
        <circle cx="1.2" cy="-78" r="2.2" fill="#18221d" />
        <circle cx="13.2" cy="-78" r="2.2" fill="#18221d" />
        {/* Cheeky smile or playful forked tongue */}
        {mood === 'happy' || mood === 'hatching' ? (
          <path d="M 1 -70 Q 7 -66 13 -70" fill="none" stroke="#183d2c" strokeWidth="2.2" strokeLinecap="round" />
        ) : (
          <line x1="2" y1="-70" x2="12" y2="-70" stroke="#183d2c" strokeWidth="2.2" strokeLinecap="round" />
        )}
        {tongueOut && (
          <path
            d="M 16 -72 L 26 -72 M 26 -72 L 31 -76 M 26 -72 L 31 -68"
            fill="none"
            stroke="#e05252"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        )}
      </g>

      {/* Hatching eggshell base when mood === 'hatching' */}
      {mood === 'hatching' && (
        <path
          d="M -26 -14 L -16 -24 L -6 -13 L 4 -24 L 14 -13 L 26 -22 L 28 4 C 24 14 -24 14 -28 4 Z"
          fill="#fff9eb"
          stroke="#d4b789"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
};

/** Elegant Editorial Emerald-Gold Cobra & Bounty Coin Crest (Plaque, Law Naming, Archive Card) */
export const CobraCoinCrest: React.FC<{ size?: number }> = ({ size = 128 }) => (
  <svg width={size} height={size} viewBox="-80 -80 160 160" style={{ display: 'block' }}>
    <circle cx="0" cy="0" r="66" fill="#fff7e2" stroke="#d89228" strokeWidth="3.2" />
    <circle cx="0" cy="0" r="56" fill="none" stroke="#d89228" strokeWidth="1.4" strokeDasharray="6 5" opacity="0.6" />
    {/* Embossed gold coin behind cobra */}
    <circle cx="14" cy="-10" r="30" fill="#f5c042" stroke="#b87212" strokeWidth="2.6" />
    <circle cx="14" cy="-10" r="22" fill="#ffe07c" stroke="#c87d14" strokeWidth="1.5" />
    <text x="14" y="-1" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="900" fontSize="24" fill="#9a5708">
      1
    </text>
    {/* Stylized curving emerald-gold cobra wrapping cleanly around the coin */}
    <path
      d="M -38 28 C -46 6 -24 -12 -18 -28 C -14 -44 -28 -52 -10 -54 C 8 -54 14 -40 4 -26 C -6 -12 -14 8 8 18 C 28 28 40 16 36 4"
      fill="none"
      stroke="#236b4d"
      strokeWidth="12"
      strokeLinecap="round"
    />
    <path
      d="M -38 28 C -46 6 -24 -12 -18 -28 C -14 -44 -28 -52 -10 -54 C 8 -54 14 -40 4 -26 C -6 -12 -14 8 8 18 C 28 28 40 16 36 4"
      fill="none"
      stroke="#41a679"
      strokeWidth="6"
      strokeLinecap="round"
    />
    {/* Crisp cobra hood crest */}
    <ellipse cx="-14" cy="-42" rx="16" ry="12" fill="#2b7e5b" stroke="#184935" strokeWidth="2.2" />
    <circle cx="-18" cy="-44" r="2.8" fill="#ffe38a" />
    <circle cx="-8" cy="-44" r="2.8" fill="#ffe38a" />
  </svg>
);

/** Slatted Wooden Cobra-Breeding Crate (animated lid/door open!) */
export const WoodenCrate: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  open?: number; // 0 = closed, 1 = lid/door flung wide open
  scale?: number;
  hingeRight?: boolean;
}> = ({ x, y, w = 136, h = 92, open = 0, scale = 1, hingeRight = false }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Ground shadow */}
    <ellipse cx="0" cy={h / 2 + 6} rx={w * 0.54} ry="10" fill="#8b6b42" opacity="0.22" />
    {/* Dark interior shadow when open */}
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="7" fill="#6b4b2a" />
    {/* Slatted warm pine front */}
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="7" fill="#d9a86c" stroke="#8a5e2f" strokeWidth="3" />
    <line x1={-w / 2 + 4} y1={-h / 6} x2={w / 2 - 4} y2={-h / 6} stroke="#9e6d38" strokeWidth="2.5" />
    <line x1={-w / 2 + 4} y1={h / 6} x2={w / 2 - 4} y2={h / 6} stroke="#9e6d38" strokeWidth="2.5" />
    {/* Corner wood struts & brass nails */}
    <rect x={-w / 2} y={-h / 2} width="14" height={h} rx="3" fill="#c79252" stroke="#8a5e2f" strokeWidth="2" />
    <rect x={w / 2 - 14} y={-h / 2} width="14" height={h} rx="3" fill="#c79252" stroke="#8a5e2f" strokeWidth="2" />
    <circle cx={-w / 2 + 7} cy={-h / 2 + 12} r="2.6" fill="#5e3e1c" />
    <circle cx={w / 2 - 7} cy={-h / 2 + 12} r="2.6" fill="#5e3e1c" />
    <circle cx={-w / 2 + 7} cy={h / 2 - 12} r="2.6" fill="#5e3e1c" />
    <circle cx={w / 2 - 7} cy={h / 2 - 12} r="2.6" fill="#5e3e1c" />
    {/* Animated top hinged lid (left or right hinge so side-by-side crates never collide) */}
    {hingeRight ? (
      <g transform={`translate(${w / 2}, ${-h / 2}) rotate(${open * 116})`}>
        <rect x={-w - 4} y="-14" width={w + 8} height="15" rx="4" fill="#e5b97d" stroke="#8a5e2f" strokeWidth="2.6" />
      </g>
    ) : (
      <g transform={`translate(${-w / 2}, ${-h / 2}) rotate(${-open * 116})`}>
        <rect x="-4" y="-14" width={w + 8} height="15" rx="4" fill="#e5b97d" stroke="#8a5e2f" strokeWidth="2.6" />
      </g>
    )}
  </g>
);

/** Wooden Plaza Bounty Sign ("抓 1 条蛇 = 1 金币") */
export const BountySign: React.FC<{
  x: number;
  y: number;
  scale?: number;
  cancelled?: boolean;
  ripProgress?: number; // 0..1 splits poster in half!
}> = ({ x, y, scale = 1, cancelled = false, ripProgress = 0 }) => {
  const split = ripProgress * 36;
  const tilt = ripProgress * 16;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Ground shadow */}
      <ellipse cx="0" cy="126" rx="46" ry="10" fill="#8b6b42" opacity="0.22" />
      {/* Timber post */}
      <rect x="-11" y="-12" width="22" height="138" rx="4" fill="#9c6a38" stroke="#68431e" strokeWidth="3" />
      {/* Signboard left & right halves (clean when ripProgress = 0, tears apart on Drop!) */}
      <g transform={`translate(${-split}, ${ripProgress * 14}) rotate(${-tilt})`}>
        <path
          d="M -138 -114 L 0 -114 L -8 -84 L 6 -52 L -6 -22 L 0 4 L -138 4 Z"
          fill="#fff6e2"
          stroke="#9c6a38"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {/* Small cobra icon on left half */}
        <path
          d="M -94 -28 C -106 -44 -94 -64 -76 -70 C -64 -74 -58 -60 -68 -50 C -76 -42 -66 -30 -56 -26"
          fill="none"
          stroke="#2d7a58"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle cx="-78" cy="-70" r="9" fill="#359369" />
        <text
          x="-68"
          y="-84"
          textAnchor="middle"
          fontFamily="var(--font-serif)"
          fontWeight="900"
          fontSize="26"
          fill="#2d2015"
        >
          抓 1 条蛇
        </text>
      </g>
      <g transform={`translate(${split}, ${ripProgress * 18}) rotate(${tilt})`}>
        <path
          d="M 0 -114 L 138 -114 L 138 4 L 0 4 L -6 -22 L 6 -52 L -8 -84 Z"
          fill="#fff6e2"
          stroke="#9c6a38"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <text
          x="16"
          y="-42"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontWeight="900"
          fontSize="36"
          fill="#8c5a18"
        >
          =
        </text>
        <GoldCoin x={74} y={-54} r={24} label="1" />
        <text
          x="74"
          y="-8"
          textAnchor="middle"
          fontFamily="var(--font-serif)"
          fontWeight="900"
          fontSize="24"
          fill="#b86b10"
        >
          1 金币
        </text>
      </g>

      {/* Bold Coral Cancellation Stamp when cancelled */}
      {cancelled && (
        <g transform="translate(0, -56) rotate(-12)">
          <rect
            x="-98"
            y="-34"
            width="196"
            height="68"
            rx="10"
            fill="rgba(255, 245, 244, 0.94)"
            stroke="#d43d3d"
            strokeWidth="5"
          />
          <text
            x="0"
            y="14"
            textAnchor="middle"
            fontFamily="var(--font-serif)"
            fontWeight="900"
            fontSize="40"
            letterSpacing="4"
            fill="#d43d3d"
          >
            悬赏取消
          </text>
        </g>
      )}
    </g>
  );
};

/**
 * 1. GOVERNOR CHARACTER (Pith helmet, warm linen safari coat, grand expressive mustache!)
 * Origin (0,0) centered at hips; feet at y = +224, head around y = -182
 */
export const GovernorCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  mood: GovernorMood;
  frame?: number;
  holdingTea?: boolean;
}> = ({ x, y, scale = 1, flipX = false, mood, frame = 0, holdingTea = false }) => {
  const hop = mood === 'panic' ? Math.abs(Math.sin(frame * 0.45)) * 12 : mood === 'startled' ? 6 : 0;
  const shake = mood === 'furious' || mood === 'panic' ? Math.sin(frame * 0.65) * 3 : 0;

  return (
    <g transform={`translate(${x + shake}, ${y - hop}) scale(${flipX ? -scale : scale}, ${scale})`}>
      <ellipse cx="0" cy={234 + hop} rx="72" ry="15" fill="#8b7355" opacity="0.22" />

      {/* Legs — khaki trousers & brown boots (tucked up in panic!) */}
      {mood === 'panic' ? (
        <g>
          <path d="M -36 62 L -56 126 L -12 146 L 4 114 L -20 104 L -12 62 Z" fill="#b89f78" />
          <path d="M 36 62 L 56 126 L 12 146 L -4 114 L 20 104 L 12 62 Z" fill="#a88f68" />
          <rect x="-24" y="132" width="32" height="16" rx="7" fill="#5e3d24" />
          <rect x="-8" y="132" width="32" height="16" rx="7" fill="#4e311c" />
        </g>
      ) : (
        <g>
          <path d="M -36 64 L -38 218 L -8 218 L -3 102 L 3 102 L 8 218 L 38 218 L 36 64 Z" fill="#b89f78" />
          <rect x="-44" y="210" width="42" height="16" rx="7" fill="#5e3d24" />
          <rect x="6" y="210" width="46" height="16" rx="7" fill="#5e3d24" />
        </g>
      )}

      {/* Torso — warm ivory linen coat with brass buttons & crimson sash */}
      <path
        d="M -56 -84 C -56 -108 -32 -120 0 -120 C 32 -120 56 -108 56 -84 L 62 72 L -62 72 Z"
        fill="#efe3ca"
        stroke="#c4ae86"
        strokeWidth="2.5"
      />
      {/* Crimson ceremonial sash */}
      <path d="M -42 -110 L 46 66 L 26 70 L -54 -98 Z" fill="#c94a3f" opacity="0.88" />
      {/* Gold epaulets */}
      <rect x="-60" y="-104" width="26" height="10" rx="5" fill="#e5aa38" />
      <rect x="34" y="-104" width="26" height="10" rx="5" fill="#e5aa38" />
      {/* Brass buttons */}
      <circle cx="0" cy="-64" r="4.5" fill="#d99626" />
      <circle cx="0" cy="-30" r="4.5" fill="#d99626" />
      <circle cx="0" cy="6" r="4.5" fill="#d99626" />
      <rect x="-60" y="34" width="120" height="13" rx="4" fill="#6b4628" />
      <rect x="-10" y="34" width="20" height="13" rx="3" fill="#ebb240" />

      {/* Arms */}
      {mood === 'panic' ? (
        <>
          <path d="M -52 -82 L -84 -138 L -52 -176" fill="none" stroke="#e4d6ba" strokeWidth="23" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 52 -82 L 84 -138 L 52 -176" fill="none" stroke="#efe3ca" strokeWidth="23" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-48" cy="-178" r="12" fill="#f6c7a4" />
          <circle cx="48" cy="-178" r="12" fill="#f6c7a4" />
        </>
      ) : mood === 'furious' ? (
        <>
          <path d="M -50 -80 L -88 -50 L -74 -16" fill="none" stroke="#e4d6ba" strokeWidth="23" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 50 -80 L 96 -64 L 116 -96" fill="none" stroke="#efe3ca" strokeWidth="23" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-72" cy="-14" r="12" fill="#f6c7a4" />
          <circle cx="118" cy="-98" r="12" fill="#f6c7a4" />
        </>
      ) : mood === 'startled' ? (
        <>
          <path d="M -50 -80 L -84 -102 L -96 -136" fill="none" stroke="#e4d6ba" strokeWidth="23" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 50 -80 L 84 -102 L 96 -136" fill="none" stroke="#efe3ca" strokeWidth="23" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-98" cy="-138" r="12" fill="#f6c7a4" />
          <circle cx="98" cy="-138" r="12" fill="#f6c7a4" />
        </>
      ) : (
        <>
          {/* Smug hand on hip + tea hand */}
          <path d="M -50 -80 L -78 -28 L -52 12" fill="none" stroke="#e4d6ba" strokeWidth="23" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 50 -80 L 76 -36 L 106 -52" fill="none" stroke="#efe3ca" strokeWidth="23" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="110" cy="-54" r="12" fill="#f6c7a4" />
          {holdingTea && (
            <g transform="translate(116, -68)">
              <path d="M -16 0 L 16 0 C 14 16 -14 16 -16 0 Z" fill="#fffdf6" stroke="#c89a5b" strokeWidth="2.4" />
              <ellipse cx="0" cy="14" rx="22" ry="4.5" fill="#f5e6cc" stroke="#c89a5b" strokeWidth="2" />
              <path d={`M -4 -8 Q ${Math.sin(frame * 0.14) * 5} -22 4 -30`} fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" opacity="0.85" />
            </g>
          )}
        </>
      )}

      {/* Head, Mustache & Iconic Cream Pith Helmet */}
      <g transform="translate(0, -10)">
        <rect x="-14" y="-132" width="28" height="28" rx="9" fill="#e6b28d" />
        <ellipse cx="4" cy="-170" rx="40" ry="44" fill="#f7caa7" />
        <circle cx="-34" cy="-168" r="9.5" fill="#ebb893" />
        {/* Warm rosy cheeks */}
        <ellipse cx="26" cy="-158" rx="9" ry="5" fill="#e88774" opacity="0.34" />

        {/* Expressive Eyes */}
        {mood === 'smug' ? (
          <>
            <path d="M 6 -174 Q 15 -181 24 -174" fill="none" stroke="#2c221b" strokeWidth="3.4" strokeLinecap="round" />
            <path d="M 28 -174 Q 36 -181 43 -174" fill="none" stroke="#2c221b" strokeWidth="3.4" strokeLinecap="round" />
          </>
        ) : mood === 'panic' || mood === 'startled' ? (
          <>
            <circle cx="15" cy="-174" r="8" fill="#ffffff" stroke="#2c221b" strokeWidth="2.2" />
            <circle cx="35" cy="-174" r="8" fill="#ffffff" stroke="#2c221b" strokeWidth="2.2" />
            <circle cx="16" cy="-174" r="2.8" fill="#1e1712" />
            <circle cx="36" cy="-174" r="2.8" fill="#1e1712" />
            {/* Sweat drops */}
            <path d="M -14 -184 Q -18 -172 -14 -169 Q -10 -172 -14 -184 Z" fill="#77b6e8" />
          </>
        ) : (
          <>
            <circle cx="15" cy="-173" r="4" fill="#241b15" />
            <circle cx="35" cy="-173" r="4" fill="#241b15" />
            <line x1="4" y1="-188" x2="24" y2="-181" stroke="#4a392c" strokeWidth="4.4" strokeLinecap="round" />
            <line x1="27" y1="-181" x2="45" y2="-188" stroke="#4a392c" strokeWidth="4.4" strokeLinecap="round" />
          </>
        )}

        {/* Grand Curled Walrus Mustache! */}
        <path
          d="M 24 -154 C 12 -162 -4 -154 -6 -144 C 4 -144 16 -146 24 -150 C 32 -146 44 -144 54 -144 C 52 -154 36 -162 24 -154 Z"
          fill="#6e5b4b"
        />
        {(mood === 'panic' || mood === 'furious') && (
          <ellipse cx="24" cy="-138" rx="10" ry="7" fill="#9a373a" />
        )}

        {/* Iconic Sunlit Pith Helmet */}
        <path
          d="M -46 -196 C -44 -236 -16 -248 6 -248 C 28 -248 48 -234 48 -196 Z"
          fill="#f7ecd2"
          stroke="#bfa474"
          strokeWidth="2.8"
        />
        <rect x="-46" y="-204" width="94" height="10" rx="4" fill="#b97738" />
        <ellipse cx="4" cy="-194" rx="64" ry="12" fill="#efe0bc" stroke="#bfa474" strokeWidth="2.8" />
      </g>
    </g>
  );
};

/**
 * 2. CLEVER YOUNG VILLAGER CHARACTER (Warm terracotta vest, cream tunic, lively mischievous grin!)
 */
export const VillagerCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  mood: VillagerMood;
  frame?: number;
}> = ({ x, y, scale = 1, flipX = false, mood, frame = 0 }) => {
  const bob = Math.sin(frame * 0.1) * 2.2;
  return (
    <g transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}>
      <ellipse cx="0" cy="230" rx="66" ry="14" fill="#8f7556" opacity="0.22" />

      {/* Legs & Sandals */}
      <path d="M -32 62 L -36 214 L -8 214 L -3 102 L 3 102 L 8 214 L 36 214 L 32 62 Z" fill="#4f5f6e" />
      <rect x="-40" y="208" width="38" height="14" rx="7" fill="#7c5230" />
      <rect x="6" y="208" width="40" height="14" rx="7" fill="#7c5230" />

      {/* Torso — cream tunic + sunlit terracotta vest */}
      <g transform={`translate(0, ${bob * 0.4})`}>
        <path
          d="M -48 -84 C -48 -106 -28 -116 0 -116 C 28 -116 48 -106 48 -84 L 54 74 L -54 74 Z"
          fill="#fcf3df"
          stroke="#d9c49e"
          strokeWidth="2.2"
        />
        {/* Open terracotta waistcoat */}
        <path d="M -46 -86 L -12 -114 L -12 58 L -50 58 Z" fill="#d97248" />
        <path d="M 46 -86 L 12 -114 L 12 58 L 50 58 Z" fill="#d97248" />
        <rect x="-52" y="42" width="104" height="12" rx="4" fill="#8f4c2c" />

        {/* Arms per mood */}
        {mood === 'shrugging' ? (
          <>
            <path d="M -44 -76 L -82 -34 L -108 -68" fill="none" stroke="#fcf3df" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 44 -76 L 82 -34 L 108 -68" fill="none" stroke="#fcf3df" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="-110" cy="-70" r="12" fill="#eab38c" />
            <circle cx="110" cy="-70" r="12" fill="#eab38c" />
          </>
        ) : mood === 'feeding' ? (
          <>
            <path d="M -44 -76 L -62 -28 L -42 12" fill="none" stroke="#efe2c8" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 44 -76 L 82 -44 L 116 -22" fill="none" stroke="#fcf3df" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="120" cy="-20" r="12" fill="#eab38c" />
            {/* Small golden feed gourd pouring pellets */}
            <ellipse cx="134" cy="-24" rx="14" ry="18" fill="#e29a3b" stroke="#9e6218" strokeWidth="2.2" transform="rotate(35, 134, -24)" />
          </>
        ) : mood === 'scheming' ? (
          <>
            <path d="M -44 -76 L -62 -24 L -24 -12" fill="none" stroke="#efe2c8" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 44 -76 L 78 -48 L 62 -106" fill="none" stroke="#fcf3df" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="-20" cy="-12" r="12" fill="#eab38c" />
            <circle cx="62" cy="-110" r="12" fill="#eab38c" />
          </>
        ) : (
          <>
            <path d="M -44 -76 L -60 -24 L -48 26" fill="none" stroke="#efe2c8" strokeWidth="22" strokeLinecap="round" />
            <path d="M 44 -76 L 76 -40 L 114 -48" fill="none" stroke="#fcf3df" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="118" cy="-48" r="12" fill="#eab38c" />
          </>
        )}

        {/* Head & Warm Sunlit Turban / Hair */}
        <g transform="translate(0, -6)">
          <rect x="-12" y="-134" width="24" height="24" rx="8" fill="#dca47d" />
          <ellipse cx="4" cy="-170" rx="38" ry="43" fill="#efb993" />
          {/* Stylish warm saffron-gold folded turban wrap */}
          <path
            d="M -38 -182 C -42 -218 -12 -234 14 -232 C 40 -230 50 -210 44 -184 C 24 -198 -8 -200 -38 -182 Z"
            fill="#e6a63e"
            stroke="#b5761c"
            strokeWidth="2.4"
          />
          <path d="M -30 -198 Q 6 -216 38 -196" fill="none" stroke="#fff0bf" strokeWidth="3.2" strokeLinecap="round" opacity="0.7" />
          <circle cx="-32" cy="-168" r="8.5" fill="#dfa780" />

          {/* Cheeky smart eyes & grin */}
          {mood === 'scheming' ? (
            <>
              <circle cx="15" cy="-170" r="4" fill="#241b15" />
              <circle cx="34" cy="-170" r="4" fill="#241b15" />
              <circle cx="17" cy="-172" r="1.5" fill="#ffffff" />
              <circle cx="36" cy="-172" r="1.5" fill="#ffffff" />
              <path d="M 8 -184 Q 16 -190 23 -183" fill="none" stroke="#3a281d" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M 27 -183 Q 35 -188 42 -184" fill="none" stroke="#3a281d" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M 12 -150 Q 26 -138 38 -152" fill="none" stroke="#7d3f2b" strokeWidth="3.4" strokeLinecap="round" />
            </>
          ) : mood === 'shrugging' ? (
            <>
              <circle cx="14" cy="-170" r="3.8" fill="#241b15" />
              <circle cx="33" cy="-170" r="3.8" fill="#241b15" />
              <line x1="7" y1="-182" x2="21" y2="-185" stroke="#3a281d" strokeWidth="3" strokeLinecap="round" />
              <line x1="27" y1="-185" x2="40" y2="-182" stroke="#3a281d" strokeWidth="3" strokeLinecap="round" />
              <path d="M 15 -148 Q 24 -144 34 -150" fill="none" stroke="#7d3f2b" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <path d="M 7 -172 Q 14 -179 21 -172" fill="none" stroke="#241b15" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M 27 -172 Q 34 -179 41 -172" fill="none" stroke="#241b15" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M 12 -151 Q 24 -139 36 -151" fill="none" stroke="#7d3f2b" strokeWidth="3.4" strokeLinecap="round" />
            </>
          )}
        </g>
      </g>
    </g>
  );
};

/**
 * 3. MODERN PROGRAMMER CHARACTER (Teal-mint hoodie, round glasses — all-new Ep07 modern cast!)
 */
export const ProgrammerCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  mood: 'scheming' | 'happy';
  seated?: boolean;
  frame?: number;
}> = ({ x, y, scale = 1, flipX = false, mood, seated = false, frame = 0 }) => {
  const typeBounce = seated && mood === 'scheming' ? Math.sin(frame * 0.7) * 4 : 0;
  return (
    <g transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}>
      {!seated && <ellipse cx="0" cy="228" rx="64" ry="14" fill="#7c8f88" opacity="0.22" />}
      {!seated && (
        <g>
          <path d="M -32 64 L -34 212 L -8 212 L -3 102 L 3 102 L 8 212 L 34 212 L 32 64 Z" fill="#3a4a58" />
          <rect x="-38" y="206" width="38" height="14" rx="7" fill="#eef4f2" stroke="#3a4a58" strokeWidth="2" />
          <rect x="4" y="206" width="40" height="14" rx="7" fill="#eef4f2" stroke="#3a4a58" strokeWidth="2" />
        </g>
      )}
      {/* Teal-mint cozy hoodie torso */}
      <path
        d="M -50 -80 C -50 -104 -28 -114 0 -114 C 28 -114 50 -104 50 -80 L 54 70 L -54 70 Z"
        fill="#4ea699"
      />
      {/* Hoodie drawstrings */}
      <line x1="-10" y1="-104" x2="-10" y2="-62" stroke="#eefaf7" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="10" y1="-104" x2="10" y2="-62" stroke="#eefaf7" strokeWidth="3.5" strokeLinecap="round" />

      {/* Arms */}
      {seated ? (
        <>
          <path
            d={`M -44 -70 L -24 -12 L 32 ${-4 + typeBounce}`}
            fill="none"
            stroke="#3f8f83"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={`M 44 -70 L 66 -14 L 96 ${-4 - typeBounce}`}
            fill="none"
            stroke="#4ea699"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="36" cy={-4 + typeBounce} r="11" fill="#f7cfb0" />
          <circle cx="100" cy={-4 - typeBounce} r="11" fill="#f7cfb0" />
        </>
      ) : (
        <>
          <path d="M -44 -72 C -60 -30 -56 16 -46 46" fill="none" stroke="#3f8f83" strokeWidth="22" strokeLinecap="round" />
          {/* Raised high-five arm! */}
          <path d="M 44 -72 L 86 -112 L 106 -160" fill="none" stroke="#4ea699" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="108" cy="-164" r="12" fill="#f7cfb0" />
        </>
      )}

      {/* Head & Round Glasses */}
      <g transform="translate(0, -4)">
        <rect x="-12" y="-134" width="24" height="24" rx="8" fill="#e5b390" />
        <ellipse cx="4" cy="-170" rx="38" ry="43" fill="#f9d2b4" />
        <path
          d="M -36 -174 C -38 -216 -4 -228 24 -220 C 42 -214 48 -196 40 -184 C 22 -198 0 -198 -18 -184 C -22 -168 -24 -156 -32 -154 Z"
          fill="#2f323a"
        />
        <circle cx="-32" cy="-168" r="8.5" fill="#ebb998" />
        {/* Round stylish glasses */}
        <circle cx="14" cy="-172" r="11" fill="#ffffff" fillOpacity="0.34" stroke="#2c3540" strokeWidth="2.6" />
        <circle cx="37" cy="-172" r="11" fill="#ffffff" fillOpacity="0.34" stroke="#2c3540" strokeWidth="2.6" />
        <line x1="25" y1="-172" x2="26" y2="-172" stroke="#2c3540" strokeWidth="2.6" />
        {mood === 'scheming' ? (
          <>
            <circle cx="16" cy="-172" r="3.4" fill="#1d2228" />
            <circle cx="39" cy="-172" r="3.4" fill="#1d2228" />
            <path d="M 6 -188 Q 14 -195 22 -186" fill="none" stroke="#2f323a" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="29" y1="-186" x2="44" y2="-188" stroke="#2f323a" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 14 -148 Q 27 -138 39 -152" fill="none" stroke="#85483a" strokeWidth="3.2" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M 8 -172 Q 14 -179 20 -172" fill="none" stroke="#1d2228" strokeWidth="3" strokeLinecap="round" />
            <path d="M 31 -172 Q 37 -179 43 -172" fill="none" stroke="#1d2228" strokeWidth="3" strokeLinecap="round" />
            <path d="M 13 -149 Q 25 -136 37 -149" fill="none" stroke="#85483a" strokeWidth="3.4" strokeLinecap="round" />
          </>
        )}
      </g>
    </g>
  );
};

/**
 * 4. MODERN MANAGER CHARACTER (Warm mustard knit vest over white shirt, upbeat & expressive)
 */
export const ManagerCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  mood: 'proud' | 'happy';
}> = ({ x, y, scale = 1, flipX = false, mood }) => (
  <g transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}>
    <ellipse cx="0" cy="232" rx="68" ry="14" fill="#8b7d6b" opacity="0.20" />
    <path d="M -34 66 L -36 218 L -8 218 L -3 102 L 3 102 L 8 218 L 36 218 L 34 66 Z" fill="#474e59" />
    <rect x="-40" y="212" width="40" height="15" rx="7" fill="#2c2620" />
    <rect x="6" y="212" width="42" height="15" rx="7" fill="#2c2620" />

    {/* Crisp white shirt + warm camel vest */}
    <path d="M -52 -84 C -52 -106 -30 -118 0 -118 C 30 -118 52 -106 52 -84 L 54 70 L -54 70 Z" fill="#c98e46" />
    <polygon points="-22,-116 22,-116 0,-60" fill="#fbfaf5" />
    <rect x="-54" y="60" width="108" height="12" rx="3" fill="#4a3828" />

    {/* Arms */}
    {mood === 'happy' ? (
      <>
        <path d="M -46 -76 C -62 -32 -58 14 -48 48" fill="none" stroke="#f4f1e8" strokeWidth="22" strokeLinecap="round" />
        <path d="M 46 -76 L 88 -114 L 106 -160" fill="none" stroke="#fbfaf5" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="108" cy="-164" r="12" fill="#f6c8a6" />
      </>
    ) : (
      <>
        <path d="M -46 -76 L -74 -26 L -46 12" fill="none" stroke="#f4f1e8" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 46 -76 L 80 -44 L 112 -64" fill="none" stroke="#fbfaf5" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="116" cy="-66" r="12" fill="#f6c8a6" />
      </>
    )}

    <g transform="translate(0, -6)">
      <rect x="-12" y="-134" width="24" height="24" rx="8" fill="#e5b18c" />
      <ellipse cx="4" cy="-170" rx="39" ry="44" fill="#f8cda9" />
      <path
        d="M -36 -174 C -38 -216 -8 -230 22 -224 C 42 -218 48 -200 42 -186 C 24 -200 2 -200 -18 -188 C -22 -172 -24 -160 -32 -156 Z"
        fill="#4f3d32"
      />
      <circle cx="-32" cy="-168" r="8.5" fill="#eab794" />
      <path d="M 8 -172 Q 15 -179 22 -172" fill="none" stroke="#2c221b" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 28 -172 Q 35 -179 42 -172" fill="none" stroke="#2c221b" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 13 -150 Q 25 -137 37 -150" fill="none" stroke="#854538" strokeWidth="3.4" strokeLinecap="round" />
    </g>
  </g>
);
