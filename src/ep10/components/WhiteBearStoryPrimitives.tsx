import React from 'react';

/**
 * Episode 10 High-Craft Realistic Editorial Illustration Primitives
 * 《白熊效应 (WHITE BEAR EFFECT)》
 *
 * ZERO cartoon bears in any life story! Every character, room, prop, and lighting pass is
 * built with multi-layered gradients, realistic anatomical proportions, subtle fabric folds,
 * expressive eyes/brows, warm/cool daylight depth, and crisp visual storytelling.
 */

export const DaylightBeams: React.FC<{
  mode?: 'warm' | 'cool' | 'moonlight';
  opacity?: number;
}> = ({ mode = 'warm', opacity = 0.44 }) => {
  const color =
    mode === 'warm' ? '#ffe6ad' : mode === 'moonlight' ? '#cfe3fb' : '#dceaf8';
  const id = `ep10-beam-${mode}`;
  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={opacity} />
          <stop offset="58%" stopColor={color} stopOpacity={opacity * 0.30} />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points="80,0 500,0 1120,1080 470,1080" fill={`url(#${id})`} />
      <polygon points="860,0 1220,0 1790,1080 1320,1080" fill={`url(#${id})`} opacity="0.68" />
    </svg>
  );
};

export const FloatingDustMotes: React.FC<{
  frame: number;
  warm?: boolean;
  count?: number;
}> = ({ frame, warm = true, count = 16 }) => {
  const color = warm ? '#eab042' : '#85a4c6';
  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      {Array.from({ length: count }).map((_, i) => {
        const bx = ((i * 257 + 120) % 1740) + 90;
        const by = ((i * 179 + 85) % 860) + 75;
        const dx = Math.sin(frame * 0.022 + i * 1.45) * 18;
        const dy = Math.cos(frame * 0.019 + i * 2.1) * 14 - ((frame * 0.14 + i * 13) % 36);
        const r = 2.4 + (i % 4) * 1.1;
        const op = 0.20 + 0.25 * (0.5 + 0.5 * Math.sin(frame * 0.05 + i * 2.3));
        return <circle key={i} cx={bx + dx} cy={by + dy} r={r} fill={color} opacity={op} />;
      })}
    </svg>
  );
};

/**
 * Episode 10 Signature Editorial Crest: WhiteBearLawCrest
 * Sculpted brass 1987 experiment desk bell inside a broken prohibition ring with
 * rebounding echo arcs — refined, academic, ZERO childish cartoon tropes.
 */
export const WhiteBearLawCrest: React.FC<{ size?: number }> = ({ size = 128 }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 140 140" style={{ display: 'block' }}>
      <defs>
        <linearGradient id="ep10-crest-brass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff2c2" />
          <stop offset="48%" stopColor="#e5a232" />
          <stop offset="100%" stopColor="#a85c10" />
        </linearGradient>
        <linearGradient id="ep10-crest-base" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4c3828" />
          <stop offset="50%" stopColor="#75563c" />
          <stop offset="100%" stopColor="#3c2b1e" />
        </linearGradient>
      </defs>
      {/* Crisp archival frame */}
      <circle cx="70" cy="70" r="62" fill="#fffaf0" stroke="#d89232" strokeWidth="2.8" />
      <circle
        cx="70"
        cy="70"
        r="53"
        fill="none"
        stroke="#e2b46d"
        strokeWidth="1.4"
        strokeDasharray="6 6"
      />
      {/* Subtle crimson broken suppression ring behind bell */}
      <circle
        cx="70"
        cy="70"
        r="41"
        fill="none"
        stroke="#cf4444"
        strokeWidth="2.8"
        strokeDasharray="18 8"
        opacity="0.72"
      />
      {/* Acoustic rebound ripples radiating from bell top */}
      <path
        d="M 46 42 Q 70 25 94 42"
        fill="none"
        stroke="#cf4444"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.82"
      />
      <path
        d="M 54 50 Q 70 38 86 50"
        fill="none"
        stroke="#d8821c"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Top plunger button */}
      <rect x="64" y="52" width="12" height="7" rx="3" fill="#c47818" />
      <rect x="68" y="58" width="4" height="6" fill="#8f5410" />
      {/* Sculpted Brass Dome */}
      <path
        d="M 38 92 C 38 66 50 61 70 61 C 90 61 102 66 102 92 Z"
        fill="url(#ep10-crest-brass)"
        stroke="#9a5710"
        strokeWidth="2.4"
      />
      {/* Specular dome highlight */}
      <path
        d="M 48 84 C 50 71 57 67 66 66"
        fill="none"
        stroke="#fffbe8"
        strokeWidth="3.4"
        strokeLinecap="round"
        opacity="0.82"
      />
      {/* Wooden & bronze bell base */}
      <rect x="31" y="92" width="78" height="10" rx="5" fill="url(#ep10-crest-base)" />
      <rect x="35" y="90" width="70" height="4" rx="2" fill="#d99a3a" />
    </svg>
  );
};

