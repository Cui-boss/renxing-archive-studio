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
import { Ep10Scene6Playbooks } from './scenes/Ep10Scene6Playbooks';
import { Ep10Scene7Finale } from './scenes/Ep10Scene7Finale';
import { Ep10Scene8ArchiveCard } from './scenes/Ep10Scene8ArchiveCard';

/**
 * Master Timeline Assembly — Episode 10 《白熊效应 (WHITE BEAR EFFECT)》
 * 1920x1080 @ 30fps, 2094 frames (69.80s) synced 1:1 to midnight_plucked_trap clean instrumental!
 *
 * High-Craft Realistic Everyday Human-Story Edition (ZERO cartoon bears in stories!):
 *  - Scene 0 (f0..f83): Pure sculpted kinetic typography hook ("为什么越不想怎样，就偏偏越怎样？")
 *  - Scene 1 (f84..f183): Bright Morning Ivory-Gold 5-Card Draw Ritual -> Horizontal Hero Plaque
 *  - Scene 2 (f184..f499): Relatable Realistic Stories — Moonlit Bedroom Insomnia (00:15->04:10)
 *                          + Sunlit Glass Conference Room Presentation Freeze
 *  - Scene 3 (f500..f745): EXACT 16.65s DROP -> Crystal-Clear Dual-System Brain Monitor Loop -> Law Naming
 *  - Scene 4 (f746..f1086): 1987 Wegner Brass Desk-Bell Experiment (explains the name!)
 *                           + Afternoon Cafe Desk Phone-Flip Story (trying to forget someone)
 *  - Scene 5 (f1087..f1499): Split "DON'T" vs Positive Focus -> 41.05s Golden Rewind Warm Lamp & Book
 *                            -> Sunlit Conference Room Calm Success & Warm Applause
 *  - Scene 6 (f1500..f1784): Two Clean Editorial Practical Playbook Cards (No Bottom Sub)
 *  - Scene 7 (f1785..f2027): Sunlit Window Breeze Finale & Sculpted Closing Aphorism (No Bottom Sub)
 *  - Scene 8 (f2028..f2093): Exact 2.20s Pause-to-Read Archive Card (ZERO fade-out!)
 */
export const Ep10Video: React.FC<{ includeAudio?: boolean }> = ({ includeAudio = true }) => {
  return (
    <FontLoader corpus={EP10_CHINESE_GLYPHS_CORPUS}>
      <AbsoluteFill style={{ backgroundColor: '#faf4e8', overflow: 'hidden' }}>
        {includeAudio && <Audio src={staticFile('audio/ep10_mix.mp3')} volume={1} />}

        {/* Scene 0: 0.00s - 2.80s (f0..f83) Pure Editorial Kinetic Typography Hook (No Bottom Sub) */}
        <Sequence from={0} durationInFrames={84}>
          <Ep10Scene0Hook />
        </Sequence>

        {/* Scene 1: 2.80s - 6.13s (f84..f183) Bright Morning 5-Card Draw Ritual & Hero Plaque (No Bottom Sub) */}
        <Sequence from={84} durationInFrames={100}>
          <Ep10Scene1Cards />
        </Sequence>

        {/* Scene 2: 6.13s - 16.63s (f184..f499) Moonlit Bedroom Insomnia + Conference Room Freeze */}
        <Sequence from={184} durationInFrames={316}>
          <Ep10Scene2LifeStories />
        </Sequence>

        {/* Scene 3: 16.67s - 24.83s (f500..f745) EXACT DROP! Brain Dual-System Monitor -> Law Naming */}
        <Sequence from={500} durationInFrames={246}>
          <Ep10Scene3DropAndLaw />
        </Sequence>

        {/* Scene 4: 24.87s - 36.20s (f746..f1086) 1987 Brass Desk-Bell Proof -> Afternoon Desk Phone-Flip */}
        <Sequence from={746} durationInFrames={341}>
          <Ep10Scene4ExperimentAndPhone />
        </Sequence>

        {/* Scene 5: 36.23s - 49.97s (f1087..f1499) Split Mechanism -> 41.05s Rewind Lamp/Book -> Conference Applause */}
        <Sequence from={1087} durationInFrames={413}>
          <Ep10Scene5Breakthrough />
        </Sequence>

        {/* Scene 6: 50.00s - 59.47s (f1500..f1784) Two Clean Everyday Playbook Cards (No Bottom Sub) */}
        <Sequence from={1500} durationInFrames={285}>
          <Ep10Scene6Playbooks />
        </Sequence>

        {/* Scene 7: 59.50s - 67.57s (f1785..f2027) Sunlit Window Breeze Finale & Closing Aphorism (No Bottom Sub) */}
        <Sequence from={1785} durationInFrames={243}>
          <Ep10Scene7Finale />
        </Sequence>

        {/* Scene 8: 67.60s - 69.80s (f2028..f2093) Exact 2.20s Pause-to-Read Archive Card (Zero Fade-Out!) */}
        <Sequence from={2028} durationInFrames={66}>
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
          archiveStartFrame={2028}
        />
      </AbsoluteFill>
    </FontLoader>
  );
};
