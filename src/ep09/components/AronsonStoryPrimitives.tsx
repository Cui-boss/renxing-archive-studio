import React from 'react';

/**
 * Episode 09 Bright Daylight Editorial Illustration World & Cast Primitives
 * 《阿伦森效应 (ARONSON EFFECT)》 — Warm sunlit human-story characters & props:
 *  - Xiaolin (warm oatmeal knit sweater over ivory shirt, grounded full anatomy, expressive moods)
 *  - Office Colleagues A & B (sage-mint shirt / slate-blue cardigan)
 *  - Senior Zhou (composed charcoal cardigan + crisp spectacles, warm sincerity)
 *  - Partner Couple (for Scene 5A living-room overflowing teacup story)
 *  - Signature Props: HotSoyMilkCup, TangerineCandy, WarmCoffeeMug, OverflowingTeacup
 *  - Signature Emblem: AronsonWarmthCrest (crimson drop arc vs rising golden warmth stairs + sun orb)
 */

export const WarmthSunbeams: React.FC<{
  warmth?: number; // 0 = cool crisp slate daylight, 1 = warm honey apricot sunlight
  opacity?: number;
}> = ({ warmth = 1, opacity = 0.44 }) => {
  const beamColor = warmth > 0.5 ? '#ffe7b3' : '#dceaf8';
  const id = `ep09-beam-${warmth > 0.5 ? 'warm' : 'cool'}`;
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
      <polygon points="120,0 520,0 1080,1080 480,1080" fill={`url(#${id})`} />
      <polygon points="840,0 1180,0 1740,1080 1280,1080" fill={`url(#${id})`} opacity="0.72" />
    </svg>
  );
};

export const WarmthFloatingMotes: React.FC<{
  frame: number;
  warm?: boolean;
  count?: number;
}> = ({ frame, warm = true, count = 16 }) => {
  const color = warm ? '#ebb044' : '#8aa6c4';
  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      {Array.from({ length: count }).map((_, i) => {
        const bx = ((i * 251 + 110) % 1760) + 80;
        const by = ((i * 181 + 90) % 860) + 70;
        const dx = Math.sin(frame * 0.024 + i * 1.5) * 18;
        const dy = Math.cos(frame * 0.02 + i * 2.0) * 14 - ((frame * 0.16 + i * 11) % 38);
        const r = 2.6 + (i % 4) * 1.1;
        const op = 0.22 + 0.26 * (0.5 + 0.5 * Math.sin(frame * 0.055 + i * 2.2));
        return <circle key={i} cx={bx + dx} cy={by + dy} r={r} fill={color} opacity={op} />;
      })}
    </svg>
  );
};

/**
 * Episode 09 Bespoke Emblem: AronsonWarmthCrest
 * Rising honey-gold stepped warmth bars crowned by a radiant tangerine-sun orb,
 * balanced against a delicate dashed descending coral arc (Gain vs Loss contrast).
 */
export const AronsonWarmthCrest: React.FC<{ size?: number }> = ({ size = 128 }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 140 140" style={{ display: 'block' }}>
      <defs>
        <radialGradient id="ep09-crest-orb" cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#fff7dc" />
          <stop offset="55%" stopColor="#f2a628" />
          <stop offset="100%" stopColor="#d47214" />
        </radialGradient>
      </defs>
      {/* Clean archival circular frame */}
      <circle cx="70" cy="70" r="62" fill="#fffaf0" stroke="#d9973b" strokeWidth="2.8" />
      <circle
        cx="70"
        cy="70"
        r="53"
        fill="none"
        stroke="#e2b46d"
        strokeWidth="1.4"
        strokeDasharray="6 6"
      />
      {/* Subtle descending crimson loss arc on left */}
      <path
        d="M 28 50 Q 48 56 62 94"
        fill="none"
        stroke="#cf4c4c"
        strokeWidth="2.8"
        strokeDasharray="5 5"
        strokeLinecap="round"
        opacity="0.72"
      />
      {/* Rising honey-gold warmth steps (Aronson Gain trajectory) */}
      <rect x="34" y="88" width="16" height="18" rx="4" fill="#ecd2a2" />
      <rect x="56" y="74" width="16" height="32" rx="4" fill="#e6b055" />
      <rect x="78" y="56" width="16" height="50" rx="4" fill="#dc8b22" />
      <rect x="100" y="38" width="14" height="68" rx="4" fill="#c96810" />
      {/* Radiant rising warmth arrow & tangerine orb */}
      <path
        d="M 38 78 Q 68 64 98 34"
        fill="none"
        stroke="#b85b0a"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="102" cy="30" r="10.5" fill="url(#ep09-crest-orb)" stroke="#fff7e2" strokeWidth="2" />
    </svg>
  );
};

