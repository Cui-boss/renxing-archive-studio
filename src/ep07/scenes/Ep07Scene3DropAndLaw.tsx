import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BountySign,
  CobraCoinCrest,
  DaylightMotes,
  GovernorCharacter,
  LittleCobra,
  SandstoneSunbeams,
  VillagerCharacter,
  WoodenCrate,
} from '../components/CobraStoryPrimitives';
import { ep07BeatPulse } from '../timeline';

/**
 * Scene 3 (16.67s - 24.83s, global f500..f745, local f0..f245):
 *  - Act 3A (local f0..f127, EXACT DROP at f0!, Mode A with bottom sub):
 *      Bright cool sky steel-blue + coral warning ripples!
 *      f0..f38: Governor angrily rips the bounty sign ("悬赏取消")!
 *      f38..f127: Villager shrugs & kicks crates open -> lively wave of emerald cobras floods plaza ->
 *      live counter skyrockets 12 -> 128+, Governor leaps comically onto wooden stool!
 *  - Act 3B (local f128..f245, Mode B — 100% HIDDEN bottom sub!):
 *      Monumental Bright Sunlit Editorial Law Naming: 《眼镜蛇效应》 COBRA EFFECT
 */
export const Ep07Scene3DropAndLaw: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = 500 + frame;
  const pulse = ep07BeatPulse(globalFrame);

  // ================= ACT 3A: DROP CHAOS (local f0..f127) =================
  if (frame < 128) {
    const f = frame;
    const isFlood = f >= 34;

    // Rip bounty poster on Drop!
    const ripProg = interpolate(f, [2, 20], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });

    // Crates fly open at f34!
    const crateOpen = spring({
      frame: Math.max(0, f - 34),
      fps,
      config: { damping: 11, stiffness: 190 },
    });

    // Live cobra counter rockets from 12 -> 128!
    const snakeCount = Math.round(
      interpolate(f, [36, 108], [12, 128], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.quad),
      })
    );

    // Subtle comedic impact nudge only on the exact Drop hit (f0..f10)
    const impactShake = f < 10 ? Math.sin(f * 2.4) * (10 - f) * 0.9 : 0;

    return (
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, #d7e8f7 0%, #e6eff8 48%, #e4d9cb 78%, #d6c5b2 100%)',
          overflow: 'hidden',
          transform: `translate(${impactShake}px, ${impactShake * 0.4}px)`,
        }}
      >
        <SandstoneSunbeams mode="cool" opacity={0.46} />
        <DaylightMotes frame={globalFrame} cool count={16} />

        {/* Subtle coral warning concentric ripples on Drop */}
        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          <circle
            cx="960"
            cy="440"
            r={240 + pulse * 36}
            fill="none"
            stroke="#e05656"
            strokeWidth="3"
            opacity={0.14 + pulse * 0.14}
          />
          <circle
            cx="960"
            cy="440"
            r={390 + pulse * 48}
            fill="none"
            stroke="#e05656"
            strokeWidth="2"
            opacity={0.09 + pulse * 0.10}
          />

          {/* Sunlit cool plaza skyline */}
          <rect x="120" y="210" width="1680" height="430" rx="18" fill="#eef3f8" stroke="#bccad8" strokeWidth="3" />
          <rect x="0" y="640" width="1920" height="440" fill="#dfd2c2" />
          <line x1="0" y1="640" x2="1920" y2="640" stroke="#bfa992" strokeWidth="4" />

          {!isFlood ? (
            /* f0..f33: Furious Governor Rips the Bounty Sign ("悬赏取消")! */
            <g>
              <GovernorCharacter x={620} y={602} scale={1.15} mood="furious" frame={f} />
              <BountySign x={1080} y={670} scale={1.34} cancelled ripProgress={ripProg} />
            </g>
          ) : (
            /* f34..f127: Crates Flung Open -> Cobra Flood -> Governor Jumps Onto Stool! */
            <g>
              {/* Tall Wooden Stool on Left for Panicking Governor */}
              <g transform="translate(340, 748)">
                <rect x="-74" y="-82" width="148" height="22" rx="6" fill="#c79256" stroke="#855829" strokeWidth="3" />
                <line x1="-54" y1="-60" x2="-68" y2="80" stroke="#9e6d38" strokeWidth="14" strokeLinecap="round" />
                <line x1="54" y1="-60" x2="68" y2="80" stroke="#9e6d38" strokeWidth="14" strokeLinecap="round" />
                <line x1="-58" y1="24" x2="58" y2="24" stroke="#9e6d38" strokeWidth="10" />
              </g>
              {/* Panicking Governor perched comically on stool */}
              <GovernorCharacter x={340} y={530} scale={0.98} mood="panic" frame={f} />

              {/* Cheeky Shrugging Villager beside Open Crates on Right */}
              <VillagerCharacter x={1605} y={596} scale={1.04} flipX mood="shrugging" frame={f} />
              <WoodenCrate x={1270} y={655} w={148} h={94} open={crateOpen} />
              <WoodenCrate x={1185} y={760} w={156} h={98} open={crateOpen} />
              <WoodenCrate x={1355} y={760} w={156} h={98} open={crateOpen} hingeRight />

              {/* Hilarious Wave of Lively Emerald Cobras Pouring Across the Plaza! */}
              {[
                { sx: 1180, ex: 510, y: 822, d: 36, s: 1.08, seed: 1 },
                { sx: 1240, ex: 635, y: 806, d: 40, s: 0.96, seed: 2 },
                { sx: 1260, ex: 770, y: 830, d: 44, s: 1.12, seed: 3 },
                { sx: 1290, ex: 905, y: 812, d: 48, s: 0.98, seed: 4 },
                { sx: 1320, ex: 1035, y: 832, d: 52, s: 1.05, seed: 5 },
                { sx: 1190, ex: 580, y: 742, d: 56, s: 0.86, seed: 6 },
                { sx: 1240, ex: 710, y: 736, d: 60, s: 0.88, seed: 7 },
                { sx: 1280, ex: 855, y: 744, d: 64, s: 0.84, seed: 8 },
                { sx: 1330, ex: 990, y: 738, d: 68, s: 0.88, seed: 9 },
              ].map((c, idx) => {
                const move = interpolate(f, [c.d, c.d + 30], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                  easing: Easing.out(Easing.cubic),
                });
                const cx = interpolate(move, [0, 1], [c.sx, c.ex]);
                const hopY = Math.sin(move * Math.PI) * -72;
                return (
                  <g key={idx} opacity={move > 0.01 ? 1 : 0}>
                    <LittleCobra
                      x={cx}
                      y={c.y + hopY}
                      scale={c.s}
                      flipX
                      mood="swarm"
                      frame={f}
                      seed={c.seed}
                    />
                  </g>
                );
              })}

              {/* Clean High-Contrast Live Cobra Counter Badge (Top-Center, 48px+!) */}
              <g transform={`translate(960, 260) scale(${1 + pulse * 0.04})`}>
                <rect
                  x="-218"
                  y="-64"
                  width="436"
                  height="128"
                  rx="24"
                  fill="rgba(255, 252, 248, 0.95)"
                  stroke="#d94444"
                  strokeWidth="4"
                />
                <text
                  x="-174"
                  y="14"
                  fontFamily="var(--font-sans)"
                  fontWeight="700"
                  fontSize="36"
                  fill="#4a382c"
                >
                  街头毒蛇
                </text>
                <text
                  x="178"
                  y="24"
                  textAnchor="end"
                  fontFamily="var(--font-sans)"
                  fontWeight="900"
                  fontSize="68"
                  fill="#d43535"
                >
                  {snakeCount}+
                </text>
              </g>
            </g>
          )}
        </svg>
      </AbsoluteFill>
    );
  }

  // ================= ACT 3B: OFFICIAL BRIGHT LAW REVEAL (local f128..f245, Mode B!) =================
  const f = frame - 128;
  const reveal = spring({ frame: f, fps, config: { damping: 14, stiffness: 135 } });
  const subReveal = spring({ frame: Math.max(0, f - 24), fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 86% 78% at 50% 42%, #fffcf5 0%, #f7ecd6 62%, #ebdbb7 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <SandstoneSunbeams mode="golden" opacity={0.44} />
      <DaylightMotes frame={globalFrame} count={18} />

      {/* Clean framed editorial sunlit sanctuary card */}
      <div
        style={{
          width: 1440,
          padding: '64px 86px 72px',
          borderRadius: 38,
          background: 'rgba(255, 253, 248, 0.92)',
          border: '3px solid #d69238',
          boxShadow:
            '0 32px 90px rgba(140, 96, 36, 0.16), 0 0 0 12px rgba(244, 200, 118, 0.18)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'relative',
          transform: `scale(${interpolate(reveal, [0, 1], [0.88, 1])})`,
          opacity: Math.min(1, reveal * 1.4),
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 16,
            borderRadius: 26,
            border: '1.5px solid rgba(214, 146, 56, 0.34)',
            pointerEvents: 'none',
          }}
        />

        {/* Emerald-Gold Cobra & Coin Crest */}
        <div style={{ marginBottom: 18 }}>
          <CobraCoinCrest size={136} />
        </div>

        {/* Category Pill */}
        <div
          style={{
            padding: '8px 28px',
            borderRadius: 999,
            background: 'rgba(41, 122, 86, 0.12)',
            border: '1.5px solid rgba(41, 122, 86, 0.36)',
            fontFamily: 'var(--font-sans)',
            fontWeight: 700,
            fontSize: 28,
            letterSpacing: '0.18em',
            color: '#216b4a',
            marginBottom: 22,
          }}
        >
          经济学与心理学经典定律
        </div>

        {/* Monumental 124px Law Title */}
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 900,
            fontSize: 124,
            letterSpacing: '0.14em',
            color: '#241a12',
            lineHeight: 1.1,
          }}
        >
          眼镜蛇效应
        </div>

        {/* English Name */}
        <div
          style={{
            marginTop: 18,
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            fontFamily: 'Georgia, serif',
            fontWeight: 700,
            fontSize: 28,
            letterSpacing: '0.28em',
            color: '#b8721a',
          }}
        >
          <span style={{ width: 64, height: 1.5, background: '#d48d36' }} />
          <span>COBRA EFFECT</span>
          <span style={{ width: 64, height: 1.5, background: '#d48d36' }} />
        </div>

        {/* Core Definition Line (48px+ crisp single focus!) */}
        <div
          style={{
            marginTop: 42,
            padding: '20px 44px',
            borderRadius: 18,
            background: '#faf2e1',
            border: '1.5px solid rgba(208, 158, 92, 0.42)',
            fontFamily: 'var(--font-serif)',
            fontWeight: 800,
            fontSize: 48,
            letterSpacing: '0.06em',
            color: '#2d2118',
            opacity: subReveal,
            transform: `translateY(${(1 - subReveal) * 18}px)`,
          }}
        >
          本想解决问题，却在无意中
          <span style={{ color: '#cc3535', fontWeight: 900 }}>奖励了问题</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
