import React, { useEffect, useState } from 'react';
import { continueRender, delayRender } from 'remotion';
import { ALL_CHINESE_GLYPHS_CORPUS } from '../timeline';

/**
 * Fast, rock-solid Chinese font readiness gate:
 * - Waits for webpack-bundled @fontsource/noto-serif-sc & @fontsource/noto-sans-sc
 *   woff2 slices covering EVERY Chinese character in the script corpus (~200KB total, <0.5s).
 * - Falls back natively to Windows-installed STZhongsong / Noto Sans SC if ever needed.
 * - Zero redundant multi-megabyte HTTP TTF transfers across concurrent render workers.
 */
export const FontLoader: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [handle] = useState(() => delayRender('Waiting for Chinese Noto fonts'));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await Promise.allSettled([
          document.fonts.load('500 32px "Noto Serif SC"', ALL_CHINESE_GLYPHS_CORPUS),
          document.fonts.load('700 48px "Noto Serif SC"', ALL_CHINESE_GLYPHS_CORPUS),
          document.fonts.load('900 64px "Noto Serif SC"', ALL_CHINESE_GLYPHS_CORPUS),
          document.fonts.load('400 24px "Noto Sans SC"', ALL_CHINESE_GLYPHS_CORPUS),
          document.fonts.load('600 28px "Noto Sans SC"', ALL_CHINESE_GLYPHS_CORPUS),
          document.fonts.load('700 32px "Noto Sans SC"', ALL_CHINESE_GLYPHS_CORPUS),
        ]);
        await document.fonts.ready;
      } catch (err) {
        console.warn('Font preload notice:', err);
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
  }, [handle]);

  return (
    <>
      <div
        aria-hidden
        style={{
          position: 'absolute',
          left: -9999,
          top: -9999,
          opacity: 0.001,
          pointerEvents: 'none',
          whiteSpace: 'nowrap',
        }}
      >
        <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 500 }}>
          {ALL_CHINESE_GLYPHS_CORPUS}
        </span>
        <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 700 }}>
          {ALL_CHINESE_GLYPHS_CORPUS}
        </span>
        <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 900 }}>
          {ALL_CHINESE_GLYPHS_CORPUS}
        </span>
        <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 400 }}>
          {ALL_CHINESE_GLYPHS_CORPUS}
        </span>
        <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 700 }}>
          {ALL_CHINESE_GLYPHS_CORPUS}
        </span>
      </div>
      {ready ? children : null}
    </>
  );
};