/** Warm steaming paper breakfast soy-milk cup */
export const HotSoyMilkCup: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame?: number;
  steaming?: boolean;
}> = ({ x, y, scale = 1, frame = 0, steaming = true }) => {
  const sway = Math.sin(frame * 0.14) * 4;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {steaming && (
        <g stroke="#e7a646" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.65">
          <path d={`M -10 -34 Q ${-15 + sway} -48 -8 -62`} />
          <path d={`M 2 -38 Q ${8 - sway} -54 2 -68`} />
          <path d={`M 13 -33 Q ${17 + sway * 0.8} -46 12 -58`} />
        </g>
      )}
      {/* Cup body */}
      <path d="M -22 -22 L 22 -22 L 16 26 L -16 26 Z" fill="#fffaf0" stroke="#c89048" strokeWidth="2.8" />
      {/* Warm terracotta kraft sleeve */}
      <path d="M -20 -6 L 20 -6 L 18 12 L -18 12 Z" fill="#e69e42" />
      <circle cx="0" cy="3" r="5" fill="#fff8e8" opacity="0.88" />
      {/* Domed cream lid */}
      <rect x="-25" y="-29" width="50" height="9" rx="4.5" fill="#f4e6cf" stroke="#b9823c" strokeWidth="2.4" />
    </g>
  );
};

/** Luminous wrapped golden tangerine candy (Scene 4B hero prop!) */
export const TangerineCandy: React.FC<{
  x: number;
  y: number;
  scale?: number;
  glow?: number;
}> = ({ x, y, scale = 1, glow = 1 }) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <radialGradient id="ep09-candy-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffcf5c" stopOpacity={0.55 * glow} />
          <stop offset="60%" stopColor="#f5a628" stopOpacity={0.18 * glow} />
          <stop offset="100%" stopColor="#f5a628" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ep09-candy-body" cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#fff3b8" />
          <stop offset="48%" stopColor="#f59e1e" />
          <stop offset="100%" stopColor="#d4660c" />
        </radialGradient>
      </defs>
      {glow > 0.05 && <circle cx="0" cy="0" r="46" fill="url(#ep09-candy-halo)" />}
      {/* Twisted translucent cellophane ends */}
      <polygon
        points="-20,0 -38,-14 -34,0 -38,14"
        fill="#ffe49e"
        fillOpacity="0.82"
        stroke="#d88218"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <polygon
        points="20,0 38,-14 34,0 38,14"
        fill="#ffe49e"
        fillOpacity="0.82"
        stroke="#d88218"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Plump translucent amber-orange candy center */}
      <ellipse
        cx="0"
        cy="0"
        rx="22"
        ry="15"
        fill="url(#ep09-candy-body)"
        stroke="#c85c0a"
        strokeWidth="2.4"
      />
      {/* Glossy highlight */}
      <ellipse cx="-6" cy="-5" rx="8" ry="3.5" fill="#fffdf4" opacity="0.72" transform="rotate(-14 -6 -5)" />
    </g>
  );
};

/** Warm ceramic coffee / tea mug */
export const WarmCeramicMug: React.FC<{
  x: number;
  y: number;
  scale?: number;
  color?: string;
  frame?: number;
  steaming?: boolean;
}> = ({ x, y, scale = 1, color = '#e49636', frame = 0, steaming = true }) => {
  const sway = Math.sin(frame * 0.12) * 3.5;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {steaming && (
        <g stroke="#e7a646" strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.62">
          <path d={`M -7 -24 Q ${-12 + sway} -36 -6 -48`} />
          <path d={`M 6 -26 Q ${11 - sway} -40 6 -52`} />
        </g>
      )}
      {/* Handle */}
      <path d="M 18 -10 C 31 -10 31 12 18 12" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" />
      {/* Body */}
      <rect x="-20" y="-18" width="40" height="38" rx="8" fill={color} stroke="#9e5c16" strokeWidth="2.2" />
      {/* Rim highlight */}
      <ellipse cx="0" cy="-16" rx="18" ry="4.5" fill="#fff8ea" opacity="0.92" />
      <ellipse cx="0" cy="-16" rx="13" ry="2.8" fill="#8b4d18" opacity="0.82" />
    </g>
  );
};

/**
 * Animated Emotion / Murmur Ripple Bridge (chilly coral-red gossip vs warm golden gratitude)
 */
