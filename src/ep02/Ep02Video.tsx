import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import '../styles/fonts.css';
import { FontLoader } from '../components/FontLoader';
import { CinemaChrome } from '../components/CinemaChrome';
import {
  EP02_CHINESE_GLYPHS_CORPUS,
  EP02_CITATIONS,
  EP02_DURATION_IN_FRAMES,
  EP02_SUBTITLES,
} from './timeline';
import { Ep02Scene1Cards } from './scenes/Ep02Scene1Cards';
import { Ep02Scene2Anxiety } from './scenes/Ep02Scene2Anxiety';
import { Ep02Scene3GodViewDrop } from './scenes/Ep02Scene3GodViewDrop';
import { Ep02Scene4LawReveal } from './scenes/Ep02Scene4LawReveal';
import { Ep02Scene5Experiment } from './scenes/Ep02Scene5Experiment';
import { Ep02Scene6Mechanism } from './scenes/Ep02Scene6Mechanism';
import { Ep02Scene7Liberation } from './scenes/Ep02Scene7Liberation';
import { Ep02Scene8Boundary } from './scenes/Ep02Scene8Boundary';
import { Ep02Scene9Finale } from './scenes/Ep02Scene9Finale';

/**
 * Master Timeline Assembly — Episode 02 《聚光灯效应 (Spotlight Effect)》 HIGH-OCTANE REWORK
 * 1920x1080 @ 30fps, 2070 frames (69.00s) locked 1:1 to ep02_mix.mp3 beat grid!
 * Features 66px monumental bold Songti subtitles + Canvas 3D golden sand & lightning shatter VFX!
 */
export const Ep02Video: React.FC<{ includeAudio?: boolean }> = ({
  includeAudio = true,
}) => {
  return (
    <FontLoader corpus={EP02_CHINESE_GLYPHS_CORPUS}>
      <AbsoluteFill style={{ backgroundColor: '#020203', overflow: 'hidden' }}>
        {includeAudio && <Audio src={staticFile('audio/ep02_mix.mp3')} volume={1} />}

        {/* Scene 1: 0.00s - 3.97s (0..119) 3D Spinning Black-Gold Card Deck + Golden Sand */}
        <Sequence from={0} durationInFrames={120}>
          <Ep02Scene1Cards />
        </Sequence>

        {/* Scene 2: 4.00s - 18.13s (120..544) Electric Gaze Arc -> 3 Laser X-Slashed Portals -> Horizon Crack */}
        <Sequence from={120} durationInFrames={425}>
          <Ep02Scene2Anxiety />
        </Sequence>

        {/* Scene 3: 18.15s - 27.13s (545..814) NUCLEAR DROP! 3D Ocean of Spotlight Pillars + 134px Gold Slams */}
        <Sequence from={545} durationInFrames={270}>
          <Ep02Scene3GodViewDrop />
        </Sequence>

        {/* Scene 4: 27.15s - 34.77s (815..1043) Law Reveal + Incandescent Prism + 3 Fiery Gold Bullets */}
        <Sequence from={815} durationInFrames={229}>
          <Ep02Scene4LawReveal />
        </Sequence>

        {/* Scene 5: 34.80s - 39.97s (1044..1199) Cornell 2000 Neon Plaque + 178px "46% ⚡ 23%" Lightning Split */}
        <Sequence from={1044} durationInFrames={156}>
          <Ep02Scene5Experiment />
        </Sequence>

        {/* Scene 6: 40.00s - 52.77s (1200..1583) CLIMAX: Giant Profile Head + Jagged Lightning Shattering Anxiety! */}
        <Sequence from={1200} durationInFrames={384}>
          <Ep02Scene6Mechanism />
        </Sequence>

        {/* Scene 7: 52.80s - 61.53s (1584..1846) 3 Molten-Gold Antidote Bars -> Blazing Golden Archway Portal */}
        <Sequence from={1584} durationInFrames={263}>
          <Ep02Scene7Liberation />
        </Sequence>

        {/* Scene 8: 61.55s - 64.83s (1847..1945) Boundary Hazard Cleaved by Blazing Golden Laser Slash */}
        <Sequence from={1847} durationInFrames={99}>
          <Ep02Scene8Boundary />
        </Sequence>

        {/* Scene 9: 64.85s - 69.00s (1946..2069) Epic Twin-Silhouette Golden Spire Finale */}
        <Sequence from={1946} durationInFrames={124}>
          <Ep02Scene9Finale />
        </Sequence>

        {/* Global Cinema Chrome with 66px Mobile-First Monumental Bold Songti Subtitles! */}
        <CinemaChrome
          subtitles={EP02_SUBTITLES}
          citations={EP02_CITATIONS}
          durationInFrames={EP02_DURATION_IN_FRAMES}
          seriesLabel="人性定律"
          episodeLabel="第 02 期"
          badgeRevealFrame={116}
          watermark="人性档案 Archive"
          subtitleFontSize={66}
          subtitleBottom={52}
        />
      </AbsoluteFill>
    </FontLoader>
  );
};
