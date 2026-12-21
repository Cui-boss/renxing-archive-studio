import React, { useEffect, useRef } from 'react';

/**
 * Bespoke Obsidian Horology & Architect Drafting Atelier Canvas for Episode 05 《宜家效应》
 * 100% original visual world (zero reuse of Ep02 sand/cosmos, Ep03 ocean, or Ep04 subway architecture!):
 *  - Deep obsidian slate-to-amber atelier atmosphere
 *  - Delicate precision drafting-grid & millimeter registration hairlines
 *  - Soft feathered overhead drafting-lamp volumetric cone (zero hard trapezoid edges)
 *  - Optional horizontal dark-slate workbench surface with warm specular reflection
 *  - Restrained, slow-drifting depth-of-field brass dust motes for A24 breathing space
 */
export const AtelierCanvas: React.FC<{
  frame: number;
  warmth?: number; // 0 = cold slate blue, 1 = warm brass amber
  gridOpacity?: number; // 0..1 architectural drafting hairlines
  lampIntensity?: number; // 0..1 soft overhead drafting lamp cone
  lampX?: number; // default 960
  tableY?: number | null; // optional workbench horizon line (e.g. 760)
  moteCount?: number;
  blueprintWash?: number; // 0..1 subtle cyan-to-gold drafting glow
}> = ({
  frame,
  warmth = 0.5,
  gridOpacity = 0.24,
  lampIntensity = 0.65,
  lampX = 960,
  tableY = null,
  moteCount = 42,
  blueprintWash = 0,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 1920;
    const H = 1080;
    const w = Math.max(0, Math.min(1, warmth));
    ctx.clearRect(0, 0, W, H);

    // 1. Deep Obsidian Atelier Radial Gradient
    const rC = Math.round(9 + w * 26);
    const gC = Math.round(14 + w * 12);
    const bC = Math.round(25 - w * 18);
    const bg = ctx.createRadialGradient(lampX, H * 0.42, 40, W * 0.5, H * 0.5, 1240);
    bg.addColorStop(0, `rgb(${rC}, ${gC}, ${bC})`);
    bg.addColorStop(0.55, `rgb(${Math.round(5 + w * 8)}, ${Math.round(7 + w * 4)}, ${Math.round(13 - w * 8)})`);
    bg.addColorStop(1, '#030406');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // 2. Subtle Precision Drafting Grid & Architectural Crosshairs
    if (gridOpacity > 0.01) {
      const gr = Math.round(115 + w * 128);
      const gg = Math.round(158 + w * 38);
      const gb = Math.round(212 - w * 128);
      const step = 96;

      ctx.save();
      // Radial mask fade via per-line alpha attenuation around center
      ctx.lineWidth = 1;
      for (let x = step; x < W; x += step) {
        const dist = Math.abs(x - W * 0.5) / (W * 0.55);
        const a = Math.max(0, (1 - dist * dist) * gridOpacity * 0.22);
        if (a < 0.005) continue;
        ctx.strokeStyle = `rgba(${gr},${gg},${gb},${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, tableY ?? H);
        ctx.stroke();
      }
      for (let y = step; y < (tableY ?? H); y += step) {
        const dist = Math.abs(y - H * 0.48) / (H * 0.58);
        const a = Math.max(0, (1 - dist * dist) * gridOpacity * 0.22);
        if (a < 0.005) continue;
        ctx.strokeStyle = `rgba(${gr},${gg},${gb},${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // Delicate millimeter registration plus marks at major intersections
      ctx.strokeStyle = `rgba(${gr},${gg},${gb},${(gridOpacity * 0.34).toFixed(3)})`;
      for (let x = step * 2; x < W; x += step * 2) {
        for (let y = step * 2; y < (tableY ?? H); y += step * 2) {
          const dx = (x - W * 0.5) / 900;
          const dy = (y - H * 0.48) / 520;
          if (dx * dx + dy * dy > 0.95) continue;
          ctx.beginPath();
          ctx.moveTo(x - 6, y);
          ctx.lineTo(x + 6, y);
          ctx.moveTo(x, y - 6);
          ctx.lineTo(x, y + 6);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    // 3. Optional Subtle Blueprint Ambient Wash
    if (blueprintWash > 0.01) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const bp = ctx.createRadialGradient(W * 0.5, H * 0.5, 40, W * 0.5, H * 0.5, 760);
      bp.addColorStop(0, `rgba(${Math.round(78 + w * 170)}, ${Math.round(145 + w * 50)}, ${Math.round(218 - w * 145)}, ${(0.18 * blueprintWash).toFixed(3)})`);
      bp.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = bp;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }

    // 4. Feathered Overhead Drafting-Lamp Volumetric Glow (pure smooth radial gradients!)
    if (lampIntensity > 0.01) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const lr = Math.round(126 + w * 126);
      const lg = Math.round(176 + w * 30);
      const lb = Math.round(234 - w * 148);

      // Soft upper lamp halo
      const topHalo = ctx.createRadialGradient(lampX, -80, 20, lampX, 240, 740);
      topHalo.addColorStop(0, `rgba(${lr},${lg},${lb},${(0.24 * lampIntensity).toFixed(3)})`);
      topHalo.addColorStop(0.55, `rgba(${lr},${lg},${lb},${(0.08 * lampIntensity).toFixed(3)})`);
      topHalo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = topHalo;
      ctx.fillRect(0, 0, W, H);

      // Center stage warm focus pool
      const stagePool = ctx.createRadialGradient(lampX, tableY ? tableY - 40 : H * 0.48, 30, lampX, tableY ? tableY - 40 : H * 0.48, 660);
      stagePool.addColorStop(0, `rgba(${lr},${lg},${lb},${(0.14 * lampIntensity).toFixed(3)})`);
      stagePool.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = stagePool;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }

    // 5. Optional Dark-Slate Architect Workbench Surface
    if (tableY !== null) {
      const tableGrad = ctx.createLinearGradient(0, tableY, 0, H);
      tableGrad.addColorStop(0, `rgb(${Math.round(16 + w * 16)}, ${Math.round(20 + w * 10)}, ${Math.round(28 - w * 14)})`);
      tableGrad.addColorStop(0.18, `rgb(${Math.round(10 + w * 8)}, ${Math.round(12 + w * 4)}, ${Math.round(17 - w * 8)})`);
      tableGrad.addColorStop(1, '#040507');
      ctx.fillStyle = tableGrad;
      ctx.fillRect(0, tableY, W, H - tableY);

      // Crisp specular beveled edge along table horizon
      const edgeGrad = ctx.createLinearGradient(0, tableY, W, tableY);
      const er = Math.round(135 + w * 116);
      const eg = Math.round(174 + w * 32);
      const eb = Math.round(220 - w * 136);
      edgeGrad.addColorStop(0, 'rgba(0,0,0,0)');
      edgeGrad.addColorStop(0.22, `rgba(${er},${eg},${eb},0.22)`);
      edgeGrad.addColorStop(0.5, `rgba(${er},${eg},${eb},0.55)`);
      edgeGrad.addColorStop(0.78, `rgba(${er},${eg},${eb},0.22)`);
      edgeGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.strokeStyle = edgeGrad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, tableY + 1);
      ctx.lineTo(W, tableY + 1);
      ctx.stroke();

      // Subtle elliptical reflection directly under overhead lamp
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.translate(lampX, tableY + 75);
      ctx.scale(1, 0.24);
      const refG = ctx.createRadialGradient(0, 0, 12, 0, 0, 580);
      refG.addColorStop(0, `rgba(${er},${eg},${eb},${(0.16 * lampIntensity).toFixed(3)})`);
      refG.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = refG;
      ctx.beginPath();
      ctx.arc(0, 0, 580, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 6. Restrained Slow-Drifting Atelier Brass Dust Motes
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < moteCount; i++) {
      const h1 = Math.sin(i * 127.1 + 31.7) * 43758.5453;
      const h2 = Math.sin(i * 269.5 + 73.3) * 43758.5453;
      const h3 = Math.sin(i * 419.3 + 19.1) * 43758.5453;
      const r1 = h1 - Math.floor(h1);
      const r2 = h2 - Math.floor(h2);
      const r3 = h3 - Math.floor(h3);

      const spd = 0.22 + r3 * 0.45;
      const y = (((r2 - (frame * spd) / 1100) % 1) + 1) % 1 * H;
      const x = (((r1 + Math.sin(frame * 0.012 + i * 1.4) * 0.012) % 1) + 1) % 1 * W;
      const tw = 0.28 + 0.72 * Math.pow(0.5 + 0.5 * Math.sin(frame * 0.06 + i * 2.1), 2);
      const rad = 1.1 + r3 * 2.1;
      const mr = Math.round(166 + w * 89);
      const mg = Math.round(202 + w * 20);
      const mb = Math.round(248 - w * 138);
      const alpha = tw * (0.18 + r3 * 0.34);

      ctx.fillStyle = `rgba(${mr},${mg},${mb},${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, rad, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }, [frame, warmth, gridOpacity, lampIntensity, lampX, tableY, moteCount, blueprintWash]);

  return (
    <canvas
      ref={canvasRef}
      width={1920}
      height={1080}
      style={{ position: 'absolute', inset: 0, width: 1920, height: 1080, pointerEvents: 'none' }}
    />
  );
};
