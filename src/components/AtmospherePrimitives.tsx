import React from 'react';
import { AbsoluteFill } from 'remotion';

/**
 * Color blending helper for smooth cold-blue <-> warm-amber atmospheric transitions.
 */
export function mixHex(hexA: string, hexB: string, t: number): string {
  const c = Math.max(0, Math.min(1, t));
  const pa = parseInt(hexA.slice(1), 16);
  const pb = parseInt(hexB.slice(1), 16);
  const r = Math.round(((pa >> 16) & 255) * (1 - c) + ((pb >> 16) & 255) * c);
  const g = Math.round(((pa >> 8) & 255) * (1 - c) + ((pb >> 8) & 255) * c);
  const b = Math.round((pa & 255) * (1 - c) + (pb & 255) * c);
  return `rgb(${r}, ${g}, ${b})`;
}

/**
 * Deterministic fine floating dust / golden ember particles
 */
export const DustParticles: React.FC<{
  frame: number;
  count?: number;
  color?: string;
  opacity?: number;
  speed?: number;
  bounds?: { x0: number; x1: number; y0: number; y1: number };
  direction?: 'up' | 'down' | 'drift';
}> = ({
  frame,
  count = 55,
  color = '#f6c366',
  opacity = 0.55,
  speed = 1,
  bounds = { x0: 0, x1: 1920, y0: 0, y1: 1080 },
  direction = 'up',
}) => {
  const items = [];
  const bw = bounds.x1 - bounds.x0;
  const bh = bounds.y1 - bounds.y0;

  for (let i = 0; i < count; i++) {
    const h1 = Math.sin(i * 127.1 + 311.7) * 43758.5453;
    const h2 = Math.sin(i * 269.5 + 183.3) * 43758.5453;
    const h3 = Math.sin(i * 419.2 + 97.1) * 43758.5453;
    const r1 = h1 - Math.floor(h1);
    const r2 = h2 - Math.floor(h2);
    const r3 = h3 - Math.floor(h3);

    const size = 1.6 + r3 * 4.2;
    const vy = (0.35 + r1 * 0.95) * speed;
    const vx = (r2 - 0.5) * 0.55 * speed;

    let yNorm = r2;
    if (direction === 'up') {
      yNorm = (r2 - (frame * vy) / 620) % 1;
      if (yNorm < 0) yNorm += 1;
    } else if (direction === 'down') {
      yNorm = (r2 + (frame * vy) / 620) % 1;
    } else {
      yNorm = (r2 + Math.sin(frame * 0.015 + i) * 0.04 + 1) % 1;
    }

    const xNorm = (r1 + (frame * vx) / 900 + Math.sin(frame * 0.02 + i * 2) * 0.012 + 10) % 1;
    const x = bounds.x0 + xNorm * bw;
    const y = bounds.y0 + yNorm * bh;
    const twinkle = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(frame * 0.07 + i * 1.9), 2);
    const alpha = opacity * twinkle * (0.4 + 0.6 * r3);

    items.push(
      <circle
        key={i}
        cx={x}
        cy={y}
        r={size}
        fill={color}
        opacity={alpha}
        filter={size > 3.8 ? 'url(#softParticleBlur)' : undefined}
      />
    );
  }

  return (
    <svg
      width="1920"
      height="1080"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <defs>
        <filter id="softParticleBlur">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>
      {items}
    </svg>
  );
};

/**
 * Signature Episode 4 Dark Moonlit Room + Volumetric Window + Silhouette Desk
 * Supports both 'front' (facing window) and 'side' (profile seated left facing right)
 * with silky cold-moonlight -> warm-amber-gold transformation!
 */
