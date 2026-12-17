import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BlazingText } from '../../components/CinemaVfx';
import { AbyssalWaterCanvas } from '../components/AbyssalWaterCanvas';

/**
 * Scene 5 (global frames 1044..1280, local 0..236, 34.80s - 42.67s):
 * Empirical Authority — Hal R. Arkes & Catherine Blumer (1985) Classic Ski Trip Experiment:
 *  - 5A (0..86):   Museum-grade obsidian & gold monograph card ("The Psychology of Sunk Cost")
 *                  + two clean floating ski-trip tickets ($100 vs $50, same weekend, non-refundable).
 *  - 5B (87..236): Precision Architectural Balance Scale Duel!
 *                  Heavy dark-crimson "$100" ticket drags the left pan down while radiant "$50"
 *                  (more enjoyable!) rises on the right — stamped with monumental "54%" verdict!
 */
export const Ep03Scene5Experiment: React.FC = () => {
  const local = useCurrentFrame();
  const globalFrame = 1044 + local;
  const { fps } = useVideoConfig();

  // =========================================================================
  // SUB-SCENE 5A (0..86f): Archival Paper Monograph + $100 vs $50 Ski Tickets
  // =========================================================================
  if (local < 87) {
    const enter = spring({ frame: local, fps, config: { damping: 16, stiffness: 125 } });
    const ticketEnter = spring({
      frame: Math.max(0, local - 18),
      fps,
      config: { damping: 15, stiffness: 130 },
    });

    return (
      <AbsoluteFill style={{ backgroundColor: '#020408', overflow: 'hidden' }}>
        <AbyssalWaterCanvas
          frame={globalFrame}
          warmth={0.45}
          surfaceY={null}
          underwaterRays={0.35}
          bubbleCount={40}
          bubbleSpeed={0.55}
          bubbleOpacity={0.28}
        />

        {/* Left: Refined Archival Monograph Plate */}
        <div
          style={{
            position: 'absolute',
            left: 125,
            top: 220,
            width: 960,
            padding: '54px 62px',
            borderRadius: 18,
            background: 'linear-gradient(165deg, rgba(16, 20, 28, 0.92) 0%, rgba(7, 9, 14, 0.96) 100%)',
            border: '2px solid rgba(235, 200, 124, 0.58)',
            boxShadow: '0 32px 80px rgba(0,0,0,0.9), inset 0 0 42px rgba(242,196,96,0.08)',
            opacity: enter,
            transform: `translateY(${(1 - enter) * 24}px)`,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: 24,
              letterSpacing: '0.24em',
              color: '#f2ca74',
              fontWeight: 700,
              marginBottom: 22,
            }}
          >
            HAL R. ARKES · CATHERINE BLUMER · 1985
          </div>
          <div
            style={{
              width: '82%',
              height: 1.5,
              margin: '0 auto 30px auto',
              background: 'linear-gradient(90deg, transparent, rgba(242,202,116,0.75), transparent)',
            }}
          />
          <div
            style={{
              fontFamily: 'Georgia, serif',
              fontStyle: 'italic',
              fontWeight: 700,
              fontSize: 58,
              lineHeight: 1.28,
              color: '#fff9ed',
              textShadow: '0 4px 22px rgba(0,0,0,0.9)',
              marginBottom: 28,
            }}
          >
            The Psychology of Sunk Cost
          </div>
          <div
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: 22,
              letterSpacing: '0.08em',
              color: '#c9c2b4',
            }}
          >
            Organizational Behavior and Human Decision Processes · Vol. 35, 124–140
          </div>
        </div>

        {/* Right: Two Floating Non-Refundable Ski Tickets ($100 vs $50) */}
        <div
          style={{
            position: 'absolute',
            right: 125,
            top: 215,
            width: 630,
            display: 'flex',
            flexDirection: 'column',
            gap: 32,
            opacity: ticketEnter,
            transform: `translateX(${(1 - ticketEnter) * 40}px)`,
          }}
        >
          {/* Ticket A: $100 */}
          <div
            style={{
              padding: '30px 38px',
              borderRadius: 16,
              background: 'linear-gradient(145deg, rgba(44, 15, 20, 0.92), rgba(14, 7, 10, 0.96))',
              border: '2px solid rgba(255, 102, 114, 0.65)',
              boxShadow: '0 20px 50px rgba(0,0,0,0.85)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 22, color: '#ff9ca4', letterSpacing: '0.12em' }}>
                不可退改 · 同周末
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 900, fontSize: 44, color: '#fff3f4', marginTop: 6 }}>
                密歇根滑雪票
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: 30, color: '#ff7d88', marginTop: 4 }}>
                花得更多 · 体验更差
              </div>
            </div>
            <div
              style={{
                fontFamily: 'Georgia, serif',
                fontWeight: 900,
                fontSize: 72,
                color: '#ff6e7a',
                textShadow: '0 0 26px rgba(255,82,98,0.45)',
              }}
            >
              $100
            </div>
          </div>

          {/* Ticket B: $50 */}
          <div
            style={{
              padding: '30px 38px',
              borderRadius: 16,
              background: 'linear-gradient(145deg, rgba(44, 30, 12, 0.92), rgba(14, 10, 6, 0.96))',
              border: '2px solid rgba(245, 202, 102, 0.68)',
              boxShadow: '0 20px 50px rgba(0,0,0,0.85)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 22, color: '#f5d68a', letterSpacing: '0.12em' }}>
                不可退改 · 同周末
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 900, fontSize: 44, color: '#fff9eb', marginTop: 6 }}>
                威斯康星滑雪票
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: 30, color: '#ffd574', marginTop: 4 }}>
                更便宜 · 体验更好
              </div>
            </div>
            <div
              style={{
                fontFamily: 'Georgia, serif',
                fontWeight: 900,
                fontSize: 72,
                color: '#ffd46e',
                textShadow: '0 0 26px rgba(255,198,82,0.45)',
              }}
            >
              $50
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // =========================================================================
  // SUB-SCENE 5B (87..236f): Precision Balance Scale Tilts Toward Heavy $100 -> 54% Verdict!
  // =========================================================================
  const t = local - 87; // 0..149
  const tiltProg = spring({ frame: t, fps, config: { damping: 14, stiffness: 88, mass: 1.25 } });
  const beamAngle = interpolate(tiltProg, [0, 1], [0, -11.5]); // tilts hard down on left ($100)
  const verdictStart = 76; // exact 40.25s beat!
  const verdictP = spring({
    frame: Math.max(0, t - verdictStart),
    fps,
    config: { damping: 15, stiffness: 150 },
  });

  // Compute left & right suspension points on tilted balance beam (pivot at 960, 505, half-arm = 435)
  const pivotY = 505;
  const rad = (beamAngle * Math.PI) / 180;
  const arm = 435;
  const lx = 960 - Math.cos(rad) * arm;
  const ly = pivotY - Math.sin(rad) * arm;
  const rx = 960 + Math.cos(rad) * arm;
  const ry = pivotY + Math.sin(rad) * arm;

  return (
    <AbsoluteFill style={{ backgroundColor: '#020408', overflow: 'hidden' }}>
      <AbyssalWaterCanvas
        frame={globalFrame}
        warmth={0.35}
        crimsonTint={interpolate(t, [0, 76], [0.12, 0.34], { extrapolateRight: 'clamp' })}
        surfaceY={null}
        underwaterRays={0.32}
        bubbleCount={42}
        bubbleSpeed={0.55}
        bubbleOpacity={0.28}
      />

      {/* Precision Brass & Obsidian Balance Scale SVG */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="ep03-scaleBrass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#9c722c" />
            <stop offset="50%" stopColor="#ffe194" />
            <stop offset="100%" stopColor="#855e20" />
          </linearGradient>
        </defs>

        {/* Central Fulcrum Pedestal */}
        <path
          d={`M 946 ${pivotY} L 974 ${pivotY} L 988 858 L 932 858 Z`}
          fill="#12151d"
          stroke="#d9ae58"
          strokeOpacity="0.45"
          strokeWidth="2"
        />
        <rect x="810" y="855" width="300" height="16" rx="4" fill="url(#ep03-scaleBrass)" opacity="0.82" />

        {/* Tilting Balance Beam */}
        <g transform={`translate(960, ${pivotY}) rotate(${beamAngle})`}>
          <rect x={-arm - 18} y="-6" width={(arm + 18) * 2} height="12" rx="6" fill="url(#ep03-scaleBrass)" />
          <circle cx={-arm} cy="0" r="10" fill="#ff7682" />
          <circle cx={arm} cy="0" r="10" fill="#ffd878" />
        </g>

        {/* Central Pivot Jewel */}
        <circle cx="960" cy={pivotY} r="22" fill="#0d1018" stroke="#f5cb70" strokeWidth="3.5" />
        <circle cx="960" cy={pivotY} r="7" fill="#ffe49e" />

        {/* Crisp Visible Brass Suspension Cables Hanging Cards Below Each Beam End! */}
        <line x1={lx} y1={ly} x2={lx - 135} y2={ly + 72} stroke="#ff7c88" strokeOpacity="0.72" strokeWidth="2.4" />
        <line x1={lx} y1={ly} x2={lx + 135} y2={ly + 72} stroke="#ff7c88" strokeOpacity="0.72" strokeWidth="2.4" />
        <path
          d={`M ${lx - 185} ${ly + 242} Q ${lx} ${ly + 272} ${lx + 185} ${ly + 242}`}
          fill="none"
          stroke="#ff7a86"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        <line x1={rx} y1={ry} x2={rx - 135} y2={ry + 72} stroke="#ffd87a" strokeOpacity="0.78" strokeWidth="2.4" />
        <line x1={rx} y1={ry} x2={rx + 135} y2={ry + 72} stroke="#ffd87a" strokeOpacity="0.78" strokeWidth="2.4" />
        <path
          d={`M ${rx - 185} ${ry + 242} Q ${rx} ${ry + 272} ${rx + 185} ${ry + 242}`}
          fill="none"
          stroke="#ffd87a"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Left Pan Card: Heavy $100 Ticket Physically Suspended Below Beam */}
      <div
        style={{
          position: 'absolute',
          left: lx,
          top: ly + 156,
          width: 376,
          padding: '22px 26px',
          transform: 'translate(-50%, -50%)',
          borderRadius: 16,
          background: 'linear-gradient(155deg, rgba(52, 16, 22, 0.94), rgba(14, 7, 10, 0.96))',
          border: '2.5px solid rgba(255, 104, 118, 0.8)',
          boxShadow: '0 22px 54px rgba(0,0,0,0.88), 0 0 42px rgba(255,72,88,0.22)',
          textAlign: 'center',
        }}
      >
        <div style={{ fontFamily: 'Georgia, serif', fontWeight: 900, fontSize: 74, color: '#ff6e7a', lineHeight: 1.05 }}>
          $100
        </div>
        <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: 34, color: '#ffd2d6', marginTop: 8 }}>
          更贵 · 体验更差
        </div>
      </div>

      {/* Right Pan Card: Light $50 Golden Ticket Suspended High */}
      <div
        style={{
          position: 'absolute',
          left: rx,
          top: ry + 156,
          width: 376,
          padding: '22px 26px',
          transform: 'translate(-50%, -50%)',
          borderRadius: 16,
          background: 'linear-gradient(155deg, rgba(46, 32, 12, 0.94), rgba(14, 10, 6, 0.96))',
          border: '2.5px solid rgba(246, 202, 102, 0.78)',
          boxShadow: '0 22px 54px rgba(0,0,0,0.88), 0 0 38px rgba(246,192,72,0.22)',
          textAlign: 'center',
        }}
      >
        <div style={{ fontFamily: 'Georgia, serif', fontWeight: 900, fontSize: 74, color: '#ffd56f', lineHeight: 1.05 }}>
          $50
        </div>
        <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: 34, color: '#fff1cc', marginTop: 8 }}>
          更便宜 · 体验更好
        </div>
      </div>

      {/* Top-Center Colossal 54% Empirical Verdict */}
      {t >= verdictStart && (
        <div
          style={{
            position: 'absolute',
            top: 96,
            left: 0,
            right: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: verdictP,
            transform: `scale(${1.14 - 0.14 * verdictP})`,
          }}
        >
          <BlazingText text={`${Math.round(54 * verdictP)}%`} fontSize={148} tone="crimson" />
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: 44,
              color: '#f5efe2',
              letterSpacing: '0.08em',
              marginTop: 4,
              textShadow: '0 4px 20px rgba(0,0,0,0.95)',
            }}
          >
            宁愿少开心，也要给高价买单
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
