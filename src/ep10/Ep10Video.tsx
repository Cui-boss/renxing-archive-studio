import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import '../styles/fonts.css';
import { FontLoader } from '../components/FontLoader';
import { BrightCinemaChrome } from '../ep06/components/BrightCinemaChrome';
import {
  EP10_CHINESE_GLYPHS_CORPUS,
  EP10_DURATION_IN_FRAMES,
  EP10_SUBTITLES,
} from './timeline';
import { Ep10Scene0Hook } from './scenes/Ep10Scene0Hook';
import { Ep10Scene1Cards } from './scenes/Ep10Scene1Cards';
import { Ep10Scene2LifeStories } from './scenes/Ep10Scene2LifeStories';
import { Ep10Scene3DropAndLaw } from './scenes/Ep10Scene3DropAndLaw';
import { Ep10Scene4ExperimentAndPhone } from './scenes/Ep10Scene4ExperimentAndPhone';
import { Ep10Scene5Breakthrough } from './scenes/Ep10Scene5Breakthrough';
import { Ep10Scene7Finale } from './scenes/Ep10Scene7Finale';
import { Ep10Scene8ArchiveCard } from './scenes/Ep10Scene8ArchiveCard';

/**
 * Master Timeline Assembly — Episode 10 《白熊效应 (WHITE BEAR EFFECT)》 (50s Compact Universal Remake)
 * 1920x1080 @ 30fps, 1541 frames (51.37s) synced 1:1 to midnight_plucked_trap clean instrumental!
 *
 * 9/10 Universal Everyday Story-First Edition (ZERO cartoon bears, ZERO office/presentation tropes, ZERO lecture cards!):
 *  - Scene 0 (f0..f83, 0.00s - 2.80s): Pure sculpted typography hook ("为什么越不想怎样，就偏偏越怎样？")
 *  - Scene 1 (f84..f183, 2.80s - 6.13s): Bright Morning 5-Card Draw Ritual -> Horizontal Hero Plaque
 *  - Scene 2 (f184..f499, 6.13s - 16.63s): Moonlit Bedroom Insomnia ("明天要早起", 00:15->04:10)
 *                                          + Home Dining Room Carrying Full Bowl of Hot Soup -> Spill!
 *  - Scene 3 (f500..f709, 16.67s - 23.67s): EXACT 16.65s DROP Dual-System Brain Monitor -> Law Naming 《白熊效应》
 *  - Scene 4 (f710..f1047, 23.67s - 34.93s): 1987 Wegner Brass Desk-Bell Experiment (explains the name!)
 *                                            + Afternoon Oak Desk Phone-Flip Story (trying to forget someone!)
 *  - Scene 5 (f1048..f1367, 34.93s - 45.57s): Story Reversal 1 (Carrying Soup Looking Ahead -> Zero Spill!)
 *                                             + EXACT 41.05s Golden Rewind Bedroom Warm Lamp & Paperback Book!
 *  - Scene 6 (f1368..f1474, 45.60s - 49.15s): Sunlit Window Breeze Finale & Sculpted Closing Aphorism
 *  - Scene 7 (f1475..f1540, 49.17s - 51.37s): Exact 2.20s Pause-to-Read Archive Card (ZERO fade-out!)
 */
export const Ep10Video: React.FC<{ includeAudio?: boolean }> = ({ includeAudio = true }) => {
  return (
    <FontLoader corpus={EP10_CHINESE_GLYPHS_CORPUS}>
      <AbsoluteFill style={{ backgroundColor: '#faf4e8', overflow: 'hidden' }}>
        {includeAudio && <Audio src={staticFile('audio/ep10_mix.mp3')} volume={1} />}

        {/* Scene 0: 0.00s - 2.80s (f0..f83) Pure Editorial Kinetic Typography Hook */}
        <Sequence from={0} durationInFrames={84}>
          <Ep10Scene0Hook />
        </Sequence>

        {/* Scene 1: 2.80s - 6.13s (f84..f183) Bright Morning 5-Card Draw Ritual & Hero Plaque */}
        <Sequence from={84} durationInFrames={100}>
          <Ep10Scene1Cards />
        </Sequence>

        {/* Scene 2: 6.13s - 16.63s (f184..f499) Moonlit Bedroom Insomnia + Home Dining Room Hot Soup Spill */}
        <Sequence from={184} durationInFrames={316}>
          <Ep10Scene2LifeStories />
        </Sequence>

        {/* Scene 3: 16.67s - 23.67s (f500..f709) EXACT DROP! Brain Dual-System Monitor -> Law Naming */}
        <Sequence from={500} durationInFrames={210}>
          <Ep10Scene3DropAndLaw />
        </Sequence>

        {/* Scene 4: 23.67s - 34.93s (f710..f1047) 1987 Brass Desk-Bell Proof -> Afternoon Desk Phone-Flip */}
        <Sequence from={710} durationInFrames={338}>
          <Ep10Scene4ExperimentAndPhone />
        </Sequence>

        {/* Scene 5: 34.93s - 45.57s (f1048..f1367) Soup Steady Reversal -> 41.05s Rewind Bedroom Warm Lamp & Book */}
        <Sequence from={1048} durationInFrames={320}>
          <Ep10Scene5Breakthrough />
        </Sequence>

        {/* Scene 6: 45.60s - 49.15s (f1368..f1474) Sunlit Window Breeze Finale & Closing Aphorism */}
        <Sequence from={1368} durationInFrames={107}>
          <Ep10Scene7Finale />
        </Sequence>

        {/* Scene 7: 49.17s - 51.37s (f1475..f1540) Exact 2.20s Pause-to-Read Archive Card (Zero Fade-Out!) */}
        <Sequence from={1475} durationInFrames={66}>
          <Ep10Scene8ArchiveCard />
        </Sequence>

        {/* Unified Bright Editorial Cinema Chrome (Zero mid-video citations, crisp 66px dark-ink subtitles) */}
        <BrightCinemaChrome
          subtitles={EP10_SUBTITLES}
          durationInFrames={EP10_DURATION_IN_FRAMES}
          seriesLabel="人性定律"
          episodeLabel="第 10 期"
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
