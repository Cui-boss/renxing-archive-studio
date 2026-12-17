import React from 'react';

/**
 * Museum-Grade Heavy Weathered Iron Anchor SVG
 * Centered around top shackle ring (0, -118) down to heavy curved crown & flukes (0, +138).
 */
export const WeatheredIronAnchor: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
  rimColor?: string;
  rimOpacity?: number;
  opacity?: number;
  uid?: string;
}> = ({
  x,
  y,
  scale = 1,
  rotation = 0,
  rimColor = '#7cb8e8',
  rimOpacity = 0.7,
  opacity = 1,
  uid = 'anc',
}) => {
  return (
    <g
      transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`ancBody-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#262c36" />
          <stop offset="45%" stopColor="#12161d" />
          <stop offset="100%" stopColor="#07090d" />
        </linearGradient>
        <filter id={`ancGlow-${uid}`} x="-120%" y="-120%" width="340%" height="340%">
          <feGaussianBlur stdDeviation="7" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Top Shackle Ring */}
      <circle
        cx="0"
        cy="-118"
        r="24"
        fill="none"
        stroke={`url(#ancBody-${uid})`}
        strokeWidth="12"
      />
      <circle
        cx="0"
        cy="-118"
        r="24"
        fill="none"
        stroke={rimColor}
        strokeOpacity={rimOpacity * 0.85}
        strokeWidth="2.4"
      />

      {/* Horizontal Heavy Iron Stock Crossbar */}
      <rect
        x="-74"
        y="-78"
        width="148"
        height="18"
        rx="6"
        fill={`url(#ancBody-${uid})`}
        stroke={rimColor}
        strokeOpacity={rimOpacity * 0.68}
        strokeWidth="2.2"
      />
      <circle cx="-74" cy="-69" r="12" fill="#171b22" stroke={rimColor} strokeOpacity={rimOpacity * 0.72} strokeWidth="2" />
      <circle cx="74" cy="-69" r="12" fill="#171b22" stroke={rimColor} strokeOpacity={rimOpacity * 0.72} strokeWidth="2" />

      {/* Central Tapered Shank */}
      <path
        d="M -11 -96 L 11 -96 L 18 96 L -18 96 Z"
        fill={`url(#ancBody-${uid})`}
        stroke={rimColor}
        strokeOpacity={rimOpacity * 0.65}
        strokeWidth="2.2"
      />

      {/* Heavy Curved Arms + Sharp Barbed Flukes */}
      <path
        d="M -118 22 L -144 48 L -116 58 C -98 106 -54 134 0 138 C 54 134 98 106 116 58 L 144 48 L 118 22 L 94 42 C 78 86 44 106 0 108 C -44 106 -78 86 -94 42 Z"
        fill={`url(#ancBody-${uid})`}
        stroke={rimColor}
        strokeOpacity={rimOpacity * 0.88}
        strokeWidth="2.8"
        filter={`url(#ancGlow-${uid})`}
      />

      {/* Bottom Crown Boss */}
      <circle
        cx="0"
        cy="122"
        r="14"
        fill="#0d1016"
        stroke={rimColor}
        strokeOpacity={rimOpacity * 0.65}
        strokeWidth="2"
      />
    </g>
  );
};

/**
 * Interlocking Heavy Iron Chain Links rendered between (x1, y1) and (x2, y2).
 */
export const IronChainLine: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  linkLength?: number;
  thickness?: number;
  rimColor?: string;
  rimOpacity?: number;
  tremor?: number;
  frame?: number;
  opacity?: number;
}> = ({
  x1,
  y1,
  x2,
  y2,
  linkLength = 34,
  thickness = 6,
  rimColor = '#89bfe8',
  rimOpacity = 0.62,
  tremor = 0,
  frame = 0,
  opacity = 1,
}) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  if (dist < 6) return null;

  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  const step = linkLength * 0.68;
  const count = Math.max(1, Math.floor(dist / step));

  const links = [];
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const isFlat = i % 2 === 0;
    const jitter = tremor > 0 ? Math.sin(frame * 1.9 + i * 2.3) * tremor : 0;
    const lx = x1 + dx * t + jitter;
    const ly = y1 + dy * t;

    links.push(
      <g key={i} transform={`translate(${lx.toFixed(1)}, ${ly.toFixed(1)}) rotate(${angle.toFixed(1)})`}>
        {isFlat ? (
          <>
            <rect
              x={-linkLength * 0.5}
              y={-linkLength * 0.25}
              width={linkLength}
              height={linkLength * 0.5}
              rx={linkLength * 0.24}
              fill="none"
              stroke="#12161e"
              strokeWidth={thickness + 2.5}
            />
            <rect
              x={-linkLength * 0.5}
              y={-linkLength * 0.25}
              width={linkLength}
              height={linkLength * 0.5}
              rx={linkLength * 0.24}
              fill="none"
              stroke={rimColor}
              strokeOpacity={rimOpacity}
              strokeWidth={thickness * 0.45}
            />
          </>
        ) : (
          <>
            <line
              x1={-linkLength * 0.46}
              y1={0}
              x2={linkLength * 0.46}
              y2={0}
              stroke="#0c0f15"
              strokeWidth={thickness + 3.5}
              strokeLinecap="round"
            />
            <line
              x1={-linkLength * 0.42}
              y1={-1.2}
              x2={linkLength * 0.42}
              y2={-1.2}
              stroke={rimColor}
              strokeOpacity={rimOpacity * 0.85}
              strokeWidth={thickness * 0.36}
              strokeLinecap="round"
            />
          </>
        )}
      </g>
    );
  }

  return <g opacity={opacity}>{links}</g>;
};

