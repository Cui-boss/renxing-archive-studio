import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import '../styles/fonts.css';
import { FontLoader } from '../components/FontLoader';
import { CinemaChrome } from '../components/CinemaChrome';
import {
  EP05_CHINESE_GLYPHS_CORPUS,
  EP05_CITATIONS,
  EP05_DURATION_IN_FRAMES,
  EP05_SUBTITLES,
} from './timeline';
import { Ep05Scene0Hook } from './scenes/Ep05Scene0Hook';
import { Ep05Scene1Cards } from './scenes/Ep05Scene1Cards';
import { Ep05Scene2Contrast } from './scenes/Ep05Scene2Contrast';
import { Ep05Scene3DropIgnite } from './scenes/Ep05Scene3DropIgnite';
import { Ep05Scene4LawAndExp } from './scenes/Ep05Scene4LawAndExp';
import { Ep05Scene5Mechanism } from './scenes/Ep05Scene5Mechanism';
import { Ep05Scene6RealLife } from './scenes/Ep05Scene6RealLife';
import { Ep05Scene7Boundary } from './scenes/Ep05Scene7Boundary';
import { Ep05Scene8Finale } from './scenes/Ep05Scene8Finale';

/**
 * Master Timeline Assembly — Episode 05 《宜家效应 (IKEA EFFECT)》
 * 1920x1080 @ 30fps, 2130 frames (71.00s) synced 1:1 to assets/bgm/midnight_plucked_trap.mp3 + horology Foley!
 *
 * Signature "Obsidian Horology & Drafting Atelier" Original World + Strict ONE-TRACK READING:
 *  - Opens with 2.7s cold pain-point hook -> 3.3s Black-Gold 5-Card Draw Ritual
 *  - 16.65s Trap Drop locks the missing 10% golden master gear & ignites the entire brass clockwork
 *  - ZERO simultaneous dual-text overload across all 71 seconds!
 */
export const Ep05Video: React.FC<{ includeAudio?: boolean }> = ({ includeAudio = true }) => {
  return (
    <FontLoader corpus={EP05_CHINESE_GLYPHS_CORPUS}>
      <AbsoluteFill style={{ backgroundColor: '#030406', overflow: 'hidden' }}>
        {includeAudio && <Audio src={staticFile('audio/ep05_mix.mp3')} volume={1} />}

        {/* Scene 0: 0.00s - 2.75s (0..82) 2.7s Pain-Point Visual Hook — Sealed 100% Box Pushed Back */}
        <Sequence from={0} durationInFrames={83}>
          <Ep05Scene0Hook />
        </Sequence>

        {/* Scene 1: 2.77s - 6.13s (83..183) Black-Gold 5-Card Draw Ritual over Horology Atelier (No Bottom Sub) */}
        <Sequence from={83} durationInFrames={101}>
          <Ep05Scene1Cards />
        </Sequence>

        {/* Scene 2: 6.13s - 16.63s (184..499) Pure Acting: 100% Cold Rejection -> 90% Open Clockwork Socket */}
        <Sequence from={184} durationInFrames={316}>
          <Ep05Scene2Contrast />
        </Sequence>

        {/* Scene 3: 16.65s - 24.85s (500..745) DROP! Golden Gear Locks & Blueprint Ignites (No Bottom Sub) */}
        <Sequence from={500} durationInFrames={246}>
          <Ep05Scene3DropIgnite />
        </Sequence>

        {/* Scene 4: 24.85s - 32.95s (746..988) Law Naming & Harvard Box Experiment +63% (No Bottom Sub) */}
        <Sequence from={746} durationInFrames={243}>
          <Ep05Scene4LawAndExp />
        </Sequence>

        {/* Scene 5: 32.95s - 41.05s (989..1231) Pure Physical Metaphor: Critic Reticle vs Co-Creator Bond */}
        <Sequence from={989} durationInFrames={243}>
          <Ep05Scene5Mechanism />
        </Sequence>

        {/* Scene 6: 41.05s - 49.00s (1232..1469) Real-Life Single-Focus: 10% Boss Dial & Twin Meshing Gears (No Bottom Sub) */}
        <Sequence from={1232} durationInFrames={238}>
          <Ep05Scene6RealLife />
        </Sequence>

        {/* Scene 7: 49.00s - 57.00s (1470..1709) Quiet Piano Breakdown — Sober Boundary Split (No Bottom Sub) */}
        <Sequence from={1470} durationInFrames={240}>
          <Ep05Scene7Boundary />
        </Sequence>

        {/* Scene 8: 57.00s - 71.00s (1710..2129) Macro Escapement Build -> 65.25s Drop Monumental Closing Aphorism */}
        <Sequence from={1710} durationInFrames={420}>
          <Ep05Scene8Finale />
        </Sequence>

        {/* Global Cinema Chrome with 66px Mobile-First Monumental Songti Subtitles */}
        <CinemaChrome
          subtitles={EP05_SUBTITLES}
          citations={EP05_CITATIONS}
          durationInFrames={EP05_DURATION_IN_FRAMES}
          seriesLabel="人性定律"
          episodeLabel="第 05 期"
          badgeRevealFrame={184}
          watermark="人性档案 Archive"
          subtitleFontSize={66}
          subtitleBottom={52}
        />
      </AbsoluteFill>
    </FontLoader>
  );
};
