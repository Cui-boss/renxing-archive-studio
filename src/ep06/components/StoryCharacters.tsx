import React from 'react';

/**
 * Episode 06 Bright Editorial Cinema Cast & Daylight World Primitives
 * Warm modern painterly vector illustrations (clean anatomy, clothing, expressive faces & hands)
 * Built strictly for BRIGHT, SUNLIT, MASS-RELATABLE HUMAN STORYTELLING.
 */

export type DadMood = 'scolded' | 'tense' | 'snapping' | 'breathing' | 'warm';
export type MomMood = 'welcoming' | 'hurt' | 'scolding' | 'warm';
export type ChildMood = 'studying' | 'teary' | 'kicking' | 'happy';
export type CatMood = 'curious' | 'startled' | 'purring';

/** Soft daylight breathing glow & slanted sunbeams */
export const DaylightSunbeams: React.FC<{
  warmth?: number; // 0 = cool overcast bright, 1 = golden hour sunlit
  opacity?: number;
}> = ({ warmth = 1, opacity = 0.45 }) => {
  const beamColor = warmth > 0.5 ? '#ffe7b3' : '#e8f1fa';
  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <defs>
        <linearGradient id={`beam-${warmth > 0.5 ? 'w' : 'c'}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={beamColor} stopOpacity={opacity} />
          <stop offset="65%" stopColor={beamColor} stopOpacity={opacity * 0.25} />
          <stop offset="100%" stopColor={beamColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points="180,0 560,0 1120,1080 540,1080" fill={`url(#beam-${warmth > 0.5 ? 'w' : 'c'})`} />
      <polygon points="820,0 1140,0 1680,1080 1240,1080" fill={`url(#beam-${warmth > 0.5 ? 'w' : 'c'})`} opacity="0.72" />
    </svg>
  );
};

/** Soft floating sunlit motes (subtle editorial charm, never noisy particles) */
export const SunlitDustMotes: React.FC<{
  frame: number;
  warm?: boolean;
  count?: number;
}> = ({ frame, warm = true, count = 16 }) => {
  const color = warm ? '#f3b74d' : '#96b3d0';
  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      {Array.from({ length: count }).map((_, i) => {
        const bx = ((i * 239 + 140) % 1760) + 80;
        const by = ((i * 173 + 110) % 860) + 80;
        const dx = Math.sin(frame * 0.025 + i * 1.4) * 18;
        const dy = Math.cos(frame * 0.02 + i * 1.9) * 14 - ((frame * 0.18 + i * 12) % 40);
        const r = 2.6 + (i % 4) * 1.1;
        const op = 0.2 + 0.25 * (0.5 + 0.5 * Math.sin(frame * 0.06 + i * 2.1));
        return <circle key={i} cx={bx + dx} cy={by + dy} r={r} fill={color} opacity={op} />;
      })}
    </svg>
  );
};

/**
 * Animated Tension / Anger Wave OR Warm Golden Ripple bridging two people
 * Visually dramatizes the invisible transfer of emotion between humans!
 */