/**
 * High-Detail Brass Service Desk Bell (Hero prop for Scene 4A 1987 Wegner Experiment)
 * Features animated plunger press, specular dome gleam, and concentric sound-wave rings!
 */
export const BrassDeskBellProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  ringIntensity?: number; // 0..1 triggers plunger push & sound waves
  waveColor?: string;
  label?: string;
}> = ({
  x,
  y,
  scale = 1,
  ringIntensity = 0,
  waveColor = '#cf3b3b',
  label,
}) => {
  const pushY = ringIntensity * 7;
  const vibX = ringIntensity > 0.15 ? Math.sin(ringIntensity * 42) * ringIntensity * 3.5 : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <radialGradient id="ep10-bell-dome" cx="38%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#fff9db" />
          <stop offset="35%" stopColor="#f2be52" />
          <stop offset="76%" stopColor="#cc811e" />
          <stop offset="100%" stopColor="#8c4e0c" />
        </radialGradient>
        <linearGradient id="ep10-bell-wood" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3c281c" />
          <stop offset="35%" stopColor="#5e402c" />
          <stop offset="70%" stopColor="#4c3322" />
          <stop offset="100%" stopColor="#2e1d13" />
        </linearGradient>
      </defs>

      {/* Soft table cast shadow */}
      <ellipse cx="4" cy="48" rx="92" ry="15" fill="rgba(48, 34, 22, 0.18)" />

      {/* Dynamic acoustic shockwaves when bell rings */}
      {ringIntensity > 0.04 && (
        <g fill="none" stroke={waveColor} strokeLinecap="round">
          <path
            d={`M ${-66 - ringIntensity * 18} ${-36 - ringIntensity * 12} Q 0 ${-92 - ringIntensity * 26} ${66 + ringIntensity * 18} ${-36 - ringIntensity * 12}`}
            strokeWidth="4.5"
            opacity={ringIntensity * 0.92}
          />
          <path
            d={`M ${-90 - ringIntensity * 28} ${-48 - ringIntensity * 16} Q 0 ${-124 - ringIntensity * 38} ${90 + ringIntensity * 28} ${-48 - ringIntensity * 16}`}
            strokeWidth="3.2"
            opacity={ringIntensity * 0.56}
          />
        </g>
      )}

      {/* Bell body (vibrates slightly on ring) */}
      <g transform={`translate(${vibX}, 0)`}>
        {/* Top plunger stem & cap */}
        <rect x="-5" y={-64 + pushY} width="10" height="18" fill="#8b5514" />
        <rect
          x="-20"
          y={-72 + pushY}
          width="40"
          height="11"
          rx="5.5"
          fill="#f2c464"
          stroke="#985912"
          strokeWidth="2.2"
        />
        <line
          x1="-12"
          y1={-68 + pushY}
          x2="8"
          y2={-68 + pushY}
          stroke="#fff8db"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Collar ring */}
        <ellipse cx="0" cy="-49" rx="18" ry="5" fill="#9a5c14" />

        {/* Brass bell dome */}
        <path
          d="M -72 24 C -72 -32 -42 -50 0 -50 C 42 -50 72 -32 72 24 Z"
          fill="url(#ep10-bell-dome)"
          stroke="#8a4e0c"
          strokeWidth="3"
        />

        {/* Lower flared rim */}
        <path
          d="M -78 26 C -78 18 -68 18 0 18 C 68 18 78 18 78 26 L 78 32 L -78 32 Z"
          fill="#d69128"
          stroke="#844a0c"
          strokeWidth="2.4"
        />

        {/* Rich dual specular highlights on brass curve */}
        <path
          d="M -50 8 C -46 -22 -28 -36 -8 -40"
          fill="none"
          stroke="#fffdf0"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.72"
        />
        <path
          d="M -36 10 C -33 -12 -20 -24 -6 -28"
          fill="none"
          stroke="#fff8d6"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.52"
        />
        {/* Warm bounce rim on right */}
        <path
          d="M 52 12 C 49 -14 35 -28 20 -35"
          fill="none"
          stroke="#ffe49e"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.45"
        />

        {/* Walnut & bronze base */}
        <rect
          x="-86"
          y="30"
          width="172"
          height="16"
          rx="8"
          fill="url(#ep10-bell-wood)"
          stroke="#2a1b12"
          strokeWidth="2.2"
        />
        <rect x="-78" y="32" width="156" height="3.5" rx="2" fill="#8b6240" opacity="0.65" />
      </g>

      {/* Crisp crisp "叮!" callout pill when ringing */}
      {label && ringIntensity > 0.12 && (
        <g transform={`translate(76, ${-82 - ringIntensity * 14})`} opacity={Math.min(1, ringIntensity * 1.4)}>
          <rect
            x="-36"
            y="-22"
            width="72"
            height="42"
            rx="14"
            fill={waveColor}
            stroke="#fffaf0"
            strokeWidth="2.5"
          />
          <text
            x="0"
            y="8"
            textAnchor="middle"
            fontFamily="var(--font-serif)"
            fontWeight="900"
            fontSize="26"
            fill="#ffffff"
          >
            {label}
          </text>
        </g>
      )}
    </g>
  );
};

