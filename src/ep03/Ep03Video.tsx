import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import '../styles/fonts.css';
import { FontLoader } from '../components/FontLoader';
import { CinemaChrome } from '../components/CinemaChrome';
import {
  EP03_CHINESE_GLYPHS_CORPUS,
  EP03_CITATIONS,
  EP03_DURATION_IN_FRAMES,
  EP03_SUBTITLES,
} from './timeline';
import { Ep03Scene1Cards } from './scenes/Ep03Scene1Cards';
import { Ep03Scene2Abyss } from './scenes/Ep03Scene2Abyss';
import { Ep03Scene3DropRelease } from './scenes/Ep03Scene3DropRelease';
import { Ep03Scene4LawReveal } from './scenes/Ep03Scene4LawReveal';
import { Ep03Scene5Experiment } from './scenes/Ep03Scene5Experiment';
import { Ep03Scene6Mechanism } from './scenes/Ep03Scene6Mechanism';
import { Ep03Scene7Antidote } from './scenes/Ep03Scene7Antidote';
import { Ep03Scene8Boundary } from './scenes/Ep03Scene8Boundary';
import { Ep03Scene9Finale } from './scenes/Ep03Scene9Finale';

/**
 * Master Timeline Assembly — Episode 03 《沉没成本效应 (Sunk Cost Fallacy)》
 * 1920x1080 @ 30fps, 2070 frames (69.00s) synced 1:1 to ep03_mix.mp3 / ep03_mix.wav!
 * 100% bespoke abyssal anchor -> chain release -> bottomless hourglass -> 1985 balance scale ->
 * zero-reset dial -> dawn horizon cross-section storytelling.
 */
export const Ep03Video: React.FC<{ includeAudio?: boolean }> = ({ includeAudio = true }) => {
  return (
    <FontLoader corpus={EP03_CHINESE_GLYPHS_CORPUS}>
      <AbsoluteFill style={{ backgroundColor: '#020408', overflow: 'hidden' }}>
        {includeAudio && <Audio src={staticFile('audio/ep03_mix.mp3')} volume={1} />}

        {/* Scene 1: 0.00s - 3.97s (0..119) Black-Gold Card Draw over Dark-Gold Water Horizon */}
        <Sequence from={0} durationInFrames={120}>
          <Ep03Scene1Cards />
        </Sequence>

        {/* Scene 2: 4.00s - 18.13s (120..544) Deep-Sea Anchor Drag -> 3 Sunken Life Plaques -> Taut Chain */}
        <Sequence from={120} durationInFrames={425}>
          <Ep03Scene2Abyss />
        </Sequence>

        {/* Scene 3: 18.15s - 27.13s (545..814) DROP! Razor Gold Chain Sever -> Buoyant Ascent -> Ripples Headline */}
        <Sequence from={545} durationInFrames={270}>
          <Ep03Scene3DropRelease />
        </Sequence>

        {/* Scene 4: 27.15s - 34.77s (815..1043) Law Reveal + Bottomless Leaking Black-Gold Hourglass */}
        <Sequence from={815} durationInFrames={229}>
          <Ep03Scene4LawReveal />
        </Sequence>

        {/* Scene 5: 34.80s - 42.67s (1044..1280) Arkes & Blumer (1985) Monograph + $100 vs $50 Scale (54%) */}
        <Sequence from={1044} durationInFrames={237}>
          <Ep03Scene5Experiment />
        </Sequence>

        {/* Scene 6: 42.70s - 52.77s (1281..1583) Dual-Hemisphere Sunk Ledger Dial -> Zero Reset (0.00)! */}
        <Sequence from={1281} durationInFrames={303}>
          <Ep03Scene6Mechanism />
        </Sequence>

        {/* Scene 7: 52.80s - 61.53s (1584..1846) Three Sober Self-Check Questions -> Serene Golden Dawn Sea */}
        <Sequence from={1584} durationInFrames={263}>
          <Ep03Scene7Antidote />
        </Sequence>

        {/* Scene 8: 61.55s - 64.83s (1847..1945) Architectural Split Boundary: 半途而废 vs 顶级清醒 */}
        <Sequence from={1847} durationInFrames={99}>
          <Ep03Scene8Boundary />
        </Sequence>

        {/* Scene 9: 64.85s - 69.00s (1946..2069) Poetic Sea-Level / Seabed Cross-Section Finale */}
        <Sequence from={1946} durationInFrames={124}>
          <Ep03Scene9Finale />
        </Sequence>

        {/* Global Cinema Chrome with 66px Mobile-First Monumental Songti Subtitles */}
        <CinemaChrome
          subtitles={EP03_SUBTITLES}
          citations={EP03_CITATIONS}
          durationInFrames={EP03_DURATION_IN_FRAMES}
          seriesLabel="人性定律"
          episodeLabel="第 03 期"
          badgeRevealFrame={116}
          watermark="人性档案 Archive"
          subtitleFontSize={66}
          subtitleBottom={52}
        />
      </AbsoluteFill>
    </FontLoader>
  );
};