export const EmotionWaveBridge: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  progress: number; // 0..1
  variant: 'anger' | 'warmth';
  frame: number;
}> = ({ x1, y1, x2, y2, progress, variant, frame }) => {
  if (progress <= 0.01) return null;
  const mx = (x1 + x2) / 2;
  const my = Math.min(y1, y2) - (variant === 'anger' ? 58 : 72);
  const cx = x1 + (x2 - x1) * progress;
  const cy =
    (1 - progress) * (1 - progress) * y1 +
    2 * (1 - progress) * progress * my +
    progress * progress * y2;

  const isAnger = variant === 'anger';
  const stroke = isAnger ? '#d94848' : '#e69828';
  const soft = isAnger ? '#f59e9e' : '#ffe099';

  return (
    <g>
      <path
        d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`}
        fill="none"
        stroke={stroke}
        strokeWidth={isAnger ? 5 : 6}
        strokeLinecap="round"
        strokeDasharray={isAnger ? '16 12' : 'none'}
        pathLength={100}
        strokeDashoffset={100 * (1 - progress)}
        opacity={0.86}
      />
      {/* Traveling emotion orb / spark */}
      <circle cx={cx} cy={cy} r={isAnger ? 16 : 20} fill={soft} opacity={0.45} />
      <circle cx={cx} cy={cy} r={isAnger ? 8 : 10} fill={stroke} />
      {/* Impact burst when wave lands */}
      {progress > 0.85 && (
        <g transform={`translate(${x2}, ${y2})`}>
          {[0, 1, 2, 3, 4].map((k) => {
            const ang = (k / 5) * Math.PI * 2 + frame * 0.04;
            const r1 = 18 + (progress - 0.85) * 160;
            const r2 = r1 + 14;
            return isAnger ? (
              <line
                key={k}
                x1={Math.cos(ang) * r1}
                y1={Math.sin(ang) * r1}
                x2={Math.cos(ang) * r2}
                y2={Math.sin(ang) * r2}
                stroke={stroke}
                strokeWidth="4"
                strokeLinecap="round"
                opacity={Math.max(0, 1 - (progress - 0.85) * 6)}
              />
            ) : (
              <circle
                key={k}
                cx={Math.cos(ang) * r1}
                cy={Math.sin(ang) * r1}
                r={5}
                fill="#f6b94c"
                opacity={Math.max(0, 1 - (progress - 0.85) * 5)}
              />
            );
          })}
        </g>
      )}
    </g>
  );
};

/**
 * 1. BOSS CHARACTER (Navy blazer, glasses, pointing sharply at documents)
 * Origin (0,0) is centered at hips/mid-body; head around y = -195, feet around y = +220
 */
export const BossCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  frame?: number;
  pointing?: number; // 0..1 pointing intensity
}> = ({ x, y, scale = 1, flipX = false, frame = 0, pointing = 1 }) => {
  const nod = Math.sin(frame * 0.24) * 3.5 * pointing;
  const armWave = Math.sin(frame * 0.32) * 7 * pointing;
  return (
    <g transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}>
      {/* Soft floor shadow */}
      <ellipse cx="0" cy="236" rx="74" ry="16" fill="#7d90a6" opacity="0.22" />

      {/* Trousers & Shoes */}
      <path d="M -38 68 L -42 222 L -10 222 L -4 102 L 4 102 L 10 222 L 42 222 L 38 68 Z" fill="#253447" />
      <rect x="-46" y="216" width="42" height="16" rx="7" fill="#18202c" />
      <rect x="8" y="216" width="46" height="16" rx="7" fill="#18202c" />

      {/* Torso — crisp navy suit blazer */}
      <path
        d="M -56 -88 C -56 -110 -34 -122 0 -122 C 34 -122 56 -110 56 -88 L 62 74 L -62 74 Z"
        fill="#2e4460"
      />
      {/* White shirt V + dark crimson tie */}
      <polygon points="-20,-120 20,-120 0,-36" fill="#f7f9fc" />
      <polygon points="-6,-112 6,-112 9,-42 0,-28 -9,-42" fill="#8f2f39" />
      {/* Blazer lapels */}
      <path d="M -22 -120 L -36 -66 L -8 -44 L 0 -36" fill="none" stroke="#1e2f45" strokeWidth="4" />
      <path d="M 22 -120 L 36 -66 L 8 -44 L 0 -36" fill="none" stroke="#1e2f45" strokeWidth="4" />

      {/* Back arm holding folder */}
      <path
        d="M -52 -82 C -76 -48 -78 4 -54 24"
        fill="none"
        stroke="#273b54"
        strokeWidth="26"
        strokeLinecap="round"
      />
      <circle cx="-48" cy="24" r="13" fill="#f2c4a2" />

      {/* Pointing Front Arm */}
      <g transform={`translate(46, -86) rotate(${-18 + armWave})`}>
        <path
          d="M 0 0 L 76 16 L 130 4"
          fill="none"
          stroke="#2e4460"
          strokeWidth="26"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Hand & pointing finger */}
        <circle cx="134" cy="4" r="13" fill="#f2c4a2" />
        <line x1="142" y1="2" x2="164" y2="-2" stroke="#f2c4a2" strokeWidth="7" strokeLinecap="round" />
      </g>

      {/* Neck & Head */}
      <g transform={`translate(0, ${nod})`}>
        <rect x="-14" y="-142" width="28" height="28" rx="10" fill="#e5b18c" />
        <ellipse cx="4" cy="-182" rx="42" ry="48" fill="#f4c7a6" />
        {/* Hair — sleek executive salt-and-pepper */}
        <path
          d="M -38 -190 C -40 -228 -10 -240 20 -234 C 42 -228 50 -210 44 -194 C 30 -208 6 -212 -18 -204 C -24 -188 -26 -174 -34 -168 Z"
          fill="#353c48"
        />
        {/* Ear */}
        <circle cx="-34" cy="-180" r="10" fill="#eab895" />
        {/* Glasses & Furrowed Stern Brows */}
        <rect x="4" y="-190" width="22" height="14" rx="4" fill="#ffffff" fillOpacity="0.35" stroke="#2c3540" strokeWidth="2.8" />
        <rect x="30" y="-190" width="18" height="14" rx="4" fill="#ffffff" fillOpacity="0.35" stroke="#2c3540" strokeWidth="2.8" />
        <line x1="26" y1="-183" x2="30" y2="-183" stroke="#2c3540" strokeWidth="2.6" />
        <circle cx="16" cy="-183" r="3.4" fill="#1e242c" />
        <circle cx="38" cy="-183" r="3.4" fill="#1e242c" />
        {/* Sharp furrowed angry brows */}
        <line x1="4" y1="-199" x2="24" y2="-193" stroke="#282f3a" strokeWidth="4.2" strokeLinecap="round" />
        <line x1="30" y1="-193" x2="48" y2="-199" stroke="#282f3a" strokeWidth="4.2" strokeLinecap="round" />
        {/* Stern open scolding mouth */}
        <path
          d={pointing > 0.4 ? 'M 14 -154 Q 26 -164 38 -154 Q 26 -146 14 -154 Z' : 'M 14 -154 Q 26 -160 38 -154'}
          fill={pointing > 0.4 ? '#8a3438' : 'none'}
          stroke="#6b2e31"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
};

/**
 * 2. DAD / HUSBAND CHARACTER (Light-blue office shirt, slate tie, briefcase)
 * Expressive across all 5 story moods!
 */
export const DadCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  mood: DadMood;
  frame?: number;
  showBriefcase?: boolean;
}> = ({ x, y, scale = 1, flipX = false, mood, frame = 0, showBriefcase = false }) => {
  const breathe =
    mood === 'breathing'
      ? Math.sin(frame * 0.1) * 5
      : Math.sin(frame * 0.08) * 1.8;
  const hunch = mood === 'scolded' ? 12 : mood === 'tense' ? 5 : 0;
  const headTilt =
    mood === 'scolded'
      ? 10
      : mood === 'snapping'
      ? -4
      : mood === 'breathing'
      ? -3 + Math.sin(frame * 0.1) * 2
      : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}>
      {/* Soft ground shadow */}
      <ellipse cx="0" cy="234" rx="70" ry="15" fill="#8b7d6b" opacity="0.20" />

      {/* Trousers & Shoes */}
      <path d="M -35 66 L -38 220 L -8 220 L -3 102 L 3 102 L 8 220 L 38 220 L 35 66 Z" fill="#3a4554" />
      <rect x="-42" y="214" width="40" height="15" rx="7" fill="#2a241f" />
      <rect x="6" y="214" width="42" height="15" rx="7" fill="#2a241f" />

      {/* Torso — crisp light sky-blue shirt */}
      <g transform={`translate(0, ${breathe * 0.35})`}>
        <path
          d={`M -52 -86 C -52 -108 -30 -118 0 -118 C 30 -118 52 -108 52 -86 L 54 72 L -54 72 Z`}
          fill={mood === 'warm' || mood === 'breathing' ? '#92bce0' : '#85a9ca'}
        />
        {/* Crisp shirt collar */}
        <polygon points="-22,-118 0,-94 -12,-86" fill="#eef6fd" />
        <polygon points="22,-118 0,-94 12,-86" fill="#eef6fd" />
        {/* Soft loosened tie */}
        <polygon
          points="-5,-98 5,-98 8,-14 0,2 -8,-14"
          fill={mood === 'warm' ? '#4f6d8c' : '#3d5066'}
        />
        {/* Belt */}
        <rect x="-54" y="60" width="108" height="12" rx="3" fill="#4f3b2c" />
        <rect x="-8" y="60" width="16" height="12" rx="2" fill="#d9a557" />

        {/* Left Arm */}
        {mood === 'scolded' ? (
          <path
            d="M -46 -80 C -64 -32 -48 22 -14 34"
            fill="none"
            stroke="#789cbe"
            strokeWidth="23"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M -48 -80 C -68 -36 -66 16 -56 54"
            fill="none"
            stroke="#789cbe"
            strokeWidth="23"
            strokeLinecap="round"
          />
        )}
        <circle
          cx={mood === 'scolded' ? -12 : -55}
          cy={mood === 'scolded' ? 35 : 58}
          r="12"
          fill="#f4c7a5"
        />

        {/* Briefcase in left hand if enabled */}
        {showBriefcase && (
          <g transform="translate(-62, 68)">
            <path d="M -14 0 L -14 -12 L 14 -12 L 14 0" fill="none" stroke="#5b3d28" strokeWidth="4.5" strokeLinecap="round" />
            <rect x="-36" y="0" width="72" height="50" rx="8" fill="#7c5335" stroke="#5b3d28" strokeWidth="2.5" />
            <rect x="-36" y="0" width="72" height="18" rx="6" fill="#8f613f" />
            <rect x="-7" y="14" width="14" height="8" rx="2" fill="#e5b869" />
          </g>
        )}

        {/* Right Arm (gesture varies by mood!) */}
        {mood === 'snapping' ? (
          <g transform={`translate(44, -80) rotate(${-14 + Math.sin(frame * 0.28) * 6})`}>
            <path
              d="M 0 0 L 66 8 L 116 -10"
              fill="none"
              stroke="#85a9ca"
              strokeWidth="23"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="122" cy="-12" r="12" fill="#f4c7a5" />
            <line x1="128" y1="-16" x2="146" y2="-24" stroke="#f4c7a5" strokeWidth="6" strokeLinecap="round" />
          </g>
        ) : mood === 'breathing' ? (
          <g transform="translate(44, -78)">
            <path
              d="M 0 0 L 46 -2 L 96 -26"
              fill="none"
              stroke="#92bce0"
              strokeWidth="23"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="101" cy="-28" r="12" fill="#f4c7a5" />
          </g>
        ) : mood === 'warm' ? (
          <g transform="translate(44, -78)">
            <path
              d="M 0 0 L 44 28 L 86 12"
              fill="none"
              stroke="#92bce0"
              strokeWidth="23"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="92" cy="10" r="12" fill="#f4c7a5" />
          </g>
        ) : mood === 'scolded' ? (
          <g>
            <path
              d="M 46 -78 C 58 -30 42 22 14 34"
              fill="none"
              stroke="#85a9ca"
              strokeWidth="23"
              strokeLinecap="round"
            />
            <circle cx="12" cy="35" r="12" fill="#f4c7a5" />
          </g>
        ) : (
          <g>
            <path
              d="M 48 -78 C 64 -32 62 18 52 54"
              fill="none"
              stroke="#85a9ca"
              strokeWidth="23"
              strokeLinecap="round"
            />
            <circle cx="51" cy="58" r="12" fill="#f4c7a5" />
          </g>
        )}

        {/* Head & Expressive Face */}
        <g transform={`translate(${hunch * 0.5}, ${hunch * 0.6}) rotate(${headTilt}, 0, -130)`}>
          <rect x="-13" y="-140" width="26" height="28" rx="9" fill="#e7b490" />
          <ellipse cx="4" cy="-180" rx="40" ry="46" fill="#f8cfb0" />
          {/* Warm dark brown hair */}
          <path
            d="M -36 -184 C -38 -224 -8 -238 22 -232 C 42 -226 48 -208 42 -194 C 24 -206 2 -208 -18 -196 C -22 -180 -24 -168 -32 -164 Z"
            fill="#3b2f28"
          />
          <circle cx="-33" cy="-178" r="9.5" fill="#ebb996" />

          {/* Cheek blush on warm/breathing */}
          {(mood === 'warm' || mood === 'breathing') && (
            <ellipse cx="22" cy="-166" rx="10" ry="5.5" fill="#ee9378" opacity="0.34" />
          )}

          {/* Eyes & Eyebrows per Mood */}
          {mood === 'scolded' && (
            <>
              <path d="M 6 -183 Q 14 -188 22 -183" fill="none" stroke="#2c231e" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M 28 -183 Q 35 -188 41 -183" fill="none" stroke="#2c231e" strokeWidth="3.2" strokeLinecap="round" />
              {/* Worried raised inner brows */}
              <line x1="6" y1="-194" x2="21" y2="-198" stroke="#3b2f28" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="28" y1="-198" x2="42" y2="-194" stroke="#3b2f28" strokeWidth="3.2" strokeLinecap="round" />
              {/* Awkward tight apologetic smile */}
              <path d="M 14 -156 Q 24 -151 34 -156" fill="none" stroke="#7d4a3a" strokeWidth="3" strokeLinecap="round" />
              {/* Tiny nervous sweat drop */}
              <path d="M -10 -196 Q -14 -186 -10 -183 Q -6 -186 -10 -196 Z" fill="#89bce8" opacity="0.85" />
            </>
          )}

          {mood === 'tense' && (
            <>
              <circle cx="15" cy="-181" r="3.6" fill="#2c231e" />
              <circle cx="35" cy="-181" r="3.6" fill="#2c231e" />
              <line x1="6" y1="-195" x2="22" y2="-191" stroke="#3b2f28" strokeWidth="3.8" strokeLinecap="round" />
              <line x1="28" y1="-191" x2="43" y2="-195" stroke="#3b2f28" strokeWidth="3.8" strokeLinecap="round" />
              <line x1="15" y1="-155" x2="34" y2="-155" stroke="#784237" strokeWidth="3.2" strokeLinecap="round" />
            </>
          )}

          {mood === 'snapping' && (
            <>
              <circle cx="15" cy="-181" r="3.8" fill="#261c17" />
              <circle cx="35" cy="-181" r="3.8" fill="#261c17" />
              <line x1="5" y1="-198" x2="23" y2="-190" stroke="#3b2f28" strokeWidth="4.4" strokeLinecap="round" />
              <line x1="27" y1="-190" x2="44" y2="-198" stroke="#3b2f28" strokeWidth="4.4" strokeLinecap="round" />
              <path d="M 13 -154 Q 24 -164 36 -154 Q 24 -146 13 -154 Z" fill="#8e3539" />
            </>
          )}

          {mood === 'breathing' && (
            <>
              {/* Calm gently closed eyes */}
              <path d="M 7 -180 Q 15 -174 23 -180" fill="none" stroke="#352922" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M 28 -180 Q 35 -174 42 -180" fill="none" stroke="#352922" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M 8 -193 Q 16 -196 23 -193" fill="none" stroke="#3b2f28" strokeWidth="3" strokeLinecap="round" />
              <path d="M 28 -193 Q 35 -196 42 -193" fill="none" stroke="#3b2f28" strokeWidth="3" strokeLinecap="round" />
              {/* Gentle peaceful exhale */}
              <path d="M 18 -155 Q 25 -151 32 -155" fill="none" stroke="#805040" strokeWidth="2.8" strokeLinecap="round" />
            </>
          )}

          {mood === 'warm' && (
            <>
              {/* Happy curved smiling eyes */}
              <path d="M 7 -180 Q 15 -188 23 -180" fill="none" stroke="#2f241d" strokeWidth="3.4" strokeLinecap="round" />
              <path d="M 28 -180 Q 35 -188 42 -180" fill="none" stroke="#2f241d" strokeWidth="3.4" strokeLinecap="round" />
              <path d="M 8 -194 Q 15 -198 22 -194" fill="none" stroke="#3b2f28" strokeWidth="3" strokeLinecap="round" />
              <path d="M 28 -194 Q 35 -198 42 -194" fill="none" stroke="#3b2f28" strokeWidth="3" strokeLinecap="round" />
              {/* Warm genuine smile */}
              <path d="M 12 -158 Q 24 -144 37 -158" fill="none" stroke="#7c4536" strokeWidth="3.5" strokeLinecap="round" />
            </>
          )}
        </g>
      </g>
    </g>
  );
};

/**
 * 3. MOM / WIFE CHARACTER (Warm apricot knit sweater, soft linen apron, chestnut low ponytail)
 */
export const MomCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  mood: MomMood;
  frame?: number;
  holdingBowl?: boolean;
}> = ({ x, y, scale = 1, flipX = false, mood, frame = 0, holdingBowl = false }) => {
  const sway = Math.sin(frame * 0.08) * 1.8;
  const scoldArm = mood === 'scolding' ? Math.sin(frame * 0.28) * 6 : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}>
      {/* Soft shadow */}
      <ellipse cx="0" cy="222" rx="66" ry="14" fill="#9c8772" opacity="0.20" />

      {/* Warm ankle skirt & legs */}
      <path d="M -38 58 L -52 178 L 52 178 L 38 58 Z" fill="#6f5e52" />
      <rect x="-24" y="178" width="16" height="36" rx="6" fill="#f3c5a3" />
      <rect x="8" y="178" width="16" height="36" rx="6" fill="#f3c5a3" />
      <rect x="-28" y="208" width="30" height="12" rx="6" fill="#b98762" />
      <rect x="6" y="208" width="30" height="12" rx="6" fill="#b98762" />

      {/* Torso — warm apricot sweater + cream apron */}
      <g transform={`translate(0, ${sway * 0.4})`}>
        <path
          d="M -46 -80 C -46 -102 -26 -112 0 -112 C 26 -112 46 -102 46 -80 L 48 64 L -48 64 Z"
          fill="#e7a57c"
        />
        {/* Cozy linen apron */}
        <path d="M -30 -58 L 30 -58 L 38 112 L -38 112 Z" fill="#faf3e6" stroke="#decbb2" strokeWidth="2" />
        <line x1="-22" y1="-108" x2="-22" y2="-58" stroke="#efe4d2" strokeWidth="6" />
        <line x1="22" y1="-108" x2="22" y2="-58" stroke="#efe4d2" strokeWidth="6" />
        <rect x="-20" y="14" width="40" height="28" rx="6" fill="#f1e4cf" />

        {/* Arms */}
        {holdingBowl ? (
          <>
            <path d="M -40 -72 C -54 -34 -34 2 8 10" fill="none" stroke="#dc976e" strokeWidth="20" strokeLinecap="round" />
            <path d="M 40 -72 C 62 -36 58 2 22 10" fill="none" stroke="#e7a57c" strokeWidth="20" strokeLinecap="round" />
            <circle cx="14" cy="12" r="11" fill="#f8cfb0" />
            <circle cx="56" cy="12" r="11" fill="#f8cfb0" />
            {/* Steaming porcelain dinner bowl */}
            <g transform="translate(36, 4)">
              <path d="M -28 -6 L 28 -6 C 24 18 -24 18 -28 -6 Z" fill="#fffaf0" stroke="#c89e6b" strokeWidth="2.5" />
              <ellipse cx="0" cy="-6" rx="28" ry="6" fill="#f4b566" />
              {/* Gentle rising steam wisps */}
              <path
                d={`M -10 -16 Q ${-14 + Math.sin(frame * 0.1) * 4} -30 -8 -42`}
                fill="none"
                stroke="#ffffff"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.82"
              />
              <path
                d={`M 8 -18 Q ${12 + Math.cos(frame * 0.1) * 4} -32 6 -46`}
                fill="none"
                stroke="#ffffff"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.72"
              />
            </g>
          </>
        ) : mood === 'scolding' ? (
          <>
            {/* Back hand on hip */}
            <path d="M -42 -72 L -64 -26 L -38 6" fill="none" stroke="#dc976e" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
            {/* Pointing hand */}
            <g transform={`translate(40, -72) rotate(${10 + scoldArm})`}>
              <path d="M 0 0 L 58 24 L 106 20" fill="none" stroke="#e7a57c" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="110" cy="20" r="11" fill="#f8cfb0" />
            </g>
          </>
        ) : mood === 'warm' ? (
          <>
            <path d="M -42 -72 C -54 -30 -48 16 -38 42" fill="none" stroke="#dc976e" strokeWidth="20" strokeLinecap="round" />
            <g transform="translate(40, -72)">
              <path d="M 0 0 L 52 28 L 96 42" fill="none" stroke="#e7a57c" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="100" cy="44" r="11" fill="#f8cfb0" />
            </g>
          </>
        ) : (
          <>
            <path d="M -42 -72 C -54 -28 -44 16 -24 38" fill="none" stroke="#dc976e" strokeWidth="20" strokeLinecap="round" />
            <path d="M 42 -72 C 54 -28 44 16 24 38" fill="none" stroke="#e7a57c" strokeWidth="20" strokeLinecap="round" />
            <circle cx="-22" cy="40" r="11" fill="#f8cfb0" />
            <circle cx="22" cy="40" r="11" fill="#f8cfb0" />
          </>
        )}

        {/* Head & Hair */}
        <g transform={`translate(0, ${mood === 'hurt' ? 8 : 0}) rotate(${mood === 'hurt' ? 8 : 0}, 0, -120)`}>
          {/* Chestnut low ponytail behind head */}
          <path d="M -30 -158 C -58 -150 -64 -116 -46 -98 C -30 -106 -22 -128 -24 -148 Z" fill="#5e3d2c" />
          <circle cx="-30" cy="-152" r="7" fill="#d97a54" />
          <rect x="-11" y="-134" width="22" height="26" rx="8" fill="#e8b694" />
          <ellipse cx="4" cy="-170" rx="37" ry="43" fill="#fad3b6" />
          {/* Soft bangs & hair crown */}
          <path
            d="M -34 -172 C -36 -212 -4 -226 24 -218 C 40 -212 44 -194 38 -182 C 22 -196 2 -196 -16 -184 C -20 -166 -22 -152 -32 -148 Z"
            fill="#5e3d2c"
          />
          <circle cx="-30" cy="-168" r="8.5" fill="#eebda0" />

          {(mood === 'welcoming' || mood === 'warm') && (
            <ellipse cx="22" cy="-156" rx="9" ry="5" fill="#ee8d72" opacity="0.36" />
          )}

          {/* Face expressions */}
          {(mood === 'welcoming' || mood === 'warm') && (
            <>
              <path d="M 7 -170 Q 14 -177 21 -170" fill="none" stroke="#36251d" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M 27 -170 Q 33 -177 39 -170" fill="none" stroke="#36251d" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M 13 -150 Q 23 -138 35 -150" fill="none" stroke="#964e3e" strokeWidth="3.2" strokeLinecap="round" />
            </>
          )}

          {mood === 'hurt' && (
            <>
              <circle cx="15" cy="-168" r="3.2" fill="#36251d" />
              <circle cx="33" cy="-168" r="3.2" fill="#36251d" />
              <line x1="7" y1="-179" x2="20" y2="-183" stroke="#5e3d2c" strokeWidth="3" strokeLinecap="round" />
              <line x1="27" y1="-183" x2="39" y2="-179" stroke="#5e3d2c" strokeWidth="3" strokeLinecap="round" />
              <path d="M 15 -146 Q 24 -153 33 -146" fill="none" stroke="#8b4d42" strokeWidth="2.8" strokeLinecap="round" />
            </>
          )}

          {mood === 'scolding' && (
            <>
              <circle cx="15" cy="-170" r="3.5" fill="#2e1f18" />
              <circle cx="33" cy="-170" r="3.5" fill="#2e1f18" />
              <line x1="6" y1="-185" x2="22" y2="-179" stroke="#5e3d2c" strokeWidth="3.8" strokeLinecap="round" />
              <line x1="26" y1="-179" x2="40" y2="-185" stroke="#5e3d2c" strokeWidth="3.8" strokeLinecap="round" />
              <path d="M 14 -146 Q 24 -155 34 -146 Q 24 -139 14 -146 Z" fill="#993b3e" />
            </>
          )}
        </g>
      </g>
    </g>
  );
};

/**
 * 4. CHILD CHARACTER (Honey-yellow crewneck hoodie, denim shorts/pants, big expressive eyes)
 */
export const ChildCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  mood: ChildMood;
  frame?: number;
  seated?: boolean;
  crouching?: boolean;
}> = ({ x, y, scale = 1, flipX = false, mood, frame = 0, seated = false, crouching = false }) => {
  const kickAngle = mood === 'kicking' ? -34 + Math.sin(frame * 0.25) * 8 : 0;
  const shrink = mood === 'teary' ? 10 : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}>
      {!seated && !crouching && <ellipse cx="0" cy="176" rx="52" ry="12" fill="#9c8772" opacity="0.20" />}
      {crouching && <ellipse cx="0" cy="96" rx="64" ry="13" fill="#9c8772" opacity="0.20" />}

      {/* Legs */}
      {crouching ? (
        <g>
          {/* Warm kneeling / crouching legs tucked neatly onto the floor */}
          <path d="M -32 40 L -46 86 L 20 88 L 24 68 L -14 66 L -10 40 Z" fill="#425d7a" />
          <path d="M -6 40 L 28 52 L 16 90 L -6 88 L 4 64 L -16 54 Z" fill="#527294" />
          <rect x="-54" y="78" width="28" height="14" rx="7" fill="#d9674e" />
          <rect x="4" y="80" width="32" height="14" rx="7" fill="#e57258" />
        </g>
      ) : seated ? (
        <g>
          {/* Back leg & Front leg clearly paired */}
          <path d="M -28 46 L 16 46 L 20 118 L -2 118 L -6 66 L -28 66 Z" fill="#425d7a" />
          <rect x="-4" y="114" width="30" height="12" rx="6" fill="#c95b42" />
          <path d="M -18 44 L 34 44 L 38 118 L 16 118 L 12 66 L -18 66 Z" fill="#527294" />
          <rect x="14" y="114" width="32" height="12" rx="6" fill="#e57258" />
        </g>
      ) : (
        <g>
          {/* Back leg */}
          <rect x="-24" y="44" width="20" height="118" rx="9" fill="#425d7a" />
          <rect x="-28" y="154" width="34" height="14" rx="7" fill="#d9674e" />
          {/* Front leg (kicks forward when mood === 'kicking') */}
          <g transform={`translate(12, 48) rotate(${kickAngle})`}>
            <rect x="-10" y="0" width="20" height="114" rx="9" fill="#527294" />
            <rect x="-8" y="106" width="36" height="14" rx="7" fill="#e57258" />
          </g>
        </g>
      )}

      {/* Torso — bright honey-yellow sweatshirt */}
      <g transform={`translate(0, ${shrink * 0.4})`}>
        <path
          d="M -38 -56 C -38 -74 -20 -82 0 -82 C 20 -82 38 -74 38 -56 L 40 50 L -40 50 Z"
          fill="#f2c14e"
        />
        {/* Cozy white sweatshirt collar & front pocket */}
        <path d="M -16 -80 Q 0 -68 16 -80" fill="none" stroke="#fff7e2" strokeWidth="6" strokeLinecap="round" />
        <rect x="-22" y="10" width="44" height="24" rx="8" fill="#e4b03c" />

        {/* Arms */}
        {mood === 'happy' ? (
          <g>
            <path d="M -32 -48 C -46 -12 -32 22 -8 38" fill="none" stroke="#e4b03c" strokeWidth="17" strokeLinecap="round" />
            <path d="M 32 -48 L 62 12 L 88 52" fill="none" stroke="#f2c14e" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="92" cy="56" r="10" fill="#fbd7bc" />
          </g>
        ) : mood === 'studying' ? (
          <g>
            <path d="M 30 -48 L 62 -10 L 88 -12" fill="none" stroke="#f2c14e" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="92" cy="-12" r="10" fill="#fbd7bc" />
            {/* Pencil */}
            <line x1="90" y1="-14" x2="112" y2="-32" stroke="#e68a38" strokeWidth="5" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <path d="M -34 -48 C -46 -12 -42 20 -30 34" fill="none" stroke="#e4b03c" strokeWidth="17" strokeLinecap="round" />
            <path d="M 34 -48 C 48 -14 44 18 30 34" fill="none" stroke="#f2c14e" strokeWidth="17" strokeLinecap="round" />
            <circle cx="-28" cy="36" r="10" fill="#fbd7bc" />
            <circle cx="28" cy="36" r="10" fill="#fbd7bc" />
          </g>
        )}

        {/* Head — expressive kid proportions */}
        <g transform={`translate(0, ${shrink * 0.6}) rotate(${mood === 'teary' ? 12 : mood === 'happy' ? 6 : 0}, 0, -90)`}>
          <rect x="-9" y="-98" width="18" height="20" rx="7" fill="#ebb997" />
          <circle cx="4" cy="-130" r="36" fill="#fcd8bc" />
          {/* Cute dark brown bob / fluffy hair */}
          <path
            d="M -34 -130 C -36 -166 -4 -178 24 -168 C 38 -162 42 -146 36 -136 C 20 -150 0 -150 -14 -138 C -20 -124 -22 -114 -32 -112 Z"
            fill="#433228"
          />
          <circle cx="-28" cy="-126" r="8" fill="#f0bfa0" />
          <ellipse cx="22" cy="-118" rx="8" ry="4.5" fill="#f08f78" opacity="0.38" />

          {mood === 'studying' && (
            <>
              <circle cx="14" cy="-128" r="3.4" fill="#2c211b" />
              <circle cx="30" cy="-128" r="3.4" fill="#2c211b" />
              <path d="M 18 -110 Q 23 -106 28 -110" fill="none" stroke="#854b3e" strokeWidth="2.6" strokeLinecap="round" />
            </>
          )}

          {mood === 'teary' && (
            <>
              <circle cx="14" cy="-128" r="3.6" fill="#2c211b" />
              <circle cx="30" cy="-128" r="3.6" fill="#2c211b" />
              {/* Glistening tear */}
              <circle cx="15" cy="-122" r="2.8" fill="#8bc7f5" />
              <circle cx="31" cy="-122" r="2.8" fill="#8bc7f5" />
              <line x1="7" y1="-138" x2="19" y2="-142" stroke="#433228" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="25" y1="-142" x2="36" y2="-138" stroke="#433228" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M 15 -106 Q 23 -113 31 -106" fill="none" stroke="#854b3e" strokeWidth="2.8" strokeLinecap="round" />
            </>
          )}

          {mood === 'kicking' && (
            <>
              <circle cx="14" cy="-129" r="3.6" fill="#2c211b" />
              <circle cx="30" cy="-129" r="3.6" fill="#2c211b" />
              <line x1="7" y1="-142" x2="20" y2="-137" stroke="#433228" strokeWidth="3.4" strokeLinecap="round" />
              <line x1="24" y1="-137" x2="36" y2="-142" stroke="#433228" strokeWidth="3.4" strokeLinecap="round" />
              <path d="M 15 -107 Q 23 -114 31 -107" fill="none" stroke="#8c3f3d" strokeWidth="3" strokeLinecap="round" />
            </>
          )}

          {mood === 'happy' && (
            <>
              <path d="M 8 -130 Q 14 -137 20 -130" fill="none" stroke="#2c211b" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M 25 -130 Q 31 -137 37 -130" fill="none" stroke="#2c211b" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M 13 -114 Q 23 -101 34 -114" fill="none" stroke="#8c483a" strokeWidth="3.2" strokeLinecap="round" />
            </>
          )}
        </g>
      </g>
    </g>
  );
};

/**
 * 5. LITTLE ORANGE TABBY CAT — The iconic heartwarming soul of 《踢猫效应》!
 * Plump ginger-orange coat, cream belly/paws, tabby stripes, animated tail & ears.
 */
export const OrangeCat: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  mood: CatMood;
  frame?: number;
}> = ({ x, y, scale = 1, flipX = false, mood, frame = 0 }) => {
  const tailWag =
    mood === 'startled'
      ? Math.sin(frame * 0.5) * 6
      : Math.sin(frame * 0.12) * 14;
  const earPin = mood === 'startled' ? 24 : 0;
  const arch = mood === 'startled' ? -10 : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}>
      {/* Soft floor shadow */}
      <ellipse cx="0" cy="48" rx="54" ry="11" fill="#9c8062" opacity="0.22" />

      {/* Animated Fluffy Tail */}
      <g transform={`translate(34, 16) rotate(${tailWag})`}>
        <path
          d={
            mood === 'startled'
              ? 'M 0 0 C 26 -24 22 -64 6 -72'
              : 'M 0 0 C 32 -6 42 -42 26 -60 C 16 -70 4 -62 12 -52'
          }
          fill="none"
          stroke="#ea923a"
          strokeWidth={mood === 'startled' ? 15 : 12}
          strokeLinecap="round"
        />
        <path
          d="M 18 -34 L 28 -38"
          stroke="#c96b1b"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.7"
        />
      </g>

      {/* Plump Ginger Body */}
      <ellipse cx="4" cy={14 + arch * 0.4} rx="42" ry="30" fill="#f09c44" />
      {/* Cream belly patch */}
      <ellipse cx="-6" cy={24 + arch * 0.3} rx="24" ry="16" fill="#fff3e0" />
      {/* Tabby back stripes */}
      <path d="M 4 -12 Q 8 -2 2 4" fill="none" stroke="#c86b1a" strokeWidth="4.5" strokeLinecap="round" opacity="0.7" />
      <path d="M 18 -10 Q 22 0 16 6" fill="none" stroke="#c86b1a" strokeWidth="4.5" strokeLinecap="round" opacity="0.7" />

      {/* Cream Paws */}
      <ellipse cx="-22" cy="40" rx="11" ry="8" fill="#fff5e6" stroke="#e4b885" strokeWidth="1.5" />
      <ellipse cx="2" cy="42" rx="11" ry="8" fill="#fff5e6" stroke="#e4b885" strokeWidth="1.5" />
      <ellipse cx="26" cy="40" rx="11" ry="8" fill="#fff5e6" stroke="#e4b885" strokeWidth="1.5" />

      {/* Cute Round Cat Head */}
      <g transform={`translate(-30, ${-14 + arch * 0.3})`}>
        {/* Left & Right Triangular Ears (flatten back when startled!) */}
        <g transform={`translate(-18, -18) rotate(${-earPin})`}>
          <polygon points="-10,12 -4,-20 14,2" fill="#ea923a" stroke="#d57c26" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points="-5,8 -2,-11 8,2" fill="#f7beac" />
        </g>
        <g transform={`translate(18, -18) rotate(${earPin})`}>
          <polygon points="10,12 4,-20 -14,2" fill="#ea923a" stroke="#d57c26" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points="5,8 2,-11 -8,2" fill="#f7beac" />
        </g>

        <ellipse cx="0" cy="0" rx="30" ry="26" fill="#f2a24c" />
        {/* Forehead tabby "M" stripes */}
        <path d="M -8 -22 L -4 -13 L 0 -19 L 4 -13 L 8 -22" fill="none" stroke="#c46616" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.75" />
        {/* Cream muzzle */}
        <ellipse cx="0" cy="10" rx="15" ry="10" fill="#fff5e6" />

        {/* Eyes per mood */}
        {mood === 'purring' ? (
          <>
            <path d="M -16 -2 Q -10 -10 -4 -2" fill="none" stroke="#3b2618" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 4 -2 Q 10 -10 16 -2" fill="none" stroke="#3b2618" strokeWidth="3.2" strokeLinecap="round" />
            <ellipse cx="-18" cy="6" rx="5.5" ry="3" fill="#f2947e" opacity="0.52" />
            <ellipse cx="18" cy="6" rx="5.5" ry="3" fill="#f2947e" opacity="0.52" />
          </>
        ) : mood === 'startled' ? (
          <>
            <circle cx="-11" cy="-3" r="6.8" fill="#fffdf8" stroke="#3b2618" strokeWidth="1.5" />
            <circle cx="11" cy="-3" r="6.8" fill="#fffdf8" stroke="#3b2618" strokeWidth="1.5" />
            <circle cx="-11" cy="-3" r="3.4" fill="#2c1d13" />
            <circle cx="11" cy="-3" r="3.4" fill="#2c1d13" />
            <circle cx="-12.5" cy="-5" r="1.4" fill="#ffffff" />
            <circle cx="9.5" cy="-5" r="1.4" fill="#ffffff" />
          </>
        ) : (
          <>
            <circle cx="-11" cy="-2" r="4.8" fill="#2f2014" />
            <circle cx="11" cy="-2" r="4.8" fill="#2f2014" />
            <circle cx="-12.6" cy="-3.8" r="1.7" fill="#ffffff" />
            <circle cx="9.4" cy="-3.8" r="1.7" fill="#ffffff" />
          </>
        )}

        {/* Tiny pink triangle nose & ":3" cat mouth */}
        <polygon points="-4,5 4,5 0,9" fill="#e67e7e" />
        {mood === 'startled' ? (
          <circle cx="0" cy="14" r="3.5" fill="#9c4c48" />
        ) : (
          <path d="M -7 12 Q -3.5 16 0 11 Q 3.5 16 7 12" fill="none" stroke="#5b3922" strokeWidth="2.2" strokeLinecap="round" />
        )}

        {/* Whiskers */}
        <line x1="-22" y1="6" x2="-36" y2="3" stroke="#7d5638" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
        <line x1="-22" y1="11" x2="-35" y2="13" stroke="#7d5638" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
        <line x1="22" y1="6" x2="36" y2="3" stroke="#7d5638" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
        <line x1="22" y1="11" x2="35" y2="13" stroke="#7d5638" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />

        {/* Floating warm purring heart when happy */}
        {mood === 'purring' && (
          <g transform={`translate(28, ${-34 - Math.sin(frame * 0.14) * 6})`}>
            <path
              d="M 0 12 C -12 2 -16 -8 -8 -14 C -3 -18 0 -12 0 -10 C 0 -12 3 -18 8 -14 C 16 -8 12 2 0 12 Z"
              fill="#ee7b5c"
              opacity={0.78 + Math.sin(frame * 0.14) * 0.2}
            />
          </g>
        )}
      </g>
    </g>
  );
};