export const MoonWindowScene: React.FC<{
  frame: number;
  mode: 'front' | 'side';
  warmth: number; // 0 = cold icy moon blue, 1 = radiant warm amber gold
  windowShiftX?: number;
  zoom?: number;
  beatBoost?: number;
  phoneGlow?: number; // 0..1 glow on handheld phone in side mode
}> = ({
  frame,
  mode,
  warmth,
  windowShiftX = 0,
  zoom = 1,
  beatBoost = 0,
  phoneGlow = 0.75,
}) => {
  const w = Math.max(0, Math.min(1, warmth));
  const bgTop = mixHex('#070b13', '#160d05', w);
  const bgBottom = mixHex('#04060a', '#090502', w);
  const skyTop = mixHex('#203a61', '#a85a16', w);
  const skyMid = mixHex('#3c689c', '#e6942a', w);
  const skyLow = mixHex('#6fa4d8', '#ffd272', w);
  const rimCol = mixHex('#7fb6eb', '#ffca6b', w);
  const beamCol = mixHex('#69a4e0', '#ffb845', w);
  const breath = Math.sin(frame * 0.045) * 2.2;

  const winX = mode === 'front' ? 682 + windowShiftX : 230 + windowShiftX;
  const winY = mode === 'front' ? 148 : 138;
  const winW = mode === 'front' ? 556 : 445;
  const winH = mode === 'front' ? 470 : 495;

  const glowIntensity = 0.24 + w * 0.22 + beatBoost * 0.08;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 95% 85% at ${mode === 'front' ? '50%' : '28%'} 38%, ${bgTop} 0%, ${bgBottom} 82%)`,
        overflow: 'hidden',
      }}
    >
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: mode === 'front' ? '50% 48%' : '35% 50%',
        }}
      >
        <defs>
          <linearGradient id={`winSky-${mode}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={skyTop} />
            <stop offset="56%" stopColor={skyMid} />
            <stop offset="100%" stopColor={skyLow} />
          </linearGradient>

          <radialGradient id={`winHalo-${mode}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={beamCol} stopOpacity={glowIntensity + 0.16} />
            <stop offset="45%" stopColor={beamCol} stopOpacity={glowIntensity * 0.45} />
            <stop offset="100%" stopColor={beamCol} stopOpacity="0" />
          </radialGradient>

          <linearGradient id={`beamGrad-${mode}`} x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor={beamCol} stopOpacity={0.28 + w * 0.14} />
            <stop offset="70%" stopColor={beamCol} stopOpacity={0.07 + w * 0.05} />
            <stop offset="100%" stopColor={beamCol} stopOpacity="0" />
          </linearGradient>

          <linearGradient id={`floorLight-${mode}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={skyLow} stopOpacity={0.58 + w * 0.22} />
            <stop offset="100%" stopColor={beamCol} stopOpacity={0.14 + w * 0.12} />
          </linearGradient>

          <radialGradient id={`moonHalo-${mode}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff7e2" stopOpacity={0.32 + w * 0.16} />
            <stop offset="50%" stopColor="#fff2cf" stopOpacity={0.12 + w * 0.06} />
            <stop offset="100%" stopColor="#fff2cf" stopOpacity="0" />
          </radialGradient>

          <filter id={`rimGlow-${mode}`} x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="heavyBlur" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="28" />
          </filter>

          <clipPath id={`winClip-${mode}`}>
            <rect x={winX} y={winY} width={winW} height={winH} rx="3" />
          </clipPath>
        </defs>

        {/* Ambient wall halo behind window */}
        <ellipse
          cx={winX + winW / 2}
          cy={winY + winH / 2}
          rx={winW * 1.15}
          ry={winH * 0.95}
          fill={`url(#winHalo-${mode})`}
        />

        {/* Subtle wall vertical texture lines */}
        <line
          x1="0"
          y1="720"
          x2="1920"
          y2="720"
          stroke={rimCol}
          strokeOpacity="0.06"
          strokeWidth="1.5"
        />

        {/* Window Glass Background */}
        <g clipPath={`url(#winClip-${mode})`}>
          <rect
            x={winX}
            y={winY}
            width={winW}
            height={winH}
            fill={`url(#winSky-${mode})`}
          />
          {/* Soft atmospheric cloud haze inside window */}
          <ellipse
            cx={winX + winW * 0.32 + Math.sin(frame * 0.008) * 18}
            cy={winY + winH * 0.65}
            rx={winW * 0.52}
            ry={88}
            fill={skyLow}
            opacity="0.22"
            filter="url(#heavyBlur)"
          />
          <ellipse
            cx={winX + winW * 0.74 - Math.sin(frame * 0.006) * 15}
            cy={winY + winH * 0.36}
            rx={winW * 0.42}
            ry={65}
            fill="#ffffff"
            opacity="0.1"
            filter="url(#heavyBlur)"
          />

          {/* Tiny distant night stars (fade gently when gold brightens) */}
          {[
            [0.18, 0.14, 1.5],
            [0.42, 0.22, 1.1],
            [0.68, 0.16, 1.6],
            [0.84, 0.28, 1.2],
            [0.29, 0.38, 1.0],
            [0.77, 0.11, 1.3],
          ].map(([sx, sy, sr], idx) => (
            <circle
              key={idx}
              cx={winX + winW * sx}
              cy={winY + winH * sy}
              r={sr}
              fill="#fff7e6"
              opacity={(0.65 - w * 0.35) * (0.6 + 0.4 * Math.sin(frame * 0.08 + idx * 2))}
            />
          ))}

          {/* Delicate glowing crescent moon (seamless radial glow, zero bounding clip) */}
          <g
            transform={`translate(${winX + (mode === 'front' ? winW * 0.25 : winW * 0.68)}, ${winY + winH * 0.27})`}
          >
            <circle cx="0" cy="0" r="68" fill={`url(#moonHalo-${mode})`} />
            <path
              d="M 10 -20 A 21 21 0 1 0 18 16 A 16.5 16.5 0 1 1 10 -20 Z"
              fill="#fff9ec"
              opacity="0.94"
            />
          </g>
        </g>

        {/* Window mullions & dark wood frame */}
        <rect
          x={winX}
          y={winY}
          width={winW}
          height={winH}
          fill="none"
          stroke="#0a0d14"
          strokeWidth="18"
        />
        <rect
          x={winX + 9}
          y={winY + 9}
          width={winW - 18}
          height={winH - 18}
          fill="none"
          stroke={rimCol}
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />
        {/* Cross mullions */}
        <rect
          x={winX + winW * 0.5 - 6}
          y={winY}
          width="12"
          height={winH}
          fill="#0b0e16"
        />
        <rect
          x={winX}
          y={winY + winH * 0.53 - 6}
          width={winW}
          height="12"
          fill="#0b0e16"
        />
        {/* Window sill */}
        <rect
          x={winX - 24}
          y={winY + winH - 4}
          width={winW + 48}
          height="16"
          rx="2"
          fill="#0c1018"
        />
        <line
          x1={winX - 20}
          y1={winY + winH - 3}
          x2={winX + winW + 20}
          y2={winY + winH - 3}
          stroke={rimCol}
          strokeOpacity="0.45"
          strokeWidth="2"
        />

        {/* Volumetric Light Beams + Projected Window Reflections */}
        {mode === 'front' ? (
          <g>
            {/* Volumetric cone pouring onto desk */}
            <polygon
              points={`${winX},${winY + winH} ${winX + winW},${winY + winH} ${winX + winW + 210},775 ${winX - 210},775`}
              fill={`url(#beamGrad-${mode})`}
              opacity="0.72"
            />
            {/* Desk surface */}
            <rect x="405" y="758" width="1110" height="20" rx="2" fill="#07090e" />
            {/* Desk illuminated light rectangle */}
            <polygon
              points={`${winX - 78},759 ${winX + winW + 78},759 ${winX + winW + 115},776 ${winX - 115},776`}
              fill={`url(#floorLight-${mode})`}
              opacity="0.72"
            />
            {/* Desk legs */}
            <rect x="445" y="778" width="16" height="295" fill="#05070b" />
            <rect x="1459" y="778" width="16" height="295" fill="#05070b" />

            {/* Front seated person silhouette with sculpted shoulders & subtle rim light */}
            <g transform={`translate(${960 + windowShiftX}, ${592 + breath})`}>
              {/* Soft outer rim halo */}
              <path
                d="M -146 218 C -144 134 -116 95 -52 78 L -34 62 C -50 42 -58 10 -56 -22 C -53 -65 -28 -89 0 -89 C 28 -89 53 -65 56 -22 C 58 10 50 42 34 62 L 52 78 C 116 95 144 134 146 218 Z"
                fill="none"
                stroke={rimCol}
                strokeWidth="4.5"
                strokeOpacity={0.55 + w * 0.25}
                filter={`url(#rimGlow-${mode})`}
              />
              {/* Chair back behind body */}
              <rect
                x="-112"
                y="148"
                width="224"
                height="245"
                rx="18"
                fill="#040508"
                stroke={rimCol}
                strokeOpacity="0.16"
                strokeWidth="1.5"
              />
              {/* Main person silhouette */}
              <path
                d="M -146 218 C -144 134 -116 95 -52 78 L -34 62 C -50 42 -58 10 -56 -22 C -53 -65 -28 -89 0 -89 C 28 -89 53 -65 56 -22 C 58 10 50 42 34 62 L 52 78 C 116 95 144 134 146 218 Z"
                fill="#07090f"
              />
              {/* Subtle inner top hair/shoulder rim highlight */}
              <path
                d="M -54 -25 C -51 -65 -26 -88 0 -88 C 26 -88 51 -65 54 -25"
                fill="none"
                stroke={rimCol}
                strokeWidth="2.2"
                strokeOpacity="0.72"
              />
              <path
                d="M -142 185 C -138 128 -110 95 -50 79"
                fill="none"
                stroke={rimCol}
                strokeWidth="2"
                strokeOpacity="0.58"
              />
              <path
                d="M 142 185 C 138 128 110 95 50 79"
                fill="none"
                stroke={rimCol}
                strokeWidth="2"
                strokeOpacity="0.58"
              />
            </g>
          </g>
        ) : (
          <g>
            {/* Volumetric diagonal shaft from left window onto desk & floor */}
            <polygon
              points={`${winX + winW},${winY} ${winX + winW},${winY + winH} 1350,960 660,960`}
              fill={`url(#beamGrad-${mode})`}
              opacity="0.52"
            />
            {/* Floor skewed window reflection (cleanly cleared above bottom subtitle) */}
            <g opacity={0.58 + w * 0.24}>
              <polygon
                points="685,826 1115,826 1255,918 785,918"
                fill={`url(#floorLight-${mode})`}
              />
              {/* Skewed window mullion shadows on floor */}
              <line x1="900" y1="826" x2="1020" y2="918" stroke="#080a10" strokeWidth="9" />
              <line x1="734" y1="870" x2="1182" y2="870" stroke="#080a10" strokeWidth="8" />
            </g>

            {/* Side-view Desk */}
            <rect x="465" y="704" width="470" height="16" rx="2" fill="#07090e" />
            <line
              x1="468"
              y1="705"
              x2="932"
              y2="705"
              stroke={rimCol}
              strokeOpacity="0.42"
              strokeWidth="2"
            />
            <rect x="492" y="720" width="14" height="205" fill="#06080d" />
            <rect x="896" y="720" width="14" height="205" fill="#06080d" />

            {/* Side-view Chair */}
            <rect x="380" y="610" width="14" height="315" rx="3" fill="#07090e" />
            <rect x="380" y="768" width="152" height="14" rx="3" fill="#07090e" />
            <rect x="514" y="782" width="13" height="143" fill="#06080d" />

            {/* Side-view Seated Person Silhouette holding glowing phone */}
            <g transform={`translate(0, ${breath * 0.7})`}>
              {/* Glowing light cone from phone screen onto face */}
              <polygon
                points="586,608 614,552 518,478 492,558"
                fill={rimCol}
                opacity={0.14 * phoneGlow}
                filter="url(#heavyBlur)"
              />

              {/* Rim glow outline around profile person (smooth forearm reaching to phone) */}
              <path
                d="M 442 768 L 432 612 C 430 570 456 544 480 538 L 486 518 C 468 504 466 476 476 456 C 488 434 518 426 539 438 C 556 448 562 468 560 484 L 566 496 L 557 503 L 558 518 C 556 530 546 536 532 536 L 526 550 C 542 566 550 588 552 612 L 584 596 C 591 593 595 602 590 610 L 542 644 C 534 652 528 666 528 692 L 530 742 L 606 756 C 618 760 622 772 622 786 L 626 922 L 598 922 L 588 796 L 474 794 Z"
                fill="none"
                stroke={rimCol}
                strokeWidth="3.5"
                strokeOpacity={0.54 + w * 0.24}
                filter={`url(#rimGlow-${mode})`}
              />
              {/* Main dark silhouette */}
              <path
                d="M 442 768 L 432 612 C 430 570 456 544 480 538 L 486 518 C 468 504 466 476 476 456 C 488 434 518 426 539 438 C 556 448 562 468 560 484 L 566 496 L 557 503 L 558 518 C 556 530 546 536 532 536 L 526 550 C 542 566 550 588 552 612 L 584 596 C 591 593 595 602 590 610 L 542 644 C 534 652 528 666 528 692 L 530 742 L 606 756 C 618 760 622 772 622 786 L 626 922 L 598 922 L 588 796 L 474 794 Z"
                fill="#07090f"
              />
              {/* Handheld glowing smartphone */}
              <g transform="translate(596, 578) rotate(14)">
                <rect
                  x="-7"
                  y="-28"
                  width="14"
                  height="54"
                  rx="3"
                  fill="#0b0e16"
                  stroke={rimCol}
                  strokeWidth="2"
                />
                <rect
                  x="-5"
                  y="-23"
                  width="4"
                  height="44"
                  rx="1"
                  fill={rimCol}
                  opacity={0.85 * phoneGlow}
                />
              </g>
            </g>
          </g>
        )}
      </svg>

      {/* Atmospheric floating dust inside light */}
      <DustParticles
        frame={frame}
        count={48}
        color={w > 0.45 ? '#ffd27a' : '#9cc8f5'}
        opacity={0.28 + w * 0.34}
        speed={0.65 + w * 0.55}
      />
    </AbsoluteFill>
  );
};

/**
 * Signature Episode 4 Glowing-Eyes & Venetian Blinds Psychological Character
 * Tri-state mood: 'cold' | 'alert' | 'gold'
 */
export const GlowingMindSilhouette: React.FC<{
  frame: number;
  mood: 'cold' | 'alert' | 'gold';
  blend?: number; // 0..1 intensity
  x?: number;
  y?: number;
  scale?: number;
  showBlinds?: boolean;
}> = ({
  frame,
  mood,
  blend = 1,
  x = 390,
  y = 635,
  scale = 1,
  showBlinds = true,
}) => {
  const palette =
    mood === 'gold'
      ? { main: '#ffbe49', soft: '#ff9624', aura: 'rgba(255, 178, 56, 0.34)', blinds: '#ffe1a6' }
      : mood === 'alert'
      ? { main: '#ff424e', soft: '#d91c2c', aura: 'rgba(255, 52, 68, 0.36)', blinds: '#c7d8ee' }
      : { main: '#b9dcff', soft: '#5a9be0', aura: 'rgba(116, 178, 240, 0.28)', blinds: '#b8d7f5' };

  const pulse =
    mood === 'alert'
      ? 0.78 + 0.22 * Math.sin(frame * 0.32)
      : 0.9 + 0.1 * Math.sin(frame * 0.14);
  const floatY = Math.sin(frame * 0.05) * 3.5;

  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <defs>
        <radialGradient id={`mindAura-${mood}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={palette.main} stopOpacity={0.34 * blend * pulse} />
          <stop offset="55%" stopColor={palette.soft} stopOpacity={0.14 * blend * pulse} />
          <stop offset="100%" stopColor={palette.soft} stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`bodyGrad-${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b202b" />
          <stop offset="100%" stopColor="#090b10" />
        </linearGradient>

        <filter id={`eyeGlow-${mood}`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="8" result="b1" />
          <feGaussianBlur stdDeviation="20" result="b2" />
          <feMerge>
            <feMergeNode in="b2" />
            <feMergeNode in="b1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter id="phoneGlowBlur" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="16" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Venetian Blinds illuminated stripes behind head */}
      {showBlinds && (
        <g opacity={0.85}>
          {Array.from({ length: 9 }).map((_, idx) => (
            <rect
              key={idx}
              x={0}
              y={165 + idx * 34}
              width={710}
              height={16}
              rx={2}
              fill={palette.blinds}
              opacity={(0.65 - idx * 0.03) * (mood === 'gold' ? 0.55 : 0.72)}
            />
          ))}
        </g>
      )}

      {/* Radial mood glow emanating from head & chest */}
      <circle cx={x} cy={y - 170} r={340 * scale} fill={`url(#mindAura-${mood})`} />
      <circle cx={x} cy={y + 80} r={320 * scale} fill={`url(#mindAura-${mood})`} />

      {/* Pulsing cognitive-dissonance rings in 'alert' mode */}
      {mood === 'alert' && (
        <g transform={`translate(${x}, ${y - 195})`}>
          {[0, 1, 2].map((ring) => {
            const p = ((frame * 0.025 + ring * 0.33) % 1);
            return (
              <circle
                key={ring}
                cx="0"
                cy="0"
                r={(75 + p * 210) * scale}
                fill="none"
                stroke="#ff4450"
                strokeWidth="2.5"
                opacity={(1 - p) * 0.42}
              />
            );
          })}
        </g>
      )}

      {/* Sculpted Geometric Headphone Silhouette */}
      <g transform={`translate(${x}, ${y + floatY}) scale(${scale})`}>
        {/* Shoulders & Torso */}
        <path
          d="M -255 460 L -250 140 C -244 26 -170 -35 -68 -55 L -52 -88 L 52 -88 L 68 -55 C 170 -35 244 26 250 140 L 255 460 Z"
          fill={`url(#bodyGrad-${mood})`}
          stroke={palette.main}
          strokeOpacity={0.32 * pulse}
          strokeWidth="2.5"
        />

        {/* Headphone headband */}
        <path
          d="M -112 -215 C -112 -330 112 -330 112 -215"
          fill="none"
          stroke="#131722"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M -112 -215 C -112 -330 112 -330 112 -215"
          fill="none"
          stroke={palette.main}
          strokeOpacity="0.45"
          strokeWidth="2.5"
        />
        {/* Left & right ear cups */}
        <rect
          x="-128"
          y="-242"
          width="32"
          height="78"
          rx="14"
          fill="#10131c"
          stroke={palette.main}
          strokeOpacity="0.4"
          strokeWidth="2"
        />
        <rect
          x="96"
          y="-242"
          width="32"
          height="78"
          rx="14"
          fill="#10131c"
          stroke={palette.main}
          strokeOpacity="0.4"
          strokeWidth="2"
        />

        {/* Head silhouette */}
        <path
          d="M -88 -220 C -88 -296 -48 -314 0 -314 C 48 -314 88 -296 88 -220 C 88 -150 62 -94 0 -92 C -62 -94 -88 -150 -88 -220 Z"
          fill={`url(#bodyGrad-${mood})`}
          stroke={palette.main}
          strokeOpacity={0.42 * pulse}
          strokeWidth="2.2"
        />

        {/* Iconic Glowing Rectangular Eyes */}
        <g filter={`url(#eyeGlow-${mood})`} opacity={pulse * blend}>
          <rect x="-54" y="-222" width="38" height="22" rx="4" fill={palette.main} />
          <rect x="16" y="-222" width="38" height="22" rx="4" fill={palette.main} />
          {/* Hot core inside eyes */}
          <rect x="-48" y="-218" width="26" height="14" rx="2.5" fill="#ffffff" opacity="0.62" />
          <rect x="22" y="-218" width="26" height="14" rx="2.5" fill="#ffffff" opacity="0.62" />
        </g>

        {/* Luminous Chest Phone Rectangle */}
        <g transform="translate(0, 96) rotate(5)">
          <rect
            x="-46"
            y="-82"
            width="92"
            height="164"
            rx="10"
            fill={palette.main}
            opacity={0.28 * pulse}
            filter="url(#phoneGlowBlur)"
          />
          <rect
            x="-42"
            y="-78"
            width="84"
            height="156"
            rx="9"
            fill="#07090e"
            stroke={palette.main}
            strokeOpacity={0.78 * pulse}
            strokeWidth="2.5"
          />
        </g>
      </g>
    </svg>
  );
};
