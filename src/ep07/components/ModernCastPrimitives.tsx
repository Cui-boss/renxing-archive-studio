import React from 'react';

/**
 * All-new Contemporary Home & Couple Cast for Episode 07 (100% distinct outfits & hair from Ep06!)
 *  - HomeParentCharacter: Warm olive cardigan + cream tee, neat short hair
 *  - PlayfulKidCharacter: Coral-striped shirt + sky denim overalls, cute curly tuft
 *  - CouplePartnerA / CouplePartnerB: Sunlit modern dining duo (lavender-rose knit & chambray shirt)
 */

export const HomeParentCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  mood: 'tired' | 'warm';
  kneeling?: boolean;
  holdingCandy?: boolean;
}> = ({ x, y, scale = 1, flipX = false, mood, kneeling = false, holdingCandy = false }) => (
  <g transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}>
    <ellipse cx="0" cy={kneeling ? 132 : 226} rx="68" ry="14" fill="#8b7d6b" opacity="0.20" />

    {kneeling ? (
      <g>
        {/* Natural warm kneeling posture */}
        <path d="M -38 56 L -54 118 L 28 122 L 32 98 L -18 96 L -12 56 Z" fill="#5b6254" />
        <path d="M -8 56 L 34 72 L 20 122 L -4 120 L 6 88 L -18 74 Z" fill="#6b7463" />
        <rect x="-64" y="108" width="32" height="14" rx="7" fill="#c7956d" />
        <rect x="6" y="110" width="34" height="14" rx="7" fill="#d9a87e" />
      </g>
    ) : (
      <g>
        <path d="M -34 62 L -36 212 L -8 212 L -3 102 L 3 102 L 8 212 L 36 212 L 34 62 Z" fill="#5b6254" />
        <rect x="-40" y="206" width="38" height="14" rx="7" fill="#c7956d" />
        <rect x="6" y="206" width="40" height="14" rx="7" fill="#c7956d" />
      </g>
    )}

    {/* Cream tee + warm olive cardigan */}
    <path d="M -48 -80 C -48 -102 -28 -112 0 -112 C 28 -112 48 -102 48 -80 L 52 68 L -52 68 Z" fill="#faf4e6" />
    <path d="M -48 -82 L -14 -110 L -14 68 L -52 68 Z" fill="#7c9674" />
    <path d="M 48 -82 L 14 -110 L 14 68 L 52 68 Z" fill="#7c9674" />

    {/* Arms */}
    {holdingCandy ? (
      <>
        <path d="M -44 -72 L -62 -22 L -44 16" fill="none" stroke="#6f8768" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 44 -72 L 84 -30 L 118 -14" fill="none" stroke="#7c9674" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="122" cy="-12" r="11" fill="#f7cfb0" />
        {/* Bright pink-amber swirl lollipop! */}
        <g transform="translate(132, -26) rotate(22)">
          <line x1="0" y1="0" x2="0" y2="38" stroke="#fff8ec" strokeWidth="5" strokeLinecap="round" />
          <circle cx="0" cy="-14" r="18" fill="#f27272" stroke="#c94646" strokeWidth="2.4" />
          <path d="M 0 -14 C 6 -14 8 -8 2 -6 C -6 -4 -10 -14 -4 -20 C 4 -26 14 -18 12 -8" fill="none" stroke="#fff5e4" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      </>
    ) : mood === 'warm' ? (
      <>
        <path d="M -44 -72 C -56 -28 -50 14 -38 40" fill="none" stroke="#6f8768" strokeWidth="20" strokeLinecap="round" />
        {/* Raised warm high-five hand */}
        <path d="M 44 -72 L 84 -92 L 108 -134" fill="none" stroke="#7c9674" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="110" cy="-138" r="11.5" fill="#f7cfb0" />
      </>
    ) : (
      <>
        <path d="M -44 -72 L -60 -20 L -48 28" fill="none" stroke="#6f8768" strokeWidth="20" strokeLinecap="round" />
        <path d="M 44 -72 L 60 -20 L 48 28" fill="none" stroke="#7c9674" strokeWidth="20" strokeLinecap="round" />
      </>
    )}

    {/* Head */}
    <g transform={`translate(0, ${mood === 'tired' ? 8 : 0}) rotate(${mood === 'tired' ? 8 : 0}, 0, -118)`}>
      <rect x="-11" y="-132" width="22" height="24" rx="8" fill="#e6b492" />
      <ellipse cx="4" cy="-168" rx="37" ry="42" fill="#fad2b4" />
      {/* Warm espresso short bob hair with side bun */}
      <circle cx="-34" cy="-188" r="15" fill="#4e382b" />
      <path
        d="M -34 -170 C -36 -212 -4 -224 24 -216 C 40 -210 44 -192 38 -180 C 20 -194 0 -194 -16 -180 C -20 -164 -22 -152 -32 -148 Z"
        fill="#4e382b"
      />
      <circle cx="-30" cy="-166" r="8" fill="#ebb998" />

      {mood === 'tired' ? (
        <>
          <line x1="7" y1="-170" x2="21" y2="-168" stroke="#36251d" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="27" y1="-168" x2="40" y2="-170" stroke="#36251d" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M 15 -148 Q 24 -152 33 -148" fill="none" stroke="#8c5042" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M -8 -182 Q -12 -171 -8 -168 Q -4 -171 -8 -182 Z" fill="#82bce8" />
        </>
      ) : (
        <>
          <path d="M 8 -168 Q 15 -176 22 -168" fill="none" stroke="#36251d" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M 27 -168 Q 34 -176 40 -168" fill="none" stroke="#36251d" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M 13 -148 Q 24 -135 35 -148" fill="none" stroke="#964e3e" strokeWidth="3.4" strokeLinecap="round" />
          <ellipse cx="22" cy="-156" rx="9" ry="5" fill="#ee8d72" opacity="0.34" />
        </>
      )}
    </g>
  </g>
);

