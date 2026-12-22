import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import '../styles/fonts.css';
import { FontLoader } from '../components/FontLoader';
import { BrightCinemaChrome } from './components/BrightCinemaChrome';
import {
  EP06_CHINESE_GLYPHS_CORPUS,
  EP06_DURATION_IN_FRAMES,
  EP06_SUBTITLES,
} from './timeline';
import { Ep06Scene1Cards } from './scenes/Ep06Scene1Cards';
import { Ep06Scene2StoryChain } from './scenes/Ep06Scene2StoryChain';
import { Ep06Scene3DropPanorama } from './scenes/Ep06Scene3DropPanorama';
import { Ep06Scene4WhyCloseOnes } from './scenes/Ep06Scene4WhyCloseOnes';
import { Ep06Scene5RewindWarmth } from './scenes/Ep06Scene5RewindWarmth';
import { Ep06Scene6DailyTakeaway } from './scenes/Ep06Scene6DailyTakeaway';
import { Ep06Scene7Finale } from './scenes/Ep06Scene7Finale';
import { Ep06Scene8ArchiveCard } from './scenes/Ep06Scene8ArchiveCard';

/**
 * Master Timeline Assembly — Episode 06 《踢猫效应 (KICK THE CAT EFFECT)》
 * 1920x1080 @ 30fps, 2070 frames (69.00s) synced 1:1 to ep4_classic_drop beat grid!
 *
 * New Bright Daylight Editorial Cinema Direction:
 *  - 100% Unified Bright Sunlit Style across every scene (from morning ivory-gold cards to golden finale)
 *  - Relatable mass-appeal everyday family story (Boss -> Dad -> Mom -> Child -> Orange Cat -> 3s Doorway Pause -> Warm Reversal)
 *  - ZERO mid-video academic citations; dedicated crisp 2.2s pause-to-read Archive Card at the very end!
 *  - Strict ONE-TRACK READING (单轨阅读 · 文画一体) across all 69 seconds!
 */
export const Ep06Video: React.FC<{ includeAudio?: boolean }> = ({ includeAudio = true }) => {
  return (
    <FontLoader corpus={EP06_CHINESE_GLYPHS_CORPUS}>
      <AbsoluteFill style={{ backgroundColor: '#faf3e4', overflow: 'hidden' }}>
        {includeAudio && <Audio src={staticFile('audio/ep06_mix.mp3')} volume={1} />}

        {/* Scene 1: 0.00s - 3.97s (0..119) Bright Morning Ivory-Gold 5-Card Draw Ritual */}
        <Sequence from={0} durationInFrames={120}>
          <Ep06Scene1Cards />
        </Sequence>

        {/* Scene 2: 4.00s - 18.13s (120..544) Bright 4-Act Family Chain Story (Office -> Dinner -> Study -> Orange Cat) */}
        <Sequence from={120} durationInFrames={425}>
          <Ep06Scene2StoryChain />
        </Sequence>

        {/* Scene 3: 18.15s - 27.13s (545..814) DROP! 5-Character Panoramic Domino Frieze -> Law Naming (No Bottom Sub) */}
        <Sequence from={545} durationInFrames={270}>
          <Ep06Scene3DropPanorama />
        </Sequence>

        {/* Scene 4: 27.15s - 37.67s (815..1130) Split-Frame "对外人 vs 对家人" & Quiet Sunlit Sofa */}
        <Sequence from={815} durationInFrames={316}>
          <Ep06Scene4WhyCloseOnes />
        </Sequence>

        {/* Scene 5: 37.70s - 50.87s (1131..1526) Bright Rewind -> Front Door 3s Breath -> Golden Warm Chain! */}
        <Sequence from={1131} durationInFrames={396}>
          <Ep06Scene5RewindWarmth />
        </Sequence>

        {/* Scene 6: 50.90s - 58.37s (1527..1751) Two Single-Focus Practical Everyday Takeaways (No Bottom Sub) */}
        <Sequence from={1527} durationInFrames={225}>
          <Ep06Scene6DailyTakeaway />
        </Sequence>

        {/* Scene 7: 58.40s - 66.80s (1752..2003) Golden-Hour Happy Family + Purring Cat Finale (No Bottom Sub) */}
        <Sequence from={1752} durationInFrames={252}>
          <Ep06Scene7Finale />
        </Sequence>

        {/* Scene 8: 66.80s - 69.00s (2004..2069) Exact 2.20s Pause-to-Read Academic Source & Principle Card */}
        <Sequence from={2004} durationInFrames={66}>
          <Ep06Scene8ArchiveCard />
        </Sequence>

        {/* Unified Bright Editorial Cinema Chrome (Zero mid-video citations, crisp 66px dark-ink subtitles) */}
        <BrightCinemaChrome
          subtitles={EP06_SUBTITLES}
          durationInFrames={EP06_DURATION_IN_FRAMES}
          seriesLabel="人性定律"
          episodeLabel="第 06 期"
          badgeRevealFrame={116}
          watermark="人性档案 Archive"
          subtitleFontSize={66}
          subtitleBottom={48}
          archiveStartFrame={2004}
        />
      </AbsoluteFill>
    </FontLoader>
  );
};
