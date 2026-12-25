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
        {/* Casual Home Knit Sweater Crewneck (ZERO office tie!) */}
        <path
          d="M -46 -32 C -46 -46 -26 -54 0 -54 C 26 -54 46 -46 46 -32 L 42 96 L -42 96 Z"
          fill="#fffdf8"
          stroke="#cbbca6"
          strokeWidth="2.4"
        />
        <path
          d="M -45 -30 C -45 -44 -26 -52 -15 -52 C -8 -40 8 -40 15 -52 C 26 -52 45 -44 45 -30 L 42 94 L -42 94 Z"
          fill={isTense ? '#5b7188' : '#739181'}
          stroke="#2c3a46"
          strokeWidth="2.4"
        />
        <rect x="-42" y="84" width="84" height="10" rx="3" fill={isTense ? '#435568' : '#577264'} />
        <path d="M -15 -52 Q 0 -38 15 -52" fill="none" stroke="#f7f2e8" strokeWidth="4" strokeLinecap="round" />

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
 * High-Detail Everyday Protagonist Carrying a Brimming Bowl of Hot Soup (9/10 Universal Story!)
 * Side-three-quarter walking posture in cozy casual oatmeal sweater & denim jeans.
 * Three crystal-clear storytelling states:
 *  - 'tense_staring': hunched slightly forward, staring anxiously down at the rim, trembling wrists!
 *  - 'spilling': shocked expression, hot golden soup sloshing dynamically over the bowl rim!
 *  - 'calm_looking_ahead': upright relaxed stride looking smoothly forward toward the dining table!
 */
