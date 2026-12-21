import React from 'react';

/**
 * Generates an accurate SVG path for a machined Swiss-horology gear wheel
 * with clean beveled trapezoidal teeth.
 */
export function buildGearPath(
  teeth: number,
  outerR: number,
  rootR: number,
  toothRatio = 0.42
): string {
  const step = (Math.PI * 2) / teeth;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const base = i * step;
    const a0 = base;
    const a1 = base + step * (0.5 - toothRatio * 0.58);
    const a2 = base + step * (0.5 - toothRatio * 0.36);
    const a3 = base + step * (0.5 + toothRatio * 0.36);
    const a4 = base + step * (0.5 + toothRatio * 0.58);
    const coords: Array<[number, number]> = [
      [Math.cos(a0) * rootR, Math.sin(a0) * rootR],
      [Math.cos(a1) * rootR, Math.sin(a1) * rootR],
      [Math.cos(a2) * outerR, Math.sin(a2) * outerR],
      [Math.cos(a3) * outerR, Math.sin(a3) * outerR],
      [Math.cos(a4) * rootR, Math.sin(a4) * rootR],
    ];
    for (let k = 0; k < coords.length; k++) {
      const [px, py] = coords[k];
      pts.push(`${i === 0 && k === 0 ? 'M' : 'L'} ${px.toFixed(2)} ${py.toFixed(2)}`);
    }
  }
  pts.push('Z');
  return pts.join(' ');
}

export type GearTone = 'cold' | 'gold' | 'litGold' | 'crimson' | 'ghost';

const GEAR_PALETTES: Record<
  GearTone,
  {
    fillTop: string;
    fillBot: string;
    rim: string;
    spoke: string;
    hub: string;
    glow: string;
  }
> = {
  cold: {
    fillTop: '#243042',
    fillBot: '#0f1622',
    rim: '#6e8eb4',
    spoke: '#182231',
    hub: '#7da1cb',
    glow: '#5d90c9',
  },
  gold: {
    fillTop: '#563c12',
    fillBot: '#211505',
    rim: '#f0c05a',
    spoke: '#2e1f08',
    hub: '#ffd97e',
    glow: '#f2b846',
  },
  litGold: {
    fillTop: '#b07b22',
    fillBot: '#4e3108',
    rim: '#fff0b8',
    spoke: '#6b450c',
    hub: '#fff8de',
    glow: '#ffd264',
  },
  crimson: {
    fillTop: '#481c24',
    fillBot: '#1d0a0e',
    rim: '#e06472',
    spoke: '#2a0f15',
    hub: '#ff7d8a',
    glow: '#e64958',
  },
  ghost: {
    fillTop: '#192230',
    fillBot: '#0c1119',
    rim: '#4f6888',
    spoke: '#111722',
    hub: '#6581a6',
    glow: '#5d84b5',
  },
};

/**
 * Precision Swiss-Horology Machined Gear Wheel
 * Uses pure radialGradient glow (ZERO clipped blur rectangles!) and crisp spoked cutouts.
 */
