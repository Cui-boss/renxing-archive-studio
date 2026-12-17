import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BlazingText, cameraShake, ImpactFlash } from '../../components/CinemaVfx';
import { AbyssalWaterCanvas } from '../components/AbyssalWaterCanvas';
import { ep03BeatPulse } from '../timeline';

/**
 * Scene 6 (global frames 1281..1583, local 0..302, 42.70s - 52.77s):
 * Psychological Mechanism — THE DUAL-HEMISPHERE SUNK LEDGER DIAL（「沉没账本罗盘」）:
 *  - 6A (0..245):   Precision architectural semicircle dial. Left crimson hemisphere ("已投入的过去")
 *                   traps the brass needle deep in the red Loss-Aversion zone while live sunk debt
 *                   ticks up (-1,095 天) surrounded by "青春 / 时间 / 尊严" markers.
 *  - 6B (246..302): ZERO-RESET REVELATION at exact 50.90s (f1527) accent!
 *                   Central ledger snaps cleanly to "0.00" (归零清账), crimson arc extinguishes,
 *                   and the golden needle sweeps effortlessly to the luminous right hemisphere "剩下的未来"!
 */
export const Ep03Scene6Mechanism: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 1281 + local;
  const { fps } = useVideoConfig();
  const pulse = ep03BeatPulse(globalFrame);

  const resetAt = 246; // global frame 1527 = 50.90s!
  const isReset = local >= resetAt;

  const dialEnter = spring({ frame: local, fps, config: { damping: 16, stiffness: 115 } });
  const resetSpring = spring({
    frame: Math.max(0, local - resetAt),
    fps,
    config: { damping: 14, stiffness: 135 },
  });

  // Needle angle: 0 = straight up, -82deg = deep red past lock, +64deg = radiant golden future!
  const preAngle =
    interpolate(local, [0, 95, 225, 245], [-24, -68, -82, -85], {
      extrapolateRight: 'clamp',
    }) +
    (local < resetAt ? Math.sin(local * 0.45) * (local > 165 ? 2.4 : 0.8) : 0);

  const needleAngle = isReset ? interpolate(resetSpring, [0, 1], [-85, 62]) : preAngle;
  const warmth = isReset ? interpolate(resetSpring, [0, 1], [0.15, 0.96]) : 0.1;
  const crimsonTint = isReset ? interpolate(resetSpring, [0, 1], [0.55, 0]) : interpolate(local, [0, 220], [0.22, 0.58]);

  const sunkDays = isReset
    ? '0.00'
    : `-${Math.round(interpolate(local, [0, 240], [180, 1095], { extrapolateRight: 'clamp' }))} 天`;

  const shake = cameraShake(local, [{ at: resetAt, power: 11, decay: 0.25 }]);

  // Helper to create SVG arc path for semicircular dial centered at (960, 620)
  const cx = 960;
  const cy = 620;
  const R = 375;

  const polar = (degFromUp: number, rad: number) => {
    const a = ((degFromUp - 90) * Math.PI) / 180;
    return [cx + Math.cos(a) * rad, cy + Math.sin(a) * rad] as const;
  };

  const arcPath = (startDeg: number, endDeg: number, rad: number) => {
    const [x1, y1] = polar(startDeg, rad);
    const [x2, y2] = polar(endDeg, rad);
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rad} ${rad} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  };

  const pastTags = [
    { start: 35, x: 265, y: 400, label: '三年青春' },
    { start: 95, x: 225, y: 530, label: '投入心血' },
    { start: 155, x: 265, y: 660, label: '情绪尊严' },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: '#020408', overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          transform: `translate(${shake.x}px, ${shake.y}px) scale(${1 + shake.zoom + pulse * 0.006})`,
        }}
      >
        <AbyssalWaterCanvas
          frame={globalFrame}
          warmth={warmth}
          crimsonTint={crimsonTint}
          surfaceY={null}
          underwaterRays={isReset ? 0.85 : 0.3}
          bubbleCount={isReset ? 95 : 42}
          bubbleSpeed={isReset ? 1.35 : 0.6}
          bubbleOpacity={isReset ? 0.62 : 0.28}
        />

        {/* Top-Center Instrument Header */}
        <div
          style={{
            position: 'absolute',
            top: 98,
            left: 0,
            right: 0,
            textAlign: 'center',
            opacity: dialEnter,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 52,
              letterSpacing: '0.14em',
              color: isReset ? '#ffe196' : '#ff8a94',
              textShadow: '0 4px 22px rgba(0,0,0,0.9)',
            }}
          >
            {isReset ? '一键归零 · 面向未来' : '沉没账本 · 损失厌恶锁定'}
          </div>
        </div>

        {/* Precision Semicircular Psychological Instrument SVG */}
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0, opacity: dialEnter }}
        >
          <defs>
            <radialGradient id="ep03-dialGlow" cx="50%" cy="50%" r="50%">
              <stop
                offset="0%"
                stopColor={isReset ? '#ffd46e' : '#ff4d5c'}
                stopOpacity={isReset ? 0.34 : 0.26}
              />
              <stop offset="65%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
            <filter id="ep03-arcGlow" x="-120%" y="-120%" width="340%" height="340%">
              <feGaussianBlur stdDeviation="10" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Soft focal aura behind dial */}
          <circle cx={cx} cy={cy - 80} r="440" fill="url(#ep03-dialGlow)" />

          {/* Outer dark obsidian dial ring */}
          <path d={arcPath(-92, 92, R)} fill="none" stroke="#18202c" strokeWidth="36" strokeLinecap="round" />

          {/* Left Hemisphere Arc: 已投入的过去 (Crimson -> Dimmed on Reset) */}
          <path
            d={arcPath(-90, -4, R)}
            fill="none"
            stroke="#ff5260"
            strokeWidth="22"
            strokeLinecap="round"
            strokeOpacity={isReset ? 0.14 : 0.88}
            filter={isReset ? undefined : 'url(#ep03-arcGlow)'}
          />

          {/* Right Hemisphere Arc: 剩下的未来 (Muted -> Radiant Gold on Reset!) */}
          <path
            d={arcPath(4, 90, R)}
            fill="none"
            stroke="#ffd46e"
            strokeWidth={isReset ? 26 : 16}
            strokeLinecap="round"
            strokeOpacity={isReset ? 0.96 : 0.22}
            filter={isReset ? 'url(#ep03-arcGlow)' : undefined}
          />

          {/* Precision Tick Marks around semicircle */}
          {Array.from({ length: 19 }).map((_, i) => {
            const deg = -90 + i * 10;
            const isMajor = i % 3 === 0;
            const [x1, y1] = polar(deg, R - 34);
            const [x2, y2] = polar(deg, R - (isMajor ? 58 : 46));
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={deg > 0 && isReset ? '#ffe39c' : deg < 0 && !isReset ? '#ff8b94' : '#6c7c8e'}
                strokeWidth={isMajor ? 2.8 : 1.5}
                strokeOpacity={isMajor ? 0.85 : 0.45}
              />
            );
          })}

          {/* Expanding Golden Ripple on Zero Reset */}
          {isReset && (
            <circle
              cx={cx}
              cy={cy}
              r={40 + resetSpring * 460}
              fill="none"
              stroke="#ffe08e"
              strokeWidth="3.5"
              opacity={Math.max(0, 1 - resetSpring * 1.05) * 0.8}
            />
          )}

          {/* Sculpted Brass-Gold Indicator Needle */}
          <g transform={`translate(${cx}, ${cy}) rotate(${needleAngle})`}>
            <polygon
              points="-10,20 0,-322 10,20"
              fill={isReset ? '#ffe194' : '#ff6c78'}
              filter="url(#ep03-arcGlow)"
            />
            <line x1="0" y1="0" x2="0" y2="-312" stroke="#ffffff" strokeWidth="2.2" opacity="0.85" />
          </g>

          {/* Center Pivot Hub */}
          <circle cx={cx} cy={cy} r="32" fill="#0b0f17" stroke={isReset ? '#ffd878' : '#ff6e7a'} strokeWidth="4" />
          <circle cx={cx} cy={cy} r="10" fill={isReset ? '#fff4d4' : '#ff9ca4'} />
        </svg>

        {/* Hemisphere Labels Flanking Dial */}
        <div
          style={{
            position: 'absolute',
            left: 160,
            top: 258,
            opacity: isReset ? 0.25 : 0.96,
            transition: 'opacity 0.2s',
          }}
        >
          <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 900, fontSize: 48, color: '#ff7a86', letterSpacing: '0.08em' }}>
            已投入的过去
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            right: 160,
            top: 258,
            opacity: isReset ? 1 : 0.34,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: 48,
              color: '#ffd97a',
              letterSpacing: '0.08em',
              textShadow: isReset ? '0 0 28px rgba(255,204,88,0.65)' : undefined,
            }}
          >
            剩下的未来
          </div>
        </div>

        {/* Left Floating Weight Tags (Fade away peacefully on Zero Reset) */}
        {pastTags.map((tag, i) => {
          const tp = spring({
            frame: Math.max(0, local - tag.start),
            fps,
            config: { damping: 16, stiffness: 130 },
          });
          if (local < tag.start) return null;
          const op = isReset ? tp * (1 - resetSpring * 0.88) : tp * 0.92;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: tag.x,
                top: tag.y,
                padding: '14px 28px',
                borderRadius: 12,
                background: 'rgba(34, 12, 16, 0.82)',
                border: '1.6px solid rgba(255, 104, 118, 0.56)',
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                fontSize: 44,
                color: '#ff9ca4',
                opacity: op,
                transform: `translateY(${(1 - tp) * 18}px)`,
              }}
            >
              {tag.label}
            </div>
          );
        })}

        {/* Central Digital Ledger Readout Below Pivot */}
        <div
          style={{
            position: 'absolute',
            top: 685,
            left: 0,
            right: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <BlazingText
            text={sunkDays}
            fontSize={isReset ? 114 : 92}
            tone={isReset ? 'gold' : 'crimson'}
          />
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: 44,
              letterSpacing: '0.16em',
              color: isReset ? '#ffe7aa' : '#c9b8bc',
              marginTop: 4,
            }}
          >
            {isReset ? '清零重来' : '沉没账本'}
          </div>
        </div>

        <ImpactFlash frame={local} at={resetAt} color="rgba(255,224,142,0.72)" peakOpacity={0.68} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