export const EmotionRippleWave: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  progress: number;
  variant: 'chill' | 'warmth';
  frame: number;
}> = ({ x1, y1, x2, y2, progress, variant, frame }) => {
  if (progress <= 0.01) return null;
  const mx = (x1 + x2) / 2;
  const my = Math.min(y1, y2) - (variant === 'chill' ? 46 : 66);
  const cx = x1 + (x2 - x1) * progress;
  const cy =
    (1 - progress) * (1 - progress) * y1 +
    2 * (1 - progress) * progress * my +
    progress * progress * y2;
  const isChill = variant === 'chill';
  const stroke = isChill ? '#d64545' : '#e59220';
  const soft = isChill ? '#f6a8a8' : '#ffe3a0';

  return (
    <g>
      <path
        d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`}
        fill="none"
        stroke={stroke}
        strokeWidth={isChill ? 4.5 : 5.5}
        strokeLinecap="round"
        strokeDasharray={isChill ? '14 10' : 'none'}
        pathLength={100}
        strokeDashoffset={100 * (1 - progress)}
        opacity={0.84}
      />
      <circle cx={cx} cy={cy} r={isChill ? 14 : 18} fill={soft} opacity="0.45" />
      <circle cx={cx} cy={cy} r={isChill ? 7 : 9} fill={stroke} />
      {progress > 0.85 && (
        <g transform={`translate(${x2}, ${y2})`}>
          {[0, 1, 2, 3, 4].map((k) => {
            const ang = (k / 5) * Math.PI * 2 + frame * 0.04;
            const r1 = 14 + (progress - 0.85) * 140;
            const r2 = r1 + 12;
            return isChill ? (
              <line
                key={k}
                x1={Math.cos(ang) * r1}
                y1={Math.sin(ang) * r1}
                x2={Math.cos(ang) * r2}
                y2={Math.sin(ang) * r2}
                stroke={stroke}
                strokeWidth="3.8"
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

// =========================================================================
// CAST 1: PROTAGONIST "XIAOLIN" (小林)
// Warm oatmeal knit sweater over crisp collar, grounded anatomy, 7 expressive moods!
// Origin (0,0) = hips/waist; head around y=-182, feet cleanly grounded at y=+224
// =========================================================================
export type XiaolinMood =
  | 'cheerful_giving'
  | 'fever_apologetic'
  | 'hurt_shrunk'
  | 'touched_bright'
  | 'calm_boundary'
  | 'helping_warm'
  | 'relaxed_toast';

export const XiaolinCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  mood: XiaolinMood;
  frame?: number;
  seated?: boolean;
}> = ({ x, y, scale = 1, flipX = false, mood, frame = 0, seated = false }) => {
  const breathe = Math.sin(frame * 0.09) * 2.4;
  const isDown = mood === 'fever_apologetic' || mood === 'hurt_shrunk';
  const headTilt = isDown ? 8 : mood === 'touched_bright' ? -4 : 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}>
      {/* Soft ground shadow (only when standing) */}
      {!seated && <ellipse cx="0" cy="236" rx="70" ry="15" fill="#8b7a62" opacity="0.22" />}

      {/* Legs & Shoes (standing or neatly seated) */}
      {!seated ? (
        <g>
          <path
            d="M -34 62 L -38 220 L -8 220 L -3 98 L 3 98 L 8 220 L 38 220 L 34 62 Z"
            fill="#4d5c6e"
          />
          <rect x="-42" y="214" width="38" height="16" rx="7" fill="#2e3640" />
          <rect x="6" y="214" width="42" height="16" rx="7" fill="#2e3640" />
        </g>
      ) : (
        <g>
          <path d="M -36 58 L 42 58 L 48 168 L 16 168 L 12 92 L -36 92 Z" fill="#4d5c6e" />
          <rect x="14" y="162" width="42" height="15" rx="7" fill="#2e3640" />
        </g>
      )}

      {/* Torso: Warm oatmeal cream knit sweater over white collared shirt */}
      <g transform={`translate(0, ${breathe * 0.4})`}>
        <path
          d="M -52 -84 C -52 -106 -30 -118 0 -118 C 30 -118 52 -106 52 -84 L 56 68 L -56 68 Z"
          fill="#e7d3b4"
          stroke="#c8ad84"
          strokeWidth="2.5"
        />
        {/* Knit rib hem & collar detail */}
        <rect x="-54" y="54" width="108" height="14" rx="5" fill="#d9c09b" />
        <polygon points="-22,-116 0,-90 22,-116" fill="#fffdf8" />
        <path d="M -22 -116 L 0 -90 L 22 -116" fill="none" stroke="#c8ad84" strokeWidth="2.5" />

        {/* Back Arm */}
        {mood === 'cheerful_giving' ? (
          <g>
            <path
              d="M -46 -78 C -58 -34 -34 2 10 4"
              fill="none"
              stroke="#d9c09b"
              strokeWidth="24"
              strokeLinecap="round"
            />
            <circle cx="16" cy="4" r="12" fill="#f5caa8" />
          </g>
        ) : (
          <g>
            <path
              d="M -46 -78 C -68 -40 -66 12 -46 34"
              fill="none"
              stroke="#d9c09b"
              strokeWidth="24"
              strokeLinecap="round"
            />
            <circle cx="-44" cy="36" r="12" fill="#f5caa8" />
          </g>
        )}

        {/* Front Arm & Prop Pose per Mood */}
        {mood === 'cheerful_giving' && (
          <g>
            <path
              d="M 42 -78 C 56 -32 72 -6 116 -4"
              fill="none"
              stroke="#e7d3b4"
              strokeWidth="24"
              strokeLinecap="round"
            />
            <circle cx="122" cy="-4" r="12" fill="#f5caa8" />
            {/* Wooden breakfast tray + 2 steaming soy milk cups! */}
            <rect x="76" y="-12" width="108" height="10" rx="4" fill="#c68f50" stroke="#966530" strokeWidth="2" />
            <HotSoyMilkCup x={106} y={-38} scale={0.92} frame={frame} steaming />
            <HotSoyMilkCup x={152} y={-38} scale={0.92} frame={frame + 12} steaming />
          </g>
        )}

        {mood === 'fever_apologetic' && (
          <g>
            {/* Right hand raised gently touching warm forehead */}
            <path
              d="M 42 -78 C 66 -110 66 -156 32 -184"
              fill="none"
              stroke="#e7d3b4"
              strokeWidth="23"
              strokeLinecap="round"
            />
            <circle cx="30" cy="-184" r="12" fill="#f5caa8" />
          </g>
        )}

        {mood === 'hurt_shrunk' && (
          <g>
            <path
              d="M 42 -78 C 54 -34 40 16 14 26"
              fill="none"
              stroke="#e7d3b4"
              strokeWidth="23"
              strokeLinecap="round"
            />
            <circle cx="10" cy="26" r="12" fill="#f5caa8" />
          </g>
        )}

        {mood === 'touched_bright' && (
          <g>
            <path
              d="M 40 -76 C 60 -34 72 -8 106 -12"
              fill="none"
              stroke="#e7d3b4"
              strokeWidth="23"
              strokeLinecap="round"
            />
            <circle cx="110" cy="-12" r="12" fill="#f5caa8" />
          </g>
        )}

        {mood === 'calm_boundary' && (
          <g>
            {/* Friendly polite open palm raised gently at chest height */}
            <path
              d="M 42 -78 C 68 -48 86 -52 114 -72"
              fill="none"
              stroke="#e7d3b4"
              strokeWidth="24"
              strokeLinecap="round"
            />
            <ellipse cx="120" cy="-78" rx="11" ry="16" fill="#f5caa8" transform="rotate(-12 120 -78)" />
          </g>
        )}

        {mood === 'helping_warm' && (
          <g>
            {/* Extending a warm steaming honey coffee cup forward */}
            <path
              d="M 42 -78 C 66 -38 88 -26 126 -30"
              fill="none"
              stroke="#e7d3b4"
              strokeWidth="24"
              strokeLinecap="round"
            />
            <circle cx="130" cy="-30" r="12" fill="#f5caa8" />
            <WarmCeramicMug x={144} y={-44} scale={0.94} color="#e5942c" frame={frame} steaming />
          </g>
        )}

        {mood === 'relaxed_toast' && (
          <g>
            {/* Clinking warm mug comfortably upward */}
            <path
              d="M 42 -78 C 72 -52 94 -64 116 -86"
              fill="none"
              stroke="#e7d3b4"
              strokeWidth="24"
              strokeLinecap="round"
            />
            <circle cx="120" cy="-88" r="12" fill="#f5caa8" />
            <WarmCeramicMug x={134} y={-100} scale={0.95} color="#e89a34" frame={frame} steaming />
          </g>
        )}
      </g>

      {/* Neck & Expressive Head */}
      <g transform={`translate(0, ${breathe}) rotate(${headTilt} 0 -138)`}>
        <rect x="-13" y="-138" width="26" height="26" rx="9" fill="#eab996" />
        <ellipse cx="4" cy="-178" rx="40" ry="45" fill="#f7cda9" />
        {/* Warm chestnut soft-layered hair */}
        <path
          d="M -38 -182 C -40 -226 -10 -238 22 -232 C 44 -226 52 -204 44 -186 C 32 -204 6 -208 -16 -198 C -22 -184 -24 -168 -34 -162 Z"
          fill="#4a382b"
        />
        <circle cx="-32" cy="-176" r="9.5" fill="#edb995" />

        {/* Fever cooling patch + rosy flush if feverish */}
        {mood === 'fever_apologetic' && (
          <g>
            <rect
              x="2"
              y="-206"
              width="28"
              height="12"
              rx="4"
              fill="#d4ebff"
              stroke="#8bb8de"
              strokeWidth="1.8"
            />
            <ellipse cx="22" cy="-164" rx="11" ry="6" fill="#eb7c7c" opacity="0.42" />
          </g>
        )}

        {/* Warm rosy cheeks when happy/touched */}
        {(mood === 'cheerful_giving' || mood === 'touched_bright' || mood === 'relaxed_toast') && (
          <ellipse cx="22" cy="-164" rx="10" ry="5" fill="#f29b7e" opacity="0.38" />
        )}

        {/* Eyes & Eyebrows */}
        {isDown ? (
          <g>
            {/* Worried / apologetic tilted brows & downcast eyes */}
            <line x1="6" y1="-192" x2="22" y2="-196" stroke="#4a382b" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="30" y1="-196" x2="43" y2="-191" stroke="#4a382b" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="16" cy="-180" r="3.6" fill="#2c221b" />
            <circle cx="36" cy="-180" r="3.6" fill="#2c221b" />
            {/* Small awkward frown */}
            <path d="M 18 -154 Q 26 -160 34 -154" fill="none" stroke="#854c3c" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        ) : mood === 'touched_bright' ? (
          <g>
            {/* Bright sparkling eyes of pleasant surprise & warmth */}
            <line x1="6" y1="-198" x2="22" y2="-198" stroke="#4a382b" strokeWidth="3" strokeLinecap="round" />
            <line x1="30" y1="-198" x2="43" y2="-198" stroke="#4a382b" strokeWidth="3" strokeLinecap="round" />
            <circle cx="16" cy="-181" r="4.6" fill="#2a1e16" />
            <circle cx="18" cy="-183" r="1.8" fill="#ffffff" />
            <circle cx="36" cy="-181" r="4.6" fill="#2a1e16" />
            <circle cx="38" cy="-183" r="1.8" fill="#ffffff" />
            <path d="M 15 -157 Q 26 -146 37 -157" fill="none" stroke="#8a4734" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            {/* Warm cheerful / calm confident expression */}
            <line x1="6" y1="-195" x2="22" y2="-195" stroke="#4a382b" strokeWidth="3" strokeLinecap="round" />
            <line x1="30" y1="-195" x2="43" y2="-195" stroke="#4a382b" strokeWidth="3" strokeLinecap="round" />
            <circle cx="16" cy="-180" r="3.8" fill="#2a1e16" />
            <circle cx="36" cy="-180" r="3.8" fill="#2a1e16" />
            <path
              d={
                mood === 'calm_boundary'
                  ? 'M 17 -157 Q 26 -150 35 -157'
                  : 'M 15 -158 Q 26 -146 37 -158'
              }
              fill="none"
              stroke="#854836"
              strokeWidth="3.1"
              strokeLinecap="round"
            />
          </g>
        )}
      </g>
    </g>
  );
};

// =========================================================================
// CAST 2: OFFICE COLLEAGUE (同事 A / B)
// =========================================================================
export type ColleagueMood =
  | 'grateful_wave'
  | 'bored_take'
  | 'frowning_whisper'
  | 'respectful_nod'
  | 'stressed_late'
  | 'touched_grateful'
  | 'relaxed_toast';

export const ColleagueCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  variant?: 'sage' | 'slate';
  mood: ColleagueMood;
  frame?: number;
  seated?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  flipX = false,
  variant = 'sage',
  mood,
  frame = 0,
  seated = false,
}) => {
  const breathe = Math.sin(frame * 0.08 + (variant === 'sage' ? 0 : 1.8)) * 2.2;
  const shirt = variant === 'sage' ? '#7a9e8e' : '#6580a0';
  const shirtDark = variant === 'sage' ? '#628475' : '#4e6786';
  const hair = variant === 'sage' ? '#2e2926' : '#3d332c';

  return (
    <g transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}>
      {!seated && <ellipse cx="0" cy="236" rx="68" ry="15" fill="#7c8a98" opacity="0.22" />}

      {/* Legs */}
      {!seated ? (
        <g>
          <path d="M -33 62 L -36 220 L -8 220 L -3 98 L 3 98 L 8 220 L 36 220 L 33 62 Z" fill="#3a4552" />
          <rect x="-40" y="214" width="36" height="16" rx="7" fill="#232a32" />
          <rect x="6" y="214" width="40" height="16" rx="7" fill="#232a32" />
        </g>
      ) : (
        <g>
          <path d="M -34 58 L 40 58 L 44 166 L 14 166 L 10 92 L -34 92 Z" fill="#3a4552" />
          <rect x="12" y="160" width="40" height="14" rx="7" fill="#232a32" />
        </g>
      )}

      {/* Torso */}
      <g transform={`translate(0, ${breathe * 0.4})`}>
        <path
          d="M -50 -84 C -50 -106 -28 -116 0 -116 C 28 -116 50 -106 50 -84 L 54 68 L -54 68 Z"
          fill={shirt}
        />
        <polygon points="-16,-116 0,-88 16,-116" fill="#f8fafc" />

        {/* Arms per Mood */}
        {mood === 'frowning_whisper' ? (
          <g>
            {/* Crossed arms defensive posture! */}
            <path
              d="M -46 -74 C -62 -30 -32 -6 24 -12"
              fill="none"
              stroke={shirtDark}
              strokeWidth="22"
              strokeLinecap="round"
            />
            <path
              d="M 46 -74 C 60 -28 24 -4 -22 -14"
              fill="none"
              stroke={shirt}
              strokeWidth="22"
              strokeLinecap="round"
            />
            <circle cx="-24" cy="-14" r="11" fill="#f2c4a2" />
          </g>
        ) : mood === 'bored_take' ? (
          <g>
            {/* Holding phone lazily in one hand, gesturing casually with the other */}
            <path d="M -44 -76 C -54 -36 -38 -8 -10 -14" fill="none" stroke={shirtDark} strokeWidth="22" strokeLinecap="round" />
            <rect x="-12" y="-36" width="18" height="30" rx="4" fill="#2b3440" />
            <path d="M 42 -76 C 64 -44 82 -28 106 -30" fill="none" stroke={shirt} strokeWidth="22" strokeLinecap="round" />
            <circle cx="110" cy="-30" r="11" fill="#f2c4a2" />
          </g>
        ) : mood === 'stressed_late' ? (
          <g>
            {/* Hand rubbing sore neck / head over late-night task */}
            <path d="M -42 -74 C -58 -40 -42 10 -16 14" fill="none" stroke={shirtDark} strokeWidth="22" strokeLinecap="round" />
            <path d="M 42 -74 C 68 -106 54 -152 24 -172" fill="none" stroke={shirt} strokeWidth="22" strokeLinecap="round" />
            <circle cx="22" cy="-172" r="11" fill="#f2c4a2" />
          </g>
        ) : mood === 'relaxed_toast' ? (
          <g>
            <path d="M -44 -74 C -62 -36 -58 10 -42 32" fill="none" stroke={shirtDark} strokeWidth="22" strokeLinecap="round" />
            <path d="M 42 -76 C 72 -52 94 -64 116 -86" fill="none" stroke={shirt} strokeWidth="22" strokeLinecap="round" />
            <circle cx="120" cy="-88" r="11" fill="#f2c4a2" />
            <WarmCeramicMug x={134} y={-100} scale={0.94} color="#6b9484" frame={frame + 8} steaming />
          </g>
        ) : (
          <g>
            {/* Friendly / respectful / grateful arm */}
            <path d="M -44 -76 C -62 -38 -58 10 -42 30" fill="none" stroke={shirtDark} strokeWidth="22" strokeLinecap="round" />
            <path
              d={
                mood === 'grateful_wave' || mood === 'touched_grateful'
                  ? 'M 42 -76 C 66 -46 86 -52 110 -76'
                  : 'M 42 -76 C 62 -38 66 2 88 8'
              }
              fill="none"
              stroke={shirt}
              strokeWidth="22"
              strokeLinecap="round"
            />
            <circle
              cx={mood === 'grateful_wave' || mood === 'touched_grateful' ? 114 : 92}
              cy={mood === 'grateful_wave' || mood === 'touched_grateful' ? -80 : 8}
              r="11"
              fill="#f2c4a2"
            />
          </g>
        )}
      </g>

      {/* Head */}
      <g transform={`translate(0, ${breathe})`}>
        <rect x="-12" y="-136" width="24" height="26" rx="9" fill="#e5b390" />
        <ellipse cx="4" cy="-176" rx="39" ry="44" fill="#f4c7a5" />
        {variant === 'sage' ? (
          <path
            d="M -36 -184 C -36 -222 -6 -236 22 -228 C 44 -222 48 -198 42 -184 C 24 -198 -4 -202 -20 -192 C -26 -178 -28 -164 -34 -160 Z"
            fill={hair}
          />
        ) : (
          <path
            d="M -38 -174 C -40 -224 -8 -238 22 -230 C 44 -222 48 -196 42 -182 C 26 -196 2 -198 -16 -190 C -24 -172 -26 -148 -38 -144 Z"
            fill={hair}
          />
        )}
        <circle cx="-31" cy="-174" r="9" fill="#eab692" />

        {/* Facial Expression */}
        {mood === 'frowning_whisper' ? (
          <g>
            {/* Sharp furrowed brows + grumpy scowl */}
            <line x1="6" y1="-194" x2="22" y2="-188" stroke="#2c241e" strokeWidth="3.8" strokeLinecap="round" />
            <line x1="28" y1="-188" x2="43" y2="-194" stroke="#2c241e" strokeWidth="3.8" strokeLinecap="round" />
            <circle cx="15" cy="-178" r="3.4" fill="#1e1814" />
            <circle cx="35" cy="-178" r="3.4" fill="#1e1814" />
            <path d="M 16 -152 Q 26 -160 36 -151" fill="none" stroke="#7d3636" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        ) : mood === 'bored_take' ? (
          <g>
            {/* Half-lidded distracted eyes, flat mouth */}
            <line x1="8" y1="-182" x2="22" y2="-182" stroke="#2c241e" strokeWidth="3" strokeLinecap="round" />
            <line x1="28" y1="-182" x2="42" y2="-182" stroke="#2c241e" strokeWidth="3" strokeLinecap="round" />
            <circle cx="15" cy="-178" r="2.8" fill="#1e1814" />
            <circle cx="35" cy="-178" r="2.8" fill="#1e1814" />
            <line x1="18" y1="-156" x2="32" y2="-156" stroke="#7a4c3e" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        ) : mood === 'stressed_late' ? (
          <g>
            <line x1="6" y1="-190" x2="22" y2="-194" stroke="#2c241e" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="28" y1="-194" x2="42" y2="-190" stroke="#2c241e" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="15" cy="-178" r="3.4" fill="#1e1814" />
            <circle cx="35" cy="-178" r="3.4" fill="#1e1814" />
            <path d="M 18 -154 Q 26 -159 34 -154" fill="none" stroke="#7a483c" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <line x1="6" y1="-194" x2="22" y2="-194" stroke="#2c241e" strokeWidth="3" strokeLinecap="round" />
            <line x1="28" y1="-194" x2="42" y2="-194" stroke="#2c241e" strokeWidth="3" strokeLinecap="round" />
            <circle cx="16" cy="-178" r="3.8" fill="#1e1814" />
            <circle cx="36" cy="-178" r="3.8" fill="#1e1814" />
            <path d="M 14 -156 Q 25 -144 37 -156" fill="none" stroke="#854534" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        )}
      </g>
    </g>
  );
};

// =========================================================================
// CAST 3: SENIOR MENTOR "LAO ZHOU" (前辈老周)
// Composed charcoal blazer/cardigan + fine wire glasses — strict yet sincere!
// =========================================================================
export const SeniorZhouCharacter: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  mood: 'reserved_walking' | 'sincere_praise' | 'warm_toast';
  frame?: number;
}> = ({ x, y, scale = 1, flipX = false, mood, frame = 0 }) => {
  const breathe = Math.sin(frame * 0.075 + 0.8) * 2.0;
  return (
    <g transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}>
      <ellipse cx="0" cy="238" rx="72" ry="15" fill="#6f7c8a" opacity="0.22" />

      {/* Trousers & Shoes */}
      <path d="M -35 64 L -38 222 L -9 222 L -3 98 L 3 98 L 9 222 L 38 222 L 35 64 Z" fill="#2d343e" />
      <rect x="-42" y="216" width="38" height="16" rx="7" fill="#1b2026" />
      <rect x="6" y="216" width="42" height="16" rx="7" fill="#1b2026" />

      {/* Torso: Composed charcoal wool blazer over warm ivory turtleneck */}
      <g transform={`translate(0, ${breathe * 0.4})`}>
        <path
          d="M -54 -86 C -54 -108 -32 -120 0 -120 C 32 -120 54 -108 54 -86 L 58 70 L -58 70 Z"
          fill="#3f4650"
        />
        <polygon points="-18,-118 18,-118 0,-46" fill="#f7f2e8" />
        <path d="M -18 -118 L -32 -66 L 0 -44 L 32 -66 L 18 -118" fill="none" stroke="#2b313a" strokeWidth="3.5" />

        {/* Back arm */}
        <path d="M -48 -78 C -66 -40 -62 12 -46 34" fill="none" stroke="#343a44" strokeWidth="24" strokeLinecap="round" />
        <circle cx="-44" cy="36" r="12" fill="#ecc09e" />

        {/* Front Arm per Mood */}
        {mood === 'sincere_praise' ? (
          <g>
            {/* Gently placing glowing tangerine candy on Xiaolin's desk */}
            <path d="M 44 -78 C 72 -42 94 -16 128 -10" fill="none" stroke="#3f4650" strokeWidth="24" strokeLinecap="round" />
            <circle cx="132" cy="-10" r="12" fill="#ecc09e" />
          </g>
        ) : mood === 'warm_toast' ? (
          <g>
            <path d="M 44 -78 C 74 -52 94 -64 118 -88" fill="none" stroke="#3f4650" strokeWidth="24" strokeLinecap="round" />
            <circle cx="122" cy="-90" r="12" fill="#ecc09e" />
            <WarmCeramicMug x={136} y={-102} scale={0.95} color="#4e5b68" frame={frame + 16} steaming />
          </g>
        ) : (
          <g>
            {/* Carrying a classic folded dark rain umbrella calmly */}
            <path d="M 44 -78 C 58 -36 46 8 18 16" fill="none" stroke="#3f4650" strokeWidth="24" strokeLinecap="round" />
            <line x1="18" y1="16" x2="26" y2="112" stroke="#2c333d" strokeWidth="9" strokeLinecap="round" />
            <path d="M 18 16 C 14 -2 28 -8 34 4" fill="none" stroke="#8a5a32" strokeWidth="5.5" strokeLinecap="round" />
            <circle cx="18" cy="18" r="12" fill="#ecc09e" />
          </g>
        )}
      </g>

      {/* Head + Fine Glasses */}
      <g transform={`translate(0, ${breathe})`}>
        <rect x="-13" y="-140" width="26" height="28" rx="9" fill="#dfb08d" />
        <ellipse cx="4" cy="-180" rx="40" ry="46" fill="#efc3a1" />
        {/* Neat dark-slate swept hair with subtle silver temple */}
        <path
          d="M -38 -186 C -40 -228 -8 -240 24 -232 C 44 -226 50 -206 44 -190 C 30 -206 6 -210 -16 -200 C -24 -184 -26 -168 -34 -164 Z"
          fill="#323842"
        />
        <circle cx="-32" cy="-178" r="9.5" fill="#e5b592" />

        {/* Sleek rounded glasses */}
        <rect x="5" y="-188" width="20" height="14" rx="5" fill="#ffffff" fillOpacity="0.28" stroke="#2c333d" strokeWidth="2.6" />
        <rect x="29" y="-188" width="18" height="14" rx="5" fill="#ffffff" fillOpacity="0.28" stroke="#2c333d" strokeWidth="2.6" />
        <line x1="25" y1="-181" x2="29" y2="-181" stroke="#2c333d" strokeWidth="2.4" />
        <circle cx="15" cy="-181" r="3.3" fill="#1e232a" />
        <circle cx="37" cy="-181" r="3.3" fill="#1e232a" />

        {/* Brows & Rare Sincere Smile */}
        {mood === 'reserved_walking' ? (
          <g>
            <line x1="5" y1="-197" x2="23" y2="-195" stroke="#2e3540" strokeWidth="3.4" strokeLinecap="round" />
            <line x1="29" y1="-195" x2="46" y2="-197" stroke="#2e3540" strokeWidth="3.4" strokeLinecap="round" />
            <line x1="17" y1="-156" x2="34" y2="-156" stroke="#75473a" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <line x1="5" y1="-198" x2="23" y2="-198" stroke="#2e3540" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="29" y1="-198" x2="46" y2="-198" stroke="#2e3540" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 15 -157 Q 26 -147 37 -157" fill="none" stroke="#7a4435" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        )}
      </g>
    </g>
  );
};