export const PrecisionGear: React.FC<{
  x: number;
  y: number;
  outerR: number;
  teeth?: number;
  spokes?: number;
  rotation?: number; // degrees
  tone?: GearTone;
  glowOpacity?: number;
  opacity?: number;
  uid: string;
}> = ({
  x,
  y,
  outerR,
  teeth = 16,
  spokes = 5,
  rotation = 0,
  tone = 'cold',
  glowOpacity = 0,
  opacity = 1,
  uid,
}) => {
  const pal = GEAR_PALETTES[tone];
  const toothDepth = Math.max(9, outerR * 0.13);
  const rootR = outerR - toothDepth;
  const innerRimR = rootR * 0.78;
  const hubR = rootR * 0.28;
  const gearPath = buildGearPath(teeth, outerR, rootR);

  // Build spoked inner cutouts using SVG evenodd compound path so background shows cleanly through!
  const holePaths: string[] = [];
  if (spokes > 0 && innerRimR - hubR > 16) {
    const spokeAngle = (Math.PI * 2) / spokes;
    const pad = 0.22; // angular half-width of each spoke arm
    for (let i = 0; i < spokes; i++) {
      const aStart = i * spokeAngle + pad;
      const aEnd = (i + 1) * spokeAngle - pad;
      if (aEnd <= aStart + 0.08) continue;
      const rIn = hubR + 8;
      const rOut = innerRimR - 5;
      const x1 = Math.cos(aStart) * rOut;
      const y1 = Math.sin(aStart) * rOut;
      const x2 = Math.cos(aEnd) * rOut;
      const y2 = Math.sin(aEnd) * rOut;
      const x3 = Math.cos(aEnd) * rIn;
      const y3 = Math.sin(aEnd) * rIn;
      const x4 = Math.cos(aStart) * rIn;
      const y4 = Math.sin(aStart) * rIn;
      const largeArc = aEnd - aStart > Math.PI ? 1 : 0;
      holePaths.push(
        `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rOut.toFixed(1)} ${rOut.toFixed(1)} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} A ${rIn.toFixed(1)} ${rIn.toFixed(1)} 0 ${largeArc} 0 ${x4.toFixed(1)} ${y4.toFixed(1)} Z`
      );
    }
  }
  const combinedPath = `${gearPath} ${holePaths.join(' ')}`;

  return (
    <g transform={`translate(${x}, ${y})`} opacity={opacity}>
      <defs>
        <linearGradient id={`gfill-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={pal.fillTop} />
          <stop offset="100%" stopColor={pal.fillBot} />
        </linearGradient>
        {glowOpacity > 0.01 && (
          <radialGradient id={`gglow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={pal.glow} stopOpacity={0.55 * glowOpacity} />
            <stop offset="52%" stopColor={pal.glow} stopOpacity={0.2 * glowOpacity} />
            <stop offset="100%" stopColor={pal.glow} stopOpacity="0" />
          </radialGradient>
        )}
      </defs>

      {glowOpacity > 0.01 && (
        <circle cx={0} cy={0} r={outerR * 1.65} fill={`url(#gglow-${uid})`} />
      )}

      <g transform={`rotate(${rotation.toFixed(2)})`}>
        {/* Main machined gear body with evenodd spoked cutouts */}
        <path
          d={combinedPath}
          fillRule="evenodd"
          fill={`url(#gfill-${uid})`}
          stroke={pal.rim}
          strokeWidth={Math.max(1.8, outerR * 0.018)}
          strokeOpacity={tone === 'litGold' ? 0.96 : 0.72}
          strokeLinejoin="round"
        />

        {/* Machined concentric chamfer ring */}
        <circle
          cx={0}
          cy={0}
          r={innerRimR}
          fill="none"
          stroke={pal.rim}
          strokeOpacity={tone === 'litGold' ? 0.65 : 0.36}
          strokeWidth={1.6}
        />

        {/* Central bearing collar & slotted precision watchmaker screw */}
        <circle
          cx={0}
          cy={0}
          r={hubR}
          fill={pal.spoke}
          stroke={pal.hub}
          strokeWidth={2.2}
          strokeOpacity={0.85}
        />
        <circle
          cx={0}
          cy={0}
          r={hubR * 0.48}
          fill={pal.fillTop}
          stroke={pal.hub}
          strokeWidth={1.6}
        />
        <line
          x1={-hubR * 0.34}
          y1={0}
          x2={hubR * 0.34}
          y2={0}
          stroke={pal.hub}
          strokeWidth={2}
          strokeLinecap="round"
        />
      </g>
    </g>
  );
};

/**
 * Empty Recessed Bearing Socket waiting for the Missing 10% Golden Master Gear
 */
