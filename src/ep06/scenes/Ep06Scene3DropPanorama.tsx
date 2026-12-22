import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BossCharacter,
  ChildCharacter,
  DadCharacter,
  DaylightSunbeams,
  EmotionWaveBridge,
  MomCharacter,
  OrangeCat,
  SunlitDustMotes,
} from '../components/StoryCharacters';
import { ep06BeatPulse } from '../timeline';

/**
 * Scene 3 (18.15s - 27.13s, f545..f814, local 0..269):
 * MODE B — Bottom Subtitle 100% HIDDEN!
 *  - Part 3A (0..136): DROP!! All 5 characters appear in a panoramic sunlit domino chain:
 *      上司 -> 爸爸 -> 妈妈 -> 孩子 -> 小橘猫
 *    Sequential coral shockwaves cascade left-to-right while crisp monumental typography lands overhead!
 *  - Part 3B (137..269, synced to 22.75s accent): Official bright editorial Law Naming 《踢猫效应》!
 */
export const Ep06Scene3DropPanorama: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globalFrame = 545 + frame;
  const beat = ep06BeatPulse(globalFrame);

  // =========================================================================
  // PART 3A (local 0..136): Panoramic 5-Character Domino Chain
  // =========================================================================
  if (frame < 137) {
    const f = frame;
    const dropImpact = spring({ frame: f, fps, config: { damping: 14, stiffness: 150 } });
    // Sequential domino wave timings (fast, crisp, locked to electronic groove!)
    const w1 = interpolate(f, [6, 22], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const w2 = interpolate(f, [20, 36], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const w3 = interpolate(f, [34, 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const w4 = interpolate(f, [48, 64], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    const line1Sp = spring({ frame: Math.max(0, f - 10), fps, config: { damping: 15, stiffness: 120 } });
    const line2Sp = spring({ frame: Math.max(0, f - 46), fps, config: { damping: 15, stiffness: 120 } });

    return (
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, #fff9ee 0%, #f7efe0 58%, #ebd9bd 100%)',
          overflow: 'hidden',
        }}
      >
        <DaylightSunbeams warmth={0.8} opacity={0.35} />
        <SunlitDustMotes frame={globalFrame} warm count={14} />

        {/* Overhead Diegetic Editorial Headline (Clean airy sky zone, ZERO clutter!) */}
        <div
          style={{
            position: 'absolute',
            top: 108,
            left: 80,
            right: 80,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 72,
              letterSpacing: '0.08em',
              color: '#251c16',
              opacity: line1Sp,
              transform: `translateY(${(1 - line1Sp) * 26}px)`,
            }}
          >
            坏情绪，从来不会凭空消失
          </div>
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 66,
              letterSpacing: '0.08em',
              color: '#3c2e24',
              opacity: line2Sp,
              transform: `translateY(${(1 - line2Sp) * 26}px)`,
            }}
          >
            <span>它只会沿着关系，</span>
            <span style={{ color: '#c93838' }}>一层层向下传递</span>
          </div>
        </div>

        {/* Panoramic 5-Character Domino Stage */}
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{
            transform: `scale(${interpolate(dropImpact, [0, 1], [0.95, 1.0]) + beat * 0.008})`,
          }}
        >
          {/* Warm oak floor line */}
          <rect x="0" y="846" width="1920" height="234" fill="#e9d5b6" />
          <line x1="110" y1="846" x2="1810" y2="846" stroke="#c8a87b" strokeWidth="3.5" />

          {/* Descending subtle height guideline showing power hierarchy */}
          <line
            x1="280"
            y1="440"
            x2="1650"
            y2="710"
            stroke="#d95c5c"
            strokeWidth="2.5"
            strokeDasharray="10 10"
            opacity="0.34"
          />

          {/* 1. Boss */}
          <BossCharacter x={280} y={644} scale={0.86} frame={f} pointing={1} />
          {/* 2. Dad */}
          <DadCharacter
            x={645 + (w1 > 0.7 ? 12 : 0)}
            y={662}
            scale={0.82}
            mood={w1 > 0.7 ? 'snapping' : 'scolded'}
            frame={f}
          />
          {/* 3. Mom */}
          <MomCharacter
            x={1010 + (w2 > 0.7 ? 12 : 0)}
            y={682}
            scale={0.78}
            mood={w2 > 0.7 ? 'scolding' : 'hurt'}
            frame={f}
          />
          {/* 4. Child */}
          <ChildCharacter
            x={1345 + (w3 > 0.7 ? 12 : 0)}
            y={712}
            scale={0.78}
            mood={w3 > 0.7 ? 'kicking' : 'teary'}
            frame={f}
          />
          {/* 5. Little Orange Cat */}
          <OrangeCat
            x={1635 + (w4 > 0.7 ? 18 : 0)}
            y={792}
            scale={1.12}
            mood={w4 > 0.7 ? 'startled' : 'curious'}
            frame={f}
          />

          {/* 4 Cascading Coral Emotion Domino Waves */}
          <EmotionWaveBridge x1={392} y1={520} x2={590} y2={530} progress={w1} variant="anger" frame={f} />
          <EmotionWaveBridge x1={748} y1={536} x2={955} y2={554} progress={w2} variant="anger" frame={f} />
          <EmotionWaveBridge x1={1102} y1={562} x2={1295} y2={606} progress={w3} variant="anger" frame={f} />
          <EmotionWaveBridge x1={1412} y1={752} x2={1548} y2={766} progress={w4} variant="anger" frame={f} />

          {/* Clean Role Labels Below Each Character */}
          {[
            { label: '上司', x: 280 },
            { label: '爸爸', x: 645 },
            { label: '妈妈', x: 1010 },
            { label: '孩子', x: 1345 },
            { label: '小橘猫', x: 1635, highlight: true },
          ].map((item) => (
            <g key={item.label} transform={`translate(${item.x}, 914)`}>
              <rect
                x="-64"
                y="-26"
                width="128"
                height="50"
                rx="25"
                fill={item.highlight ? '#c93838' : '#fffaf0'}
                stroke={item.highlight ? '#c93838' : '#c8a87b'}
                strokeWidth="2"
              />
              <text
                x="0"
                y="9"
                textAnchor="middle"
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 700,
                  fontSize: 28,
                  fill: item.highlight ? '#fffdf8' : '#3a2d22',
                }}
              >
                {item.label}
              </text>
            </g>
          ))}
        </svg>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // PART 3B (local 137..269, synced to 22.75s accent): Official Law Reveal 《踢猫效应》
  // =========================================================================
  const f = frame - 137; // 0..132
  const cardSp = spring({ frame: f, fps, config: { damping: 15, stiffness: 135 } });
  const subSp = spring({ frame: Math.max(0, f - 24), fps, config: { damping: 16, stiffness: 120 } });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 84% 74% at 50% 42%, #fffcf5 0%, #f8edd9 62%, #edd8b4 100%)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <DaylightSunbeams warmth={1} opacity={0.44} />
      <SunlitDustMotes frame={globalFrame} warm count={18} />

      {/* Centered Bright Medallion with Orange Cat & Soft Ripple */}
      <div
        style={{
          transform: `scale(${interpolate(cardSp, [0, 1], [0.88, 1], {
            easing: Easing.out(Easing.cubic),
          })})`,
          opacity: cardSp,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: 240,
            height: 240,
            borderRadius: '50%',
            background: 'radial-gradient(circle, #fffdf8 40%, #fae7c2 100%)',
            border: '3px solid #d68b2c',
            boxShadow: '0 20px 56px rgba(186, 124, 42, 0.20)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 34,
          }}
        >
          <svg width="210" height="190" viewBox="-105 -85 210 190">
            <OrangeCat x={12} y={24} scale={1.32} mood="curious" frame={globalFrame} />
          </svg>
        </div>

        {/* Eyebrow Pill */}
        <div
          style={{
            padding: '8px 28px',
            borderRadius: 999,
            background: 'rgba(201, 56, 56, 0.10)',
            border: '1.5px solid rgba(201, 56, 56, 0.34)',
            fontFamily: 'var(--font-serif)',
            fontWeight: 700,
            fontSize: 30,
            letterSpacing: '0.2em',
            color: '#b83232',
            marginBottom: 20,
          }}
        >
          心理学经典规律
        </div>

        {/* Monumental Law Title */}
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 900,
            fontSize: 134,
            letterSpacing: '0.16em',
            color: '#241a12',
            lineHeight: 1.12,
          }}
        >
          踢猫效应
        </div>

        {/* Clean Single-Line Definition */}
        <div
          style={{
            marginTop: 28,
            padding: '16px 42px',
            borderRadius: 16,
            background: 'rgba(255, 253, 248, 0.85)',
            border: '1.5px solid rgba(204, 156, 92, 0.38)',
            boxShadow: '0 10px 30px rgba(128, 92, 42, 0.10)',
            fontFamily: 'var(--font-serif)',
            fontWeight: 700,
            fontSize: 48,
            letterSpacing: '0.08em',
            color: '#3c2d21',
            opacity: subSp,
            transform: `translateY(${(1 - subSp) * 20}px)`,
          }}
        >
          <span>强者把气撒给弱者 · </span>
          <span style={{ color: '#c93838' }}>最终伤到最无辜的人</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
