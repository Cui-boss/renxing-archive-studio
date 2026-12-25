import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import '../styles/fonts.css';
import { FontLoader } from '../components/FontLoader';
import { BrightCinemaChrome } from '../ep06/components/BrightCinemaChrome';
import {
  EP09_CHINESE_GLYPHS_CORPUS,
  EP09_DURATION_IN_FRAMES,
  EP09_SUBTITLES,
} from './timeline';
import { Ep09Scene0Hook } from './scenes/Ep09Scene0Hook';
import { Ep09Scene1Cards } from './scenes/Ep09Scene1Cards';
import { Ep09Scene2OfficeStory } from './scenes/Ep09Scene2OfficeStory';
import { Ep09Scene3DropAndLaw } from './scenes/Ep09Scene3DropAndLaw';
import { Ep09Scene4ProofAndCandy } from './scenes/Ep09Scene4ProofAndCandy';
import { Ep09Scene5LoveAndRewind } from './scenes/Ep09Scene5LoveAndRewind';
import { Ep09Scene6Breakthrough } from './scenes/Ep09Scene6Breakthrough';
import { Ep09Scene8ArchiveCard } from './scenes/Ep09Scene8ArchiveCard';

/**
 * Master Timeline Assembly — Episode 09 《阿伦森效应 (ARONSON EFFECT)》 (50s Compact Universal Remake)
 * 1920x1080 @ 30fps, 1541 frames (51.37s) synced 1:1 to midnight_plucked_trap clean instrumental!
 *
 * 9/10 Universal Everyday Story-First Edition (71%+ Pure Story, ZERO office tropes, ZERO lecture cards!):
 *  - Scene 0 (f0..f83, 0.00s - 2.80s): Pure sculpted typography hook ("99次 vs 第100次")
 *  - Scene 1 (f84..f183, 2.80s - 6.13s): Bright Morning 5-Card Draw Ritual -> Hero Plaque
 *  - Scene 2 (f184..f499, 6.13s - 16.63s): Sunlit Home Doorway — 99 Days Hot Breakfast vs Day 100 Fever
 *  - Scene 3 (f500..f745, 16.67s - 24.83s): EXACT 16.65s DROP (-20 vs +25) -> Law Naming + 1965 Proof Strip
 *  - Scene 4 (f746..f988, 24.87s - 32.97s): Post-Rain Courtyard — Strict Elder Uncle Zhou's Tangerine Candy
 *  - Scene 5 (f989..f1231, 33.00s - 41.03s): Cozy Living Room — 100% Overflowing Teacup -> Normal Pace
 *  - Scene 6 (f1232..f1474, 41.07s - 49.15s): EXACT 41.05s Golden Rewind 70% Boundary + Rainy Help -> Sunset Clink
 *  - Scene 7 (f1475..f1540, 49.17s - 51.37s): Exact 2.20s Pause-to-Read Archive Card (ZERO fade-out!)
 */
export const Ep09Video: React.FC<{ includeAudio?: boolean }> = ({ includeAudio = true }) => {
  return (
    <FontLoader corpus={EP09_CHINESE_GLYPHS_CORPUS}>
      <AbsoluteFill style={{ backgroundColor: '#faf4e8', overflow: 'hidden' }}>
        {includeAudio && <Audio src={staticFile('audio/ep09_mix.mp3')} volume={1} />}

        {/* Scene 0: 0.00s - 2.80s (f0..f83) Pure Editorial Kinetic Typography Hook */}
        <Sequence from={0} durationInFrames={84}>
          <Ep09Scene0Hook />
        </Sequence>

        {/* Scene 1: 2.80s - 6.13s (f84..f183) Bright Morning 5-Card Draw Ritual & Hero Plaque */}
        <Sequence from={84} durationInFrames={100}>
          <Ep09Scene1Cards />
        </Sequence>

        {/* Scene 2: 6.13s - 16.63s (f184..f499) Sunlit Neighborhood Doorway (99 Days vs Day 100 Fever) */}
        <Sequence from={184} durationInFrames={316}>
          <Ep09Scene2OfficeStory />
        </Sequence>

        {/* Scene 3: 16.67s - 24.83s (f500..f745) EXACT DROP! -20 Cliff vs +25 Climb -> Law Naming + 1965 Proof */}
        <Sequence from={500} durationInFrames={246}>
          <Ep09Scene3DropAndLaw />
        </Sequence>

        {/* Scene 4: 24.87s - 32.97s (f746..f988) Post-Rain Courtyard — Uncle Zhou's Golden Tangerine Candy */}
        <Sequence from={746} durationInFrames={243}>
          <Ep09Scene4ProofAndCandy />
        </Sequence>

        {/* Scene 5: 33.00s - 41.03s (f989..f1231) Living Room — 100% Overflowing Teacup -> Normal Pace Cooling */}
        <Sequence from={989} durationInFrames={243}>
          <Ep09Scene5LoveAndRewind />
        </Sequence>

        {/* Scene 6: 41.07s - 49.15s (f1232..f1474) EXACT 41.05s Golden Rewind -> Timely Help -> Sunset Finale */}
        <Sequence from={1232} durationInFrames={243}>
          <Ep09Scene6Breakthrough />
        </Sequence>

        {/* Scene 7: 49.17s - 51.37s (f1475..f1540) Exact 2.20s Pause-to-Read Archive Card (Zero Fade-Out!) */}
        <Sequence from={1475} durationInFrames={66}>
          <Ep09Scene8ArchiveCard />
        </Sequence>

        {/* Unified Bright Editorial Cinema Chrome (Zero mid-video citations, crisp 66px dark-ink subtitles) */}
        <BrightCinemaChrome
          subtitles={EP09_SUBTITLES}
          durationInFrames={EP09_DURATION_IN_FRAMES}
          seriesLabel="人性定律"
          episodeLabel="第 09 期"
          badgeRevealFrame={180}
          watermark="人性档案 Archive"
          subtitleFontSize={66}
          subtitleBottom={46}
          archiveStartFrame={1475}
        />
      </AbsoluteFill>
    </FontLoader>
  );
};
