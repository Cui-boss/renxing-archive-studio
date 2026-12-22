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
 * Scene 7 (58.40s - 66.80s, f1752..f2003, local 0..251):
 * MODE B — Bottom Subtitle 100% HIDDEN!
 * Radiant Golden-Hour Family Window Portrait + Monumental Closing Aphorism!
 *  - local 0..124 (58.40s - 62.53s): "坏情绪会传染，好脾气也会"
 *  - local 125..251 (62.57s - 66.80s, riding the 65.45s musical chord!):
 *      "愿你成为坏情绪的终点" / "而不是它的下一站"
 */
export const Ep06Scene7Finale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slowZoom = interpolate(frame, [0, 251], [1.0, 1.045], { extrapolateRight: 'clamp' });

  // Stage 1 copy fades gently out before Stage 2 closing aphorism enters (strict single focus!)
  const stage1Op = interpolate(frame, [6, 24, 108, 122], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const stage2Sp = spring({
    frame: Math.max(0, frame - 124),
    fps,
    config: { damping: 16, stiffness: 115 },
  });
  const stage2Line2Sp = spring({
    frame: Math.max(0, frame - 144),
    fps,
    config: { damping: 16, stiffness: 115 },
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 92% 76% at 50% 32%, #fffcf3 0%, #fae9c8 60%, #edd19f 100%)',
        overflow: 'hidden',
      }}
    >
      <DaylightSunbeams warmth={1} opacity={0.58} />
      <SunlitDustMotes frame={1752 + frame} warm count={24} />

      {/* Warm Golden-Hour Living Room Window & Happy Reunited Family + Cat */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ transform: `scale(${slowZoom})`, transformOrigin: '50% 62%' }}
      >
        {/* Warm Panoramic Golden-Hour Sun Window Behind Sofa (lowered cleanly below closing quote!) */}
        <rect x="380" y="388" width="1160" height="390" rx="20" fill="#fff7dd" stroke="#d9b27a" strokeWidth="8" />
        {/* Soft glowing setting sun low in the window sky */}
        <circle cx="960" cy="566" r="145" fill="#ffd984" opacity="0.45" />
        <circle cx="960" cy="566" r="88" fill="#fff4cf" opacity="0.72" />
        {/* Window mullions */}
        <line x1="766" y1="388" x2="766" y2="778" stroke="#d9b27a" strokeWidth="6" />
        <line x1="1154" y1="388" x2="1154" y2="778" stroke="#d9b27a" strokeWidth="6" />
        {/* Flowing sunlit cream curtains */}
        <path d="M 380 388 L 495 388 C 470 540 455 660 485 778 L 380 778 Z" fill="#fffaf0" opacity="0.90" />
        <path d="M 1540 388 L 1425 388 C 1450 540 1465 660 1435 778 L 1540 778 Z" fill="#fffaf0" opacity="0.90" />

        {/* Warm Oak Floor & Cozy Cream Rug */}
        <rect x="0" y="812" width="1920" height="268" fill="#e9cca0" />
        <ellipse cx="960" cy="935" rx="660" ry="104" fill="#fbf2e0" stroke="#dcbe8e" strokeWidth="3.5" />

        {/* Warm Sunlit Sofa */}
        <g transform="translate(960, 770)">
          <rect x="-460" y="-76" width="920" height="162" rx="30" fill="#e2cbb0" stroke="#c7a983" strokeWidth="4" />
          <rect x="-430" y="26" width="860" height="76" rx="20" fill="#efe0cb" />
          <rect x="-488" y="-14" width="60" height="132" rx="22" fill="#d7bc9c" />
          <rect x="428" y="-14" width="60" height="132" rx="22" fill="#d7bc9c" />
        </g>

        {/* Happy Family Standing Grounded Side-by-Side Bathing in Golden-Hour Sunlight! */}
        <DadCharacter x={665} y={734} scale={0.96} mood="warm" frame={frame} />
        <MomCharacter x={925} y={744} scale={0.94} flipX mood="warm" frame={frame} />
        <ChildCharacter x={1235} y={778} scale={0.96} flipX mood="happy" frame={frame} />

        {/* Plump Purring Orange Cat Resting Cozily in Open Sunlit Space Between Mom & Child */}
        <OrangeCat x={1088} y={910} scale={1.42} mood="purring" frame={frame} />
      </svg>

      {/* Top Airy Sky Typography — Stage 1 ("坏情绪会传染，好脾气也会") */}
      {stage1Op > 0.01 && (
        <div
          style={{
            position: 'absolute',
            top: 126,
            left: 80,
            right: 80,
            display: 'flex',
            justifyContent: 'center',
            opacity: stage1Op,
            transform: `translateY(${(1 - stage1Op) * 20}px)`,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 78,
              letterSpacing: '0.09em',
              color: '#251a12',
              padding: '14px 44px',
              borderRadius: 22,
              background: 'rgba(255, 252, 245, 0.72)',
              border: '1.5px solid rgba(214, 154, 72, 0.34)',
            }}
          >
            <span>坏情绪会传染，</span>
            <span style={{ color: '#c86c12' }}>好脾气也会</span>
          </div>
        </div>
      )}

      {/* Top Airy Sky Typography — Stage 2 Closing Monumental Aphorism! */}
      {frame >= 122 && (
        <div
          style={{
            position: 'absolute',
            top: 74,
            left: 80,
            right: 80,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 80,
              letterSpacing: '0.1em',
              color: '#251a12',
              opacity: stage2Sp,
              transform: `translateY(${(1 - stage2Sp) * 24}px)`,
            }}
          >
            <span>愿你成为</span>
            <span style={{ color: '#c86c12' }}>坏情绪的终点</span>
          </div>

          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 72,
              letterSpacing: '0.12em',
              color: '#4f3a27',
              opacity: stage2Line2Sp,
              transform: `translateY(${(1 - stage2Line2Sp) * 20}px)`,
            }}
          >
            而不是它的下一站
          </div>

          {/* Delicate warm gold brush underline */}
          <div
            style={{
              marginTop: 6,
              width: interpolate(stage2Line2Sp, [0, 1], [0, 420]),
              height: 4,
              borderRadius: 99,
              background: 'linear-gradient(90deg, transparent, #df8d2a 24%, #df8d2a 76%, transparent)',
            }}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};