export const GearSocket: React.FC<{
  x: number;
  y: number;
  radius: number;
  pulse?: number; // 0..1 gentle breathing highlight
  rotation?: number;
  uid: string;
}> = ({ x, y, radius, pulse = 0.5, rotation = 0, uid }) => {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <radialGradient id={`sockGlow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd770" stopOpacity={0.34 + 0.24 * pulse} />
          <stop offset="55%" stopColor="#e8a434" stopOpacity={0.12 + 0.08 * pulse} />
          <stop offset="100%" stopColor="#e8a434" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={0} cy={0} r={radius * 1.75} fill={`url(#sockGlow-${uid})`} />

      {/* Dark recessed cylindrical bearing pocket */}
      <circle
        cx={0}
        cy={0}
        r={radius * 0.94}
        fill="#05070b"
        stroke="#f5c962"
        strokeOpacity={0.48 + 0.32 * pulse}
        strokeWidth={2.4}
        strokeDasharray="14 10"
        transform={`rotate(${rotation.toFixed(1)})`}
      />
      <circle
        cx={0}
        cy={0}
        r={radius * 0.72}
        fill="none"
        stroke="#ffd97e"
        strokeOpacity={0.28 + 0.2 * pulse}
        strokeWidth={1.4}
      />

      {/* Precision center axle pin */}
      <circle cx={0} cy={0} r={14} fill="#1b1408" stroke="#ffe194" strokeWidth={2.2} />
      <circle cx={0} cy={0} r={5} fill="#fff3cc" />

      {/* Subtle crosshair ticks */}
      {[0, 90, 180, 270].map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <line
            x1={radius * 1.04}
            y1={0}
            x2={radius * 1.24}
            y2={0}
            stroke="#f5c962"
            strokeOpacity={0.62}
            strokeWidth={2}
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  );
};

/**
 * Cold, Airtight 100%-Sealed Matte-Steel Cube / Dossier Monolith
 * Represents an immaculate, finished-to-perfection deliverable that leaves ZERO room for participation.
 */
export const SealedMonolith: React.FC<{
  x: number;
  y: number;
  scale?: number;
  tiltDeg?: number;
  rejectProgress?: number; // 0..1 cold crimson rejection glaze
  show100Tag?: boolean;
  uid: string;
}> = ({
  x,
  y,
  scale = 1,
  tiltDeg = 0,
  rejectProgress = 0,
  show100Tag = true,
  uid,
}) => {
  const rp = Math.max(0, Math.min(1, rejectProgress));
  const rimCol = rp > 0.25 ? '#ff6472' : '#789ec8';

  return (
    <g transform={`translate(${x}, ${y}) rotate(${tiltDeg.toFixed(2)}) scale(${scale})`}>
      <defs>
        <linearGradient id={`monoTop-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#263345" />
          <stop offset="100%" stopColor="#121924" />
        </linearGradient>
        <linearGradient id={`monoLeft-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#192332" />
          <stop offset="100%" stopColor="#0a0f17" />
        </linearGradient>
        <linearGradient id={`monoRight-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#101824" />
          <stop offset="100%" stopColor="#06090e" />
        </linearGradient>
        <radialGradient id={`monoShadow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft grounded slate shadow */}
      <ellipse cx={0} cy={128} rx={210} ry={34} fill={`url(#monoShadow-${uid})`} />

      {/* Isometric Sealed Steel Cube (Zero seams, zero openings — cold fortress!) */}
      {/* Top face */}
      <polygon
        points="0,-136 168,-52 0,32 -168,-52"
        fill={`url(#monoTop-${uid})`}
        stroke={rimCol}
        strokeOpacity={0.55 + rp * 0.3}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Left face */}
      <polygon
        points="-168,-52 0,32 0,148 -168,64"
        fill={`url(#monoLeft-${uid})`}
        stroke={rimCol}
        strokeOpacity={0.42 + rp * 0.25}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Right face */}
      <polygon
        points="168,-52 0,32 0,148 168,64"
        fill={`url(#monoRight-${uid})`}
        stroke={rimCol}
        strokeOpacity={0.38 + rp * 0.25}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Razor-thin airtight horizontal seal band */}
      <polyline
        points="-168,4 0,88 168,4"
        fill="none"
        stroke={rimCol}
        strokeOpacity={0.48}
        strokeWidth="1.8"
      />
      {/* Central cold lock clasp */}
      <rect
        x={-16}
        y={72}
        width={32}
        height={30}
        rx={4}
        fill="#0b1018"
        stroke={rimCol}
        strokeWidth="2"
      />
      <circle cx={0} cy={87} r={4.5} fill={rimCol} />

      {/* Crisp minimal laser-etched "100%" on top face */}
      {show100Tag && (
        <g transform="translate(0, -52) scale(1, 0.56) rotate(-26)">
          <text
            x="0"
            y="14"
            textAnchor="middle"
            fill={rp > 0.35 ? '#ff7c88' : '#a8c6e8'}
            fillOpacity={0.85}
            fontFamily="Georgia, serif"
            fontWeight="700"
            fontSize="52"
            letterSpacing="4"
          >
            100%
          </text>
        </g>
      )}

      {/* Subtle crimson rejection slash X across right face when rejected */}
      {rp > 0.05 && (
        <g opacity={rp * 0.88}>
          <line
            x1={46}
            y1={28}
            x2={122}
            y2={76}
            stroke="#ff5464"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <line
            x1={122}
            y1={28}
            x2={46}
            y2={76}
            stroke="#ff5464"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
      )}
    </g>
  );
};

