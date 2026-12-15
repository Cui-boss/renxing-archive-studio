import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { DustParticles, mixHex } from '../components/AtmospherePrimitives';
import { beatPulse } from '../timeline';

/**
 * Scene 5 (global frames 1044 - 1199, 34.80s - 39.97s):
 * Historical Authority + Offline Face-to-Face Generalization
 *  - 0..74f  (34.80s-37.27s): Angled archival paper manuscript with glowing yellow highlighter pen sweep
 *  - 75..155f (37.30s-39.97s): Two silhouettes across a table under a hanging pendant lamp switching cold -> gold!
 */
export const Scene5Authority: React.FC = () => {
  const local = useCurrentFrame(); // 0 = global 1044
  const globalFrame = 1044 + local;
  const { fps } = useVideoConfig();
  const pulse = beatPulse(globalFrame);

  // Sub-scene A: 0..74 (34.80s - 37.27s) Archival Manuscript & Marker Highlight
  if (local < 75) {
    // Highlighter sweeps left-to-right at local 16..46 (35.35s - 36.35s synced to marker SFX!)
    const hlProgress = interpolate(local, [16, 46], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const zoom = interpolate(local, [0, 74], [1.0, 1.1]);
    const rot = interpolate(local, [0, 74], [-4.2, -1.8]);

    // Pen tip tracks right edge of highlight bar
    const penX = 118 + hlProgress * 676;
    const penY = 486;
    const penOpacity = interpolate(local, [10, 16, 48, 56], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <AbsoluteFill
        style={{
          background: 'radial-gradient(ellipse 75% 75% at 50% 48%, #1a1d26 0%, #07080c 85%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Dramatic overhead darkroom light cone */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 48% 45%, rgba(255,244,218,0.14) 0%, rgba(0,0,0,0.68) 72%)',
            pointerEvents: 'none',
          }}
        />

        {/* Archival Paper Sheet */}
        <div
          style={{
            position: 'relative',
            width: 920,
            height: 730,
            borderRadius: 6,
            background:
              'linear-gradient(150deg, #e7e4dc 0%, #d8d4ca 55%, #c7c3b8 100%)',
            boxShadow:
              '0 38px 95px rgba(0,0,0,0.88), inset 0 0 60px rgba(70,60,40,0.14)',
            transform: `scale(${zoom}) rotate(${rot}deg) translateY(-18px)`,
            padding: '56px 76px',
            color: '#1b1d22',
            overflow: 'hidden',
          }}
        >
          {/* Archival header */}
          <div
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: 16,
              letterSpacing: '0.24em',
              color: '#5c5a54',
              marginBottom: 14,
              textTransform: 'uppercase',
            }}
          >
            ARCHIVAL RECORD · 1736 PENNSYLVANIA ASSEMBLY
          </div>
          <div
            style={{
              fontFamily: 'Georgia, serif',
              fontWeight: 700,
              fontSize: 44,
              lineHeight: 1.15,
              letterSpacing: '0.04em',
              color: '#15171c',
              borderBottom: '2.5px solid #2b2d33',
              paddingBottom: 22,
              marginBottom: 34,
            }}
          >
            THE AUTOBIOGRAPHY OF
            <br />
            BENJAMIN FRANKLIN
          </div>

          {/* Simulated upper prose skeleton lines (matching Ep4 FBI document styling) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginBottom: 42 }}>
            {[
              [44, 34, 14],
              [28, 52, 12],
              [62, 26],
              [38, 42, 16],
            ].map((row, ri) => (
              <div key={ri} style={{ display: 'flex', gap: 14 }}>
                {row.map((w, wi) => (
                  <div
                    key={wi}
                    style={{
                      width: `${w}%`,
                      height: 12,
                      borderRadius: 6,
                      background: 'rgba(42, 46, 56, 0.24)',
                    }}
                  />
                ))}
              </div>
            ))}
          </div>

          {/* Highlighted Key Historical Line */}
          <div style={{ position: 'relative', display: 'inline-block', padding: '10px 14px', margin: '0 -14px' }}>
            {/* Sweeping Golden-Yellow Highlighter Mark */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 4,
                bottom: 4,
                width: `${hlProgress * 100}%`,
                background:
                  'linear-gradient(90deg, rgba(249, 206, 46, 0.88) 0%, rgba(255, 219, 72, 0.92) 100%)',
                borderRadius: 4,
                boxShadow: '0 0 24px rgba(249, 206, 46, 0.45)',
              }}
            />
            <div
              style={{
                position: 'relative',
                fontFamily: 'Georgia, serif',
                fontWeight: 700,
                fontSize: 31,
                lineHeight: 1.4,
                color: '#121318',
                letterSpacing: '0.01em',
              }}
            >
              “He that has once done you a kindness
              <br />
              will be more ready to do you another.”
            </div>
          </div>

          {/* Lower prose skeleton lines */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 42 }}>
            {[
              [55, 32],
              [34, 48, 12],
              [48, 28],
            ].map((row, ri) => (
              <div key={ri} style={{ display: 'flex', gap: 14 }}>
                {row.map((w, wi) => (
                  <div
                    key={wi}
                    style={{
                      width: `${w}%`,
                      height: 12,
                      borderRadius: 6,
                      background: 'rgba(42, 46, 56, 0.2)',
                    }}
                  />
                ))}
              </div>
            ))}
          </div>

          {/* Sleek Angled Highlighter Pen Sweeping Across */}
          {penOpacity > 0.01 && (
            <svg
              width="920"
              height="760"
              viewBox="0 0 920 760"
              style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: penOpacity }}
            >
              <g transform={`translate(${penX}, ${penY}) rotate(-32)`}>
                {/* Chisel felt tip */}
                <polygon points="0,0 16,-14 26,-4 8,10" fill="#f7ca36" />
                {/* Sleek matte black barrel */}
                <rect x="20" y="-16" width="230" height="24" rx="5" fill="#17191f" stroke="#3c4252" strokeWidth="1.5" />
                <rect x="28" y="-12" width="18" height="16" fill="#f7ca36" rx="2" />
              </g>
            </svg>
          )}
        </div>
        {/* Subtle bottom shadow scrim so subtitle reads crisply over archival paper */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 220,
            background: 'linear-gradient(180deg, rgba(5,6,9,0) 0%, rgba(5,6,9,0.86) 82%)',
            pointerEvents: 'none',
          }}
        />
      </AbsoluteFill>
    );
  }

  // Sub-scene B: 75..155 (37.30s - 39.97s) Two Silhouettes Under Hanging Lamp (Cold -> Warm Gold)
  const t = local - 75;
  // Lamp switches from cold to warm gold at t=23 (global 1142 = 38.05s lamp click!)
  const warmth = interpolate(t, [21, 29], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const lampCol = mixHex('#9ac8f5', '#ffc964', warmth);
  const bgTop = mixHex('#0d121d', '#1c1206', warmth);

  const reqBubble = spring({ frame: Math.max(0, t - 4), fps, config: { damping: 16, stiffness: 150 } });
  const replyItems = [
    { text: '没问题，拿去看吧！', delay: 28, x: 1120, y: 425 },
    { text: '这本珍藏版我也很喜欢', delay: 40, x: 1165, y: 330 },
    { text: '看完我们好好聊聊！', delay: 52, x: 1110, y: 235 },
  ];

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 80% 72% at 50% 24%, ${bgTop} 0%, #050609 80%)`,
        overflow: 'hidden',
      }}
    >
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="lampCone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={lampCol} stopOpacity={0.34 + warmth * 0.16 + pulse * 0.05} />
            <stop offset="65%" stopColor={lampCol} stopOpacity={0.09 + warmth * 0.06} />
            <stop offset="100%" stopColor={lampCol} stopOpacity="0" />
          </linearGradient>
          <filter id="lampBlur">
            <feGaussianBlur stdDeviation="12" />
          </filter>
          <linearGradient id="lampBottomFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#050609" stopOpacity="0" />
            <stop offset="68%" stopColor="#050609" stopOpacity="0.96" />
          </linearGradient>
        </defs>

        {/* Hanging cord & minimalist dome lamp */}
        <line x1="960" y1="0" x2="960" y2="155" stroke="#242934" strokeWidth="4" />
        <path d="M 884 196 C 884 156 918 148 960 148 C 1002 148 1036 156 1036 196 Z" fill="#12151e" stroke={lampCol} strokeOpacity="0.45" strokeWidth="1.5" />
        {/* Glowing bulb bar */}
        <ellipse cx="960" cy="198" rx="68" ry="11" fill={lampCol} filter="url(#lampBlur)" opacity="0.92" />
        <ellipse cx="960" cy="198" rx="54" ry="6" fill="#fffaf0" opacity="0.95" />

        {/* Volumetric lamp cone */}
        <polygon points="894,198 1026,198 1580,920 340,920" fill="url(#lampCone)" />

        {/* Shared Desk */}
        <rect x="420" y="758" width="1080" height="18" rx="3" fill="#090b10" />
        <line x1="480" y1="759" x2="1440" y2="759" stroke={lampCol} strokeOpacity={0.55} strokeWidth="2.5" />

        {/* Left Person Silhouette (Franklin asking to borrow a book) */}
        <g transform="translate(615, 620)">
          <path
            d="M -84 260 L -90 120 C -90 72 -58 46 -22 36 L -12 18 C -30 4 -38 -26 -30 -54 C -20 -82 14 -92 38 -78 C 58 -66 64 -42 58 -20 L 66 -8 L 56 -1 L 54 14 C 50 28 38 34 22 34 L 22 50 C 44 64 58 88 64 116 L 122 126 L 122 142 L 46 144 L 40 260 Z"
            fill="#07090f"
          />
          {/* Rim highlight ONLY along upper head, face & shoulder facing lamp (no bottom box stroke!) */}
          <path
            d="M -90 135 C -90 72 -58 46 -22 36 L -12 18 C -30 4 -38 -26 -30 -54 C -20 -82 14 -92 38 -78 C 58 -66 64 -42 58 -20 L 66 -8 L 56 -1 L 54 14 C 50 28 38 34 22 34 L 22 50 C 44 64 58 88 64 116 L 122 126"
            fill="none"
            stroke={lampCol}
            strokeWidth="2.6"
            strokeOpacity={0.55 + warmth * 0.25}
          />
        </g>

        {/* Right Person Silhouette (Rival leaning in & warming up) */}
        <g transform="translate(1305, 620) scale(-1, 1)">
          <path
            d="M -84 260 L -90 120 C -90 72 -58 46 -22 36 L -12 18 C -30 4 -38 -26 -30 -54 C -20 -82 14 -92 38 -78 C 58 -66 64 -42 58 -20 L 66 -8 L 56 -1 L 54 14 C 50 28 38 34 22 34 L 22 50 C 44 64 58 88 64 116 L 116 126 L 116 142 L 46 144 L 40 260 Z"
            fill="#07090f"
          />
          <path
            d="M -90 135 C -90 72 -58 46 -22 36 L -12 18 C -30 4 -38 -26 -30 -54 C -20 -82 14 -92 38 -78 C 58 -66 64 -42 58 -20 L 66 -8 L 56 -1 L 54 14 C 50 28 38 34 22 34 L 22 50 C 44 64 58 88 64 116 L 116 126"
            fill="none"
            stroke={lampCol}
            strokeWidth="2.6"
            strokeOpacity={0.55 + warmth * 0.25}
          />
        </g>

        {/* Soft bottom shadow blending lower table silhouettes into darkness */}
        <rect x="0" y="776" width="1920" height="304" fill="url(#lampBottomFade)" />
      </svg>

      {/* Left Request Bubble: Borrowing the rare book */}
      <div
        style={{
          position: 'absolute',
          left: 710,
          top: 495,
          transform: `translate(-20%, -50%) scale(${0.75 + 0.25 * reqBubble})`,
          opacity: reqBubble,
          padding: '16px 26px',
          borderRadius: '18px 18px 18px 4px',
          background: 'rgba(18, 22, 32, 0.92)',
          border: `1.5px solid ${warmth > 0.5 ? 'rgba(255,204,108,0.65)' : 'rgba(148,194,240,0.45)'}`,
          boxShadow: '0 14px 36px rgba(0,0,0,0.65)',
          fontFamily: 'var(--font-sans)',
          fontSize: 23,
          color: '#f4efe6',
          fontWeight: 500,
        }}
      >
        能借阅您珍藏的那本书吗？
      </div>

      {/* Cascading Warm Replies from the Rival after Lamp Turns Gold! */}
      {replyItems.map((item, idx) => {
        if (t < item.delay) return null;
        const p = spring({ frame: t - item.delay, fps, config: { damping: 14, stiffness: 155 } });
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: item.x,
              top: item.y,
              transform: `translate(-18%, -50%) scale(${0.7 + 0.3 * p})`,
              opacity: p,
              padding: '15px 26px',
              borderRadius: '18px 18px 4px 18px',
              background: 'linear-gradient(135deg, rgba(64,44,16,0.92), rgba(34,24,10,0.94))',
              border: '1.5px solid rgba(255, 208, 112, 0.72)',
              boxShadow: '0 0 28px rgba(255,186,68,0.28), 0 14px 34px rgba(0,0,0,0.65)',
              fontFamily: 'var(--font-sans)',
              fontSize: 24,
              fontWeight: 600,
              color: '#fff4da',
              whiteSpace: 'nowrap',
            }}
          >
            {item.text}
          </div>
        );
      })}

      <DustParticles
        frame={globalFrame}
        count={42}
        color={warmth > 0.45 ? '#ffd478' : '#9cc8f5'}
        opacity={0.25 + warmth * 0.35}
        speed={0.65}
      />
    </AbsoluteFill>
  );
};
