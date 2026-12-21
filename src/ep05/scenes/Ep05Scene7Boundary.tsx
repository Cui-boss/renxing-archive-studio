import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BlazingText } from '../../components/CinemaVfx';
import { AtelierCanvas } from '../components/AtelierCanvas';
import { PrecisionGear } from '../components/ClockworkPrimitives';

/**
 * Scene 7 (global frames 1470..1709, local 0..239, 49.00s - 57.00s):
 * SOBER BOUNDARY — Synced to the Quiet Clockwork Piano Breakdown!
 * Mode B (Single-Track): Bottom Subtitles 100% HIDDEN!
 *  - Left Muted Slate-Crimson side (gracefully dims once right side illuminates at 52.50s / local f105):
 *      Scattered misaligned steel gears -> × 甩半成品 / 把麻烦扔给对方
 *  - Slender vertical golden drafting hairline divider
 *  - Right Molten-Gold side:
 *      Aligned precision brass gears -> ✓ 托底九成 / 留一成体面参与
 */
export const Ep05Scene7Boundary: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 1470 + local;
  const { fps } = useVideoConfig();

  const leftP = spring({ frame: Math.max(0, local - 4), fps, config: { damping: 16, stiffness: 115 } });
  const rightStart = 105; // global f1575 = 52.50s piano accent!
  const rightP = spring({
    frame: Math.max(0, local - rightStart),
    fps,
    config: { damping: 15, stiffness: 125 },
  });
  const axisH = interpolate(local, [10, 52], [0, 580], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const leftDim =
    local >= rightStart
      ? interpolate(local, [rightStart, rightStart + 26], [1, 0.36], { extrapolateRight: 'clamp' })
      : 1;

  return (
    <AbsoluteFill style={{ backgroundColor: '#030406', overflow: 'hidden' }}>
      <AtelierCanvas
        frame={globalFrame}
        warmth={interpolate(local, [rightStart - 12, rightStart + 38], [0.12, 0.86], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })}
        gridOpacity={0.26}
        lampIntensity={0.72}
        lampX={local >= rightStart ? 1360 : 560}
        tableY={null}
        moteCount={34}
      />

      {/* Subtle Bottom Horology Visual Anchors Behind Each Column (Zero Overlap with Text!) */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        {/* Left: Disconnected crooked steel gears symbolizing sloppy unfinished dumping */}
        <g opacity={0.34 * leftP * leftDim}>
          <PrecisionGear x={355} y={845} outerR={96} teeth={14} spokes={4} rotation={22} tone="crimson" uid="s7-bad1" />
          <PrecisionGear x={595} y={890} outerR={78} teeth={12} spokes={4} rotation={-41} tone="cold" uid="s7-bad2" />
        </g>

        {/* Right: Cleanly Meshed Brass Clockwork Turning Harmoniously */}
        {local >= rightStart && (
          <g opacity={0.48 * rightP}>
            <PrecisionGear x={1350} y={845} outerR={102} teeth={14} spokes={5} rotation={local * 0.85} tone="gold" glowOpacity={0.45} uid="s7-ok1" />
            <PrecisionGear x={1524} y={845} outerR={86} teeth={12} spokes={5} rotation={-local * (14 / 12) * 0.85} tone="litGold" glowOpacity={0.55} uid="s7-ok2" />
          </g>
        )}
      </svg>

      {/* Slender Center Golden Drafting Axis */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 520 - axisH / 2,
          width: 2,
          height: axisH,
          transform: 'translateX(-50%)',
          background:
            'linear-gradient(180deg, transparent 0%, #f4c864 24%, #fff6da 50%, #f4c864 76%, transparent 100%)',
          boxShadow: '0 0 24px rgba(244,200,100,0.65)',
        }}
      />

      {/* Left Muted Column: × 甩半成品 */}
      <div
        style={{
          position: 'absolute',
          left: 110,
          width: 780,
          top: 0,
          bottom: 120,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          opacity: leftP * leftDim,
          transform: `translateX(${(1 - leftP) * -26}px)`,
        }}
      >
        <div
          style={{
            width: 82,
            height: 82,
            borderRadius: 999,
            border: '2px solid rgba(255, 108, 120, 0.58)',
            background: 'rgba(255, 82, 96, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-sans)',
            fontSize: 44,
            fontWeight: 700,
            color: '#ff7a86',
            marginBottom: 34,
          }}
        >
          ×
        </div>
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 900,
            fontSize: 84,
            letterSpacing: '0.12em',
            color: '#c6d4e2',
            marginBottom: 26,
          }}
        >
          甩半成品
        </div>
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 700,
            fontSize: 46,
            letterSpacing: '0.08em',
            color: '#8da2b8',
          }}
        >
          把麻烦扔给对方
        </div>
      </div>

      {/* Right Radiant Golden Column: ✓ 托底九成 */}
      {local >= rightStart && (
        <div
          style={{
            position: 'absolute',
            right: 110,
            width: 780,
            top: 0,
            bottom: 120,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            opacity: rightP,
            transform: `translateX(${(1 - rightP) * 26}px) scale(${0.95 + 0.05 * rightP})`,
          }}
        >
          <div
            style={{
              width: 82,
              height: 82,
              borderRadius: 999,
              border: '2.4px solid rgba(255, 214, 114, 0.88)',
              background: 'rgba(255, 204, 88, 0.14)',
              boxShadow: '0 0 36px rgba(255,196,72,0.32)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-sans)',
              fontSize: 44,
              fontWeight: 700,
              color: '#ffdd82',
              marginBottom: 34,
            }}
          >
            ✓
          </div>
          <BlazingText text="托底九成" fontSize={90} tone="gold" style={{ marginBottom: 26 }} />
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: 48,
              letterSpacing: '0.1em',
              color: '#fff6e4',
              textShadow: '0 4px 20px rgba(0,0,0,0.9)',
            }}
          >
            留一成体面参与
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
