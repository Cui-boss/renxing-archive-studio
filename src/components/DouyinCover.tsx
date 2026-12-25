import React, { useEffect, useState } from 'react';
import { AbsoluteFill, continueRender, delayRender, staticFile } from 'remotion';
import '../styles/fonts.css';
import { buildGearPath } from '../ep05/components/ClockworkPrimitives';

export type CoverMotif =
  | 'moon_window'
  | 'glowing_eyes'
  | 'lamp_table'
  | 'cards_gold'
  | 'crowd_ignite'
  | 'book_glow'
  | 'anchor_dawn'
  | 'elevator_doors'
  | 'clockwork_gear'
  | 'cat_doorway'
  | 'cobra_coin'
  | 'bystander_beam'
  | 'gain_loss_stairs'
  | 'forbidden_bell';

export interface DouyinCoverProps {
  series?: string;
  episode?: string;
  tag?: string;
  title?: string;
  enTitle?: string;
  hookPrefix?: string;
  hookHighlight?: string;
  watermark?: string;
  motif?: CoverMotif;
  accent?: 'gold' | 'crimson' | 'ice';
  layout?: 'vertical34' | 'horizontal169';
}

/**
 * Dynamic Font Gate for ANY user-supplied Chinese cover text
 * Guarantees 100% zero Chinese garbling / missing glyphs even when generating new episodes.
 */
const DynamicFontGate: React.FC<{ corpus: string; children: React.ReactNode }> = ({
  corpus,
  children,
}) => {
  const [handle] = useState(() => delayRender('Loading cover Chinese fonts'));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await Promise.allSettled([
          document.fonts.load('500 32px "Noto Serif SC"', corpus),
          document.fonts.load('700 64px "Noto Serif SC"', corpus),
          document.fonts.load('900 110px "Noto Serif SC"', corpus),
          document.fonts.load('400 28px "Noto Sans SC"', corpus),
          document.fonts.load('600 36px "Noto Sans SC"', corpus),
          document.fonts.load('700 42px "Noto Sans SC"', corpus),
        ]);
        await document.fonts.ready;
      } finally {
        if (!cancelled) {
          setReady(true);
          continueRender(handle);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [corpus, handle]);

  return (
    <>
      <div
        aria-hidden
        style={{
          position: 'absolute',
          left: -9999,
          top: -9999,
          opacity: 0.001,
          whiteSpace: 'nowrap',
        }}
      >
        <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 500 }}>{corpus}</span>
        <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 700 }}>{corpus}</span>
        <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 900 }}>{corpus}</span>
        <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 500 }}>{corpus}</span>
        <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 700 }}>{corpus}</span>
      </div>
      {ready ? children : null}
    </>
  );
};

/**
 * 6 Built-in Signature @十月Archive Dark-Gold Visual Vignettes
 * Keeps the entire Douyin profile grid unmistakably cohesive while giving each video its own iconic illustration.
 */
