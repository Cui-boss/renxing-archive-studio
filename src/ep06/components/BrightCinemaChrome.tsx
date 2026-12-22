import React from 'react';
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { SubtitleCue } from '../../timeline';
import { EP06_DURATION_IN_FRAMES, EP06_SUBTITLES } from '../timeline';

export interface BrightCinemaChromeProps {
  subtitles?: SubtitleCue[];
  durationInFrames?: number;
  seriesLabel?: string;
  episodeLabel?: string;
  badgeRevealFrame?: number;
  watermark?: string;
  subtitleFontSize?: number;
  subtitleBottom?: number;
  /** Hide top chrome cleanly on the final pause-to-read archival card */
  archiveStartFrame?: number;
}

/**
 * Bright Daylight Editorial Cinema Overlay for Episode 06:
 *  - ZERO dark vignette or black bars! Airy warm paper grain + subtle sunlit corner glow
 *  - Top-left frosted ivory pill ("人性定律 ◆ 第 06 期") in crisp espresso ink
 *  - Top-right framed warm-ink "人性档案 Archive" watermark
 *  - ZERO mid-video academic citations (per user request: citations live ONLY on final 2.2s card!)
 *  - Ultra-high-contrast 66px bright-mode bottom subtitles (deep espresso #211913 on frosted cream pill)
 *  - ZERO fade-to-black at the end so viewers can pause and read the final 2.2s archive card cleanly!
 */
export const BrightCinemaChrome: React.FC<BrightCinemaChromeProps> = ({
  subtitles = EP06_SUBTITLES,
  durationInFrames = EP06_DURATION_IN_FRAMES,
  seriesLabel = '人性定律',
  episodeLabel = '第 06 期',
  badgeRevealFrame = 116,
  watermark = '人性档案 Archive',
  subtitleFontSize = 66,
  subtitleBottom = 50,
  archiveStartFrame = 2004,
}) => {
  const frame = useCurrentFrame();
  const activeSub = subtitles.find((s) => frame >= s.start && frame <= s.end);

  const topLeftOpacity = interpolate(
    frame,
    [badgeRevealFrame, badgeRevealFrame + 14],
    [0, 0.92],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Fade top corner pills gently when the final archival card takes over (it has its own header/footer)
  const chromeDimForArchive = interpolate(
    frame,
    [archiveStartFrame - 6, archiveStartFrame + 6],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Subtitle fade & gentle upward float
  let subOpacity = 0;
  let subY = 10;
  if (activeSub) {
    const fi = interpolate(frame, [activeSub.start, activeSub.start + 7], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const fo = interpolate(frame, [activeSub.end - 6, activeSub.end], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    subOpacity = Math.min(fi, fo);
    subY = interpolate(frame, [activeSub.start, activeSub.start + 8], [10, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  // Subtle animated paper/film texture tile (GPU tiled, zero SVG turbulence cost)
  const grainStep = Math.floor(frame / 2);
  const grainOffX = (grainStep * 73) % 256;
  const grainOffY = (grainStep * 137) % 256;

  // Guard unused prop lint cleanly
  void durationInFrames;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* Soft warm sunlit perimeter breathing (barely-there warm parchment rim, never dark!) */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 88% 84% at 50% 48%, rgba(255,250,240,0) 64%, rgba(182,152,112,0.14) 100%)',
        }}
      />

      {/* Light organic print/paper grain */}
      <AbsoluteFill
        style={{
          backgroundImage: `url(${staticFile('grain.png')})`,
          backgroundRepeat: 'repeat',
          backgroundPosition: `${grainOffX}px ${grainOffY}px`,
          opacity: 0.028,
          mixBlendMode: 'multiply',
        }}
      />

      {/* Top-left bright-mode series + episode badge */}
      {topLeftOpacity * chromeDimForArchive > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 48,
            top: 34,
            opacity: topLeftOpacity * chromeDimForArchive,
            padding: '7px 18px',
            borderRadius: 999,
            background: 'rgba(255, 251, 244, 0.78)',
            border: '1px solid rgba(160, 128, 86, 0.28)',
            boxShadow: '0 4px 16px rgba(96, 76, 48, 0.08)',
            fontFamily: 'var(--font-serif)',
            fontWeight: 700,
            fontSize: 22,
            letterSpacing: '0.14em',
            color: '#342a21',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span>{seriesLabel}</span>
          <span style={{ color: '#d48224', fontSize: 13 }}>◆</span>
          <span>{episodeLabel}</span>
        </div>
      )}

      {/* Top-right bright-mode framed Archive watermark (always visible across main video) */}
      {chromeDimForArchive > 0.01 && (
        <div
          style={{
            position: 'absolute',
            right: 48,
            top: 34,
            opacity: chromeDimForArchive,
            padding: '7px 16px',
            border: '1.5px solid rgba(74, 58, 42, 0.28)',
            borderRadius: 6,
            background: 'rgba(255, 251, 244, 0.78)',
            boxShadow: '0 4px 16px rgba(96, 76, 48, 0.07)',
            fontFamily: 'var(--font-serif)',
            fontWeight: 600,
            fontSize: 19,
            letterSpacing: '0.09em',
            color: 'rgba(48, 38, 29, 0.84)',
          }}
        >
          {watermark}
        </div>
      )}

      {/* Bright-Mode Mobile-First 66px Monumental Songti Subtitle Pill */}
      {activeSub && subOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            bottom: subtitleBottom,
            left: 56,
            right: 56,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 900,
              fontSize: subtitleFontSize,
              lineHeight: 1.24,
              letterSpacing: '0.06em',
              textAlign: 'center',
              padding: '10px 34px',
              borderRadius: 18,
              background: 'rgba(255, 252, 245, 0.90)',
              border: '1.5px solid rgba(196, 158, 108, 0.34)',
              boxShadow:
                '0 10px 32px rgba(68, 52, 34, 0.14), 0 2px 6px rgba(68, 52, 34, 0.08)',
              whiteSpace: 'pre',
            }}
          >
            {activeSub.segments.map((seg, i) => {
              const color =
                seg.tone === 'gold'
                  ? '#c86c12'
                  : seg.tone === 'red'
                  ? '#c93838'
                  : '#241c16';
              return (
                <span key={i} style={{ color }}>
                  {seg.text}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