/**
 * High-Detail Protagonist: Chen Mo (Standing / Presenting / Relaxed)
 * Full crisp editorial anatomy: layered hair with sheen, shaded skin tones, collared shirt,
 * charcoal knit vest or tailored blazer, expressive brows/eyes/sweat drop, grounded shoes!
 */
export const ChenMoCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  mood: 'nervous_cards' | 'freeze_blank' | 'confident_present' | 'relaxed_mug';
  frame?: number;
}> = ({ x, y, scale = 1, flipX = false, mood, frame = 0 }) => {
  const breathe = Math.sin(frame * 0.085) * 2.2;
  const tremorX =
    mood === 'nervous_cards'
      ? Math.sin(frame * 1.4) * 2.4
      : mood === 'freeze_blank'
      ? Math.sin(frame * 0.7) * 0.8
      : 0;
  const isTense = mood === 'nervous_cards' || mood === 'freeze_blank';
  const uid = `cm-${mood}-${Math.round(x)}`;

  return (
    <g transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}>
      <defs>
        <linearGradient id={`${uid}-skin`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fde3ce" />
          <stop offset="70%" stopColor="#f3c8a8" />
          <stop offset="100%" stopColor="#e2ae88" />
        </linearGradient>
        <linearGradient id={`${uid}-vest`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={isTense ? '#4d6075' : '#536d82'} />
          <stop offset="100%" stopColor={isTense ? '#364556' : '#3a4f61'} />
        </linearGradient>
        <linearGradient id={`${uid}-hair`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3d322c" />
          <stop offset="60%" stopColor="#261f1b" />
          <stop offset="100%" stopColor="#1a1512" />
        </linearGradient>
      </defs>

      {/* Soft grounded floor shadow */}
      <ellipse cx="0" cy="242" rx="68" ry="12" fill="rgba(42, 34, 28, 0.16)" />

      {/* Tailored Slate Trousers & Crisp Shoes */}
      <g>
        {/* Left leg */}
        <path
          d="M -32 94 L -4 94 L -10 226 L -34 226 Z"
          fill="#353f4a"
          stroke="#252c34"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Right leg */}
        <path
          d="M 4 94 L 32 94 L 34 226 L 10 226 Z"
          fill="#2d3640"
          stroke="#252c34"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Trouser crease highlights */}
        <line x1="-19" y1="112" x2="-21" y2="212" stroke="#4c5968" strokeWidth="2.5" opacity="0.5" />
        <line x1="19" y1="112" x2="21" y2="212" stroke="#455260" strokeWidth="2.5" opacity="0.45" />
        {/* Leather oxford shoes */}
        <path d="M -37 224 L -7 224 C -2 224 2 238 -4 240 L -42 240 C -47 238 -44 224 -37 224 Z" fill="#3a2920" />
        <path d="M 8 224 L 38 224 C 46 226 50 238 42 240 L 6 240 C 3 238 3 224 8 224 Z" fill="#3a2920" />
      </g>

      {/* Upper Body Group with natural breathing */}
      <g transform={`translate(0, ${breathe})`}>
        {/* Crisp Ivory Dress Shirt base & belt */}
        <path
          d="M -46 -32 C -46 -46 -26 -54 0 -54 C 26 -54 46 -46 46 -32 L 42 96 L -42 96 Z"
          fill="#fffdf8"
          stroke="#cbbca6"
          strokeWidth="2.4"
        />
        {/* Tailored Knit Vest over shirt (V-neck exposing neat collar & tie/open neck) */}
        <path
          d="M -44 -30 C -44 -43 -25 -50 -14 -50 L 0 -18 L 14 -50 C 25 -50 44 -43 44 -30 L 40 94 L -40 94 Z"
          fill={`url(#${uid}-vest)`}
          stroke="#283440"
          strokeWidth="2.4"
        />
        {/* Ribbed knit vest hem & subtle texture lines */}
        <rect x="-40" y="84" width="80" height="10" rx="2" fill="#2c3947" />
        <line x1="-22" y1="-22" x2="-24" y2="80" stroke="#627c94" strokeWidth="1.6" opacity="0.32" />
        <line x1="22" y1="-22" x2="24" y2="80" stroke="#627c94" strokeWidth="1.6" opacity="0.32" />

        {/* Shirt Collar & Subtle Warm Tie (neat working professional look) */}
        <polygon points="-14,-52 0,-34 -18,-36" fill="#ffffff" stroke="#c8baa4" strokeWidth="1.8" />
        <polygon points="14,-52 0,-34 18,-36" fill="#ffffff" stroke="#c8baa4" strokeWidth="1.8" />
        <polygon points="-4,-38 4,-38 7,-16 0,-8 -7,-16" fill={isTense ? '#9a4a44' : '#c87e32'} />

        {/* Back Arm & Front Arm tailored by mood */}
        {isTense && (
          <g>
            {/* Both sleeves curled inward tensely clutching index cards */}
            <path
              d="M -44 -28 C -64 6 -58 46 -26 48 L -14 34 C -36 30 -40 4 -28 -18 Z"
              fill="#fcf8f0"
              stroke="#c4b59e"
              strokeWidth="2.4"
            />
            <path
              d="M 44 -28 C 64 6 58 46 26 48 L 14 34 C 36 30 40 4 28 -18 Z"
              fill="#fcf8f0"
              stroke="#c4b59e"
              strokeWidth="2.4"
            />
            {/* Trembling white presentation cue card gripped in both hands! */}
            <g transform={`translate(${tremorX}, 38)`}>
              {/* Motion tremor arcs beside card */}
              {mood === 'nervous_cards' && (
                <g stroke="#d14949" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.72">
                  <path d="M -44 -14 Q -52 0 -44 14" />
                  <path d="M 44 -14 Q 52 0 44 14" />
                </g>
              )}
              <rect
                x="-34"
                y="-24"
                width="68"
                height="46"
                rx="6"
                fill="#ffffff"
                stroke="#9caaba"
                strokeWidth="2.6"
              />
              <line x1="-22" y1="-10" x2="22" y2="-10" stroke="#7c8ea0" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="-22" y1="2" x2="14" y2="2" stroke="#9aaabb" strokeWidth="3" strokeLinecap="round" />
              <line x1="-22" y1="12" x2="18" y2="12" stroke="#b6c4d2" strokeWidth="2.6" strokeLinecap="round" />
              {/* Left & right gripping hands */}
              <circle cx="-30" cy="4" r="10.5" fill={`url(#${uid}-skin)`} stroke="#c89674" strokeWidth="2" />
              <circle cx="30" cy="4" r="10.5" fill={`url(#${uid}-skin)`} stroke="#c89674" strokeWidth="2" />
            </g>
          </g>
        )}

        {mood === 'confident_present' && (
          <g>
            {/* Left arm relaxed holding neat card casually at waist */}
            <path
              d="M -44 -28 C -58 8 -54 46 -32 54 L -20 42 C -38 36 -40 8 -30 -18 Z"
              fill="#fcf8f0"
              stroke="#c4b59e"
              strokeWidth="2.4"
            />
            <rect x="-42" y="34" width="38" height="28" rx="4" fill="#fffdf8" stroke="#c8aa7e" strokeWidth="2" transform="rotate(-12 -24 48)" />
            <circle cx="-24" cy="48" r="10" fill={`url(#${uid}-skin)`} stroke="#c89674" strokeWidth="2" />
            {/* Right arm gesturing gracefully outward toward projection chart! */}
            <path
              d="M 44 -28 C 68 -8 86 -26 106 -38 L 96 -50 C 78 -38 64 -26 42 -42 Z"
              fill="#fcf8f0"
              stroke="#c4b59e"
              strokeWidth="2.4"
            />
            <circle cx="106" cy="-46" r="11" fill={`url(#${uid}-skin)`} stroke="#c89674" strokeWidth="2" />
          </g>
        )}

        {mood === 'relaxed_mug' && (
          <g>
            {/* Relaxed arms cradling a warm ceramic mug */}
            <path
              d="M -44 -28 C -60 8 -52 46 -22 48 L -14 34 C -36 32 -40 4 -28 -18 Z"
              fill="#fcf8f0"
              stroke="#c4b59e"
              strokeWidth="2.4"
            />
            <path
              d="M 44 -28 C 60 8 52 46 22 48 L 14 34 C 36 32 40 4 28 -18 Z"
              fill="#fcf8f0"
              stroke="#c4b59e"
              strokeWidth="2.4"
            />
            {/* Warm ceramic mug */}
            <rect x="-18" y="20" width="36" height="34" rx="7" fill="#e69a3c" stroke="#9e5e18" strokeWidth="2.2" />
            <path d="M 18 28 C 28 28 28 44 18 44" fill="none" stroke="#e69a3c" strokeWidth="4.8" strokeLinecap="round" />
            <circle cx="-18" cy="40" r="10" fill={`url(#${uid}-skin)`} stroke="#c89674" strokeWidth="2" />
            <circle cx="20" cy="40" r="10" fill={`url(#${uid}-skin)`} stroke="#c89674" strokeWidth="2" />
          </g>
        )}

        {/* Neck & Jaw Shadow */}
        <rect x="-11" y="-72" width="22" height="26" rx="8" fill="#e8ba98" />
        <ellipse cx="0" cy="-60" rx="11" ry="5" fill="#cf9c78" opacity="0.45" />

        {/* Expressive Detailed Head */}
        <g transform={mood === 'freeze_blank' ? 'rotate(-3 0 -98)' : 'rotate(0 0 -98)'}>
          {/* Ears */}
          <ellipse cx="-35" cy="-98" rx="6.5" ry="9.5" fill="#f0c09e" stroke="#d09c7a" strokeWidth="1.6" />
          <ellipse cx="35" cy="-98" rx="6.5" ry="9.5" fill="#f0c09e" stroke="#d09c7a" strokeWidth="1.6" />
          {/* Head shape */}
          <rect
            x="-34"
            y="-136"
            width="68"
            height="76"
            rx="32"
            fill={`url(#${uid}-skin)`}
            stroke="#cfa07e"
            strokeWidth="2"
          />
          {/* Subtle warm cheek blush */}
          <ellipse cx="-18" cy="-86" rx="8" ry="4.5" fill="#e88a78" opacity={isTense ? 0.28 : 0.18} />
          <ellipse cx="18" cy="-86" rx="8" ry="4.5" fill="#e88a78" opacity={isTense ? 0.28 : 0.18} />

          {/* Layered Natural Hair with subtle highlight */}
          <path
            d="M -37 -104 C -38 -136 -20 -150 2 -150 C 26 -150 38 -134 37 -104 C 33 -114 26 -122 14 -124 C 4 -116 -12 -116 -24 -122 C -30 -116 -34 -110 -37 -104 Z"
            fill={`url(#${uid}-hair)`}
          />
          {/* Hair shine arc */}
          <path
            d="M -16 -138 Q 2 -144 18 -135"
            fill="none"
            stroke="#6a5a50"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.52"
          />

          {/* Subtle nose line */}
          <path d="M 1 -98 L 3 -88 L -2 -86" fill="none" stroke="#c89674" strokeWidth="2" strokeLinecap="round" />

          {/* Eyes, Brows & Mouth by mood */}
          {mood === 'nervous_cards' && (
            <g>
              {/* Worried angled eyebrows */}
              <path d="M -22 -110 Q -14 -114 -8 -108" fill="none" stroke="#2d221c" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M 22 -110 Q 14 -114 8 -108" fill="none" stroke="#2d221c" strokeWidth="2.8" strokeLinecap="round" />
              {/* Tense wide eyes looking down slightly */}
              <circle cx="-14" cy="-98" r="4.2" fill="#231c18" />
              <circle cx="14" cy="-98" r="4.2" fill="#231c18" />
              <circle cx="-15.5" cy="-99.5" r="1.4" fill="#ffffff" />
              <circle cx="12.5" cy="-99.5" r="1.4" fill="#ffffff" />
              {/* Tight anxious mouth */}
              <path d="M -9 -76 Q 0 -79 9 -76" fill="none" stroke="#8a5244" strokeWidth="2.6" strokeLinecap="round" />
              {/* Crisp sweat drop on temple */}
              <path
                d="M 26 -116 C 30 -108 30 -102 26 -102 C 22 -102 22 -108 26 -116 Z"
                fill="#88c2ec"
                stroke="#4d8ec2"
                strokeWidth="1.4"
              />
            </g>
          )}

          {mood === 'freeze_blank' && (
            <g>
              {/* Shocked frozen brows */}
              <path d="M -23 -114 Q -14 -118 -7 -111" fill="none" stroke="#2d221c" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M 23 -114 Q 14 -118 7 -111" fill="none" stroke="#2d221c" strokeWidth="2.8" strokeLinecap="round" />
              {/* Wide frozen eyes with tiny pupils */}
              <circle cx="-14" cy="-98" r="6" fill="#ffffff" stroke="#231c18" strokeWidth="1.8" />
              <circle cx="14" cy="-98" r="6" fill="#ffffff" stroke="#231c18" strokeWidth="1.8" />
              <circle cx="-14" cy="-98" r="2.6" fill="#231c18" />
              <circle cx="14" cy="-98" r="2.6" fill="#231c18" />
              {/* Frozen open oval mouth ("uh...") */}
              <ellipse cx="0" cy="-75" rx="6" ry="4.5" fill="#7c463c" />
              {/* Falling sweat bead */}
              <path
                d="M 27 -112 C 32 -103 32 -96 27 -96 C 22 -96 22 -103 27 -112 Z"
                fill="#88c2ec"
                stroke="#4d8ec2"
                strokeWidth="1.5"
              />
            </g>
          )}

          {(mood === 'confident_present' || mood === 'relaxed_mug') && (
            <g>
              {/* Relaxed warm eyebrows */}
              <path d="M -22 -111 Q -14 -114 -7 -111" fill="none" stroke="#2d221c" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M 7 -111 Q 14 -114 22 -111" fill="none" stroke="#2d221c" strokeWidth="2.6" strokeLinecap="round" />
              {/* Warm bright eyes */}
              {mood === 'relaxed_mug' ? (
                <>
                  <path d="M -20 -98 Q -14 -103 -8 -98" fill="none" stroke="#231c18" strokeWidth="3" strokeLinecap="round" />
                  <path d="M 8 -98 Q 14 -103 20 -98" fill="none" stroke="#231c18" strokeWidth="3" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle cx="-14" cy="-98" r="4.2" fill="#231c18" />
                  <circle cx="14" cy="-98" r="4.2" fill="#231c18" />
                  <circle cx="-15.5" cy="-99.5" r="1.5" fill="#ffffff" />
                  <circle cx="12.5" cy="-99.5" r="1.5" fill="#ffffff" />
                </>
              )}
              {/* Natural confident smile */}
              <path d="M -11 -78 Q 0 -69 11 -78" fill="none" stroke="#8a4e3e" strokeWidth="2.8" strokeLinecap="round" />
            </g>
          )}
        </g>
      </g>
    </g>
  );
};