export const PlayfulKidCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  mood: 'crying' | 'sneaky' | 'tidying' | 'highfive';
  frame?: number;
}> = ({ x, y, scale = 1, flipX = false, mood, frame = 0 }) => {
  const wiggle = mood === 'crying' ? Math.sin(frame * 0.55) * 4 : 0;
  return (
    <g transform={`translate(${x + wiggle}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}>
      <ellipse cx="0" cy={mood === 'crying' ? 76 : 162} rx="54" ry="12" fill="#9c8772" opacity="0.20" />

      {mood === 'crying' ? (
        <g>
          {/* Seated tantrum kicking legs on rug */}
          <path d="M -26 32 L -74 54 L -68 72 L -16 54 Z" fill="#527da8" />
          <path d="M 26 32 L 74 54 L 68 72 L 16 54 Z" fill="#466e96" />
          <circle cx="-74" cy="64" r="11" fill="#e66750" />
          <circle cx="74" cy="64" r="11" fill="#e66750" />
        </g>
      ) : (
        <g>
          <rect x="-24" y="42" width="20" height="106" rx="9" fill="#466e96" />
          <rect x="6" y="42" width="20" height="106" rx="9" fill="#527da8" />
          <rect x="-28" y="140" width="32" height="14" rx="7" fill="#e66750" />
          <rect x="4" y="140" width="34" height="14" rx="7" fill="#e66750" />
        </g>
      )}

      {/* Coral-striped shirt + sky-denim overalls */}
      <path d="M -36 -54 C -36 -72 -18 -80 0 -80 C 18 -80 36 -72 36 -54 L 38 46 L -38 46 Z" fill="#f79878" />
      <line x1="-34" y1="-44" x2="34" y2="-44" stroke="#fff7ec" strokeWidth="6" />
      <line x1="-36" y1="-24" x2="36" y2="-24" stroke="#fff7ec" strokeWidth="6" />
      {/* Denim overalls bib */}
      <rect x="-28" y="-34" width="56" height="82" rx="10" fill="#527da8" />
      <line x1="-20" y1="-76" x2="-20" y2="-32" stroke="#527da8" strokeWidth="9" />
      <line x1="20" y1="-76" x2="20" y2="-32" stroke="#527da8" strokeWidth="9" />
      <circle cx="-20" cy="-30" r="4" fill="#f4cb5e" />
      <circle cx="20" cy="-30" r="4" fill="#f4cb5e" />

      {/* Arms */}
      {mood === 'highfive' ? (
        <>
          <path d="M -32 -46 C -48 -14 -44 16 -32 32" fill="none" stroke="#e68264" strokeWidth="16" strokeLinecap="round" />
          <path d="M 32 -46 L 68 -86 L 86 -126" fill="none" stroke="#f79878" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="88" cy="-130" r="10" fill="#fbd7bc" />
        </>
      ) : mood === 'crying' ? (
        <>
          <path d="M -32 -46 L -64 -76 L -52 -106" fill="none" stroke="#e68264" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 32 -46 L 64 -76 L 52 -106" fill="none" stroke="#f79878" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-50" cy="-108" r="9.5" fill="#fbd7bc" />
          <circle cx="50" cy="-108" r="9.5" fill="#fbd7bc" />
        </>
      ) : mood === 'tidying' ? (
        <>
          <path d="M -32 -46 L -12 -4 L 36 8" fill="none" stroke="#e68264" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 32 -46 L 64 -10 L 82 6" fill="none" stroke="#f79878" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="40" cy="8" r="9.5" fill="#fbd7bc" />
          <circle cx="84" cy="6" r="9.5" fill="#fbd7bc" />
          {/* Wooden toy block held cleanly */}
          <rect x="46" y="-8" width="32" height="32" rx="6" fill="#f3be4e" stroke="#c4861e" strokeWidth="2.4" />
        </>
      ) : (
        <>
          <path d="M -32 -46 L -48 -6 L -34 26" fill="none" stroke="#e68264" strokeWidth="16" strokeLinecap="round" />
          <path d="M 32 -46 L 56 -18 L 44 12" fill="none" stroke="#f79878" strokeWidth="16" strokeLinecap="round" />
          <circle cx="-32" cy="28" r="9.5" fill="#fbd7bc" />
          <circle cx="42" cy="14" r="9.5" fill="#fbd7bc" />
        </>
      )}

      {/* Expressive Kid Head */}
      <g transform="translate(0, -4)">
        <rect x="-9" y="-96" width="18" height="20" rx="7" fill="#ebb997" />
        <circle cx="4" cy="-126" r="35" fill="#fcd8bc" />
        {/* Cute curly hair tuft */}
        <path
          d="M -32 -128 C -36 -164 -6 -178 24 -166 C 38 -160 40 -144 34 -134 C 18 -148 -2 -148 -16 -134 C -20 -120 -24 -112 -32 -110 Z"
          fill="#4a3426"
        />
        <circle cx="2" cy="-168" r="10" fill="#4a3426" />
        <ellipse cx="22" cy="-115" rx="8" ry="4.5" fill="#f08f78" opacity="0.38" />

        {mood === 'crying' && (
          <>
            {/* Dramatic cartoon squeezed eyes + twin teardrop fountains! */}
            <path d="M 6 -132 L 18 -126 L 6 -120" fill="none" stroke="#2c211b" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 36 -132 L 24 -126 L 36 -120" fill="none" stroke="#2c211b" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx="22" cy="-104" rx="14" ry="11" fill="#c94646" />
            <path d="M 2 -122 Q -18 -114 -24 -94" fill="none" stroke="#7dc3f5" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M 40 -122 Q 56 -114 62 -94" fill="none" stroke="#7dc3f5" strokeWidth="4.5" strokeLinecap="round" />
          </>
        )}
        {mood === 'sneaky' && (
          <>
            {/* Cheeky sideways peek + mischievous grin! */}
            <circle cx="17" cy="-126" r="3.6" fill="#2c211b" />
            <path d="M 27 -126 Q 33 -133 38 -126" fill="none" stroke="#2c211b" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 14 -109 Q 25 -99 35 -111" fill="none" stroke="#8c483a" strokeWidth="3.2" strokeLinecap="round" />
          </>
        )}
        {(mood === 'tidying' || mood === 'highfive') && (
          <>
            <path d="M 8 -128 Q 14 -135 20 -128" fill="none" stroke="#2c211b" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 25 -128 Q 31 -135 37 -128" fill="none" stroke="#2c211b" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 13 -111 Q 23 -98 34 -111" fill="none" stroke="#8c483a" strokeWidth="3.2" strokeLinecap="round" />
          </>
        )}
      </g>
    </g>
  );
};

/**
 * Couple Partner A (Warm lavender-rose knit sweater, arms crossed pouting / cold war!)
 */
export const CouplePartnerA: React.FC<{
  x: number;
  y: number;
  scale?: number;
  pouting?: boolean;
}> = ({ x, y, scale = 1, pouting = true }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Seated torso in warm dusty-rose sweater */}
    <path d="M -46 -76 C -46 -98 -24 -108 0 -108 C 24 -108 46 -98 46 -76 L 50 66 L -50 66 Z" fill="#c77d8e" />
    <path d="M -18 -106 Q 0 -92 18 -106" fill="none" stroke="#f7e6ea" strokeWidth="6" strokeLinecap="round" />
    {/* Folded crossed arms! */}
    <path d="M -42 -66 L -54 -14 L 34 -14" fill="none" stroke="#b56c7d" strokeWidth="21" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 42 -66 L 54 -10 L -30 -4" fill="none" stroke="#c77d8e" strokeWidth="21" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="-34" cy="-4" r="10.5" fill="#fad2b5" />
    <circle cx="38" cy="-14" r="10.5" fill="#fad2b5" />

    {/* Head turned slightly away pouting */}
    <g transform="translate(-4, -4) rotate(-6, 0, -118)">
      <path d="M -32 -152 C -46 -134 -50 -96 -34 -74 L 18 -74 C 34 -96 36 -136 24 -154 Z" fill="#3c2d26" />
      <rect x="-11" y="-128" width="22" height="24" rx="8" fill="#e6b492" />
      <ellipse cx="-2" cy="-164" rx="36" ry="41" fill="#fbd4b7" />
      <path
        d="M -38 -164 C -40 -206 -6 -220 22 -210 C 38 -204 42 -184 34 -172 C 18 -188 -4 -190 -24 -174 Z"
        fill="#3c2d26"
      />
      {pouting ? (
        <>
          <circle cx="-18" cy="-164" r="3.5" fill="#2c211b" />
          <circle cx="2" cy="-164" r="3.5" fill="#2c211b" />
          <line x1="-26" y1="-178" x2="-10" y2="-173" stroke="#3c2d26" strokeWidth="3.6" strokeLinecap="round" />
          <line x1="-4" y1="-173" x2="10" y2="-178" stroke="#3c2d26" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M -16 -142 Q -8 -149 0 -142" fill="none" stroke="#9c4b4e" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M -22 -164 Q -16 -171 -10 -164" fill="none" stroke="#2c211b" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M -2 -164 Q 4 -171 10 -164" fill="none" stroke="#2c211b" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M -15 -144 Q -6 -134 4 -144" fill="none" stroke="#9c4b4e" strokeWidth="3.2" strokeLinecap="round" />
        </>
      )}
    </g>
  </g>
);

/**
 * Couple Partner B (Crisp sky-chambray shirt, anxiously rushing in with ribboned gift box!)
 */
export const CouplePartnerB: React.FC<{
  x: number;
  y: number;
  scale?: number;
}> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="224" rx="64" ry="14" fill="#8592a2" opacity="0.20" />
    <path d="M -32 62 L -34 210 L -8 210 L -3 100 L 3 100 L 8 210 L 34 210 L 32 62 Z" fill="#465261" />
    <rect x="-40" y="204" width="38" height="14" rx="7" fill="#2c3038" />
    <rect x="4" y="204" width="40" height="14" rx="7" fill="#2c3038" />

    <path d="M -48 -80 C -48 -102 -26 -112 0 -112 C 26 -112 48 -102 48 -80 L 52 68 L -52 68 Z" fill="#7fa8cc" />
    {/* Arms extended left offering gift box */}
    <path d="M -42 -70 L -88 -26 L -126 -24" fill="none" stroke="#6f98bc" strokeWidth="21" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 38 -70 L -18 -20 L -86 -20" fill="none" stroke="#7fa8cc" strokeWidth="21" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="-128" cy="-24" r="11" fill="#f7cfb0" />
    <circle cx="-90" cy="-20" r="11" fill="#f7cfb0" />

    {/* Ribboned gift box held in hands */}
    <g transform="translate(-112, -52)">
      <rect x="-34" y="-26" width="68" height="52" rx="8" fill="#f5b858" stroke="#c97e1c" strokeWidth="2.6" />
      <rect x="-8" y="-26" width="16" height="52" fill="#e05656" />
      <rect x="-34" y="-6" width="68" height="12" fill="#e05656" />
      <path d="M 0 -26 C -16 -46 -30 -32 -6 -26 C 18 -32 16 -46 0 -26 Z" fill="#e05656" />
    </g>

    {/* Worried apologetic head */}
    <g transform="translate(-4, 4) rotate(-7, 0, -118)">
      <rect x="-12" y="-132" width="24" height="24" rx="8" fill="#e5b390" />
      <ellipse cx="-4" cy="-168" rx="37" ry="42" fill="#f8cfb0" />
      <path
        d="M -40 -174 C -40 -216 -8 -228 22 -220 C 38 -214 42 -194 34 -176 C 18 -194 -8 -198 -32 -184 Z"
        fill="#3a322d"
      />
      <circle cx="-16" cy="-168" r="3.5" fill="#261f1b" />
      <circle cx="4" cy="-168" r="3.5" fill="#261f1b" />
      <line x1="-24" y1="-178" x2="-10" y2="-183" stroke="#3a322d" strokeWidth="3" strokeLinecap="round" />
      <line x1="-2" y1="-183" x2="11" y2="-178" stroke="#3a322d" strokeWidth="3" strokeLinecap="round" />
      <path d="M -14 -146 Q -6 -142 3 -146" fill="none" stroke="#854b3e" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M 16 -184 Q 20 -172 16 -169 Q 12 -172 16 -184 Z" fill="#82bce8" />
    </g>
  </g>
);