/**
 * Sleek Obsidian & Gold-Nib Architect Fountain Pen
 * Glides across the drafting blueprint to leave a single decisive luminous golden stroke.
 */
export const BrassFountainPen: React.FC<{
  tipX: number;
  tipY: number;
  angleDeg?: number;
  scale?: number;
  opacity?: number;
  uid: string;
}> = ({ tipX, tipY, angleDeg = -38, scale = 1, opacity = 1, uid }) => {
  return (
    <g
      transform={`translate(${tipX.toFixed(1)}, ${tipY.toFixed(1)}) rotate(${angleDeg}) scale(${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`penBody-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c2419" />
          <stop offset="45%" stopColor="#0d0b09" />
          <stop offset="100%" stopColor="#1e170e" />
        </linearGradient>
        <linearGradient id={`penNib-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff7dc" />
          <stop offset="55%" stopColor="#f4c45c" />
          <stop offset="100%" stopColor="#a66c18" />
        </linearGradient>
        <radialGradient id={`nibSpark-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff9e2" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#ffc84c" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffc84c" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Luminous gold ink spark right at the tip */}
      <circle cx={0} cy={0} r={24} fill={`url(#nibSpark-${uid})`} />

      {/* Sculpted gold nib */}
      <path
        d="M 0 0 L 42 -11 L 58 -7 L 58 7 L 42 11 Z"
        fill={`url(#penNib-${uid})`}
        stroke="#fff3cc"
        strokeWidth="1.2"
      />
      <line x1={6} y1={0} x2={34} y2={0} stroke="#382408" strokeWidth="1.5" />
      <circle cx={34} cy={0} r={2.6} fill="#382408" />

      {/* Brass collar ring */}
      <rect x={58} y={-9.5} width={14} height={19} rx={2} fill="#f0c058" />
      {/* Tapered obsidian barrel */}
      <path
        d="M 72 -10 L 280 -13 C 296 -13 306 -7 306 0 C 306 7 296 13 280 13 L 72 10 Z"
        fill={`url(#penBody-${uid})`}
        stroke="#e2b454"
        strokeOpacity="0.65"
        strokeWidth="1.6"
      />
      {/* Gold pocket clip */}
      <rect x={172} y={-15} width={96} height={4.5} rx={2} fill="#f2c460" />
    </g>
  );
};
