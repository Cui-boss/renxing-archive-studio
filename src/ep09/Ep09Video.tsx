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
import { Ep09Scene6Playbooks } from './scenes/Ep09Scene6Playbooks';
import { Ep09Scene7Finale } from './scenes/Ep09Scene7Finale';
import { Ep09Scene8ArchiveCard } from './scenes/Ep09Scene8ArchiveCard';

/**
 * Master Timeline Assembly — Episode 09 《阿伦森效应 (ARONSON EFFECT)》
 * 1920x1080 @ 30fps, 2094 frames (69.80s) synced 1:1 to midnight_plucked_trap clean instrumental!
 *
 * Bright Daylight Editorial Character-Story Direction:
 *  - Scene 0: Pure sculpted editorial kinetic typography hook ("你帮了他 99 次，唯独第 100 次没帮")
 *  - Scene 1: Bright Morning Ivory-Gold 5-Card Draw Ritual -> Horizontal Hero Plaque
 *  - Scene 2: Sunlit Office Story — 99 Days of Hot Soy Milk vs Day 100 Fever Empty-Handed Backlash
 *  - Scene 3: EXACT 16.65s DROP -> -20 Red Cliff vs +25 Gold Climb -> Monumental Law Naming
 *  - Scene 4: 1965 Classic Experiment 4-Bar Proof (+7.67 vs +0.87) -> Post-Rain Corridor Tangerine Candy
 *  - Scene 5: Living-Room Overflowing Teacup -> 41.05s Golden Rewind 70% Boundary -> Timely Late-Afternoon Coffee
 *  - Scene 6: Two Practical Everyday Playbook Cards (Workplace Baseline + Relationship Escalation)
 *  - Scene 7: Sunset Terrace Warm Mug Clink & Sculpted Closing Aphorism
 *  - Scene 8: Exact 2.20s Pause-to-Read Archive Card (ZERO fade-out!)
 */
export const Ep09Video: React.FC<{ includeAudio?: boolean }> = ({ includeAudio = true }) => {
  return (
    <FontLoader corpus={EP09_CHINESE_GLYPHS_CORPUS}>
      <AbsoluteFill style={{ backgroundColor: '#faf4e8', overflow: 'hidden' }}>
        {includeAudio && <Audio src={staticFile('audio/ep09_mix.mp3')} volume={1} />}

        {/* Scene 0: 0.00s - 2.80s (f0..f83) Pure Editorial Kinetic Typography Hook (No Bottom Sub) */}
        <Sequence from={0} durationInFrames={84}>
          <Ep09Scene0Hook />
        </Sequence>

        {/* Scene 1: 2.80s - 6.13s (f84..f183) Bright Morning 5-Card Draw Ritual & Hero Plaque (No Bottom Sub) */}
        <Sequence from={84} durationInFrames={100}>
          <Ep09Scene1Cards />
        </Sequence>

        {/* Scene 2: 6.13s - 16.63s (f184..f499) Sunlit Office Story (99 Days vs Day 100 Fever) */}
        <Sequence from={184} durationInFrames={316}>
          <Ep09Scene2OfficeStory />
        </Sequence>

        {/* Scene 3: 16.67s - 24.83s (f500..f745) EXACT DROP! -20 Cliff vs +25 Climb -> Law Naming */}
        <Sequence from={500} durationInFrames={246}>
          <Ep09Scene3DropAndLaw />
        </Sequence>

        {/* Scene 4: 24.87s - 36.20s (f746..f1086) 1965 Experiment 4-Bar Proof -> Post-Rain Tangerine Candy */}
        <Sequence from={746} durationInFrames={341}>
          <Ep09Scene4ProofAndCandy />
        </Sequence>

        {/* Scene 5: 36.23s - 49.97s (f1087..f1499) Overflowing Teacup -> 41.05s Rewind -> Timely Help */}
        <Sequence from={1087} durationInFrames={413}>
          <Ep09Scene5LoveAndRewind />
        </Sequence>

        {/* Scene 6: 50.00s - 59.47s (f1500..f1784) Two Clean Everyday Playbook Cards (No Bottom Sub) */}
        <Sequence from={1500} durationInFrames={285}>
          <Ep09Scene6Playbooks />
        </Sequence>

        {/* Scene 7: 59.50s - 67.57s (f1785..f2027) Sunset Terrace Finale & Closing Aphorism (No Bottom Sub) */}
        <Sequence from={1785} durationInFrames={243}>
          <Ep09Scene7Finale />
        </Sequence>

        {/* Scene 8: 67.60s - 69.80s (f2028..f2093) Exact 2.20s Pause-to-Read Archive Card (Zero Fade-Out!) */}
        <Sequence from={2028} durationInFrames={66}>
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
          archiveStartFrame={2028}
        />
      </AbsoluteFill>
    </FontLoader>
  );
};
