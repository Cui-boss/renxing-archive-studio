import React, { useEffect, useRef } from 'react';

/**
 * BESPOKE EPISODE 04 GPU 2D CANVAS ENGINE — Urban Brushed-Steel Architecture & Transit Atmosphere
 * 100% bespoke architectural visual grammar (ZERO reuse of Ep02 sand or Ep03 underwater water!):
 *  - Dark cinema obsidian gradient shifting smoothly between cold subway-steel blue, crimson tension & warm amber-gold
 *  - Subtle vertical brushed-metal architectural wall sheen & delicate overhead transit ceiling strips
 *  - Optional polished perspective station floor with mirror-like light spill & subtle yellow platform line
 *  - Feathered volumetric light cone pouring through opening elevator/metro doors
 *  - Restrained floating urban dust motes (never cluttered or noisy)
 */
export const MetroArchitectureCanvas: React.FC<{
  frame: number;
  warmth?: number; // 0 = cold subway steel blue, 1 = warm molten amber-gold
  crimsonTint?: number; // 0..1 tension tint
  floorY?: number | null; // perspective polished floor horizon (null for pure top-down / abstract)
  doorSpill?: { width: number; intensity: number; color?: 'cold' | 'gold' | 'crimson' } | null;
  showPlatformLine?: boolean;
  ceilingStrips?: boolean;
  moteCount?: number;
  brushedSheen?: number; // 0..1 vertical brushed steel texture intensity
}> = ({
  frame,
  warmth = 0,
  crimsonTint = 0,
  floorY = 760,
  doorSpill = null,
  showPlatformLine = false,
  ceilingStrips = true,
  moteCount = 46,
  brushedSheen = 0.5,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 1920;
    const H = 1080;
    ctx.clearRect(0, 0, W, H);

    const w = Math.max(0, Math.min(1, warmth));
    const cr = Math.max(0, Math.min(1, crimsonTint));

    // 1. Deep architectural gradient base
    const r0 = Math.round(9 + w * 26 + cr * 22);
    const g0 = Math.round(14 + w * 13 - cr * 4);
    const b0 = Math.round(24 - w * 16 - cr * 10);

    const bg = ctx.createRadialGradient(W * 0.5, H * 0.42, 60, W * 0.5, H * 0.48, 1250);
    bg.addColorStop(0, `rgb(${r0},${g0},${b0})`);
    bg.addColorStop(
      0.55,
      `rgb(${Math.round(5 + w * 8 + cr * 8)},${Math.round(7 + w * 4)},${Math.round(12 - w * 6)})`
    );
    bg.addColorStop(1, '#020305');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // 2. Subtle architectural brushed-steel vertical light bands
    if (brushedSheen > 0.02) {
      ctx.save();
      const bandCount = 26;
      for (let i = 0; i < bandCount; i++) {
        const x = (i / bandCount) * W;
        const bw = W / bandCount;
        const h1 = Math.sin(i * 19.3 + 4.1) * 43758.5453;
        const r = h1 - Math.floor(h1);
        const drift = Math.sin(frame * 0.012 + i * 0.7) * 0.25 + 0.75;
        const alpha = (0.012 + r * 0.022) * brushedSheen * drift;
        const lr = Math.round(150 + w * 95);
        const lg = Math.round(180 + w * 30);
        const lb = Math.round(220 - w * 120);
        ctx.fillStyle = `rgba(${lr},${lg},${lb},${alpha.toFixed(4)})`;
        ctx.fillRect(x, 0, bw * 0.48, floorY ?? H);
      }
      ctx.restore();
    }

    // 3. Minimalist recessed architectural ceiling light strips (depth cues)
    if (ceilingStrips && floorY !== null) {
      ctx.save();
      const lr = Math.round(165 + w * 90);
      const lg = Math.round(205 + w * 18);
      const lb = Math.round(248 - w * 128);
      const stripYPositions = [38, 92, 138];
      stripYPositions.forEach((sy, idx) => {
        const sw = 1320 - idx * 280;
        const op = (0.16 - idx * 0.04) * (0.7 + w * 0.3);
        const grad = ctx.createLinearGradient((W - sw) / 2, sy, (W + sw) / 2, sy);
        grad.addColorStop(0, 'rgba(0,0,0,0)');
        grad.addColorStop(0.25, `rgba(${lr},${lg},${lb},${op})`);
        grad.addColorStop(0.5, `rgba(255,250,238,${op * 1.35})`);
        grad.addColorStop(0.75, `rgba(${lr},${lg},${lb},${op})`);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.fillRect((W - sw) / 2, sy, sw, 3 - idx * 0.5);
      });
      ctx.restore();
    }

    // 4. Polished perspective architectural station floor
    if (floorY !== null) {
      const floorH = H - floorY;
      const fGrad = ctx.createLinearGradient(0, floorY, 0, H);
      fGrad.addColorStop(0, `rgb(${Math.round(8 + w * 12)},${Math.round(10 + w * 8)},${Math.round(15 - w * 8)})`);
      fGrad.addColorStop(0.25, '#07080c');
      fGrad.addColorStop(1, '#020204');
      ctx.fillStyle = fGrad;
      ctx.fillRect(0, floorY, W, floorH);

      // Subtle architectural floor tile perspective seams
      ctx.save();
      ctx.strokeStyle = `rgba(${Math.round(145 + w * 95)},${Math.round(175 + w * 30)},${Math.round(215 - w * 110)},0.08)`;
      ctx.lineWidth = 1.2;
      for (let i = -5; i <= 5; i++) {
        ctx.beginPath();
        ctx.moveTo(W * 0.5 + i * 160, floorY);
        ctx.lineTo(W * 0.5 + i * 440, H);
        ctx.stroke();
      }
      // Crisp horizon molding line
      const seamGrad = ctx.createLinearGradient(120, floorY, W - 120, floorY);
      seamGrad.addColorStop(0, 'rgba(0,0,0,0)');
      seamGrad.addColorStop(
        0.5,
        `rgba(${Math.round(160 + w * 95)},${Math.round(192 + w * 22)},${Math.round(230 - w * 120)},0.28)`
      );
      seamGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = seamGrad;
      ctx.fillRect(0, floorY - 1, W, 2);

      // Optional iconic subway yellow safety line across platform
      if (showPlatformLine) {
        const lineY = floorY + floorH * 0.36;
        const yGrad = ctx.createLinearGradient(180, lineY, W - 180, lineY);
        yGrad.addColorStop(0, 'rgba(242,190,64,0)');
        yGrad.addColorStop(0.18, `rgba(242,190,64,${0.35 + w * 0.35})`);
        yGrad.addColorStop(0.5, `rgba(255,216,102,${0.55 + w * 0.35})`);
        yGrad.addColorStop(0.82, `rgba(242,190,64,${0.35 + w * 0.35})`);
        yGrad.addColorStop(1, 'rgba(242,190,64,0)');
        ctx.fillStyle = yGrad;
        ctx.fillRect(180, lineY, W - 360, 6);
      }
      ctx.restore();
    }

    // 5. Volumetric Door Light Spill on Wall & Polished Floor (Additive, Feathered)
    if (doorSpill && doorSpill.intensity > 0.01 && doorSpill.width > 1) {
      const col =
        doorSpill.color === 'gold'
          ? [255, 206, 98]
          : doorSpill.color === 'crimson'
          ? [255, 86, 102]
          : [138, 198, 250];
      const inten = doorSpill.intensity;
      const halfW = doorSpill.width * 0.5;
      const fy = floorY ?? 760;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.filter = 'blur(26px)';

      // Floor trapezoidal light carpet streaming outward toward viewer
      const carpetGrad = ctx.createLinearGradient(W * 0.5, fy, W * 0.5, H + 40);
      carpetGrad.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},${(0.42 * inten).toFixed(3)})`);
      carpetGrad.addColorStop(0.55, `rgba(${col[0]},${col[1]},${col[2]},${(0.18 * inten).toFixed(3)})`);
      carpetGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = carpetGrad;
      ctx.beginPath();
      ctx.moveTo(W * 0.5 - halfW, fy);
      ctx.lineTo(W * 0.5 + halfW, fy);
      ctx.lineTo(W * 0.5 + halfW * 2.25 + 140, H + 30);
      ctx.lineTo(W * 0.5 - halfW * 2.25 - 140, H + 30);
      ctx.closePath();
      ctx.fill();

      // Atmospheric volumetric halo radiating around doorway
      const halo = ctx.createRadialGradient(W * 0.5, fy - 240, 20, W * 0.5, fy - 220, halfW + 380);
      halo.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},${(0.32 * inten).toFixed(3)})`);
      halo.addColorStop(0.55, `rgba(${col[0]},${col[1]},${col[2]},${(0.10 * inten).toFixed(3)})`);
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }

    // 6. Restrained Atmospheric Urban Dust Motes (subtle cinema air depth)
    if (moteCount > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const mr = Math.round(170 + w * 85);
      const mg = Math.round(210 + w * 18);
      const mb = Math.round(252 - w * 124);
      for (let i = 0; i < moteCount; i++) {
        const h1 = Math.sin(i * 127.1 + 19.3) * 43758.5453;
        const h2 = Math.sin(i * 269.5 + 73.1) * 43758.5453;
        const h3 = Math.sin(i * 419.2 + 11.7) * 43758.5453;
        const r1 = h1 - Math.floor(h1);
        const r2 = h2 - Math.floor(h2);
        const r3 = h3 - Math.floor(h3);

        const x = ((r1 + Math.sin(frame * 0.012 + i * 1.4) * 0.014 + 1) % 1) * W;
        const y = ((r2 - frame * (0.00035 + r3 * 0.0005) + 10) % 1) * H;
        const twinkle = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(frame * 0.06 + i * 2.1), 2);
        const rad = 1.0 + r3 * 1.9;
        ctx.fillStyle = `rgba(${mr},${mg},${mb},${(twinkle * (0.16 + w * 0.24)).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }, [frame, warmth, crimsonTint, floorY, doorSpill, showPlatformLine, ceilingStrips, moteCount, brushedSheen]);

  return (
    <canvas
      ref={canvasRef}
      width={1920}
      height={1080}
      style={{ position: 'absolute', inset: 0, width: 1920, height: 1080, pointerEvents: 'none' }}
    />
  );
};
