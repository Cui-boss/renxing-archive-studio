import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import '../styles/fonts.css';
import { FontLoader } from '../components/FontLoader';
import { BrightCinemaChrome } from '../ep06/components/BrightCinemaChrome';
import {
  EP08_CHINESE_GLYPHS_CORPUS,
  EP08_DURATION_IN_FRAMES,
  EP08_SUBTITLES,
} from './timeline';
import { Ep08Scene0Hook } from './scenes/Ep08Scene0Hook';
import { Ep08Scene1Cards } from './scenes/Ep08Scene1Cards';
import { Ep08Scene2PovStreet } from './scenes/Ep08Scene2PovStreet';
import { Ep08Scene3DropAndLaw } from './scenes/Ep08Scene3DropAndLaw';
import { Ep08Scene4ProofAndChat } from './scenes/Ep08Scene4ProofAndChat';
import { Ep08Scene5PovBreakthrough } from './scenes/Ep08Scene5PovBreakthrough';
import { Ep08Scene6Playbooks } from './scenes/Ep08Scene6Playbooks';
import { Ep08Scene7Finale } from './scenes/Ep08Scene7Finale';
import { Ep08Scene8ArchiveCard } from './scenes/Ep08Scene8ArchiveCard';

/**
 * Master Timeline Assembly — Episode 08 《旁观者效应 (BYSTANDER EFFECT)》
 * 1920x1080 @ 30fps, 2094 frames (69.80s) synced 1:1 to midnight_plucked_trap clean instrumental!
 *
 * First-Person POV Bright Editorial Cinema Direction:
 *  - Scene 0: Pure sculpted Swiss/Kinfolk kinetic typography hook (ZERO clutter, instant 1st-person trap!)
 *  - Scene 1: Bright Morning Ivory-Gold 5-Card Draw Ritual -> Horizontal Hero Plaque
 *  - Scene 2: First-Person POV Boulevard Story (YOU fall: 1 passerby rushes straight to YOU vs 6 freeze & look away!)
 *  - Scene 3: EXACT 16.65s DROP -> Overhead 100% Responsibility Orb Shatters into 6x 1/6 -> Law Naming
 *  - Scene 4: 1968 Classic 85% vs 31% Proof -> First-Person POV Work Group Chat ("已读 68 · 0 回复")
 *  - Scene 5: First-Person POV Golden Rewind -> YOUR Hand Points Directly at Yellow Jacket -> 41.05s 100% Lock -> Crowd Thaws!
 *  - Scene 6: Two Practical Everyday Playbooks (Street Feature Callout + Work Group @ Person)
 *  - Scene 7: First-Person POV Golden Hour Finale (YOUR hands share warm tangerines with smiling rescuers)
 *  - Scene 8: Exact 2.20s Pause-to-Read Archive Card (ZERO fade-out!)
 */
export const Ep08Video: React.FC<{ includeAudio?: boolean }> = ({ includeAudio = true }) => {
  return (
    <FontLoader corpus={EP08_CHINESE_GLYPHS_CORPUS}>
      <AbsoluteFill style={{ backgroundColor: '#faf4e8', overflow: 'hidden' }}>
        {includeAudio && <Audio src={staticFile('audio/ep08_mix.mp3')} volume={1} />}

        {/* Scene 0: 0.00s - 2.80s (f0..f83) Pure Sculpted Editorial Typography Opening Hook (No Bottom Sub) */}
        <Sequence from={0} durationInFrames={84}>
          <Ep08Scene0Hook />
        </Sequence>

        {/* Scene 1: 2.80s - 6.13s (f84..f183) Bright Morning 5-Card Draw Ritual & Hero Plaque (No Bottom Sub) */}
        <Sequence from={84} durationInFrames={100}>
          <Ep08Scene1Cards />
        </Sequence>

        {/* Scene 2: 6.13s - 16.63s (f184..f499) First-Person POV Boulevard Story (1 Passerby vs 6 Bystanders) */}
        <Sequence from={184} durationInFrames={316}>
          <Ep08Scene2PovStreet />
        </Sequence>

        {/* Scene 3: 16.67s - 24.83s (f500..f745) EXACT DROP! 100% -> 6x 1/6 Shatter -> Law Naming */}
        <Sequence from={500} durationInFrames={246}>
          <Ep08Scene3DropAndLaw />
        </Sequence>

        {/* Scene 4: 24.87s - 36.20s (f746..f1086) 1968 85% vs 31% Proof -> First-Person POV Work Group Chat */}
        <Sequence from={746} durationInFrames={341}>
          <Ep08Scene4ProofAndChat />
        </Sequence>

        {/* Scene 5: 36.23s - 49.97s (f1087..f1499) First-Person POV Golden Rewind — Point at Yellow Jacket! */}
        <Sequence from={1087} durationInFrames={413}>
          <Ep08Scene5PovBreakthrough />
        </Sequence>

        {/* Scene 6: 50.00s - 59.47s (f1500..f1784) Two Clean Everyday Playbook Cards (No Bottom Sub) */}
        <Sequence from={1500} durationInFrames={285}>
          <Ep08Scene6Playbooks />
        </Sequence>

        {/* Scene 7: 59.50s - 67.57s (f1785..f2027) First-Person POV Golden Hour Finale (No Bottom Sub) */}
        <Sequence from={1785} durationInFrames={243}>
          <Ep08Scene7Finale />
        </Sequence>

        {/* Scene 8: 67.60s - 69.80s (f2028..f2093) Exact 2.20s Pause-to-Read Archive Card (Zero Fade-Out!) */}
        <Sequence from={2028} durationInFrames={66}>
          <Ep08Scene8ArchiveCard />
        </Sequence>

        {/* Unified Bright Editorial Cinema Chrome (Zero mid-video citations, crisp 66px dark-ink subtitles) */}
        <BrightCinemaChrome
          subtitles={EP08_SUBTITLES}
          durationInFrames={EP08_DURATION_IN_FRAMES}
          seriesLabel="人性定律"
          episodeLabel="第 08 期"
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