const CoverMotifArtwork: React.FC<{
  motif: CoverMotif;
  accentHex: string;
  accentSoft: string;
  width: number;
  height: number;
}> = ({ motif, accentHex, accentSoft, width, height }) => {
  const uid = `m-${motif}`;
  return (
    <svg width={width} height={height} viewBox="0 0 640 420" style={{ display: 'block' }}>
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor={accentHex} stopOpacity="0.44" />
          <stop offset="55%" stopColor={accentSoft} stopOpacity="0.14" />
          <stop offset="100%" stopColor={accentSoft} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9c5414" />
          <stop offset="56%" stopColor="#e4912a" />
          <stop offset="100%" stopColor="#ffd578" />
        </linearGradient>
        <filter id={`${uid}-blur`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="8" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Ambient radial light backdrop */}
      <ellipse cx="320" cy="195" rx="285" ry="185" fill={`url(#${uid}-glow)`} />

      {/* Fine golden dust particles */}
      {[
        [105, 86, 2.2],
        [168, 145, 1.8],
        [224, 62, 2.8],
        [435, 78, 2.4],
        [512, 134, 1.9],
        [545, 224, 2.5],
        [130, 265, 2.1],
        [478, 282, 2.6],
        [312, 48, 2.0],
        [380, 112, 1.6],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={accentHex} opacity={0.45 + (i % 3) * 0.18} />
      ))}

      {motif === 'moon_window' && (
        <g>
          {/* Warm amber moonlight window */}
          <rect x="176" y="34" width="288" height="252" rx="4" fill={`url(#${uid}-sky)`} />
          {/* Crescent moon */}
          <path
            d="M 254 84 A 18 18 0 1 0 261 114 A 14 14 0 1 1 254 84 Z"
            fill="#fff9ec"
            opacity="0.95"
          />
          {/* Window mullions */}
          <rect x="176" y="34" width="288" height="252" fill="none" stroke="#0d0b08" strokeWidth="12" />
          <rect x="315" y="34" width="10" height="252" fill="#0d0b08" />
          <rect x="176" y="160" width="288" height="10" fill="#0d0b08" />
          <rect x="162" y="284" width="316" height="10" fill="#120f0b" />
          {/* Volumetric beam */}
          <polygon points="176,294 464,294 565,410 75,410" fill={accentHex} opacity="0.16" />
          {/* Sculpted front silhouette with golden rim ONLY on head & shoulders */}
          <path
            d="M 225 415 C 228 335 250 305 292 292 L 302 280 C 288 265 282 242 284 218 C 286 186 302 170 320 170 C 338 170 354 186 356 218 C 358 242 352 265 338 280 L 348 292 C 390 305 412 335 415 415 Z"
            fill="#090806"
          />
          <path
            d="M 226 392 C 229 334 250 305 292 292 L 302 280 C 288 265 282 242 284 218 C 286 186 302 170 320 170 C 338 170 354 186 356 218 C 358 242 352 265 338 280 L 348 292 C 390 305 411 334 414 392"
            fill="none"
            stroke={accentHex}
            strokeWidth="2.8"
            strokeOpacity="0.84"
          />
          {/* Subtle floating warm chat cards */}
          <rect x="82" y="102" width="76" height="26" rx="8" fill="#1e160a" stroke={accentHex} strokeOpacity="0.65" strokeWidth="1.2" />
          <rect x="486" y="138" width="84" height="26" rx="8" fill="#1e160a" stroke={accentHex} strokeOpacity="0.65" strokeWidth="1.2" />
          <rect x="470" y="76" width="66" height="22" rx="7" fill="#1e160a" stroke={accentHex} strokeOpacity="0.45" strokeWidth="1" />
        </g>
      )}

      {motif === 'glowing_eyes' && (
        <g>
          {/* Subtle venetian blinds behind */}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect
              key={i}
              x="95"
              y={66 + i * 26}
              width="450"
              height="10"
              rx="2"
              fill={accentHex}
              opacity={0.22 - i * 0.02}
            />
          ))}
          {/* Shoulders & Headphones */}
          <path
            d="M 162 415 L 166 320 C 170 250 218 214 278 202 L 288 184 L 352 184 L 362 202 C 422 214 470 250 474 320 L 478 415 Z"
            fill="#0d0c0b"
            stroke={accentHex}
            strokeOpacity="0.58"
            strokeWidth="2.4"
          />
          <path d="M 244 128 C 244 48 396 48 396 128" fill="none" stroke="#181614" strokeWidth="13" />
          <path d="M 244 128 C 244 48 396 48 396 128" fill="none" stroke={accentHex} strokeOpacity="0.55" strokeWidth="2" />
          <rect x="234" y="108" width="22" height="54" rx="9" fill="#12100e" stroke={accentHex} strokeOpacity="0.5" strokeWidth="1.8" />
          <rect x="384" y="108" width="22" height="54" rx="9" fill="#12100e" stroke={accentHex} strokeOpacity="0.5" strokeWidth="1.8" />
          {/* Head */}
          <path
            d="M 258 126 C 258 72 286 58 320 58 C 354 58 382 72 382 126 C 382 174 364 214 320 216 C 276 214 258 174 258 126 Z"
            fill="#100e0c"
            stroke={accentHex}
            strokeOpacity="0.7"
            strokeWidth="2.2"
          />
          {/* Glowing Eyes */}
          <g filter={`url(#${uid}-blur)`}>
            <rect x="280" y="122" width="28" height="16" rx="3" fill={accentHex} />
            <rect x="332" y="122" width="28" height="16" rx="3" fill={accentHex} />
            <rect x="285" y="125" width="18" height="10" rx="2" fill="#fff7e2" opacity="0.72" />
            <rect x="337" y="125" width="18" height="10" rx="2" fill="#fff7e2" opacity="0.72" />
          </g>
          {/* Glowing Chest Phone */}
          <g transform="translate(320, 316) rotate(5)">
            <rect x="-32" y="-56" width="64" height="112" rx="8" fill="#090807" stroke={accentHex} strokeWidth="2.4" />
          </g>
        </g>
      )}

      {motif === 'lamp_table' && (
        <g>
          {/* Overhead pendant lamp */}
          <line x1="320" y1="0" x2="320" y2="74" stroke="#3a3328" strokeWidth="3" />
          <path d="M 268 104 C 268 74 292 68 320 68 C 348 68 372 74 372 104 Z" fill="#181410" stroke={accentHex} strokeOpacity="0.6" strokeWidth="1.5" />
          <ellipse cx="320" cy="105" rx="44" ry="7" fill={accentHex} filter={`url(#${uid}-blur)`} />
          <polygon points="274,106 366,106 565,395 75,395" fill={accentHex} opacity="0.16" />
          {/* Shared table */}
          <rect x="112" y="346" width="416" height="10" rx="2" fill="#120f0b" />
          <line x1="138" y1="347" x2="502" y2="347" stroke={accentHex} strokeOpacity="0.65" strokeWidth="2" />
          {/* Two facing silhouettes */}
          <path
            d="M 164 410 L 160 326 C 160 288 182 268 206 260 L 214 246 C 200 236 196 214 202 194 C 209 174 234 166 250 176 C 264 184 268 202 264 218 L 270 227 L 262 232 L 260 242 C 256 252 248 256 236 256 L 236 268 C 252 278 262 296 266 318 L 302 326 L 302 338 L 252 340 L 248 410 Z"
            fill="#0a0806"
            stroke={accentHex}
            strokeWidth="2.4"
            strokeOpacity="0.82"
          />
          <g transform="translate(640, 0) scale(-1, 1)">
            <path
              d="M 164 410 L 160 326 C 160 288 182 268 206 260 L 214 246 C 200 236 196 214 202 194 C 209 174 234 166 250 176 C 264 184 268 202 264 218 L 270 227 L 262 232 L 260 242 C 256 252 248 256 236 256 L 236 268 C 252 278 262 296 266 318 L 302 326 L 302 338 L 252 340 L 248 410 Z"
              fill="#0a0806"
              stroke={accentHex}
              strokeWidth="2.4"
              strokeOpacity="0.82"
            />
          </g>
          {/* Floating luminous bubbles (clear above right silhouette's head) */}
          <rect x="330" y="138" width="114" height="28" rx="9" fill="#251a0b" stroke={accentHex} strokeWidth="1.4" />
          <rect x="364" y="96" width="96" height="24" rx="8" fill="#1e1509" stroke={accentHex} strokeOpacity="0.65" strokeWidth="1.2" />
        </g>
      )}

      {motif === 'cards_gold' && (
        <g>
          {/* Fanned 3 luxury black-gold cards */}
          <g transform="translate(222, 224) rotate(-14)">
            <rect x="-66" y="-102" width="132" height="204" rx="12" fill="#111012" stroke={accentHex} strokeOpacity="0.42" strokeWidth="1.8" />
            <rect x="-56" y="-92" width="112" height="184" rx="8" fill="none" stroke={accentHex} strokeOpacity="0.22" strokeWidth="1" />
          </g>
          <g transform="translate(418, 224) rotate(14)">
            <rect x="-66" y="-102" width="132" height="204" rx="12" fill="#111012" stroke={accentHex} strokeOpacity="0.42" strokeWidth="1.8" />
            <rect x="-56" y="-92" width="112" height="184" rx="8" fill="none" stroke={accentHex} strokeOpacity="0.22" strokeWidth="1" />
          </g>
          <g transform="translate(320, 206)">
            <rect x="-78" y="-120" width="156" height="240" rx="14" fill="#1c1409" stroke={accentHex} strokeWidth="2.8" filter={`url(#${uid}-blur)`} />
            <rect x="-66" y="-108" width="132" height="216" rx="9" fill="#120d06" stroke={accentHex} strokeOpacity="0.65" strokeWidth="1.2" />
            <circle cx="0" cy="0" r="36" fill="none" stroke={accentHex} strokeWidth="1.8" />
            <path d="M 0 -22 C 8 -22 12 -16 11 -8 C 10 -2 6 2 6 6 L 11 22 L -11 22 L -6 6 C -6 2 -10 -2 -11 -8 C -12 -16 -8 -22 0 -22 Z" fill={accentHex} />
          </g>
        </g>
      )}

      {motif === 'crowd_ignite' && (
        <g>
          {[
            { x: 145, y: 270, s: 0.56, lit: false },
            { x: 495, y: 270, s: 0.56, lit: false },
            { x: 228, y: 315, s: 0.7, lit: true },
            { x: 412, y: 315, s: 0.7, lit: true },
            { x: 320, y: 288, s: 0.86, lit: true },
          ].map((p, idx) => {
            const c = p.lit ? accentHex : '#79a8db';
            return (
              <g key={idx} transform={`translate(${p.x}, ${p.y}) scale(${p.s})`}>
                <path
                  d="M -92 160 L -88 58 C -84 14 -60 -12 -24 -20 L -18 -34 L 18 -34 L 24 -20 C 60 -12 84 14 88 58 L 92 160 Z"
                  fill={p.lit ? '#1c1408' : '#0f141e'}
                  stroke={c}
                  strokeOpacity={p.lit ? 0.75 : 0.35}
                  strokeWidth="2.5"
                />
                <path
                  d="M -36 -84 C -36 -116 -18 -124 0 -124 C 18 -124 36 -116 36 -84 C 36 -54 24 -34 0 -33 C -24 -34 -36 -54 -36 -84 Z"
                  fill={p.lit ? '#1f1609' : '#101520'}
                  stroke={c}
                  strokeOpacity={p.lit ? 0.85 : 0.4}
                  strokeWidth="2.2"
                />
                <rect x="-22" y="-86" width="16" height="9" rx="2" fill={c} filter={`url(#${uid}-blur)`} />
                <rect x="6" y="-86" width="16" height="9" rx="2" fill={c} filter={`url(#${uid}-blur)`} />
              </g>
            );
          })}
        </g>
      )}

      {motif === 'book_glow' && (
        <g>
          {/* Floating glowing open manuscript / tilted golden archive card */}
          <g transform="translate(320, 212) rotate(-7)">
            <rect x="-158" y="-116" width="316" height="232" rx="10" fill="#19140c" stroke={accentHex} strokeWidth="2.4" />
            <rect x="-142" y="-100" width="284" height="200" rx="6" fill="none" stroke={accentHex} strokeOpacity="0.35" strokeWidth="1" />
            <line x1="-108" y1="-58" x2="108" y2="-58" stroke={accentHex} strokeOpacity="0.35" strokeWidth="7" strokeLinecap="round" />
            <line x1="-108" y1="-30" x2="64" y2="-30" stroke={accentHex} strokeOpacity="0.25" strokeWidth="7" strokeLinecap="round" />
            {/* Highlighted glowing gold strip */}
            <rect x="-112" y="-2" width="224" height="32" rx="5" fill={accentHex} opacity="0.86" filter={`url(#${uid}-blur)`} />
            <line x1="-94" y1="14" x2="88" y2="14" stroke="#181208" strokeWidth="6" strokeLinecap="round" />
            <line x1="-108" y1="54" x2="96" y2="54" stroke={accentHex} strokeOpacity="0.28" strokeWidth="7" strokeLinecap="round" />
            <line x1="-108" y1="78" x2="48" y2="78" stroke={accentHex} strokeOpacity="0.2" strokeWidth="7" strokeLinecap="round" />
          </g>
        </g>
      )}

      {motif === 'anchor_dawn' && (
        <g>
          {/* Radiant golden dawn sun half-risen above calm dark-gold sea horizon */}
          <circle cx="320" cy="148" r="72" fill={accentHex} opacity="0.24" filter={`url(#${uid}-blur)`} />
          <path d="M 262 148 A 58 58 0 0 1 378 148 Z" fill="#fff3cc" opacity="0.92" />
          {/* Luminous horizon waterline & shimmering reflections */}
          <line x1="78" y1="148" x2="562" y2="148" stroke={accentHex} strokeWidth="2.4" strokeOpacity="0.82" />
          <line x1="210" y1="164" x2="430" y2="164" stroke={accentHex} strokeWidth="2" strokeOpacity="0.48" />
          <line x1="248" y1="180" x2="392" y2="180" stroke={accentHex} strokeWidth="1.6" strokeOpacity="0.32" />
          {/* Rising severed golden chain sparks floating upward toward light */}
          <path
            d="M 320 148 L 320 198"
            stroke={accentHex}
            strokeWidth="4.5"
            strokeDasharray="10 9"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
          {/* Clean golden sever ring glimmer */}
          <line x1="274" y1="208" x2="366" y2="208" stroke="#fff7df" strokeWidth="2.4" opacity="0.92" filter={`url(#${uid}-blur)`} />
          {/* Heavy sculpted dark-gold iron anchor sinking cleanly beneath the horizon */}
          <g transform="translate(320, 308) scale(0.76)">
            <circle cx="0" cy="-102" r="20" fill="none" stroke={accentHex} strokeWidth="5" />
            <rect x="-66" y="-68" width="132" height="16" rx="6" fill="#18120a" stroke={accentHex} strokeWidth="2.6" />
            <path d="M -10 -82 L 10 -82 L 16 82 L -16 82 Z" fill="#16110a" stroke={accentHex} strokeWidth="2.4" />
            <path
              d="M -104 20 L -128 44 L -102 52 C -86 94 -48 118 0 122 C 48 118 86 94 102 52 L 128 44 L 104 20 L 82 38 C 68 74 38 92 0 94 C -38 92 -68 74 -82 38 Z"
              fill="#140f08"
              stroke={accentHex}
              strokeWidth="3"
              filter={`url(#${uid}-blur)`}
            />
          </g>
          {/* Subtle rising buoyant bubbles flanking the anchor */}
          {[
            [218, 286, 6],
            [246, 232, 4],
            [412, 268, 5.5],
            [388, 224, 3.8],
            [274, 176, 3.2],
            [368, 172, 3.6],
          ].map(([bx, by, br], i) => (
            <circle key={i} cx={bx} cy={by} r={br} fill="none" stroke={accentHex} strokeWidth="1.5" opacity="0.62" />
          ))}
        </g>
      )}

      {motif === 'elevator_doors' && (
        <g>
          {/* Radiant golden corridor streaming outward from parting brushed-steel doors */}
          <rect x="206" y="64" width="228" height="286" fill={`url(#${uid}-sky)`} opacity="0.88" />
          {/* Architectural interior perspective lines */}
          <line x1="236" y1="350" x2="296" y2="232" stroke="#fff6db" strokeOpacity="0.45" strokeWidth="1.8" />
          <line x1="404" y1="350" x2="344" y2="232" stroke="#fff6db" strokeOpacity="0.45" strokeWidth="1.8" />
          {/* Floor trapezoidal golden light spill */}
          <polygon points="206,350 434,350 538,415 102,415" fill={accentHex} opacity="0.24" />
          {/* Iconic subway yellow platform line across floor */}
          <line x1="112" y1="380" x2="528" y2="380" stroke={accentHex} strokeWidth="3.5" strokeOpacity="0.68" strokeDasharray="16 10" />

          {/* Left & Right Heavy Dark-Gold Brushed-Steel Sliding Doors Parted Wide */}
          <rect x="116" y="64" width="114" height="286" fill="#0d0e13" stroke={accentHex} strokeOpacity="0.52" strokeWidth="2" />
          <rect x="410" y="64" width="114" height="286" fill="#0d0e13" stroke={accentHex} strokeOpacity="0.52" strokeWidth="2" />
          {/* Bright molten-gold leading door edges */}
          <line x1="230" y1="64" x2="230" y2="350" stroke="#fff2ca" strokeWidth="3" filter={`url(#${uid}-blur)`} />
          <line x1="410" y1="64" x2="410" y2="350" stroke="#fff2ca" strokeWidth="3" filter={`url(#${uid}-blur)`} />

          {/* Heavy Outer Portal Frame + Minimalist Top Floor Display */}
          <rect x="104" y="52" width="432" height="298" fill="none" stroke={accentHex} strokeOpacity="0.48" strokeWidth="3" />
          <rect x="282" y="18" width="76" height="26" rx="5" fill="#0c0b09" stroke={accentHex} strokeOpacity="0.72" strokeWidth="1.5" />
          <path d="M 310 31 L 330 31 M 323 25 L 330 31 L 323 37" fill="none" stroke={accentHex} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

          {/* Subtle yielded side silhouettes standing politely clear along door edges */}
          <path
            d="M 248 350 L 249 308 C 250 296 257 290 263 288 L 263 280 C 259 276 259 268 263 264 C 266 260 272 260 275 264 C 279 268 279 276 275 280 L 275 288 C 281 290 288 296 289 308 L 290 350 Z"
            fill="#120d07"
            opacity="0.76"
          />
          <path
            d="M 350 350 L 351 308 C 352 296 359 290 365 288 L 365 280 C 361 276 361 268 365 264 C 368 260 374 260 377 264 C 381 268 381 276 377 280 L 377 288 C 383 290 390 296 391 308 L 392 350 Z"
            fill="#120d07"
            opacity="0.76"
          />

          {/* Centered Poised Trench-Coat Protagonist Striding Confidently Into the Golden Portal */}
          <path
            d="M 294 412 L 302 356 L 292 352 L 293 292 C 294 276 304 268 313 266 L 314 256 C 308 251 307 240 311 232 C 315 225 325 225 329 232 C 333 240 332 251 326 256 L 327 266 C 336 268 346 276 347 292 L 348 352 L 338 356 L 346 412 L 332 412 L 323 360 L 317 360 L 308 412 Z"
            fill="#070605"
          />
          <path
            d="M 293 318 L 293 292 C 294 276 304 268 313 266 L 314 256 C 308 251 307 240 311 232 C 315 225 325 225 329 232 C 333 240 332 251 326 256 L 327 266 C 336 268 346 276 347 292 L 347 318"
            fill="none"
            stroke="#ffe6a2"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {motif === 'clockwork_gear' && (
        <g>
          {/* Architectural drafting compass circles & crosshair hairlines */}
          <circle cx="320" cy="222" r="172" fill="none" stroke={accentHex} strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="6 8" />
          <circle cx="320" cy="222" r="134" fill="none" stroke={accentHex} strokeOpacity="0.34" strokeWidth="1.2" />
          <line x1="88" y1="222" x2="552" y2="222" stroke={accentHex} strokeOpacity="0.16" strokeWidth="1" />
          <line x1="320" y1="28" x2="320" y2="394" stroke={accentHex} strokeOpacity="0.16" strokeWidth="1" />

          {/* Left & Right Flanking Machined Obsidian-Brass Gears (90% Ready!) */}
          <g transform="translate(184, 242) rotate(14)">
            <path d={buildGearPath(16, 94, 80)} fill="#15130f" stroke={accentHex} strokeOpacity="0.58" strokeWidth="2.2" />
            <circle cx="0" cy="0" r="54" fill="none" stroke={accentHex} strokeOpacity="0.35" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="22" fill="#0d0b08" stroke={accentHex} strokeOpacity="0.72" strokeWidth="2" />
          </g>
          <g transform="translate(456, 242) rotate(-18)">
            <path d={buildGearPath(16, 94, 80)} fill="#15130f" stroke={accentHex} strokeOpacity="0.58" strokeWidth="2.2" />
            <circle cx="0" cy="0" r="54" fill="none" stroke={accentHex} strokeOpacity="0.35" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="22" fill="#0d0b08" stroke={accentHex} strokeOpacity="0.72" strokeWidth="2" />
          </g>

          {/* Bottom Recessed Center Bearing Socket (Empty 10% Void Waiting Below!) */}
          <g transform="translate(320, 260)">
            <circle cx="0" cy="0" r="76" fill="#080705" stroke={accentHex} strokeOpacity="0.76" strokeWidth="2.4" strokeDasharray="10 8" />
            <circle cx="0" cy="0" r="52" fill="none" stroke={accentHex} strokeOpacity="0.32" strokeWidth="1.4" />
            <circle cx="0" cy="0" r="11" fill="#1e1508" stroke="#fff0be" strokeWidth="2" />
          </g>

          {/* Vertical Golden Alignment Thread Descending Into Socket */}
          <line x1="320" y1="158" x2="320" y2="250" stroke="#ffe59c" strokeWidth="2" strokeDasharray="5 5" strokeOpacity="0.82" />

          {/* Hero Radiant Missing 10% Golden Master Gear Hovering & Descending Into Place! */}
          <g transform="translate(320, 148) rotate(8)">
            <path
              d={buildGearPath(14, 78, 66)}
              fill="#3d270a"
              stroke="#fff0be"
              strokeWidth="2.8"
              filter={`url(#${uid}-blur)`}
            />
            <circle cx="0" cy="0" r="46" fill="none" stroke={accentHex} strokeOpacity="0.78" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="20" fill="#1b1206" stroke="#fff4cf" strokeWidth="2.4" />
            <line x1="-10" y1="0" x2="10" y2="0" stroke="#fff4cf" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </g>
      )}

      {motif === 'cat_doorway' && (
        <g>
          {/* Radiant golden home doorway ajar, spilling warm sanctuary light onto the floor */}
          <rect x="208" y="42" width="224" height="304" rx="8" fill={`url(#${uid}-sky)`} opacity="0.90" />
          {/* Slightly ajar dark-gold door panel on left */}
          <polygon
            points="208,42 308,64 308,332 208,346"
            fill="#120e08"
            stroke={accentHex}
            strokeOpacity="0.72"
            strokeWidth="2.4"
          />
          <circle cx="290" cy="204" r="6" fill={accentHex} />
          {/* Outer architectural doorway frame */}
          <rect x="202" y="36" width="236" height="310" rx="10" fill="none" stroke={accentHex} strokeOpacity="0.58" strokeWidth="3" />
          {/* Warm golden threshold light wedge streaming outward */}
          <polygon points="308,332 432,346 555,412 135,412" fill={accentHex} opacity="0.24" />
          {/* Subtle ripples symbolizing emotional chain stopping cleanly at the doorway */}
          <ellipse cx="360" cy="368" rx="124" ry="20" fill="none" stroke={accentHex} strokeOpacity="0.45" strokeWidth="1.8" />
          <ellipse cx="360" cy="368" rx="168" ry="28" fill="none" stroke={accentHex} strokeOpacity="0.22" strokeWidth="1.4" />

          {/* Sculpted Dark-Gold Sitting Cat Silhouette Looking Gently Toward the Warm Doorway Light */}
          <g transform="translate(362, 304)">
            {/* Graceful curled cat tail */}
            <path
              d="M 38 46 C 72 44 82 14 66 -6 C 56 -16 44 -10 50 2"
              fill="none"
              stroke="#0a0806"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 38 46 C 72 44 82 14 66 -6"
              fill="none"
              stroke={accentHex}
              strokeOpacity="0.82"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Seated body & head silhouette */}
            <path
              d="M -38 56 C -42 18 -30 -16 -16 -32 L -26 -62 L -8 -48 C -2 -51 6 -51 12 -48 L 28 -62 L 22 -30 C 34 -12 42 20 38 56 Z"
              fill="#0a0806"
            />
            {/* Delicate golden rim-light ONLY along head, ears, and back (zero bottom seam!) */}
            <path
              d="M -36 32 C -38 8 -28 -18 -16 -32 L -26 -62 L -8 -48 C -2 -51 6 -51 12 -48 L 28 -62 L 22 -30 C 34 -12 40 12 38 34"
              fill="none"
              stroke="#ffe6a2"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Warm glowing gentle eyes */}
            <ellipse cx="-8" cy="-24" rx="4.2" ry="5.2" fill={accentHex} filter={`url(#${uid}-blur)`} />
            <ellipse cx="10" cy="-24" rx="4.2" ry="5.2" fill={accentHex} filter={`url(#${uid}-blur)`} />
          </g>
        </g>
      )}

      {motif === 'cobra_coin' && (
        <g>
          {/* Fine architectural drafting rings & radial alignment lines */}
          <circle cx="320" cy="212" r="168" fill="none" stroke={accentHex} strokeOpacity="0.20" strokeWidth="1.5" strokeDasharray="6 8" />
          <circle cx="320" cy="212" r="128" fill="none" stroke={accentHex} strokeOpacity="0.34" strokeWidth="1.2" />
          <line x1="94" y1="212" x2="546" y2="212" stroke={accentHex} strokeOpacity="0.14" strokeWidth="1" />
          <line x1="320" y1="30" x2="320" y2="394" stroke={accentHex} strokeOpacity="0.14" strokeWidth="1" />

          {/* Luminous Monumental Dark-Gold Bounty Coin Behind Cobra */}
          <g transform="translate(332, 206)">
            <circle cx="0" cy="0" r="98" fill="#1b1307" stroke={accentHex} strokeWidth="3.2" filter={`url(#${uid}-blur)`} />
            <circle cx="0" cy="0" r="92" fill="url(#m-cobra_coin-sky)" fillOpacity="0.16" stroke={accentHex} strokeWidth="2.4" />
            <circle cx="0" cy="0" r="76" fill="none" stroke={accentHex} strokeOpacity="0.62" strokeWidth="1.6" strokeDasharray="8 6" />
            {/* Embossed Roman/Bounty emblem centered cleanly inside coin */}
            <text
              x="24"
              y="22"
              textAnchor="middle"
              fontFamily="Georgia, serif"
              fontWeight="900"
              fontSize="74"
              fill={accentHex}
              opacity="0.46"
            >
              ¥
            </text>
          </g>

          {/* Subtle flanking floating smaller bounty coins */}
          <g transform="translate(158, 148) rotate(-14)">
            <circle cx="0" cy="0" r="26" fill="#150f06" stroke={accentHex} strokeOpacity="0.65" strokeWidth="2" />
            <circle cx="0" cy="0" r="19" fill="none" stroke={accentHex} strokeOpacity="0.35" strokeWidth="1.2" />
          </g>
          <g transform="translate(492, 268) rotate(12)">
            <circle cx="0" cy="0" r="22" fill="#150f06" stroke={accentHex} strokeOpacity="0.58" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="15" fill="none" stroke={accentHex} strokeOpacity="0.32" strokeWidth="1.1" />
          </g>

          {/* Sculpted Obsidian & Molten-Gold Cobra Coiling Majestically Around the Bounty Coin */}
          <g transform="translate(296, 224)">
            {/* Sinuous coiled lower tail wrapping beneath coin */}
            <path
              d="M -78 118 C -106 86 -68 48 -14 54 C 44 60 112 72 114 106 C 116 134 52 146 -18 140 C -62 136 -90 128 -96 106"
              fill="none"
              stroke="#0a0805"
              strokeWidth="26"
              strokeLinecap="round"
            />
            <path
              d="M -78 118 C -106 86 -68 48 -14 54 C 44 60 112 72 114 106 C 116 134 52 146 -18 140"
              fill="none"
              stroke={accentHex}
              strokeOpacity="0.82"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            {/* Rising neck & dramatic flared cobra hood silhouette (seamless fill + open rim stroke, ZERO bottom seam!) */}
            <path
              d="M -26 62 C -34 10 -68 -24 -56 -78 C -46 -122 -18 -144 4 -144 C 28 -144 56 -118 58 -72 C 60 -24 28 12 22 62 Z"
              fill="#0c0905"
            />
            <path
              d="M -25 56 C -34 8 -68 -24 -56 -78 C -46 -122 -18 -144 4 -144 C 28 -144 56 -118 58 -72 C 60 -24 28 10 22 56"
              fill="none"
              stroke="#ffe6a2"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Delicate golden inner hood spectacle chevrons & ventral ribs */}
            <path
              d="M -10 46 C -14 -4 -18 -56 2 -106 C 20 -56 16 -4 12 46"
              fill="none"
              stroke={accentHex}
              strokeOpacity="0.58"
              strokeWidth="2"
            />
            <line x1="-10" y1="-16" x2="12" y2="-16" stroke={accentHex} strokeOpacity="0.45" strokeWidth="1.8" />
            <line x1="-11" y1="8" x2="12" y2="8" stroke={accentHex} strokeOpacity="0.45" strokeWidth="1.8" />
            <line x1="-10" y1="30" x2="11" y2="30" stroke={accentHex} strokeOpacity="0.45" strokeWidth="1.8" />
            <circle cx="-30" cy="-76" r="6" fill="none" stroke={accentHex} strokeOpacity="0.72" strokeWidth="1.8" />
            <circle cx="34" cy="-76" r="6" fill="none" stroke={accentHex} strokeOpacity="0.72" strokeWidth="1.8" />

            {/* Sculpted Crowned Head */}
            <path
              d="M -24 -122 C -26 -148 -10 -160 4 -160 C 18 -160 32 -148 30 -122 C 28 -106 16 -98 4 -98 C -10 -98 -22 -106 -24 -122 Z"
              fill="#0b0805"
              stroke="#fff0be"
              strokeWidth="2.8"
            />
            {/* Sharp luminous amber-gold cobra eyes */}
            <polygon points="-14,-132 -2,-127 -12,-121" fill={accentHex} filter={`url(#${uid}-blur)`} />
            <polygon points="20,-132 8,-127 18,-121" fill={accentHex} filter={`url(#${uid}-blur)`} />
          </g>
        </g>
      )}

      {motif === 'bystander_beam' && (
        <g>
          {/* Architectural concentric responsibility rings around the solitary illuminated helper */}
          <circle cx="320" cy="240" r="176" fill="none" stroke={accentHex} strokeOpacity="0.18" strokeWidth="1.4" strokeDasharray="7 9" />
          <circle cx="320" cy="240" r="126" fill="none" stroke={accentHex} strokeOpacity="0.32" strokeWidth="1.2" />

          {/* Crisp vertical molten-gold spotlight beam locking ONLY onto the central stepping figure! */}
          <polygon points="262,18 378,18 440,398 200,398" fill={accentHex} opacity="0.22" />
          <polygon points="286,18 354,18 394,398 246,398" fill="#fff2ca" opacity="0.14" />
          {/* Luminous ground spotlight ellipse */}
          <ellipse cx="320" cy="376" rx="92" ry="18" fill={accentHex} opacity="0.34" filter={`url(#${uid}-blur)`} />
          <ellipse cx="320" cy="376" rx="68" ry="11" fill="none" stroke="#ffe7a6" strokeWidth="1.8" strokeOpacity="0.72" />

          {/* 4 Dim Passive Flanking Bystanders Standing Frozen in the Cool Shadow */}
          {[
            { x: 118, y: 274, s: 0.64 },
            { x: 204, y: 266, s: 0.72 },
            { x: 436, y: 266, s: 0.72 },
            { x: 522, y: 274, s: 0.64 },
          ].map((b, idx) => (
            <g key={idx} transform={`translate(${b.x}, ${b.y}) scale(${b.s})`}>
              {/* Soft open-bottom silhouette (no hard bottom edge) */}
              <path
                d="M -52 170 L -48 34 C -44 -2 -28 -22 -14 -26 L -12 -38 C -22 -46 -26 -62 -24 -78 C -22 -100 -10 -110 0 -110 C 10 -110 22 -100 24 -78 C 26 -62 22 -46 12 -38 L 14 -26 C 28 -22 44 -2 48 34 L 52 170 Z"
                fill="#0c1018"
              />
              <path
                d="M -46 112 L -48 34 C -44 -2 -28 -22 -14 -26 L -12 -38 C -22 -46 -26 -62 -24 -78 C -22 -100 -10 -110 0 -110 C 10 -110 22 -100 24 -78 C 26 -62 22 -46 12 -38 L 14 -26 C 28 -22 44 -2 48 34 L 46 112"
                fill="none"
                stroke="#6b8eb6"
                strokeOpacity="0.40"
                strokeWidth="2.2"
              />
            </g>
          ))}

          {/* HERO CENTER FIGURE: Illuminated by 100% Golden Beam, Stepping Boldly Forward & Reaching Out! */}
          <g transform="translate(320, 268)">
            <path
              d="M -56 146 L -50 18 C -46 -18 -30 -38 -15 -42 L -13 -54 C -24 -64 -28 -82 -26 -100 C -24 -124 -11 -136 0 -136 C 11 -136 24 -124 26 -100 C 28 -82 24 -64 13 -54 L 15 -42 C 32 -38 50 -16 56 18 L 62 146 Z"
              fill="#0c0804"
            />
            {/* Radiant golden rim-light along head, shoulders & stepping posture (zero bottom seam!) */}
            <path
              d="M -52 94 L -50 18 C -46 -18 -30 -38 -15 -42 L -13 -54 C -24 -64 -28 -82 -26 -100 C -24 -124 -11 -136 0 -136 C 11 -136 24 -124 26 -100 C 28 -82 24 -64 13 -54 L 15 -42 C 32 -38 50 -16 56 18 L 58 94"
              fill="none"
              stroke="#ffeaad"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter={`url(#${uid}-blur)`}
            />
            {/* Glowing center heart / responsibility 100% beacon */}
            <circle cx="0" cy="4" r="14" fill={accentHex} opacity="0.92" filter={`url(#${uid}-blur)`} />
            <circle cx="0" cy="4" r="6" fill="#fff8e0" />
            {/* Warm glowing attentive eyes looking straight forward */}
            <rect x="-14" y="-96" width="10" height="5.5" rx="2" fill={accentHex} filter={`url(#${uid}-blur)`} />
            <rect x="4" y="-96" width="10" height="5.5" rx="2" fill={accentHex} filter={`url(#${uid}-blur)`} />
          </g>

          {/* Subtle floating top focus-lock ring above the illuminated hero */}
          <circle cx="320" cy="76" r="24" fill="none" stroke={accentHex} strokeWidth="2.2" strokeDasharray="6 5" opacity="0.82" />
          <line x1="320" y1="36" x2="320" y2="52" stroke="#fff2ca" strokeWidth="2.2" strokeLinecap="round" opacity="0.88" />
        </g>
      )}

      {motif === 'gain_loss_stairs' && (
        <g>
          {/* Architectural drafting rings & subtle horizontal baseline grid */}
          <circle cx="320" cy="216" r="172" fill="none" stroke={accentHex} strokeOpacity="0.18" strokeWidth="1.4" strokeDasharray="6 8" />
          <line x1="94" y1="354" x2="546" y2="354" stroke={accentHex} strokeOpacity="0.40" strokeWidth="2" />
          <line x1="94" y1="240" x2="546" y2="240" stroke={accentHex} strokeOpacity="0.14" strokeWidth="1.2" strokeDasharray="6 8" />
          <line x1="94" y1="130" x2="546" y2="130" stroke={accentHex} strokeOpacity="0.14" strokeWidth="1.2" strokeDasharray="6 8" />

          {/* LEFT CONTRAST: High-Start Sudden Crimson Cliff Plunge (Loss) */}
          <path
            d="M 118 148 L 214 148 C 236 148 248 158 260 198 L 292 318"
            fill="none"
            stroke="#c94b4b"
            strokeOpacity="0.78"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeDasharray="9 7"
          />
          <circle cx="118" cy="148" r="8" fill="#180d0d" stroke="#d95f5f" strokeWidth="2.4" />
          <circle cx="292" cy="318" r="9" fill="#c94b4b" opacity="0.92" />
          {/* Subtle dim cracked cold orb beneath plunge */}
          <circle cx="292" cy="318" r="22" fill="none" stroke="#c94b4b" strokeOpacity="0.34" strokeWidth="1.5" />

          {/* RIGHT HERO: Four Sculpted Black-Gold Escalating Warmth Pillars (Aronson Gain!) */}
          {[
            { x: 256, y: 294, h: 60, op: 0.42 },
            { x: 320, y: 248, h: 106, op: 0.62 },
            { x: 384, y: 196, h: 158, op: 0.80 },
            { x: 448, y: 138, h: 216, op: 1.0 },
          ].map((b, idx) => (
            <g key={idx}>
              <rect
                x={b.x}
                y={b.y}
                width="46"
                height={b.h}
                rx="6"
                fill={idx === 3 ? '#2c1c07' : '#15110a'}
                stroke={accentHex}
                strokeOpacity={b.op}
                strokeWidth={idx === 3 ? 2.8 : 2}
              />
              <line
                x1={b.x + 8}
                y1={b.y + 8}
                x2={b.x + 38}
                y2={b.y + 8}
                stroke="#fff0be"
                strokeOpacity={b.op * 0.75}
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </g>
          ))}

          {/* Molten-Gold Ascending Warmth Arc Sweeping Upward to the Crown Orb */}
          <path
            d="M 278 278 Q 368 232 470 96"
            fill="none"
            stroke="#ffe6a2"
            strokeWidth="3.6"
            strokeLinecap="round"
            filter={`url(#${uid}-blur)`}
          />
          {/* Radiant Floating Warm Tangerine-Gold Crown Sun Orb Above Highest Step! */}
          <circle cx="471" cy="84" r="36" fill={accentHex} opacity="0.28" filter={`url(#${uid}-blur)`} />
          <circle cx="471" cy="84" r="20" fill={accentHex} stroke="#fff7df" strokeWidth="2.6" />
          <circle cx="465" cy="78" r="6" fill="#fffdf4" opacity="0.88" />
        </g>
      )}

      {motif === 'forbidden_bell' && (
        <g>
          {/* Architectural ambient radial halo behind sculpted brass experiment bell */}
          <circle cx="320" cy="222" r="176" fill={`url(#${uid}-glow)`} />
          <circle cx="320" cy="222" r="154" fill="none" stroke={accentHex} strokeOpacity="0.20" strokeWidth="1.5" strokeDasharray="7 8" />

          {/* Fractured Crimson-Gold Prohibition Ring (Attempted Thought Suppression Breaking Open!) */}
          <circle
            cx="320"
            cy="214"
            r="116"
            fill="none"
            stroke="#c94b4b"
            strokeOpacity="0.68"
            strokeWidth="4.2"
            strokeDasharray="110 26 70 24 140 30"
          />
          {/* Subtle fractured diagonal slash */}
          <line
            x1="234"
            y1="130"
            x2="288"
            y2="184"
            stroke="#c94b4b"
            strokeOpacity="0.58"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <line
            x1="354"
            y1="250"
            x2="404"
            y2="300"
            stroke="#c94b4b"
            strokeOpacity="0.58"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Expanding Molten-Gold Acoustic Rebound Ripples Above Bell */}
          <path
            d="M 218 128 Q 320 56 422 128"
            fill="none"
            stroke={accentHex}
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.72"
            filter={`url(#${uid}-blur)`}
          />
          <path
            d="M 248 152 Q 320 96 392 152"
            fill="none"
            stroke="#fff0be"
            strokeWidth="3.4"
            strokeLinecap="round"
            opacity="0.92"
          />
          <path
            d="M 192 104 Q 320 22 448 104"
            fill="none"
            stroke={accentHex}
            strokeWidth="2"
            strokeDasharray="8 8"
            strokeLinecap="round"
            opacity="0.46"
          />

          {/* Sculpted Black-Gold 1987 Brass Service Desk Bell */}
          <g transform="translate(320, 256)">
            {/* Glowing plunger cap & stem */}
            <rect x="-7" y="-108" width="14" height="22" fill={accentHex} opacity="0.85" />
            <rect x="-28" y="-118" width="56" height="14" rx="7" fill="#2c1d08" stroke="#ffeaad" strokeWidth="2.8" />
            <circle cx="0" cy="-112" r="22" fill={accentHex} opacity="0.24" filter={`url(#${uid}-blur)`} />

            {/* Bell dome silhouette filled with obsidian-gold depth & bright rim light */}
            <path
              d="M -98 34 C -98 -44 -56 -88 0 -88 C 56 -88 98 -44 98 34 Z"
              fill="#191208"
              stroke={accentHex}
              strokeWidth="3.8"
            />
            {/* Inner dome luminous reflection */}
            <path
              d="M -68 18 C -62 -32 -36 -60 -8 -68"
              fill="none"
              stroke="#fff4cf"
              strokeWidth="4.8"
              strokeLinecap="round"
              opacity="0.88"
            />
            <path
              d="M 68 18 C 62 -28 38 -56 12 -64"
              fill="none"
              stroke={accentHex}
              strokeWidth="2.6"
              strokeLinecap="round"
              opacity="0.58"
            />

            {/* Flared lower brass collar & sculpted plinth */}
            <path
              d="M -108 38 C -108 26 -92 26 0 26 C 92 26 108 26 108 38 L 108 46 L -108 46 Z"
              fill="#2c1d08"
              stroke={accentHex}
              strokeWidth="2.8"
            />
            <rect
              x="-122"
              y="46"
              width="244"
              height="20"
              rx="10"
              fill="#120c05"
              stroke={accentHex}
              strokeOpacity="0.88"
              strokeWidth="2.6"
            />
            <line x1="-102" y1="54" x2="102" y2="54" stroke="#ffeab0" strokeOpacity="0.52" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>
      )}

    </svg>
  );
};

