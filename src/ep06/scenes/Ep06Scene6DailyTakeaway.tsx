import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  ChildCharacter,
  DadCharacter,
  DaylightSunbeams,
  MomCharacter,
  OrangeCat,
  SunlitDustMotes,
} from '../components/StoryCharacters';

/**
 * Scene 6 (50.90s - 58.37s, f1527..f1751, local 0..224):
 * MODE B — Bottom Subtitle 100% HIDDEN!
 * Two single-focus bright editorial practical takeaways (ZERO crowded 3-card PPT layouts!):
 *  - Beat 6A (0..111, synced to 50.9s accent): Pause 3 seconds & speak vulnerability instead of snapping
 *  - Beat 6B (112..224): True maturity = protecting loved ones from outside storm
 */
export const Ep06Scene6DailyTakeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // =========================================================================
  // BEAT 6A (local 0..111): "先停 3 秒 · 别急着脱口而出"
  // =========================================================================
  if (frame < 112) {
    const f = frame;
    const sp1 = spring({ frame: f, fps, config: { damping: 16, stiffness: 125 } });
    const sp2 = spring({ frame: Math.max(0, f - 18), fps, config: { damping: 16, stiffness: 115 } });
    const pulse = 0.5 + 0.5 * Math.sin(f * 0.12);

    return (
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 84% 78% at 32% 52%, #fffcf5 0%, #f8edd9 62%, #edd9b7 100%)',
          overflow: 'hidden',
        }}
      >
        <DaylightSunbeams warmth={1} opacity={0.44} />
        <SunlitDustMotes frame={1527 + f} warm count={15} />

        {/* Left Sunlit Illustration: Calm Dad Breathing Beside Warm Teacup */}
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          {/* Soft circular sunlit vignette pedestal on left */}
          <circle cx="470" cy="545" r="290" fill="#fff9eb" stroke="#e4be82" strokeWidth="3.5" opacity={sp1} />
          <circle cx="470" cy="545" r={290 + pulse * 26} fill="none" stroke="#e9aa48" strokeWidth="2.5" opacity={0.34 * sp1} />
          <DadCharacter x={470} y={625} scale={1.18} mood="breathing" frame={f} />

          {/* Small warm steaming teacup floating softly near bottom-right of pedestal */}
          <g transform="translate(650, 690)" opacity={sp2}>
            <circle cx="0" cy="0" r="56" fill="#fffdf8" stroke="#dfb576" strokeWidth="3" />
            <rect x="-22" y="-12" width="44" height="32" rx="8" fill="#f2b85c" />
            <path d="M 22 -4 C 34 -4 34 12 22 12" fill="none" stroke="#d99636" strokeWidth="4.5" />
            <path d="M -8 -20 Q -12 -32 -6 -40" fill="none" stroke="#c88d3a" strokeWidth="3" strokeLinecap="round" />
            <path d="M 8 -22 Q 12 -34 6 -42" fill="none" stroke="#c88d3a" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>

        {/* Right Crisp Diegetic Typography (Single Focus!) */}
        <div
          style={{
            position: 'absolute',
            left: 850,
            right: 110,
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: 28,
          }}
        >
          <div
            style={{
              padding: '10px 30px',
              borderRadius: 999,
              background: 'rgba(214, 134, 34, 0.13)',
              border: '1.5px solid rgba(214, 134, 34, 0.42)',
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: 32,
              letterSpacing: '0.16em',
              color: '#b86412',
              opacity: sp1,
            }}
          >
            情绪快要失控时
          </div>

          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 78,
              letterSpacing: '0.07em',
              lineHeight: 1.24,
              color: '#251a12',
              opacity: sp1,
              transform: `translateY(${(1 - sp1) * 24}px)`,
            }}
          >
            <span>先停 </span>
            <span style={{ color: '#c86c12' }}>3 秒</span>
            <br />
            <span>别急着脱口而出</span>
          </div>

          <div
            style={{
              padding: '20px 32px',
              borderRadius: 18,
              background: 'rgba(255, 253, 248, 0.88)',
              borderLeft: '6px solid #df8d2a',
              boxShadow: '0 10px 28px rgba(132, 92, 38, 0.10)',
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: 44,
              lineHeight: 1.42,
              letterSpacing: '0.05em',
              color: '#473628',
              opacity: sp2,
              transform: `translateY(${(1 - sp2) * 20}px)`,
            }}
          >
            告诉对方“我今天在外面累了”
            <br />
            而不是冲他发火
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // BEAT 6B (local 112..224): "真正成熟的温柔 · 受了委屈不往亲近的人身上倒"
  // =========================================================================
  const f = frame - 112; // 0..112
  const sp1 = spring({ frame: f, fps, config: { damping: 16, stiffness: 125 } });
  const sp2 = spring({ frame: Math.max(0, f - 18), fps, config: { damping: 16, stiffness: 115 } });

  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, #fffaf0 0%, #f9eed9 56%, #ebd5ae 100%)',
        overflow: 'hidden',
      }}
    >
      <DaylightSunbeams warmth={1} opacity={0.5} />
      <SunlitDustMotes frame={1639 + f} warm count={18} />

      {/* Top Centered Diegetic Wisdom */}
      <div
        style={{
          position: 'absolute',
          top: 108,
          left: 80,
          right: 80,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
        }}
      >
        <div
          style={{
            padding: '8px 28px',
            borderRadius: 999,
            background: 'rgba(214, 134, 34, 0.13)',
            border: '1.5px solid rgba(214, 134, 34, 0.42)',
            fontFamily: 'var(--font-serif)',
            fontWeight: 700,
            fontSize: 30,
            letterSpacing: '0.18em',
            color: '#b86412',
            opacity: sp1,
          }}
        >
          真正成熟的温柔
        </div>

        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 900,
            fontSize: 74,
            letterSpacing: '0.07em',
            color: '#251a12',
            opacity: sp1,
            transform: `translateY(${(1 - sp1) * 24}px)`,
          }}
        >
          <span>受了委屈 · </span>
          <span style={{ color: '#c86c12' }}>不往亲近的人身上倒</span>
        </div>

        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 700,
            fontSize: 44,
            letterSpacing: '0.08em',
            color: '#5a4532',
            opacity: sp2,
            transform: `translateY(${(1 - sp2) * 18}px)`,
          }}
        >
          谁先停下发脾气，谁就守护了整个家
        </div>
      </div>

      {/* Bottom Panoramic Warm Family & Cat Connected by Golden Sunlight Ribbon */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <rect x="0" y="870" width="1920" height="210" fill="#e8cfa4" />
        <line x1="160" y1="870" x2="1760" y2="870" stroke="#cca56e" strokeWidth="3.5" />

        {/* Radiant Golden Ribbon Linking Everyone Warmly */}
        <path
          d="M 460 660 Q 700 540 930 665 Q 1160 760 1445 775"
          fill="none"
          stroke="#efaa3e"
          strokeWidth="8"
          strokeLinecap="round"
          pathLength={100}
          strokeDashoffset={100 * (1 - interpolate(f, [8, 54], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))}
          opacity="0.72"
        />

        <DadCharacter x={540} y={672} scale={0.92} mood="warm" frame={f} />
        <MomCharacter x={875} y={688} scale={0.90} mood="warm" frame={f} />
        <ChildCharacter x={1185} y={718} scale={0.92} mood="happy" frame={f} />
        <OrangeCat x={1445} y={818} scale={1.30} mood="purring" frame={f} />
      </svg>
    </AbsoluteFill>
  );
};
