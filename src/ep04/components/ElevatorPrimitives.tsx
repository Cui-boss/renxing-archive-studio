import React from 'react';

/**
 * 1. BESPOKE METALLIC ELEVATOR / SUBWAY SCREEN DOORS (Front Architectural View)
 * Crisp brushed stainless-steel panels, beveled jambs, optional minimalist overhead floor LED indicator,
 * and glowing center seam — ZERO clutter, cinematic A24 minimalism!
 */
export const MetallicElevatorDoors: React.FC<{
  openRatio: number; // 0 = closed tight, 1 = fully parted
  doorLeftX?: number;
  doorRightX?: number;
  doorTopY?: number;
  doorBottomY?: number;
  tone?: 'cold' | 'gold' | 'crimson';
  floorNumber?: string | null; // pass null to hide overhead badge (e.g. serene poetic finale)
  seamGlow?: number; // 0..1 glow leaking through the center seam even when closed
  uid?: string;
  children?: React.ReactNode;
}> = ({
  openRatio,
  doorLeftX = 530,
  doorRightX = 1390,
  doorTopY = 175,
  doorBottomY = 790,
  tone = 'cold',
  floorNumber = '12',
  seamGlow = 0.25,
  uid = 'elev',
  children,
}) => {
  const clamped = Math.max(0, Math.min(1, openRatio));
  const totalW = doorRightX - doorLeftX;
  const halfW = totalW / 2;
  const h = doorBottomY - doorTopY;
  const cx = (doorLeftX + doorRightX) / 2;
  const slideDist = clamped * (halfW - 14);

  const accentHex = tone === 'gold' ? '#ffd470' : tone === 'crimson' ? '#ff6874' : '#8ac4f4';
  const interiorTop = tone === 'gold' ? '#382409' : tone === 'crimson' ? '#240c10' : '#0f1c2e';
  const interiorBot = tone === 'gold' ? '#120b04' : tone === 'crimson' ? '#0b0507' : '#050911';

  return (
    <g>
      <defs>
        <clipPath id={`${uid}-openingClip`}>
          <rect x={doorLeftX} y={doorTopY} width={totalW} height={h} />
        </clipPath>
        <linearGradient id={`${uid}-interior`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={interiorTop} />
          <stop offset="100%" stopColor={interiorBot} />
        </linearGradient>
        <linearGradient id={`${uid}-steelL`} x1="0" y1="0" x2="1" y2="0.15">
          <stop offset="0%" stopColor="#0c1017" />
          <stop offset="48%" stopColor="#171e29" />
          <stop offset="86%" stopColor="#0f141d" />
          <stop offset="100%" stopColor="#252f3d" />
        </linearGradient>
        <linearGradient id={`${uid}-steelR`} x1="1" y1="0" x2="0" y2="0.15">
          <stop offset="0%" stopColor="#0c1017" />
          <stop offset="48%" stopColor="#171e29" />
          <stop offset="86%" stopColor="#0f141d" />
          <stop offset="100%" stopColor="#252f3d" />
        </linearGradient>
        <linearGradient id={`${uid}-frame`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c3544" />
          <stop offset="50%" stopColor="#141922" />
          <stop offset="100%" stopColor="#090c11" />
        </linearGradient>
      </defs>

      {/* Interior Cabin Backdrop + Clipped Interior Artwork */}
      <g clipPath={`url(#${uid}-openingClip)`}>
        <rect x={doorLeftX} y={doorTopY} width={totalW} height={h} fill={`url(#${uid}-interior)`} />
        {/* Cabin ceiling linear fixture */}
        <rect
          x={doorLeftX + 110}
          y={doorTopY + 12}
          width={totalW - 220}
          height="5"
          rx="2.5"
          fill={accentHex}
          opacity={tone === 'gold' ? 0.8 : 0.45}
        />
        <line
          x1={doorLeftX + 64}
          y1={doorTopY + 46}
          x2={doorLeftX + 64}
          y2={doorBottomY}
          stroke={accentHex}
          strokeOpacity="0.14"
          strokeWidth="1.5"
        />
        <line
          x1={doorRightX - 64}
          y1={doorTopY + 46}
          x2={doorRightX - 64}
          y2={doorBottomY}
          stroke={accentHex}
          strokeOpacity="0.14"
          strokeWidth="1.5"
        />
        {children}

        {/* Left Sliding Brushed-Steel Door Leaf */}
        <g transform={`translate(${-slideDist}, 0)`}>
          <rect x={doorLeftX} y={doorTopY} width={halfW} height={h} fill={`url(#${uid}-steelL)`} />
          <rect x={doorLeftX + halfW * 0.34} y={doorTopY} width="28" height={h} fill={accentHex} opacity="0.045" />
          <line
            x1={cx - 1.5}
            y1={doorTopY}
            x2={cx - 1.5}
            y2={doorBottomY}
            stroke={accentHex}
            strokeOpacity={0.35 + seamGlow * 0.55}
            strokeWidth="2.4"
          />
        </g>

        {/* Right Sliding Brushed-Steel Door Leaf */}
        <g transform={`translate(${slideDist}, 0)`}>
          <rect x={cx} y={doorTopY} width={halfW} height={h} fill={`url(#${uid}-steelR)`} />
          <rect x={cx + halfW * 0.56} y={doorTopY} width="28" height={h} fill={accentHex} opacity="0.045" />
          <line
            x1={cx + 1.5}
            y1={doorTopY}
            x2={cx + 1.5}
            y2={doorBottomY}
            stroke={accentHex}
            strokeOpacity={0.35 + seamGlow * 0.55}
            strokeWidth="2.4"
          />
        </g>
      </g>

      {/* Center Seam Glow Bleed when doors are narrow or closed */}
      {clamped < 0.08 && seamGlow > 0.05 && (
        <rect
          x={cx - 3}
          y={doorTopY + 4}
          width="6"
          height={h - 8}
          fill={accentHex}
          opacity={seamGlow * 0.85}
        />
      )}

      {/* Heavy Architectural Outer Door Portal Jamb */}
      <rect x={doorLeftX - 24} y={doorTopY - 22} width="24" height={h + 22} fill={`url(#${uid}-frame)`} />
      <rect x={doorRightX} y={doorTopY - 22} width="24" height={h + 22} fill={`url(#${uid}-frame)`} />
      <rect x={doorLeftX - 24} y={doorTopY - 22} width={totalW + 48} height="22" fill={`url(#${uid}-frame)`} />
      <path
        d={`M ${doorLeftX} ${doorBottomY} L ${doorLeftX} ${doorTopY} L ${doorRightX} ${doorTopY} L ${doorRightX} ${doorBottomY}`}
        fill="none"
        stroke={accentHex}
        strokeOpacity={tone === 'gold' ? 0.65 : 0.34}
        strokeWidth="2"
      />

      {/* Optional Minimalist Floor Indicator Panel Above Door */}
      {floorNumber !== null && (
        <g transform={`translate(${cx}, ${doorTopY - 54})`}>
          <rect
            x="-60"
            y="-21"
            width="120"
            height="38"
            rx="6"
            fill="#070a0f"
            stroke={accentHex}
            strokeOpacity="0.48"
            strokeWidth="1.4"
          />
          <text
            x="0"
            y="7"
            textAnchor="middle"
            fill={accentHex}
            fontFamily="Georgia, monospace"
            fontWeight="700"
            fontSize="24"
            letterSpacing="4"
            opacity="0.92"
          >
            {floorNumber}
          </text>
        </g>
      )}
    </g>
  );
};

/**
 * 2. CINEMA-GRADE ANATOMICAL URBAN TRENCH-COAT SILHOUETTE
 * Real human proportions: sculpted cranium, joined neck, tailored broad coat shoulders,
 * natural tapered coat hem, separated legs & subtle rim highlight along upper silhouette ONLY!
 */
export const MetroCommuterSilhouette: React.FC<{
  x: number;
  y: number; // floor foot line
  scale?: number;
  pose?: 'stand' | 'hesitate' | 'stride' | 'crowd';
  rimColor?: string;
  rimOpacity?: number;
  fillColor?: string;
  opacity?: number;
  facing?: 'left' | 'right';
  uid?: string;
}> = ({
  x,
  y,
  scale = 1,
  pose = 'stand',
  rimColor = '#93c9f6',
  rimOpacity = 0.78,
  fillColor = '#06080d',
  opacity = 1,
  facing = 'right',
  uid = 'com',
}) => {
  const flip = facing === 'left' ? -1 : 1;

  // Tailored full-body anatomical silhouette paths (head + neck + shoulders + trench coat + legs)
  const bodyPath =
    pose === 'hesitate'
      ? // Slightly hunched forward, cautious tentative lean
        'M -24 -4 L -26 -88 L -34 -92 L -36 -178 C -36 -212 -24 -236 -8 -244 L -4 -258 C -15 -266 -17 -284 -10 -296 C -3 -308 15 -310 25 -298 C 35 -286 33 -266 20 -256 L 16 -242 C 32 -234 44 -216 48 -188 L 52 -132 L 34 -128 L 30 -90 L 22 -4 L 4 -4 L 0 -84 L -6 -84 L -8 -4 Z'
      : pose === 'stride'
      ? // Confident upright broad-shouldered trench-coat stride walking forward
        'M -42 -4 L -28 -88 L -46 -94 L -44 -198 C -42 -224 -26 -240 -12 -245 L -11 -261 C -21 -270 -23 -288 -16 -302 C -9 -314 9 -314 16 -302 C 23 -288 21 -270 11 -261 L 12 -245 C 26 -240 42 -224 44 -198 L 46 -94 L 28 -88 L 42 -4 L 20 -4 L 5 -86 L -5 -86 L -20 -4 Z'
      : // Poised, upright architectural tailored coat stance (stand / crowd)
        'M -28 -4 L -26 -90 L -42 -96 L -44 -200 C -42 -226 -26 -240 -11 -245 L -10 -261 C -20 -270 -22 -288 -15 -302 C -8 -314 8 -314 15 -302 C 22 -288 20 -270 10 -261 L 11 -245 C 26 -240 42 -226 44 -200 L 42 -96 L 26 -90 L 28 -4 L 10 -4 L 4 -88 L -4 -88 L -10 -4 Z';

  // Delicate backlit rim highlight strictly tracing crown -> neck -> coat shoulders & upper sleeves
  const rimPath =
    pose === 'hesitate'
      ? 'M -35 -164 L -36 -178 C -36 -212 -24 -236 -8 -244 L -4 -258 C -15 -266 -17 -284 -10 -296 C -3 -308 15 -310 25 -298 C 35 -286 33 -266 20 -256 L 16 -242 C 32 -234 44 -216 48 -188 L 50 -152'
      : 'M -43 -158 L -44 -200 C -42 -226 -26 -240 -11 -245 L -10 -261 C -20 -270 -22 -288 -15 -302 C -8 -314 8 -314 15 -302 C 22 -288 20 -270 10 -261 L 11 -245 C 26 -240 42 -226 44 -200 L 43 -158';

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flip}, ${scale})`} opacity={opacity}>
      <defs>
        <linearGradient id={`${uid}-coatFade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={fillColor} stopOpacity="1" />
          <stop offset="76%" stopColor={fillColor} stopOpacity="0.96" />
          <stop offset="100%" stopColor={fillColor} stopOpacity="0.06" />
        </linearGradient>
        <radialGradient id={`${uid}-backRim`} cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor={rimColor} stopOpacity={rimOpacity * 0.14} />
          <stop offset="45%" stopColor={rimColor} stopOpacity={rimOpacity * 0.04} />
          <stop offset="100%" stopColor={rimColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle ambient backlight halo behind shoulders */}
      {pose !== 'crowd' && <ellipse cx="0" cy="-215" rx="115" ry="145" fill={`url(#${uid}-backRim)`} />}

      {/* Soft grounded shadow */}
      <ellipse cx="0" cy="4" rx={pose === 'stride' ? 52 : 38} ry="7.5" fill="#010204" opacity="0.72" />

      {/* Natural tailored human coat silhouette */}
      <path d={bodyPath} fill={pose === 'crowd' ? `url(#${uid}-coatFade)` : fillColor} />

      {/* Crisp upper-body & crown cinema backlight rim (NEVER flat bottom edge!) */}
      <path
        d={rimPath}
        fill="none"
        stroke={rimColor}
        strokeWidth="2.4"
        strokeOpacity={rimOpacity * 0.88}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
};

