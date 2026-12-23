import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import '../styles/fonts.css';
import { FontLoader } from '../components/FontLoader';
import { BrightCinemaChrome } from '../ep06/components/BrightCinemaChrome';
import {
  EP07_CHINESE_GLYPHS_CORPUS,
  EP07_DURATION_IN_FRAMES,
  EP07_SUBTITLES,
} from './timeline';
import { Ep07Scene0Hook } from './scenes/Ep07Scene0Hook';
import { Ep07Scene1Cards } from './scenes/Ep07Scene1Cards';
import { Ep07Scene2DelhiStory } from './scenes/Ep07Scene2DelhiStory';
import { Ep07Scene3DropAndLaw } from './scenes/Ep07Scene3DropAndLaw';
import { Ep07Scene4ModernTrio } from './scenes/Ep07Scene4ModernTrio';
import { Ep07Scene5ScaleMechanism } from './scenes/Ep07Scene5ScaleMechanism';
import { Ep07Scene6GoldenRewind } from './scenes/Ep07Scene6GoldenRewind';
import { Ep07Scene7Finale } from './scenes/Ep07Scene7Finale';
import { Ep07Scene8ArchiveCard } from './scenes/Ep07Scene8ArchiveCard';

/**
 * Master Timeline Assembly — Episode 07 《眼镜蛇效应 (COBRA EFFECT)》
 * 1920x1080 @ 30fps, 2094 frames (69.80s) synced 1:1 to midnight_plucked_trap clean instrumental!
 *
 * Bright Daylight Editorial Comedy Direction:
 *  - 100% Unified Bright Sunlit Editorial Style (Wes-Anderson sandstone / mint / honey-gold)
 *  - 2.8s Bright Market Hook -> Bright 5-Card Draw -> Delhi Cobra Farm Comedy -> 16.65s Drop Flood ->
 *    Contemporary 3-Act Comedy (Office / Parenting / Couple) -> Brass Incentive Scale ->
 *    Golden Rewind Reversal -> Sunlit Courtyard Finale -> 2.20s Pause-to-Read Archive Card!
 *  - Strict ONE-TRACK READING (单轨阅读 · 文画一体) & ZERO mid-video academic citations!
 */
export const Ep07Video: React.FC<{ includeAudio?: boolean }> = ({ includeAudio = true }) => {
  return (
    <FontLoader corpus={EP07_CHINESE_GLYPHS_CORPUS}>
      <AbsoluteFill style={{ backgroundColor: '#faf3e4', overflow: 'hidden' }}>
        {includeAudio && <Audio src={staticFile('audio/ep07_mix.mp3')} volume={1} />}

        {/* Scene 0: 0.00s - 2.80s (f0..f83) 2.8s Bright Market Hook */}
        <Sequence from={0} durationInFrames={84}>
          <Ep07Scene0Hook />
        </Sequence>

        {/* Scene 1: 2.80s - 6.13s (f84..f183) Bright Morning Ivory-Gold 5-Card Draw Ritual (No Bottom Sub) */}
        <Sequence from={84} durationInFrames={100}>
          <Ep07Scene1Cards />
        </Sequence>

        {/* Scene 2: 6.13s - 16.63s (f184..f499) 3-Act Sunlit Delhi Market Comic-Drama */}
        <Sequence from={184} durationInFrames={316}>
          <Ep07Scene2DelhiStory />
        </Sequence>

        {/* Scene 3: 16.67s - 24.83s (f500..f745) EXACT DROP! Cobra Flood -> Bright Law Naming */}
        <Sequence from={500} durationInFrames={246}>
          <Ep07Scene3DropAndLaw />
        </Sequence>

        {/* Scene 4: 24.87s - 41.03s (f746..f1231) Contemporary Everyday 3-Act Comedy (Office / Kid / Couple) */}
        <Sequence from={746} durationInFrames={486}>
          <Ep07Scene4ModernTrio />
        </Sequence>

        {/* Scene 5: 41.07s - 49.97s (f1232..f1499) Brass & Coral Incentive Balance Scale (No Bottom Sub) */}
        <Sequence from={1232} durationInFrames={268}>
          <Ep07Scene5ScaleMechanism />
        </Sequence>

        {/* Scene 6: 50.00s - 59.47s (f1500..f1784) Bright Golden Rewind — Flip the Incentive! */}
        <Sequence from={1500} durationInFrames={285}>
          <Ep07Scene6GoldenRewind />
        </Sequence>

        {/* Scene 7: 59.50s - 67.57s (f1785..f2027) Sunlit Courtyard Finale & Closing Aphorism (No Bottom Sub) */}
        <Sequence from={1785} durationInFrames={243}>
          <Ep07Scene7Finale />
        </Sequence>

        {/* Scene 8: 67.60s - 69.80s (f2028..f2093) Exact 2.20s Pause-to-Read Archive Card (Zero Fade-Out!) */}
        <Sequence from={2028} durationInFrames={66}>
          <Ep07Scene8ArchiveCard />
        </Sequence>

        {/* Unified Bright Editorial Cinema Chrome (Zero mid-video citations, crisp 66px dark-ink subtitles) */}
        <BrightCinemaChrome
          subtitles={EP07_SUBTITLES}
          durationInFrames={EP07_DURATION_IN_FRAMES}
          seriesLabel="人性定律"
          episodeLabel="第 07 期"
          badgeRevealFrame={180}
          watermark="人性档案 Archive"
          subtitleFontSize={66}
          subtitleBottom={46}
          archiveStartFrame={2028}
        />
      </AbsoluteFill>
    </FontLoader>
  );
};
