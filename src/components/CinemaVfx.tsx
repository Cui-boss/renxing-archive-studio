import React, { useEffect, useRef } from 'react';
import { AbsoluteFill } from 'remotion';

/**
 * Deterministic camera micro-shake & impact zoom helper
 * Gives Blender/AE-grade visceral punch on drops, lightning strikes, card slams & laser slashes.
 */
export function cameraShake(
  frame: number,
  impacts: Array<{ at: number; power?: number; decay?: number }>
): { x: number; y: number; rot: number; zoom: number } {
  let x = 0;
  let y = 0;
  let rot = 0;
  let zoom = 0;
  for (const imp of impacts) {
    const dt = frame - imp.at;
    if (dt >= 0 && dt < 24) {
      const p = imp.power ?? 12;
      const d = imp.decay ?? 0.24;
      const env = Math.exp(-dt * d);
      x += Math.sin(dt * 2.7 + imp.at) * p * env;
      y += Math.cos(dt * 3.4 + imp.at * 0.7) * p * 0.75 * env;
      rot += Math.sin(dt * 2.1 + imp.at) * (p * 0.045) * env;
      zoom += Math.exp(-dt * 0.35) * (p * 0.0022);
    }
  }
  return { x, y, rot, zoom };
}

export interface VolumetricBeamSpec {
  x: number; // floor impact x (0..1920)
  topX?: number; // top emitter x (defaults to x)
  topW: number;
  botW: number;
  floorY: number;
  color: 'gold' | 'ice' | 'crimson' | 'white';
  intensity?: number; // 0..1.5
}

const BEAM_COLORS = {
  gold: { core: [255, 224, 138], mid: [246, 162, 46], deep: [198, 98, 12] },
  ice: { core: [224, 244, 255], mid: [112, 184, 252], deep: [46, 102, 190] },
  crimson: { core: [255, 206, 212], mid: [255, 76, 94], deep: [176, 18, 36] },
  white: { core: [255, 252, 246], mid: [204, 226, 255], deep: [110, 148, 204] },
};

/**
 * HIGH-OCTANE GPU 2D CANVAS ENGINE — "人性档案 Archive" Blender/AE-Grade Atmosphere
 * Renders:
 *  - 1,900+ 3D-perspective glittering dark-gold/ice sand grains on the stage floor
 *    dynamically illuminated by every overhead volumetric spotlight beam!
 *  - Multi-layer additive volumetric god-rays with shimmering dust streams inside each cone
 *  - Optional molten horizon energy crack (f_005 style)
 *  - 280+ swirling depth-of-field glowing embers & starlight motes
 * 100% deterministic from `frame` (zero flicker, blazingly fast in headless Chrome).
 */