/**
 * 3. ARCHITECTURAL TOP-DOWN HUMAN FIGURE (Overhead Cinema Pre-Viz Style)
 * Authentic top-down human anatomy: realistic shoulder slope, slight forward arms, offset crown & hair shading,
 * feathered radial aura (NEVER looks like an eyeball, NEVER has a hard circle sticker!).
 */
export const OverheadPersonToken: React.FC<{
  x: number;
  y: number;
  rotation?: number; // degrees, 0 = facing UP (-Y)
  scale?: number;
  tone?: 'cold' | 'gold' | 'crimson' | 'yielding';
  glow?: number;
  opacity?: number;
  uid?: string;
}> = ({
  x,
  y,
  rotation = 0,
  scale = 1,
  tone = 'cold',
  glow = 0,
  opacity = 1,
  uid = 'ov',
}) => {
  const stroke =
    tone === 'gold'
      ? '#ffd978'
      : tone === 'crimson'
      ? '#ff6e7a'
      : tone === 'yielding'
      ? '#e6c280'
      : '#85b9e6';
  const bodyFill =
    tone === 'gold'
      ? '#261807'
      : tone === 'crimson'
      ? '#220b10'
      : tone === 'yielding'
      ? '#161a24'
      : '#0c1320';
  const headFill =
    tone === 'gold'
      ? '#140d04'
      : tone === 'crimson'
      ? '#130609'
      : '#070b12';

  const gradId = `ovAura-${uid}-${tone}`;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`} opacity={opacity}>
      <defs>
        <radialGradient id={gradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={stroke} stopOpacity={Math.min(0.42, glow * 0.36)} />
          <stop offset="48%" stopColor={stroke} stopOpacity={Math.min(0.16, glow * 0.14)} />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Smooth feathered radial aura under hero (ZERO hard-edge circle sticker!) */}
      {glow > 0.02 && <circle cx="0" cy="0" r={66 + glow * 38} fill={`url(#${gradId})`} />}

      {/* Soft ground shadow */}
      <ellipse cx="0" cy="7" rx="34" ry="18" fill="#010204" opacity="0.62" />

      {/* Natural top-down human shoulders & subtly angled arms (crescent-arch silhouette, NOT an eyeball!) */}
      <path
        d="M -32 8 C -36 -2 -30 -16 -16 -17 L 16 -17 C 30 -16 36 -2 32 8 C 28 15 18 11 14 7 L -14 7 C -18 11 -28 15 -32 8 Z"
        fill={bodyFill}
        stroke={stroke}
        strokeWidth={tone === 'gold' ? 2.4 : 1.7}
        strokeOpacity={tone === 'gold' ? 0.96 : tone === 'yielding' ? 0.7 : 0.56}
        strokeLinejoin="round"
      />

      {/* Sculpted top-down head crown slightly forward of shoulder line */}
      <ellipse
        cx="0"
        cy="-7"
        rx="13.5"
        ry="15.5"
        fill={headFill}
        stroke={stroke}
        strokeWidth={tone === 'gold' ? 2.4 : 1.7}
        strokeOpacity={tone === 'gold' ? 1 : 0.78}
      />

      {/* Subtle directional brow/shoulder light highlight showing facing direction (-Y) */}
      <path
        d="M -10 -15 A 13 14 0 0 1 10 -15"
        fill="none"
        stroke={tone === 'gold' ? '#fff8df' : stroke}
        strokeWidth={tone === 'gold' ? 2.6 : 1.6}
        strokeOpacity={tone === 'gold' ? 0.95 : 0.52}
        strokeLinecap="round"
      />
    </g>
  );
};