export const EverydaySoupCarrier: React.FC<{
  x: number;
  y: number;
  scale?: number;
  state: 'tense_staring' | 'spilling' | 'calm_looking_ahead';
  frame?: number;
  holdingBowl?: boolean;
}> = ({ x, y, scale = 1, state, frame = 0, holdingBowl = true }) => {
  const isTense = state === 'tense_staring';
  const isSpilling = state === 'spilling';
  const isCalm = state === 'calm_looking_ahead';

  const walkSwing = isCalm
    ? Math.sin(frame * 0.24) * 14
    : isTense
    ? Math.sin(frame * 0.16) * 5
    : 0;
  const tremorY = isTense ? Math.sin(frame * 1.6) * 2.8 : isSpilling ? Math.sin(frame * 2.0) * 4.2 : 0;
  const tremorRot = isTense ? Math.sin(frame * 1.2) * 3.5 : isSpilling ? 13 : 0;
  const headPitch = isTense ? 24 : isSpilling ? 18 : -2;
  const steamSway = Math.sin(frame * 0.15) * 5;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Soft grounded floor shadow */}
      <ellipse cx="4" cy="242" rx="74" ry="14" fill="rgba(56, 44, 32, 0.16)" />

      {/* Casual Relaxed Denim Trousers & Sneakers */}
      <g>
        {/* Back leg */}
        <path
          d={`M -16 86 L 12 86 L ${6 - walkSwing} 224 L ${-22 - walkSwing} 224 Z`}
          fill="#4a6178"
          stroke="#314456"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <rect x={-26 - walkSwing} y="220" width="42" height="18" rx="8" fill="#f7f4ee" stroke="#7c8a98" strokeWidth="2.2" />
        {/* Front leg */}
        <path
          d={`M -8 86 L 22 86 L ${28 + walkSwing} 224 L ${0 + walkSwing} 224 Z`}
          fill="#58728c"
          stroke="#314456"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <rect x={-2 + walkSwing} y="220" width="44" height="18" rx="8" fill="#ffffff" stroke="#7c8a98" strokeWidth="2.2" />
      </g>

      {/* Cozy Casual Home Oatmeal Knit Sweater Torso (tilts forward slightly when tense!) */}
      <g transform={`rotate(${isTense ? 6 : isSpilling ? 4 : 0} 0 80)`}>
        <path
          d="M -40 -42 C -40 -58 -20 -68 4 -68 C 28 -68 44 -56 44 -38 L 40 92 L -38 92 Z"
          fill={isCalm ? '#e6cca4' : '#d4c3aa'}
          stroke="#a88f6c"
          strokeWidth="2.6"
        />
        {/* Ribbed knit sweater hem & crewneck */}
        <rect x="-38" y="80" width="78" height="12" rx="4" fill={isCalm ? '#d6b482' : '#c0ad92'} />
        <path d="M -14 -64 Q 4 -52 22 -64" fill="none" stroke="#fff9ee" strokeWidth="4.5" strokeLinecap="round" />

        {/* Back Arm */}
        <path
          d={
            holdingBowl
              ? `M 24 -38 C 46 -6 66 8 92 ${8 + tremorY}`
              : 'M 24 -38 C 44 -4 52 28 42 54'
          }
          fill="none"
          stroke={isCalm ? '#d6b482' : '#c0ad92'}
          strokeWidth="22"
          strokeLinecap="round"
        />

        {/* Expressive Side-Three-Quarter Head */}
        <g transform={`translate(8, -108) rotate(${headPitch})`}>
          <rect x="-11" y="24" width="22" height="24" rx="8" fill="#eab996" />
          <circle cx="0" cy="0" r="42" fill="#f9d5b8" stroke="#cca07e" strokeWidth="2.4" />
          {/* Natural layered dark hair */}
          <path
            d="M -42 -4 C -44 -36 -18 -50 14 -46 C 36 -42 46 -22 42 -6 C 28 -22 6 -26 -14 -18 C -22 -4 -24 14 -34 20 C -38 14 -41 6 -42 -4 Z"
            fill="#2b231e"
          />
          <circle cx="-24" cy="6" r="8.5" fill="#ecc09e" stroke="#c89a78" strokeWidth="1.6" />

          {/* Facial Expressions by State */}
          {isTense && (
            <g>
              {/* Furrowed brow & eyes locked rigidly downward toward the soup rim! */}
              <line x1="8" y1="-16" x2="26" y2="-11" stroke="#2c221c" strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="20" cy="-2" r="4" fill="#231c18" />
              <circle cx="21" cy="-3.5" r="1.4" fill="#ffffff" />
              {/* Tight anxious lips */}
              <line x1="12" y1="20" x2="26" y2="20" stroke="#8a5244" strokeWidth="2.8" strokeLinecap="round" />
              {/* Sweat bead on forehead */}
              <path d="M -2 -18 C 2 -10 2 -4 -2 -4 C -6 -4 -6 -10 -2 -18 Z" fill="#82bee8" stroke="#4a88ba" strokeWidth="1.2" />
            </g>
          )}

          {isSpilling && (
            <g>
              {/* Shocked raised brow, wide startled eye, open O mouth! */}
              <path d="M 6 -20 Q 18 -26 28 -18" fill="none" stroke="#2c221c" strokeWidth="3" strokeLinecap="round" />
              <circle cx="20" cy="-4" r="6.2" fill="#ffffff" stroke="#231c18" strokeWidth="2" />
              <circle cx="21" cy="-3" r="2.6" fill="#231c18" />
              <ellipse cx="22" cy="20" rx="6" ry="5" fill="#7c463c" />
              <path d="M -2 -16 C 3 -6 3 1 -2 1 C -7 1 -7 -6 -2 -16 Z" fill="#82bee8" stroke="#4a88ba" strokeWidth="1.4" />
            </g>
          )}

          {isCalm && (
            <g>
              {/* Relaxed warm brow, calm gaze straight forward at the dining table, easy smile! */}
              <path d="M 8 -16 Q 18 -20 28 -16" fill="none" stroke="#2c221c" strokeWidth="2.8" strokeLinecap="round" />
              <circle cx="22" cy="-5" r="4" fill="#231c18" />
              <circle cx="23.5" cy="-6.5" r="1.5" fill="#ffffff" />
              <path d="M 10 17 Q 20 25 29 16" fill="none" stroke="#8a4e3e" strokeWidth="2.8" strokeLinecap="round" />
            </g>
          )}
        </g>

        {/* Front Arm & Brimming Hot Ceramic Soup Bowl! */}
        {holdingBowl ? (
          <g>
            <path
              d={`M -16 -36 C -10 10 24 22 72 ${14 + tremorY}`}
              fill="none"
              stroke={isCalm ? '#e6cca4' : '#d4c3aa'}
              strokeWidth="23"
              strokeLinecap="round"
            />

            {/* HERO PROP: Brimming Porcelain Bowl of Hot Golden Soup! */}
            <g transform={`translate(114, ${10 + tremorY}) rotate(${tremorRot})`}>
              {/* Soft rising hot soup steam */}
              <g stroke="#e7a646" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.65">
                <path d={`M -18 -22 Q ${-24 + steamSway} -42 -16 -62`} />
                <path d={`M 2 -26 Q ${10 - steamSway} -48 2 -70`} />
                <path d={`M 20 -20 Q ${26 + steamSway * 0.8} -40 18 -58`} />
              </g>

              {/* Tremor shock arcs beside wrists when tense! */}
              {isTense && (
                <g stroke="#d44040" strokeWidth="2.8" fill="none" strokeLinecap="round" opacity="0.76">
                  <path d="M -64 -10 Q -74 4 -64 18" />
                  <path d="M 64 -10 Q 74 4 64 18" />
                </g>
              )}

              {/* Porcelain bowl exterior */}
              <path
                d="M -52 -6 C -52 30 -32 42 0 42 C 32 42 52 30 52 -6 Z"
                fill="#fffdf8"
                stroke="#8aa0b4"
                strokeWidth="3.2"
              />
              {/* Traditional subtle ceramic rim accent band */}
              <path d="M -48 4 Q 0 12 48 4" fill="none" stroke="#6c8fae" strokeWidth="3" opacity="0.68" />
              <rect x="-24" y="40" width="48" height="8" rx="4" fill="#eef3f8" stroke="#8aa0b4" strokeWidth="2.2" />

              {/* Golden hot soup surface right at the brim */}
              <ellipse cx="0" cy="-6" rx="50" ry="12" fill="#f2ad3a" stroke="#d48418" strokeWidth="2.4" />
              {/* Green scallion rings floating in soup */}
              <ellipse cx="-14" cy="-7" rx="6" ry="2.6" fill="#6aa058" />
              <ellipse cx="14" cy="-4" rx="5.5" ry="2.4" fill="#6aa058" />
              <ellipse cx="2" cy="-9" rx="7" ry="3" fill="#fff4c4" opacity="0.82" />

              {/* Dynamic Hot Amber Soup Splashing Over Rim on Spill! */}
              {isSpilling && (
                <g fill="#eba026" stroke="#c87410" strokeWidth="1.6">
                  <path d="M 38 -8 C 62 -24 88 -12 96 14 C 82 4 64 2 44 4 Z" />
                  <circle cx="88" cy="34" r="9" />
                  <circle cx="106" cy="58" r="7" />
                  <circle cx="72" cy="72" r="8" />
                  <circle cx="96" cy="96" r="6" />
                </g>
              )}

              {/* Both hands gripping sides of the bowl */}
              <circle cx="-48" cy="10" r="12" fill="#f9d5b8" stroke="#c89674" strokeWidth="2.2" />
              <circle cx="48" cy="10" r="12" fill="#f9d5b8" stroke="#c89674" strokeWidth="2.2" />
            </g>
          </g>
        ) : (
          <g>
            {/* Relaxed arm gently resting after setting bowl smoothly on dining table! */}
            <path
              d="M -16 -36 C -14 6 12 36 42 42"
              fill="none"
              stroke="#e6cca4"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <circle cx="46" cy="42" r="12" fill="#f9d5b8" stroke="#c89674" strokeWidth="2.2" />
          </g>
        )}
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
