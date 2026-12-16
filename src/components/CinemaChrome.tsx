import React from 'react';
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from 'remotion';
import {
  CITATIONS,
  CitationCue,
  DURATION_IN_FRAMES,
  SUBTITLES,
  SubtitleCue,
} from '../timeline';

export interface CinemaChromeProps {
  subtitles?: SubtitleCue[];
  citations?: CitationCue[];
  durationInFrames?: number;
  seriesLabel?: string;
  episodeLabel?: string;
  badgeRevealFrame?: number;
  watermark?: string;
  subtitleFontSize?: number;
  subtitleBottom?: number;
}

/**
 * Cinema-grade persistent overlay matching @人性档案 Archive:
 * - Fine film grain (eliminates 8-bit dark gradient banding)
 * - Soft dark vignette
 * - Top-left episode badge (after Intro)
 * - Top-center muted academic citation
 * - Top-right thin-framed Archive watermark
 * - Bottom centered monumental Songti subtitles with gold/red emphasis
 */
export const CinemaChrome: React.FC<CinemaChromeProps> = ({
  subtitles = SUBTITLES,
  citations = CITATIONS,
  durationInFrames = DURATION_IN_FRAMES,
  seriesLabel = '人性定律',
  episodeLabel = '精选篇',
  badgeRevealFrame = 116,
  watermark = '人性档案 Archive',
  subtitleFontSize = 46,
  subtitleBottom = 58,
}) => {
  const frame = useCurrentFrame();

  const activeSub = subtitles.find((s) => frame >= s.start && frame <= s.end);
  const activeCite = citations.find((c) => frame >= c.start && frame <= c.end);

  // Subtle top-left badge fades in after Card Intro
  const topLeftOpacity = interpolate(
    frame,
    [badgeRevealFrame, badgeRevealFrame + 14],
    [0, 0.72],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Final gentle fade to black in last 12 frames
  const endFade = interpolate(
    frame,
    [durationInFrames - 14, durationInFrames - 1],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Subtitle fade-in / fade-out & micro float-up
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

  let citeOpacity = 0;
  if (activeCite) {
    const fi = interpolate(frame, [activeCite.start, activeCite.start + 12], [0, 0.58], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const fo = interpolate(frame, [activeCite.end - 10, activeCite.end], [0.58, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    citeOpacity = Math.min(fi, fo);
  }

  // Subtle grain offset shift every 2 frames for ultra-fast organic film grain (GPU tiled!)
  const grainStep = Math.floor(frame / 2);
  const grainOffX = (grainStep * 73) % 256;
  const grainOffY = (grainStep * 137) % 256;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* Soft cinema vignette */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 84% 80% at 50% 48%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.48) 100%)',
        }}
      />

      {/* Ultra-fast pre-baked organic film grain tile (zero CPU SVG turbulence overhead) */}
      <AbsoluteFill
        style={{
          backgroundImage: `url(${staticFile('grain.png')})`,
          backgroundRepeat: 'repeat',
          backgroundPosition: `${grainOffX}px ${grainOffY}px`,
          opacity: 0.045,
          mixBlendMode: 'overlay',
        }}
      />

      {/* Top-left episode identifier (after intro) */}
      {topLeftOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            left: 48,
            top: 38,
            opacity: topLeftOpacity,
            fontFamily: 'var(--font-serif)',
            fontWeight: 500,
            fontSize: 22,
            letterSpacing: '0.14em',
            color: '#d8d4ca',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            textShadow: '0 2px 10px rgba(0,0,0,0.85)',
          }}
        >
          <span>{seriesLabel}</span>
          <span style={{ color: '#d4a351', fontSize: 13 }}>◆</span>
          <span>{episodeLabel}</span>
        </div>
      )}

      {/* Top-center academic source footnote */}
      {activeCite && citeOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            top: 34,
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '5px 20px',
            borderRadius: 999,
            background: 'rgba(6, 8, 12, 0.56)',
            textAlign: 'center',
            opacity: Math.min(0.86, citeOpacity * 1.35),
            fontFamily: 'var(--font-serif)',
            fontWeight: 500,
            fontSize: 18,
            letterSpacing: '0.06em',
            color: '#e0dcd2',
            textShadow: '0 2px 12px rgba(0,0,0,0.95)',
            whiteSpace: 'nowrap',
          }}
        >
          {activeCite.text}
        </div>
      )}

      {/* Top-right framed watermark matching Ep4 proportions */}
      <div
        style={{
          position: 'absolute',
          right: 48,
          top: 34,
          padding: '6px 15px',
          border: '1px solid rgba(216, 212, 202, 0.34)',
          borderRadius: 4,
          background: 'rgba(10, 12, 16, 0.32)',
          fontFamily: 'var(--font-serif)',
          fontWeight: 500,
          fontSize: 19,
          letterSpacing: '0.09em',
          color: 'rgba(232, 228, 220, 0.72)',
          textShadow: '0 1px 6px rgba(0,0,0,0.7)',
        }}
      >
        {watermark}
      </div>

      {/* Bottom cinema subtitle bar */}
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
              fontWeight: subtitleFontSize >= 58 ? 900 : 700,
              fontSize: subtitleFontSize,
              lineHeight: 1.26,
              letterSpacing: '0.07em',
              textAlign: 'center',
              padding: subtitleFontSize >= 58 ? '4px 18px' : '6px 26px',
              borderRadius: 10,
              background:
                subtitleFontSize >= 58
                  ? 'radial-gradient(ellipse 80% 70% at 50% 55%, rgba(4,4,6,0.62) 0%, rgba(4,4,6,0) 100%)'
                  : 'linear-gradient(90deg, rgba(5,6,9,0) 0%, rgba(5,6,9,0.52) 16%, rgba(5,6,9,0.52) 84%, rgba(5,6,9,0) 100%)',
              textShadow:
                '0 4px 24px rgba(0,0,0,0.98), 0 2px 6px rgba(0,0,0,0.98), 0 0 18px rgba(255,228,176,0.22)',
              whiteSpace: 'pre',
            }}
          >
            {activeSub.segments.map((seg, i) => {
              const color =
                seg.tone === 'gold'
                  ? '#ffd068'
                  : seg.tone === 'red'
                  ? '#ff5f6a'
                  : '#fff8eb';
              const glow =
                seg.tone === 'gold'
                  ? '0 0 32px rgba(255, 196, 72, 0.62), 0 4px 18px rgba(0,0,0,0.98)'
                  : seg.tone === 'red'
                  ? '0 0 30px rgba(255, 78, 92, 0.58), 0 4px 18px rgba(0,0,0,0.98)'
                  : '0 4px 22px rgba(0,0,0,0.98), 0 0 16px rgba(255,244,218,0.22)';
              return (
                <span key={i} style={{ color, textShadow: glow }}>
                  {seg.text}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Smooth black fade-out at end of video */}
      {endFade > 0.005 && (
        <AbsoluteFill style={{ backgroundColor: '#000', opacity: endFade }} />
      )}
    </AbsoluteFill>
  );
};
