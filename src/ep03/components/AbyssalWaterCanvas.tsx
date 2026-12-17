import React, { useEffect, useRef } from 'react';

/**
 * Episode 03 Bespoke GPU 2D Canvas Engine — Abyssal Deep-Sea & Golden Dawn Waterline
 * Designed specifically for 《沉没成本效应 (Sunk Cost Fallacy)》:
 *  - Smooth atmospheric palette morph: abyssal midnight-teal (warmth=0) <-> molten amber dawn (warmth=1) + optional crimson tension
 *  - Softly feathered underwater volumetric god-rays / caustics shafts (zero harsh polygon edges)
 *  - Optional shimmering reflective waterline horizon (`surfaceY`) with specular vertical shimmer
 *  - Optional concentric water-break golden ripples (`rippleCenter`)
 *  - Buoyant depth-of-field rising glass bubbles & gentle floating motes
 * 100% deterministic from `frame` (zero flicker, blazingly fast in headless Chrome).
 */
export const AbyssalWaterCanvas: React.FC<{
  frame: number;
  warmth?: number; // 0 = deep abyssal ocean blue, 1 = golden dawn sea
  crimsonTint?: number; // 0..1 subtle rusted crimson tension haze
  surfaceY?: number | null; // if set, draws glowing waterline horizon & reflections
  underwaterRays?: number; // 0..1.4 intensity of overhead caustic shafts
  bubbleCount?: number;
  bubbleSpeed?: number;
  bubbleOpacity?: number;
  dawnSun?: { x: number; y: number; radius: number; intensity: number } | null;
  waterRipple?: { x: number; y: number; age: number; intensity: number } | null;
  seabedY?: number | null; // optional dark underwater floor horizon
}> = ({
  frame,
  warmth = 0,
  crimsonTint = 0,
  surfaceY = null,
  underwaterRays = 0.85,
  bubbleCount = 85,
  bubbleSpeed = 1,
  bubbleOpacity = 0.65,
  dawnSun = null,
  waterRipple = null,
  seabedY = null,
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

    // 1. Deep Atmospheric Backdrop (Abyssal Teal-Blue -> Crimson Tension -> Warm Golden Obsidian)
    const topR = Math.round(6 + w * 34 + cr * 26);
    const topG = Math.round(20 + w * 14 - cr * 10);
    const topB = Math.round(38 - w * 28 - cr * 20);

    const midR = Math.round(4 + w * 16 + cr * 14);
    const midG = Math.round(12 + w * 6 - cr * 6);
    const midB = Math.round(24 - w * 18 - cr * 12);

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, `rgb(${topR},${topG},${topB})`);
    bg.addColorStop(0.52, `rgb(${midR},${midG},${midB})`);
    bg.addColorStop(1, '#020408');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle radial ambient pool behind focal zone
    const amb = ctx.createRadialGradient(
      W * 0.5,
      surfaceY !== null ? surfaceY : H * 0.32,
      30,
      W * 0.5,
      surfaceY !== null ? surfaceY : H * 0.42,
      1100
    );
    const ambR = Math.round(42 + w * 185 + cr * 120);
    const ambG = Math.round(98 + w * 62 - cr * 56);
    const ambB = Math.round(156 - w * 118 - cr * 92);
    amb.addColorStop(0, `rgba(${ambR},${ambG},${ambB},${0.16 + w * 0.1 + cr * 0.08})`);
    amb.addColorStop(0.6, `rgba(${ambR},${ambG},${ambB},0.03)`);
    amb.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = amb;
    ctx.fillRect(0, 0, W, H);

    // 2. Feathered Underwater Volumetric Caustics / God-Rays
    if (underwaterRays > 0.01) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.filter = 'blur(26px)';
      const rayOriginY = surfaceY !== null && surfaceY < 260 ? surfaceY - 12 : -40;
      const rays = [
        { tx: 360, bx: 180, tw: 90, bw: 260, phase: 0.4, str: 0.65 },
        { tx: 710, bx: 610, tw: 120, bw: 320, phase: 1.7, str: 0.92 },
        { tx: 960, bx: 960, tw: 155, bw: 410, phase: 2.9, str: 1.15 },
        { tx: 1230, bx: 1340, tw: 115, bw: 300, phase: 4.1, str: 0.85 },
        { tx: 1560, bx: 1730, tw: 90, bw: 240, phase: 5.2, str: 0.6 },
      ];
      const rayR = Math.round(96 + w * 158 + cr * 90);
      const rayG = Math.round(168 + w * 38 - cr * 90);
      const rayB = Math.round(230 - w * 155 - cr * 130);

      for (const r of rays) {
        const sway = Math.sin(frame * 0.018 + r.phase) * 42;
        const breathe = 0.72 + 0.28 * Math.sin(frame * 0.025 + r.phase * 1.4);
        const alpha = 0.15 * underwaterRays * r.str * breathe;
        const g = ctx.createLinearGradient(r.tx + sway * 0.3, rayOriginY, r.bx + sway, H * 0.92);
        g.addColorStop(0, `rgba(${rayR},${rayG},${rayB},${alpha * 1.35})`);
        g.addColorStop(0.55, `rgba(${rayR},${rayG},${rayB},${alpha * 0.48})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(r.tx - r.tw * 0.5 + sway * 0.3, rayOriginY);
        ctx.lineTo(r.tx + r.tw * 0.5 + sway * 0.3, rayOriginY);
        ctx.lineTo(r.bx + r.bw * 0.5 + sway, H);
        ctx.lineTo(r.bx - r.bw * 0.5 + sway, H);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // 3. Optional Golden Dawn Sun Above Waterline
    if (dawnSun && dawnSun.intensity > 0.01) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const { x, y, radius, intensity } = dawnSun;

      // Wide warm horizon halo
      const halo = ctx.createRadialGradient(x, y, radius * 0.2, x, y, radius * 4.8);
      halo.addColorStop(0, `rgba(255,244,210,${0.48 * intensity})`);
      halo.addColorStop(0.28, `rgba(246,184,76,${0.26 * intensity})`);
      halo.addColorStop(0.65, `rgba(186,102,22,${0.09 * intensity})`);
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(x, y, radius * 4.8, 0, Math.PI * 2);
      ctx.fill();

      // Sun disc clipped cleanly above waterline if surfaceY is set
      if (surfaceY !== null) {
        ctx.beginPath();
        ctx.rect(0, 0, W, surfaceY);
        ctx.clip();
      }
      const disc = ctx.createRadialGradient(x, y, 4, x, y, radius);
      disc.addColorStop(0, `rgba(255,253,242,${0.95 * intensity})`);
      disc.addColorStop(0.65, `rgba(255,222,138,${0.82 * intensity})`);
      disc.addColorStop(1, `rgba(245,168,52,0)`);
      ctx.fillStyle = disc;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 4. Optional Shimmering Waterline Surface & Reflections
    if (surfaceY !== null) {
      // Deeper ocean tint below waterline
      const waterGrad = ctx.createLinearGradient(0, surfaceY, 0, H);
      waterGrad.addColorStop(0, `rgba(${Math.round(8 + w * 26)},${Math.round(18 + w * 12)},${Math.round(32 - w * 20)},0.78)`);
      waterGrad.addColorStop(0.35, `rgba(${Math.round(4 + w * 10)},${Math.round(10 + w * 4)},${Math.round(20 - w * 14)},0.90)`);
      waterGrad.addColorStop(1, 'rgba(2,4,8,0.98)');
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, surfaceY, W, H - surfaceY);

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // Undulating horizon specular highlight
      const lineR = Math.round(145 + w * 110);
      const lineG = Math.round(204 + w * 26);
      const lineB = Math.round(248 - w * 112);

      // Soft horizon glow ribbon
      const hGlow = ctx.createLinearGradient(0, surfaceY - 26, 0, surfaceY + 34);
      hGlow.addColorStop(0, 'rgba(0,0,0,0)');
      hGlow.addColorStop(0.48, `rgba(${lineR},${lineG},${lineB},${0.26 + w * 0.22})`);
      hGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = hGlow;
      ctx.fillRect(0, surfaceY - 26, W, 60);

      // Crisp gentle undulating waterline wave
      ctx.strokeStyle = `rgba(${lineR},${lineG},${lineB},${0.65 + w * 0.25})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 18) {
        const wave =
          Math.sin(x * 0.0085 + frame * 0.045) * 4.5 +
          Math.cos(x * 0.021 - frame * 0.032) * 2.1;
        if (x === 0) ctx.moveTo(x, surfaceY + wave);
        else ctx.lineTo(x, surfaceY + wave);
      }
      ctx.stroke();

      // Shimmering horizontal reflection streaks descending from waterline
      const shimmerCenterX = dawnSun ? dawnSun.x : W * 0.5;
      const streakCount = 46;
      for (let i = 0; i < streakCount; i++) {
        const p = i / streakCount;
        const y = surfaceY + 10 + Math.pow(p, 1.45) * (H - surfaceY - 20);
        const h1 = Math.sin(i * 97.3 + 11.7) * 43758.5453;
        const r1 = h1 - Math.floor(h1);
        const halfSpread = (110 + p * 420) * (dawnSun ? 1.15 : 0.85);
        const sx =
          shimmerCenterX +
          (r1 - 0.5) * halfSpread * 1.4 +
          Math.sin(frame * 0.05 + i * 1.7) * (12 + p * 18);
        const sw = 48 + (1 - p) * 140 + Math.sin(frame * 0.08 + i) * 18;
        const alpha = (0.34 + w * 0.22) * (1 - p * 0.82) * (0.55 + 0.45 * Math.sin(frame * 0.09 + i * 2.1));
        ctx.fillStyle = `rgba(${lineR},${lineG},${lineB},${alpha.toFixed(3)})`;
        ctx.fillRect(sx - sw * 0.5, y, sw, 1.5 + p * 1.8);
      }
      ctx.restore();
    }

    // 5. Optional Concentric Water-Break Ripples
    if (waterRipple && waterRipple.age >= 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const { x, y, age, intensity } = waterRipple;
      for (let r = 0; r < 5; r++) {
        const localAge = age - r * 9;
        if (localAge <= 0 || localAge > 125) continue;
        const prog = localAge / 125;
        const rx = 50 + Math.pow(prog, 0.72) * 860;
        const ry = rx * 0.22;
        const alpha = Math.sin(Math.min(1, prog * 4) * Math.PI * 0.5) * Math.pow(1 - prog, 1.5) * 0.65 * intensity;
        ctx.strokeStyle = `rgba(255,218,128,${alpha.toFixed(3)})`;
        ctx.lineWidth = Math.max(1.2, 4.2 * (1 - prog));
        ctx.beginPath();
        ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 6. Optional Dark Seabed Contour (for Split Cross-Section Finale)
    if (seabedY !== null) {
      const floorGrad = ctx.createLinearGradient(0, seabedY - 40, 0, H);
      floorGrad.addColorStop(0, 'rgba(3,6,12,0)');
      floorGrad.addColorStop(0.35, 'rgba(2,4,8,0.85)');
      floorGrad.addColorStop(1, '#010204');
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, seabedY - 40, W, H - seabedY + 40);
    }

    // 7. Buoyant Depth-of-Field Rising Bubbles & Gentle Underwater Motes
    if (bubbleCount > 0 && bubbleOpacity > 0.01) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const minY = surfaceY !== null && surfaceY < H * 0.85 ? surfaceY + 8 : 0;
      const spanY = Math.max(120, H - minY);

      const bubR = Math.round(158 + w * 97);
      const bubG = Math.round(212 + w * 16);
      const bubB = Math.round(252 - w * 112);

      for (let i = 0; i < bubbleCount; i++) {
        const h1 = Math.sin(i * 127.1 + 311.7) * 43758.5453;
        const h2 = Math.sin(i * 269.5 + 183.3) * 43758.5453;
        const h3 = Math.sin(i * 419.2 + 97.1) * 43758.5453;
        const r1 = h1 - Math.floor(h1);
        const r2 = h2 - Math.floor(h2);
        const r3 = h3 - Math.floor(h3);

        const vy = (0.35 + r3 * 1.15) * bubbleSpeed;
        const yNorm = (((r2 - (frame * vy) / 480) % 1) + 1) % 1;
        const y = minY + yNorm * spanY;
        const wobble = Math.sin(frame * (0.035 + r1 * 0.025) + i * 2.1) * (10 + r3 * 18);
        const x = r1 * W + wobble;

        const isLargeBubble = r3 > 0.62;
        const rad = isLargeBubble ? 3.2 + (r3 - 0.62) * 14 : 1.1 + r3 * 2.4;
        const edgeFade = Math.min(1, yNorm * 8) * Math.min(1, (1 - yNorm) * 6);
        const alpha = bubbleOpacity * edgeFade * (0.28 + 0.52 * r3);

        if (isLargeBubble) {
          // Glassy hollow bubble with specular crescent highlight
          ctx.strokeStyle = `rgba(${bubR},${bubG},${bubB},${(alpha * 0.82).toFixed(3)})`;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.arc(x, y, rad, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = `rgba(255,252,240,${(alpha * 0.72).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x - rad * 0.32, y - rad * 0.32, Math.max(0.9, rad * 0.24), 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Soft luminous marine snow / micro bubble
          ctx.fillStyle = `rgba(${bubR},${bubG},${bubB},${(alpha * 0.75).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }
  }, [
    frame,
    warmth,
    crimsonTint,
    surfaceY,
    underwaterRays,
    bubbleCount,
    bubbleSpeed,
    bubbleOpacity,
    dawnSun,
    waterRipple,
    seabedY,
  ]);

  return (
    <canvas
      ref={canvasRef}
      width={1920}
      height={1080}
      style={{ position: 'absolute', inset: 0, width: 1920, height: 1080, pointerEvents: 'none' }}
    />
  );
};