/**
 * Seated Conference Room Colleague (Three Distinct Realistic Audience Personas)
 * Clean anatomical shoulders, outfits, glasses/hair styles, attentive vs applauding states!
 */
export const SeatedAudienceMember: React.FC<{
  x: number;
  y: number;
  scale?: number;
  variant: 'manager' | 'woman' | 'colleague';
  state: 'watching_concerned' | 'smiling_applause';
  frame?: number;
}> = ({ x, y, scale = 1, variant, state, frame = 0 }) => {
  const clapBounce = state === 'smiling_applause' ? Math.abs(Math.sin(frame * 0.42)) * 6 : 0;
  const outfit =
    variant === 'manager'
      ? { top: '#435364', collar: '#f7f4ee', hair: '#2e2724', glasses: true }
      : variant === 'woman'
      ? { top: '#b87c64', collar: '#fff9f2', hair: '#382a23', glasses: false }
      : { top: '#607d6d', collar: '#f8f5ef', hair: '#26211e', glasses: false };

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Office chair backrest behind person */}
      <rect x="-42" y="-36" width="84" height="96" rx="18" fill="#cbd5df" stroke="#9aa8b8" strokeWidth="2.5" />

      {/* Shoulders & Torso */}
      <path
        d="M -46 64 L -42 -2 C -42 -20 -22 -30 0 -30 C 22 -30 42 -20 42 -2 L 46 64 Z"
        fill={outfit.top}
        stroke="#2c3540"
        strokeWidth="2.2"
      />
      {/* Neat collar */}
      <polygon points="-14,-30 0,-12 14,-30" fill={outfit.collar} />

      {/* Neck & Head */}
      <rect x="-9" y="-44" width="18" height="18" rx="6" fill="#e8ba98" />
      {variant === 'woman' && (
        /* Long soft bob hair behind head */
        <path
          d="M -32 -76 C -34 -46 -30 -26 -20 -24 L 20 -24 C 30 -26 34 -46 32 -76 Z"
          fill={outfit.hair}
        />
      )}
      <rect x="-26" y="-96" width="52" height="58" rx="25" fill="#f7d3b7" stroke="#cfa07e" strokeWidth="1.8" />
      {/* Top hair cap */}
      <path
        d="M -28 -72 C -29 -98 -14 -108 0 -108 C 16 -108 29 -97 28 -72 C 22 -84 12 -88 0 -86 C -12 -84 -22 -82 -28 -72 Z"
        fill={outfit.hair}
      />
      {/* Glasses for Manager */}
      {outfit.glasses && (
        <g stroke="#3a332e" strokeWidth="2" fill="rgba(255,255,255,0.22)">
          <rect x="-20" y="-73" width="16" height="11" rx="4" />
          <rect x="4" y="-73" width="16" height="11" rx="4" />
          <line x1="-4" y1="-68" x2="4" y2="-68" />
        </g>
      )}
      {/* Eyes & Expressions (looking slightly left toward presenter Chen Mo!) */}
      <circle cx="-11" cy="-67" r="3" fill="#231c18" />
      <circle cx="11" cy="-67" r="3" fill="#231c18" />
      {state === 'watching_concerned' ? (
        <g>
          <path d="M -18 -76 L -6 -74" stroke="#2d221c" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 6 -74 L 18 -76" stroke="#2d221c" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="-6" y1="-50" x2="6" y2="-50" stroke="#8a5244" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <path d="M -17 -77 Q -11 -80 -5 -77" fill="none" stroke="#2d221c" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 5 -77 Q 11 -80 17 -77" fill="none" stroke="#2d221c" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M -8 -53 Q 0 -46 8 -53" fill="none" stroke="#8a4e3e" strokeWidth="2.4" strokeLinecap="round" />
          {/* Applauding hands lifted neatly above desk edge */}
          <g transform={`translate(0, ${-clapBounce})`}>
            <ellipse cx="-10" cy="18" rx="9" ry="12" fill="#f7d3b7" stroke="#c89674" strokeWidth="1.8" transform="rotate(-18 -10 18)" />
            <ellipse cx="8" cy="18" rx="9" ry="12" fill="#f7d3b7" stroke="#c89674" strokeWidth="1.8" transform="rotate(18 8 18)" />
            {/* Crisp little golden clap lines */}
            <path d="M -14 -2 L -20 -10 M 0 -5 L 0 -14 M 14 -2 L 20 -10" stroke="#e49a28" strokeWidth="2.4" strokeLinecap="round" opacity={0.45 + clapBounce * 0.08} />
          </g>
        </g>
      )}
    </g>
  );
};