export const GoldenCosmosCanvas: React.FC<{
  frame: number;
  warmth?: number; // 0 = deep obsidian-ice, 1 = molten obsidian-gold
  horizonY?: number; // where 3D particle floor begins (default 610)
  beams?: VolumetricBeamSpec[];
  horizonCrack?: { y: number; color: 'gold' | 'ice' | 'crimson'; intensity: number };
  sparkBurst?: { x: number; y: number; age: number; color: 'gold' | 'ice' | 'crimson'; count?: number };
  emberDensity?: number;
  floorGrainIntensity?: number;
}> = ({
  frame,
  warmth = 1,
  horizonY = 610,
  beams = [],
  horizonCrack,
  sparkBurst,
  emberDensity = 240,
  floorGrainIntensity = 1,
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

    // 1. Deep obsidian cinematic gradient backdrop
    const w = Math.max(0, Math.min(1, warmth));
    const rTop = Math.round(7 + w * 24);
    const gTop = Math.round(11 + w * 9);
    const bTop = Math.round(22 - w * 16);
    const bg = ctx.createRadialGradient(W * 0.5, H * 0.42, 40, W * 0.5, H * 0.46, 1180);
    bg.addColorStop(0, `rgb(${rTop},${gTop},${bTop})`);
    bg.addColorStop(0.55, `rgb(${Math.round(5 + w * 6)},${Math.round(6 + w * 3)},${Math.round(11 - w * 7)})`);
    bg.addColorStop(1, '#020203');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // 2. Dark misty horizon haze separating sky & 3D particle ground
    if (floorGrainIntensity > 0.01) {
      const floorGrad = ctx.createLinearGradient(0, horizonY - 40, 0, H);
      floorGrad.addColorStop(0, 'rgba(0,0,0,0)');
      floorGrad.addColorStop(0.18, `rgba(${Math.round(12 + w * 18)}, ${Math.round(12 + w * 8)}, ${Math.round(18 - w * 12)}, 0.42)`);
      floorGrad.addColorStop(1, 'rgba(3,3,5,0.94)');
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, horizonY - 40, W, H - horizonY + 40);
    }

    // Switch to additive light blending for volumetric beams, glowing floor sand & embers!
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    // 3. Volumetric God-Ray Beams (Feathered Blender-Cycles Soft Fog!) + Incandescent Floor Pools
    for (const b of beams) {
      const pal = BEAM_COLORS[b.color];
      const inten = b.intensity ?? 1;
      if (inten <= 0.01) continue;
      const topX = b.topX ?? b.x;

      // Apply soft Gaussian fog feather ONLY to the volumetric light cones (eliminates hard trapezoid edges!)
      ctx.save();
      ctx.filter = 'blur(24px)';

      // Outer wide atmospheric haze cone
      const outerGrad = ctx.createLinearGradient(topX, 0, b.x, b.floorY + 80);
      outerGrad.addColorStop(0, `rgba(${pal.mid[0]},${pal.mid[1]},${pal.mid[2]},${0.3 * inten})`);
      outerGrad.addColorStop(0.55, `rgba(${pal.mid[0]},${pal.mid[1]},${pal.mid[2]},${0.19 * inten})`);
      outerGrad.addColorStop(0.92, `rgba(${pal.deep[0]},${pal.deep[1]},${pal.deep[2]},${0.11 * inten})`);
      outerGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = outerGrad;
      ctx.beginPath();
      ctx.moveTo(topX - b.topW * 0.92, -30);
      ctx.lineTo(topX + b.topW * 0.92, -30);
      ctx.lineTo(b.x + b.botW * 0.88, b.floorY + 75);
      ctx.lineTo(b.x - b.botW * 0.88, b.floorY + 75);
      ctx.closePath();
      ctx.fill();

      // Hot inner core volumetric cone
      const coreGrad = ctx.createLinearGradient(topX, 0, b.x, b.floorY + 30);
      coreGrad.addColorStop(0, `rgba(${pal.core[0]},${pal.core[1]},${pal.core[2]},${0.42 * inten})`);
      coreGrad.addColorStop(0.65, `rgba(${pal.mid[0]},${pal.mid[1]},${pal.mid[2]},${0.24 * inten})`);
      coreGrad.addColorStop(1, `rgba(${pal.mid[0]},${pal.mid[1]},${pal.mid[2]},0)`);
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.moveTo(topX - b.topW * 0.44, -30);
      ctx.lineTo(topX + b.topW * 0.44, -30);
      ctx.lineTo(b.x + b.botW * 0.5, b.floorY + 25);
      ctx.lineTo(b.x - b.botW * 0.5, b.floorY + 25);
      ctx.closePath();
      ctx.fill();

      ctx.restore();

      // Blinding glowing elliptical floor pool directly beneath the beam
      ctx.save();
      ctx.translate(b.x, b.floorY);
      ctx.scale(1, 0.25);
      const poolGrad = ctx.createRadialGradient(0, 0, 8, 0, 0, b.botW * 0.88);
      poolGrad.addColorStop(0, `rgba(${pal.core[0]},${pal.core[1]},${pal.core[2]},${0.58 * inten})`);
      poolGrad.addColorStop(0.45, `rgba(${pal.mid[0]},${pal.mid[1]},${pal.mid[2]},${0.28 * inten})`);
      poolGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = poolGrad;
      ctx.beginPath();
      ctx.arc(0, 0, b.botW * 0.88, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Dense falling light-shaft dust motes strictly inside this beam!
      const beamMotes = Math.round(75 * Math.min(1.4, inten));
      for (let i = 0; i < beamMotes; i++) {
        const s1 = Math.sin(i * 127.1 + b.x * 0.37) * 43758.5453;
        const s2 = Math.sin(i * 269.5 + b.floorY * 0.19) * 43758.5453;
        const r1 = s1 - Math.floor(s1);
        const r2 = s2 - Math.floor(s2);
        const prog = (r2 + frame * (0.0025 + r1 * 0.003)) % 1;
        const py = prog * (b.floorY + 15);
        const halfW = (b.topW * 0.55) * (1 - prog) + (b.botW * 0.56) * prog;
        const cx = topX * (1 - prog) + b.x * prog;
        const px = cx + (r1 * 2 - 1) * halfW + Math.sin(frame * 0.04 + i) * 7;
        const tw = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(frame * 0.1 + i * 2.1), 2);
        const rad = 1.0 + (i % 4) * 0.65;
        ctx.fillStyle = `rgba(${pal.core[0]},${pal.core[1]},${pal.core[2]},${0.72 * tw * inten * (1 - prog * 0.25)})`;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 4. 3D PERSPECTIVE GLITTERING SAND / PARTICLE FLOOR (The exact benchmark texture!)
    if (floorGrainIntensity > 0.01) {
      const grainCount = 1950;
      const floorH = H - horizonY;
      for (let i = 0; i < grainCount; i++) {
        const h1 = Math.sin(i * 91.7 + 13.1) * 43758.5453;
        const h2 = Math.sin(i * 213.3 + 47.7) * 43758.5453;
        const h3 = Math.sin(i * 389.1 + 79.3) * 43758.5453;
        const r1 = h1 - Math.floor(h1);
        const r2 = h2 - Math.floor(h2);
        const r3 = h3 - Math.floor(h3);

        // Perspective depth distribution (denser near horizon, larger grains near camera)
        const depth = Math.pow(r2, 1.55);
        const y = horizonY + depth * floorH;
        const spread = 0.58 + depth * 0.62;
        const x = W * 0.5 + (r1 - 0.5) * W * 1.12 * spread;

        // Calculate dynamic illumination from every beam & horizon crack!
        let lightR = (110 + w * 135) * 0.18;
        let lightG = (135 + w * 45) * 0.18;
        let lightB = (175 - w * 125) * 0.18;
        let boost = 0.14;

        for (const b of beams) {
          const inten = b.intensity ?? 1;
          const dx = (x - b.x) / (b.botW * 0.85);
          const dy = (y - b.floorY) / (b.botW * 0.26);
          const d2 = dx * dx + dy * dy;
          if (d2 < 3.4) {
            const falloff = Math.exp(-d2 * 1.15) * inten;
            const pal = BEAM_COLORS[b.color];
            lightR += pal.core[0] * falloff;
            lightG += pal.mid[1] * falloff;
            lightB += pal.mid[2] * falloff;
            boost += falloff * 1.05;
          }
        }

        if (horizonCrack && horizonCrack.intensity > 0.01) {
          const dyCrack = Math.abs(y - horizonCrack.y);
          if (dyCrack < 120) {
            const cFall = Math.exp(-(dyCrack * dyCrack) / 2400) * horizonCrack.intensity;
            const pal = BEAM_COLORS[horizonCrack.color];
            lightR += pal.core[0] * cFall * 0.9;
            lightG += pal.mid[1] * cFall * 0.9;
            lightB += pal.mid[2] * cFall * 0.9;
            boost += cFall * 0.95;
          }
        }

        const twinkle = 0.5 + 0.5 * Math.sin(frame * 0.11 + i * 1.7);
        const alpha = Math.min(0.95, boost * (0.45 + 0.55 * twinkle) * floorGrainIntensity * (0.35 + depth * 0.85));
        if (alpha < 0.03) continue;

        const rad = (0.85 + depth * 1.9) * (0.7 + r3 * 0.65);
        ctx.fillStyle = `rgba(${Math.min(255, Math.round(lightR))},${Math.min(255, Math.round(lightG))},${Math.min(255, Math.round(lightB))},${alpha.toFixed(3)})`;
        ctx.fillRect(x, y, rad, rad);
      }
    }

    // 5. Optional Molten Horizon Crack (Blazing jagged energy fracture across floor, f_005 style!)
    if (horizonCrack && horizonCrack.intensity > 0.01) {
      const pal = BEAM_COLORS[horizonCrack.color];
      const inten = horizonCrack.intensity;
      const cy = horizonCrack.y;

      // Soft wide glowing ribbon
      const glowH = ctx.createLinearGradient(0, cy - 55, 0, cy + 55);
      glowH.addColorStop(0, 'rgba(0,0,0,0)');
      glowH.addColorStop(0.5, `rgba(${pal.mid[0]},${pal.mid[1]},${pal.mid[2]},${0.36 * inten})`);
      glowH.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glowH;
      ctx.fillRect(0, cy - 55, W, 110);

      // Jagged multi-pass energy crack line
      const passes = [
        { width: 10, alpha: 0.28 * inten, col: pal.mid },
        { width: 4.5, alpha: 0.72 * inten, col: pal.core },
        { width: 1.8, alpha: 0.98 * inten, col: [255, 255, 250] },
      ];
      for (const pass of passes) {
        ctx.strokeStyle = `rgba(${pass.col[0]},${pass.col[1]},${pass.col[2]},${pass.alpha})`;
        ctx.lineWidth = pass.width;
        ctx.beginPath();
        for (let x = 0; x <= W; x += 24) {
          const jitter =
            Math.sin(x * 0.045 + Math.floor(frame / 3) * 1.9) * 5.5 +
            Math.cos(x * 0.12 - Math.floor(frame / 2) * 1.1) * 3.2;
          if (x === 0) ctx.moveTo(x, cy + jitter);
          else ctx.lineTo(x, cy + jitter);
        }
        ctx.stroke();
      }
    }

    // 6. Floating Ambient Starfield & Rising Golden/Ice Bokeh Embers
    for (let i = 0; i < emberDensity; i++) {
      const h1 = Math.sin(i * 157.3 + 29.1) * 43758.5453;
      const h2 = Math.sin(i * 311.7 + 83.9) * 43758.5453;
      const h3 = Math.sin(i * 491.1 + 17.3) * 43758.5453;
      const r1 = h1 - Math.floor(h1);
      const r2 = h2 - Math.floor(h2);
      const r3 = h3 - Math.floor(h3);

      const speed = 0.4 + r3 * 1.2;
      const y = (((r2 - (frame * speed) / 850) % 1) + 1) % 1 * H;
      const x = (((r1 + Math.sin(frame * 0.018 + i) * 0.015) % 1) + 1) % 1 * W;
      const tw = 0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(frame * 0.09 + i * 2.3), 2);
      const rad = 1.0 + r3 * 2.8;
      const rr = Math.round(168 + w * 87);
      const gg = Math.round(206 + w * 14);
      const bb = Math.round(252 - w * 122);
      const alpha = tw * (0.28 + r3 * 0.52);

      ctx.fillStyle = `rgba(${rr},${gg},${bb},${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    // 7. Explosive Radial Spark Burst (for lightning strikes, X-slashes, card slams!)
    if (sparkBurst && sparkBurst.age >= 0 && sparkBurst.age < 42) {
      const pal = BEAM_COLORS[sparkBurst.color];
      const count = sparkBurst.count ?? 95;
      const age = sparkBurst.age;
      const fade = Math.max(0, 1 - age / 40);
      for (let i = 0; i < count; i++) {
        const h1 = Math.sin(i * 173.1 + 5.7) * 43758.5453;
        const h2 = Math.sin(i * 353.7 + 19.3) * 43758.5453;
        const r1 = h1 - Math.floor(h1);
        const r2 = h2 - Math.floor(h2);
        const ang = r1 * Math.PI * 2;
        const spd = 7 + r2 * 24;
        const dist = age * spd * (1 - age * 0.012);
        const sx = sparkBurst.x + Math.cos(ang) * dist;
        const sy = sparkBurst.y + Math.sin(ang) * dist + age * age * 0.14;
        const len = 8 + r2 * 20;
        const ex = sx - Math.cos(ang) * len * fade;
        const ey = sy - Math.sin(ang) * len * fade;
        ctx.strokeStyle = `rgba(${pal.core[0]},${pal.core[1]},${pal.core[2]},${(fade * (0.55 + r2 * 0.45)).toFixed(3)})`;
        ctx.lineWidth = 1.4 + r2 * 2.2;
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      }
    }

    ctx.restore();
  }, [frame, warmth, horizonY, beams, horizonCrack, sparkBurst, emberDensity, floorGrainIntensity]);

  return (
    <canvas
      ref={canvasRef}
      width={1920}
      height={1080}
      style={{ position: 'absolute', inset: 0, width: 1920, height: 1080, pointerEvents: 'none' }}
    />
  );
};

/**
 * Procedural Jagged Electric / Molten-Gold Lightning Bolt (Triple-Layer Additive Glow!)
 */
export const LightningBolt: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  progress: number; // 0..1 draw-in progress
  frame: number;
  color?: 'gold' | 'ice' | 'crimson';
  jaggedness?: number;
  segments?: number;
  thickness?: number;
  seed?: number;
}> = ({
  x1,
  y1,
  x2,
  y2,
  progress,
  frame,
  color = 'gold',
  jaggedness = 26,
  segments = 16,
  thickness = 5,
  seed = 1,
}) => {
  const p = Math.max(0, Math.min(1, progress));
  if (p <= 0.01) return null;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const stepFrame = Math.floor(frame / 2);

  const pts: Array<[number, number]> = [];
  const activeSegs = Math.max(1, Math.ceil(segments * p));
  for (let i = 0; i <= activeSegs; i++) {
    const t = Math.min(p, i / segments);
    let ox = 0;
    let oy = 0;
    if (i > 0 && i < segments) {
      const h = Math.sin(i * 73.1 + seed * 19.7 + stepFrame * 2.3) * 43758.5453;
      const r = (h - Math.floor(h)) * 2 - 1;
      const env = Math.sin((i / segments) * Math.PI);
      ox = nx * r * jaggedness * (0.45 + 0.55 * env);
      oy = ny * r * jaggedness * (0.45 + 0.55 * env);
    }
    pts.push([x1 + dx * t + ox, y1 + dy * t + oy]);
  }

  const d = pts.map(([px, py], i) => `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`).join(' ');
  const mainCol = color === 'gold' ? '#ffbe42' : color === 'crimson' ? '#ff4655' : '#8ed0ff';
  const uid = `lb-${seed}-${color}`;

  return (
    <g>
      <defs>
        <filter id={uid} x="-120%" y="-120%" width="340%" height="340%">
          <feGaussianBlur stdDeviation="11" result="b1" />
          <feGaussianBlur stdDeviation="4" result="b2" />
          <feMerge>
            <feMergeNode in="b1" />
            <feMergeNode in="b2" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path d={d} fill="none" stroke={mainCol} strokeWidth={thickness * 2.4} strokeOpacity="0.45" strokeLinecap="round" strokeLinejoin="round" filter={`url(#${uid})`} />
      <path d={d} fill="none" stroke={mainCol} strokeWidth={thickness} strokeOpacity="0.92" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#ffffff" strokeWidth={thickness * 0.42} strokeOpacity="0.98" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

/**
 * REALISTIC ANATOMICAL SCULPTED HUMAN PROFILE HEAD SILHOUETTE
 * Directly inspired by benchmark f_003 / f_016 / f_018:
 * True brow, nose bridge, lips, chin, throat & cranium silhouette with blazing rim glow!
 */
export const SculptedProfileHead: React.FC<{
  x: number;
  y: number;
  scale?: number;
  facing?: 'left' | 'right';
  rimColor?: string;
  rimIntensity?: number;
  showEyeSlit?: boolean;
  eyeColor?: string;
  uid?: string;
}> = ({
  x,
  y,
  scale = 1,
  facing = 'left',
  rimColor = '#ffd068',
  rimIntensity = 1,
  showEyeSlit = false,
  eyeColor = '#ffffff',
  uid = 'head',
}) => {
  // Base path faces LEFT (lit facial profile on the left side facing x < 0, cranium on right)
  const fullSilhouettePath =
    'M 122 390 L -52 390 C -44 335 -36 286 -42 246 C -54 234 -88 226 -108 206 C -120 194 -124 176 -118 164 C -130 156 -132 142 -120 132 C -134 124 -134 110 -122 100 C -132 94 -138 82 -134 72 C -144 64 -162 52 -168 38 C -172 28 -164 16 -148 0 C -134 -16 -128 -36 -130 -60 C -134 -116 -110 -184 -46 -222 C 26 -262 128 -254 196 -196 C 254 -146 276 -64 260 22 C 246 98 206 156 172 214 C 154 246 154 294 218 338 L 280 390 Z';

  // Blazing rim highlight strictly along the lit facial edge (brow -> nose -> lips -> chin -> neck)
  const litRimPath =
    'M -42 246 C -54 234 -88 226 -108 206 C -120 194 -124 176 -118 164 C -130 156 -132 142 -120 132 C -134 124 -134 110 -122 100 C -132 94 -138 82 -134 72 C -144 64 -162 52 -168 38 C -172 28 -164 16 -148 0 C -134 -16 -128 -36 -130 -60 C -134 -116 -110 -184 -46 -222 C 12 -254 88 -256 152 -224';

  const flip = facing === 'right' ? -1 : 1;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flip}, ${scale})`}>
      <defs>
        <filter id={`rim-${uid}`} x="-120%" y="-120%" width="340%" height="340%">
          <feGaussianBlur stdDeviation="10" result="b1" />
          <feGaussianBlur stdDeviation="3.5" result="b2" />
          <feMerge>
            <feMergeNode in="b1" />
            <feMergeNode in="b2" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id={`headFill-${uid}`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#171920" />
          <stop offset="35%" stopColor="#090a0e" />
          <stop offset="100%" stopColor="#040507" />
        </linearGradient>
      </defs>

      {/* Deep textured shadow body */}
      <path d={fullSilhouettePath} fill={`url(#headFill-${uid})`} />

      {/* Outer atmospheric bloom along lit facial profile */}
      <path
        d={litRimPath}
        fill="none"
        stroke={rimColor}
        strokeWidth="9"
        strokeOpacity={0.48 * rimIntensity}
        strokeLinecap="round"
        filter={`url(#rim-${uid})`}
      />
      {/* Sharp incandescent inner rim */}
      <path
        d={litRimPath}
        fill="none"
        stroke="#fffaf0"
        strokeWidth="3.2"
        strokeOpacity={0.92 * rimIntensity}
        strokeLinecap="round"
      />

      {/* Optional intense narrowed glowing eye slit (f_003) */}
      {showEyeSlit && (
        <path
          d="M -126 -24 L -102 -30 L -86 -22"
          fill="none"
          stroke={eyeColor}
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#rim-${uid})`}
        />
      )}
    </g>
  );
};

/**
 * REALISTIC FULL-BODY STANDING HUMAN SILHOUETTE (Benchmark f_003 / f_008 / f_011!)
 * Natural head, neck, coat drape, legs & feet standing cleanly on the 3D particle floor.
 */
export const SculptedStandingFigure: React.FC<{
  x: number;
  y: number; // floor foot position
  scale?: number;
  pose?: 'stand' | 'bow' | 'point' | 'step';
  rimColor?: string;
  facing?: 'left' | 'right';
  uid?: string;
}> = ({
  x,
  y,
  scale = 1,
  pose = 'stand',
  rimColor = '#ffd068',
  facing = 'right',
  uid = 'fig',
}) => {
  const flip = facing === 'left' ? -1 : 1;
  const headY = pose === 'bow' ? -258 : -272;
  const headX = pose === 'bow' ? 18 : 2;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale * flip}, ${scale})`}>
      <defs>
        <filter id={`figRim-${uid}`} x="-120%" y="-120%" width="340%" height="340%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="0" cy="4" rx="46" ry="9" fill="#020204" opacity="0.88" />

      {/* Legs & Shoes */}
      <path
        d={
          pose === 'step'
            ? 'M -18 -96 L -28 -6 L -12 -4 L -2 -82 L 10 -82 L 26 -4 L 42 -6 L 22 -96 Z'
            : 'M -18 -96 L -20 -4 L -6 -4 L -2 -82 L 6 -82 L 14 -4 L 28 -4 L 22 -96 Z'
        }
        fill="#08090c"
        stroke={rimColor}
        strokeOpacity="0.68"
        strokeWidth="2"
      />

      {/* Coat / Torso */}
      <path
        d={
          pose === 'bow'
            ? 'M -24 -90 L -14 -216 C -10 -238 14 -244 26 -230 L 38 -178 L 28 -90 Z'
            : 'M -28 -90 L -24 -216 C -22 -238 -8 -246 4 -246 C 16 -246 28 -238 30 -216 L 34 -90 Z'
        }
        fill="#090a0e"
        stroke={rimColor}
        strokeOpacity="0.78"
        strokeWidth="2.4"
        filter={`url(#figRim-${uid})`}
      />

      {/* Optional pointing arm */}
      {pose === 'point' && (
        <path
          d="M 18 -216 L 86 -208"
          stroke="#090a0e"
          strokeWidth="12"
          strokeLinecap="round"
        />
      )}
      {pose === 'point' && (
        <path
          d="M 22 -221 L 86 -213"
          stroke={rimColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity="0.88"
        />
      )}

      {/* Sculpted Head */}
      <ellipse
        cx={headX}
        cy={headY}
        rx="20"
        ry="24"
        fill="#08090d"
        stroke={rimColor}
        strokeWidth="2.4"
        strokeOpacity="0.9"
        filter={`url(#figRim-${uid})`}
      />
    </g>
  );
};

/**
 * MONUMENTAL MOLTEN-GOLD OR ICE-WHITE HEADLINE WITH OPTIONAL LIGHTNING SHATTER!
 * When `shatterProgress > 0`, the word physically fractures down the middle and blasts apart!
 */
export const BlazingText: React.FC<{
  text: string;
  fontSize?: number;
  tone?: 'gold' | 'ice' | 'crimson' | 'cream';
  shatterProgress?: number; // 0 = intact, 0..1 = cracked & blasted apart!
  style?: React.CSSProperties;
}> = ({ text, fontSize = 116, tone = 'gold', shatterProgress = 0, style }) => {
  const sp = Math.max(0, Math.min(1, shatterProgress));

  const grad =
    tone === 'gold'
      ? 'linear-gradient(180deg, #fffbe8 0%, #ffd56b 46%, #e38c1c 100%)'
      : tone === 'crimson'
      ? 'linear-gradient(180deg, #fff0f2 0%, #ff7682 48%, #d92638 100%)'
      : tone === 'ice'
      ? 'linear-gradient(180deg, #ffffff 0%, #c8e5ff 52%, #76b4f0 100%)'
      : 'linear-gradient(180deg, #ffffff 0%, #fff4db 60%, #e5cda0 100%)';

  const glow =
    tone === 'gold'
      ? 'drop-shadow(0 0 28px rgba(255,180,52,0.82)) drop-shadow(0 6px 20px rgba(0,0,0,0.95))'
      : tone === 'crimson'
      ? 'drop-shadow(0 0 28px rgba(255,66,84,0.8)) drop-shadow(0 6px 20px rgba(0,0,0,0.95))'
      : tone === 'ice'
      ? 'drop-shadow(0 0 26px rgba(132,196,255,0.78)) drop-shadow(0 6px 20px rgba(0,0,0,0.95))'
      : 'drop-shadow(0 0 24px rgba(255,232,186,0.55)) drop-shadow(0 6px 20px rgba(0,0,0,0.95))';

  const baseTextStyle: React.CSSProperties = {
    fontFamily: 'var(--font-serif)',
    fontWeight: 900,
    fontSize,
    lineHeight: 1.15,
    letterSpacing: '0.09em',
    background: grad,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    filter: glow,
    whiteSpace: 'nowrap',
  };

  if (sp <= 0.005) {
    return <div style={{ ...baseTextStyle, ...style }}>{text}</div>;
  }

  // True physical jagged crack split (pure solid glowing color + textShadow so Blink renders ZERO dark clip box!)
  const solidCol =
    tone === 'gold'
      ? '#ffd876'
      : tone === 'crimson'
      ? '#ff7a86'
      : tone === 'ice'
      ? '#d6ecff'
      : '#fff6e4';
  const solidShadow =
    tone === 'gold'
      ? '0 0 28px rgba(255,180,52,0.75), 0 6px 20px rgba(0,0,0,0.95)'
      : '0 0 24px rgba(142,202,255,0.65), 0 6px 20px rgba(0,0,0,0.95)';
  const shatterBaseStyle: React.CSSProperties = {
    fontFamily: 'var(--font-serif)',
    fontWeight: 900,
    fontSize,
    lineHeight: 1.15,
    letterSpacing: '0.09em',
    color: solidCol,
    textShadow: solidShadow,
    whiteSpace: 'nowrap',
  };

  return (
    <div style={{ position: 'relative', display: 'inline-block', ...style }}>
      <div style={{ ...shatterBaseStyle, opacity: 0 }}>{text}</div>
      {/* Left shattered half */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          ...shatterBaseStyle,
          clipPath: 'polygon(0 0, 52% 0, 47% 35%, 54% 66%, 48% 100%, 0 100%)',
          transform: `translate(${-sp * 42}px, ${-sp * 14}px) rotate(${-sp * 8}deg)`,
          opacity: 1 - sp * 0.72,
        }}
      >
        {text}
      </div>
      {/* Right shattered half */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          ...shatterBaseStyle,
          clipPath: 'polygon(52% 0, 100% 0, 100% 100%, 48% 100%, 54% 66%, 47% 35%)',
          transform: `translate(${sp * 46}px, ${sp * 18}px) rotate(${sp * 9}deg)`,
          opacity: 1 - sp * 0.72,
        }}
      >
        {text}
      </div>
    </div>
  );
};

/**
 * Full-screen kinetic impact flash overlay
 */
export const ImpactFlash: React.FC<{
  frame: number;
  at: number;
  color?: string;
  peakOpacity?: number;
}> = ({ frame, at, color = 'rgba(255,220,136,0.72)', peakOpacity = 0.75 }) => {
  const dt = frame - at;
  if (dt < 0 || dt > 16) return null;
  const opacity = dt <= 2 ? (dt / 2) * peakOpacity : Math.max(0, peakOpacity * Math.exp(-(dt - 2) * 0.28));
  if (opacity <= 0.01) return null;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 48%, ${color} 0%, transparent 72%)`,
        opacity,
        pointerEvents: 'none',
      }}
    />
  );
};