/**
 * Seamless Movie-Poster Anatomical Human Silhouette (ZERO segmented joints / capsule parts!)
 * Each pose is a single unified organic silhouette path with directional outer rim-lighting ONLY:
 *  - 'clinging':  Submerged diver pulled head-first/diagonally downward, natural hair/coat streaming up,
 *                 both hands clasping the iron chain at (0, +115).
 *  - 'ascending': Graceful weightless underwater figure rising effortlessly toward the golden surface,
 *                 head tilted toward light, soft coat flowing below, arms opening in release.
 *  - 'shore':     Sculpted standing profile in a wind-swept trench coat looking LEFT toward the golden dawn sun,
 *                 with razor-fine amber rim-light kissing ONLY the sun-facing left contour!
 */
export const AbyssalHumanSilhouette: React.FC<{
  x: number;
  y: number;
  scale?: number;
  pose: 'clinging' | 'ascending' | 'shore';
  rimColor?: string;
  rimOpacity?: number;
  frame?: number;
  uid?: string;
}> = ({
  x,
  y,
  scale = 1,
  pose,
  rimColor = '#88c5f5',
  rimOpacity = 0.85,
  frame = 0,
  uid = 'hum',
}) => {
  const drift = Math.sin(frame * 0.065) * 4.5;
  const hairWave = Math.cos(frame * 0.08) * 3;

  // Unified seamless organic paths (NO internal joint borders!)
  const clingingBody = `
    M 6 116
    C -4 118 -14 114 -16 104
    L -18 58
    C -22 46 -32 32 -38 14
    C -56 -12 ${-74 + drift} -42 ${-78 + drift} -84
    C -62 -68 -50 -46 -40 -26
    L -58 -76
    C -62 -92 -52 -118 -40 -142
    C -34 -148 -24 -144 -26 -134
    L -34 -94
    L -18 -44
    L -14 -92
    C -12 -112 -2 -128 8 -140
    C 16 -144 24 -138 20 -128
    L 6 -82
    L 16 -24
    C 26 -6 36 16 40 36
    C 48 40 54 48 54 58
    C 54 72 44 82 32 82
    C 24 82 18 76 16 70
    L 14 104
    C 14 112 10 115 6 116 Z
  `;

  // Directional top-back & head rim only (lit from overhead water surface!)
  const clingingRim = `
    M -74 ${-78 + drift * 0.2}
    C -56 -32 -42 -4 -34 16
    M -38 -140 L -56 -82 L -36 -28
    M 16 -136 L 6 -82 L 18 -22 C 28 -4 38 18 42 36 C 52 40 56 50 54 62
  `;

  const ascendingBody = `
    M 0 -116
    C 14 -116 23 -104 22 -88
    C 22 -76 16 -66 10 -62
    C 18 -56 26 -52 38 -42
    C 60 -24 80 -4 96 14
    C 100 19 94 26 88 23
    C 68 10 50 -6 30 -20
    C 28 4 26 26 30 50
    C 36 80 42 108 32 146
    C 24 148 16 142 18 132
    L 22 92
    L 8 56
    L -4 56
    L -12 104
    L -22 154
    C -26 162 -36 160 -36 150
    L -26 98
    C -38 112 ${-52 + drift} 126 ${-60 + drift} 138
    C -56 104 -46 66 -32 24
    C -30 4 -28 -8 -30 -20
    C -50 -6 -68 10 -88 24
    C -95 27 -100 20 -96 14
    C -78 -6 -58 -26 -38 -42
    C -26 -52 -18 -56 -10 -62
    C -17 -68 -22 -78 -22 -90
    C -22 -106 -12 -116 0 -116 Z
  `;

  // Top crown, shoulders & open arms catching warm overhead golden sunlight!
  const ascendingRim = `
    M -94 14 C -76 -8 -56 -28 -36 -44 C -24 -53 -16 -58 -10 -64
    C -18 -72 -22 -84 -21 -96 C -19 -110 -10 -116 0 -116
    C 12 -116 22 -106 22 -90 C 22 -80 18 -70 10 -64
    C 18 -58 26 -52 38 -42 C 58 -26 78 -6 94 14
  `;

  // Sculpted standing human profile facing LEFT toward the golden dawn sun!
  // Real forehead, nose bridge, chin, throat, chest, flowing trench coat & relaxed stance.
  const shoreBody = `
    M -14 -286
    C -2 -294 16 -292 24 -278
    C 30 -266 28 -248 20 -238
    L 20 -224
    C 32 -216 40 -202 42 -182
    C 46 -144 ${58 + drift * 0.9} -98 ${66 + drift * 1.1} -58
    L 26 -58
    L 24 -4
    C 24 0 18 2 10 2
    L 6 2
    L 6 -58
    L -6 -58
    L -14 -4
    C -16 0 -26 2 -32 2
    L -32 -4
    L -22 -58
    L -32 -58
    C -34 -102 -32 -148 -28 -186
    C -26 -204 -20 -216 -12 -224
    L -12 -236
    C -18 -236 -23 -240 -24 -246
    C -26 -250 -24 -254 -28 -258
    C -30 -261 -26 -266 -24 -272
    C -24 -279 -20 -284 -14 -286 Z
  `;

  // Sun-facing LEFT profile edge ONLY (creates genuine volumetric backlight, zero blocky box outline!)
  const shoreSunRim = `
    M 14 -290
    C 2 -294 -12 -290 -18 -282
    C -24 -276 -24 -268 -28 -260
    C -25 -254 -25 -246 -22 -240
    L -12 -236 L -12 -224
    C -22 -214 -28 -202 -29 -182
    C -33 -144 -34 -102 -32 -58
    M -22 -58 L -32 -4
  `;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id={`humBody-${uid}`} x1="0" y1="0" x2="1" y2="0.8">
          <stop offset="0%" stopColor="#161b24" />
          <stop offset="45%" stopColor="#090c12" />
          <stop offset="100%" stopColor="#040508" />
        </linearGradient>
        <filter id={`humRim-${uid}`} x="-120%" y="-120%" width="340%" height="340%">
          <feGaussianBlur stdDeviation="5.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {pose === 'clinging' && (
        <g>
          {/* Unified organic silhouette fill */}
          <path d={clingingBody} fill={`url(#humBody-${uid})`} />
          {/* Subtle drifting hair strand */}
          <path
            d={`M 42 42 C 56 26 ${64 + hairWave} 8 ${60 + hairWave} -10`}
            fill="none"
            stroke="#0b0f17"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Overhead directional caustic rim light */}
          <path
            d={clingingRim}
            fill="none"
            stroke={rimColor}
            strokeOpacity={rimOpacity * 0.82}
            strokeWidth="2.8"
            strokeLinecap="round"
            filter={`url(#humRim-${uid})`}
          />
        </g>
      )}

      {pose === 'ascending' && (
        <g>
          {/* Unified organic buoyant silhouette */}
          <path d={ascendingBody} fill={`url(#humBody-${uid})`} />
          {/* Warm golden sunlit top rim highlight (crown, shoulders & outstretched arms) */}
          <path
            d={ascendingRim}
            fill="none"
            stroke={rimColor}
            strokeOpacity={rimOpacity * 0.92}
            strokeWidth="4.2"
            strokeLinecap="round"
            filter={`url(#humRim-${uid})`}
          />
          <path
            d={ascendingRim}
            fill="none"
            stroke="#fff9ea"
            strokeOpacity={rimOpacity * 0.72}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>
      )}

      {pose === 'shore' && (
        <g>
          {/* Soft dark ground anchor shadow */}
          <ellipse cx="-2" cy="3" rx="48" ry="8" fill="#020204" opacity="0.92" />
          {/* Unified natural wind-swept trench coat standing profile */}
          <path d={shoreBody} fill="#06070a" />
          {/* Subtle ambient shadow crease on coat back */}
          <path
            d={`M 36 -180 C 42 -140 ${52 + drift * 0.8} -98 ${60 + drift} -60`}
            fill="none"
            stroke={rimColor}
            strokeOpacity={rimOpacity * 0.16}
            strokeWidth="1.6"
          />
          {/* Blazing golden dawn rim-light strictly along sun-facing LEFT profile! */}
          <path
            d={shoreSunRim}
            fill="none"
            stroke={rimColor}
            strokeOpacity={rimOpacity * 0.88}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={`url(#humRim-${uid})`}
          />
          <path
            d={shoreSunRim}
            fill="none"
            stroke="#fffaf0"
            strokeOpacity={rimOpacity * 0.85}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
    </g>
  );
};