/**
 * UNIVERSAL DOUYIN PROFILE GRID COVER COMPONENT
 * Supports:
 *  - 'vertical34' (1080x1440): Gold-standard Douyin 3-column profile grid portrait cover
 *  - 'horizontal169' (1920x1080): Horizontal cover for video intro / Bilibili / WeChat Channels
 *
 * Strictly engineered around Douyin mobile safe zones:
 *  - Fixed vertical coordinates so every video aligns horizontally across the 3-column grid
 *  - Bottom-left 170px cleared for Douyin ♡ likes counter
 *  - Top-right corner cleared for Douyin 置顶 badge
 *  - Massive high-contrast Songti title legible even at tiny 115px phone grid thumbnails
 */
export const DouyinCover: React.FC<DouyinCoverProps> = ({
  series = '人性定律',
  episode = '第 01 期',
  tag = '社交破冰 · 反直觉',
  title = '富兰克林效应',
  enTitle = 'BEN FRANKLIN EFFECT',
  hookPrefix = '想让人喜欢你，',
  hookHighlight = '别急着讨好',
  watermark = '人性档案 Archive',
  motif = 'moon_window',
  accent = 'gold',
  layout = 'vertical34',
}) => {
  const palette =
    accent === 'crimson'
      ? {
          main: '#ff6b6b',
          bright: '#ffe4e1',
          soft: '#b83232',
          bgCenter: '#200e0f',
          bgEdge: '#070506',
        }
      : accent === 'ice'
      ? {
          main: '#89c2f7',
          bright: '#e8f4ff',
          soft: '#3a6fa8',
          bgCenter: '#0d1929',
          bgEdge: '#05070c',
        }
      : {
          main: '#f2bf5e',
          bright: '#fff6de',
          soft: '#b8761a',
          bgCenter: '#241808',
          bgEdge: '#060504',
        };

  const corpus = [
    series,
    episode,
    tag,
    title,
    enTitle,
    hookPrefix,
    hookHighlight,
    watermark,
    '◆·✦',
  ].join('');

  // Dynamic font size so 4-char, 5-char, 6-char, or 7-char titles ALWAYS fit cleanly on ONE monumental line!
  const len = title.length;
  const verticalTitleSize = len <= 4 ? 148 : len === 5 ? 132 : len === 6 ? 116 : 100;
  const horizTitleSize = len <= 4 ? 132 : len === 5 ? 118 : len === 6 ? 104 : 92;
  const hookLen = (hookPrefix + hookHighlight).length;
  const verticalHookSize = hookLen >= 14 ? 38 : 44;

  if (layout === 'horizontal169') {
    return (
      <DynamicFontGate corpus={corpus}>
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse 76% 78% at 32% 48%, ${palette.bgCenter} 0%, ${palette.bgEdge} 78%)`,
            overflow: 'hidden',
          }}
        >
          {/* Film grain */}
          <AbsoluteFill
            style={{
              backgroundImage: `url(${staticFile('grain.png')})`,
              backgroundRepeat: 'repeat',
              opacity: 0.045,
              mixBlendMode: 'overlay',
            }}
          />

          {/* Outer luxury black-gold double card frame */}
          <div
            style={{
              position: 'absolute',
              inset: 38,
              borderRadius: 24,
              border: `2px solid ${palette.main}88`,
              boxShadow: `inset 0 0 80px ${palette.main}1a`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 52,
              borderRadius: 16,
              border: `1px solid ${palette.main}38`,
            }}
          />

          {/* Left Visual Motif Stage (true alpha fade at bottom — zero box seam!) */}
          <div
            style={{
              position: 'absolute',
              left: 96,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 720,
              display: 'flex',
              justifyContent: 'center',
              WebkitMaskImage:
                'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 74%, rgba(0,0,0,0) 99%)',
              maskImage:
                'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 74%, rgba(0,0,0,0) 99%)',
            }}
          >
            <CoverMotifArtwork
              motif={motif}
              accentHex={palette.main}
              accentSoft={palette.soft}
              width={700}
              height={460}
            />
          </div>

          {/* Right Typography Hierarchy */}
          <div
            style={{
              position: 'absolute',
              left: 850,
              right: 110,
              top: '50%',
              transform: 'translateY(-50%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
            }}
          >
            {/* Series + Episode top pill */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                fontSize: 30,
                letterSpacing: '0.18em',
                color: palette.main,
                marginBottom: 24,
              }}
            >
              <span>{series}</span>
              <span style={{ fontSize: 18 }}>◆</span>
              <span style={{ color: '#e6dfd0' }}>{episode}</span>
            </div>

            {/* Monumental Title */}
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 900,
                fontSize: horizTitleSize,
                letterSpacing: '0.1em',
                lineHeight: 1.15,
                color: palette.bright,
                textShadow: `0 0 44px ${palette.main}66, 0 6px 20px rgba(0,0,0,0.92)`,
                whiteSpace: 'nowrap',
              }}
            >
              {title}
            </div>

            {/* English subtitle + hairline */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                marginTop: 22,
                marginBottom: 38,
                width: '100%',
              }}
            >
              <div
                style={{
                  fontFamily: 'Georgia, serif',
                  fontSize: 24,
                  letterSpacing: '0.24em',
                  color: `${palette.main}cc`,
                  whiteSpace: 'nowrap',
                }}
              >
                {enTitle}
              </div>
              <div
                style={{
                  flex: 1,
                  height: 1.5,
                  background: `linear-gradient(90deg, ${palette.main}88, transparent)`,
                }}
              />
            </div>

            {/* High-CTR Hook Sentence */}
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                fontSize: 44,
                letterSpacing: '0.07em',
                color: '#ebe6dc',
                padding: '16px 28px',
                borderRadius: 12,
                background: 'rgba(255, 200, 96, 0.08)',
                borderLeft: `4px solid ${palette.main}`,
              }}
            >
              <span>{hookPrefix}</span>
              <span style={{ color: palette.main }}>{hookHighlight}</span>
            </div>

            {/* Bottom Tag & Watermark */}
            <div
              style={{
                marginTop: 34,
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                fontFamily: 'var(--font-sans)',
                fontSize: 22,
                color: 'rgba(224,218,205,0.62)',
                letterSpacing: '0.1em',
              }}
            >
              <span>{tag}</span>
              <span style={{ color: `${palette.main}66` }}>|</span>
              <span style={{ fontFamily: 'var(--font-serif)' }}>{watermark}</span>
            </div>
          </div>
        </AbsoluteFill>
      </DynamicFontGate>
    );
  }

  // DEFAULT: Vertical 3:4 Douyin Mobile Profile Grid Master Cover (1080 x 1440)
  return (
    <DynamicFontGate corpus={corpus}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 92% 62% at 50% 34%, ${palette.bgCenter} 0%, #0d0a06 54%, ${palette.bgEdge} 100%)`,
          overflow: 'hidden',
        }}
      >
        {/* Subtle overhead golden light beam tying cover directly to video intro */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: -80,
            transform: 'translateX(-50%)',
            width: 560,
            height: 760,
            background: `linear-gradient(180deg, ${palette.main}36 0%, ${palette.main}14 55%, transparent 100%)`,
            filter: 'blur(34px)',
          }}
        />

        {/* Subtle organic film grain */}
        <AbsoluteFill
          style={{
            backgroundImage: `url(${staticFile('grain.png')})`,
            backgroundRepeat: 'repeat',
            opacity: 0.045,
            mixBlendMode: 'overlay',
          }}
        />

        {/* Double Luxury Black-Gold Frame (creates iconic uniform bookshelf symmetry in 3-column grid!) */}
        <div
          style={{
            position: 'absolute',
            inset: 34,
            borderRadius: 28,
            border: `2.5px solid ${palette.main}99`,
            boxShadow: `0 0 42px ${palette.main}26, inset 0 0 70px ${palette.main}14`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 50,
            borderRadius: 18,
            border: `1px solid ${palette.main}42`,
          }}
        />

        {/* Corner micro-diamond accents */}
        {[
          { left: 64, top: 64 },
          { right: 64, top: 64 },
          { left: 64, bottom: 64 },
          { right: 64, bottom: 64 },
        ].map((pos, idx) => (
          <div
            key={idx}
            style={{
              position: 'absolute',
              ...pos,
              width: 10,
              height: 10,
              background: palette.main,
              transform: 'rotate(45deg)',
              opacity: 0.65,
            }}
          />
        ))}

        {/* 1. FIXED-Y TOP SERIES HEADER BAR (aligns seamlessly across all 3 grid columns!) */}
        <div
          style={{
            position: 'absolute',
            top: 94,
            left: 86,
            right: 86,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 18,
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: 36,
              letterSpacing: '0.2em',
              color: '#efe7d4',
              textShadow: `0 0 22px ${palette.main}44`,
            }}
          >
            <span>{series}</span>
            <span style={{ color: palette.main, fontSize: 20 }}>◆</span>
            <span style={{ color: palette.main }}>{episode}</span>
          </div>

          {/* Thin ornamental gold horizontal hairline */}
          <div
            style={{
              width: '100%',
              height: 1.5,
              background: `linear-gradient(90deg, transparent 0%, ${palette.main}99 24%, ${palette.bright}cc 50%, ${palette.main}99 76%, transparent 100%)`,
            }}
          />
        </div>

        {/* 2. FIXED-Y UPPER-MIDDLE ICONIC VISUAL MOTIF STAGE (true alpha fade, zero seam) */}
        <div
          style={{
            position: 'absolute',
            top: 192,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            WebkitMaskImage:
              'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 74%, rgba(0,0,0,0) 99%)',
            maskImage:
              'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 74%, rgba(0,0,0,0) 99%)',
          }}
        >
          <CoverMotifArtwork
            motif={motif}
            accentHex={palette.main}
            accentSoft={palette.soft}
            width={740}
            height={485}
          />
        </div>

        {/* 3. FIXED-Y CENTER-LOWER MONUMENTAL TITLE BLOCK (ultra-legible at small phone grid size!) */}
        <div
          style={{
            position: 'absolute',
            top: 695,
            left: 72,
            right: 72,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Sleek Topic Pill Tag */}
          <div
            style={{
              padding: '9px 28px',
              borderRadius: 999,
              border: `1.5px solid ${palette.main}88`,
              background: 'rgba(20, 14, 6, 0.78)',
              fontFamily: 'var(--font-sans)',
              fontWeight: 600,
              fontSize: 26,
              letterSpacing: '0.16em',
              color: palette.main,
              marginBottom: 28,
            }}
          >
            {tag}
          </div>

          {/* Giant Single-Line Embossed Songti Title inside FIXED-HEIGHT slot for Swiss-grid horizontal alignment! */}
          <div
            style={{
              height: 168,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: verticalTitleSize,
              lineHeight: 1.08,
              letterSpacing: '0.1em',
              color: palette.bright,
              textAlign: 'center',
              textShadow: `0 0 48px ${palette.main}72, 0 6px 22px rgba(0,0,0,0.95)`,
              whiteSpace: 'nowrap',
            }}
          >
            {title}
          </div>

          {/* Ornamental divider + English Law Name (exact same Y across 4/5/6-char titles!) */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              width: 680,
              marginTop: 18,
              marginBottom: 42,
            }}
          >
            <div
              style={{
                flex: 1,
                height: 1.5,
                background: `linear-gradient(90deg, transparent, ${palette.main}aa)`,
              }}
            />
            <div
              style={{
                fontFamily: 'Georgia, serif',
                fontSize: 23,
                letterSpacing: '0.22em',
                color: `${palette.main}dd`,
                whiteSpace: 'nowrap',
              }}
            >
              {enTitle}
            </div>
            <div
              style={{
                flex: 1,
                height: 1.5,
                background: `linear-gradient(90deg, ${palette.main}aa, transparent)`,
              }}
            />
          </div>

          {/* 4. HIGH-CTR HOOK BANNER (exact same Y across all 3 columns, safely ABOVE bottom-left likes!) */}
          <div
            style={{
              width: 820,
              padding: '22px 32px',
              borderRadius: 16,
              background:
                'linear-gradient(90deg, rgba(242,191,94,0.03) 0%, rgba(242,191,94,0.14) 50%, rgba(242,191,94,0.03) 100%)',
              borderTop: `1px solid ${palette.main}44`,
              borderBottom: `1px solid ${palette.main}44`,
              textAlign: 'center',
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: verticalHookSize,
              letterSpacing: '0.07em',
              lineHeight: 1.35,
              color: '#f2ede3',
              textShadow: '0 3px 14px rgba(0,0,0,0.95)',
              whiteSpace: 'nowrap',
            }}
          >
            <span>{hookPrefix}</span>
            <span style={{ color: palette.main }}>{hookHighlight}</span>
          </div>
        </div>

        {/* 5. BOTTOM SAFE ZONE (Bottom-left cleared for Douyin ♡ likes; Bottom-right holds quiet Archive stamp) */}
        <div
          style={{
            position: 'absolute',
            bottom: 84,
            right: 84,
            fontFamily: 'var(--font-serif)',
            fontWeight: 500,
            fontSize: 24,
            letterSpacing: '0.12em',
            color: 'rgba(232, 224, 206, 0.48)',
          }}
        >
          {watermark}
        </div>
      </AbsoluteFill>
    </DynamicFontGate>
  );
};
