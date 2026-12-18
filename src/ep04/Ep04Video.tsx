import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import '../styles/fonts.css';
import { FontLoader } from '../components/FontLoader';
import { CinemaChrome } from '../components/CinemaChrome';
import {
  EP04_CHINESE_GLYPHS_CORPUS,
  EP04_CITATIONS,
  EP04_DURATION_IN_FRAMES,
  EP04_SUBTITLES,
} from './timeline';
import { Ep04Scene1Cards } from './scenes/Ep04Scene1Cards';
import { Ep04Scene2Hesitation } from './scenes/Ep04Scene2Hesitation';
import { Ep04Scene3DropParting } from './scenes/Ep04Scene3DropParting';
import { Ep04Scene4LawReveal } from './scenes/Ep04Scene4LawReveal';
import { Ep04Scene5Mechanism } from './scenes/Ep04Scene5Mechanism';
import { Ep04Scene6RealLife } from './scenes/Ep04Scene6RealLife';
import { Ep04Scene7Boundary } from './scenes/Ep04Scene7Boundary';
import { Ep04Scene8Finale } from './scenes/Ep04Scene8Finale';

/**
 * Master Timeline Assembly — Episode 04 《电梯地铁理论 (Elevator & Subway Theory)》
 * 1920x1080 @ 30fps, 2070 frames (69.00s) synced 1:1 to ep04_mix.mp3 / ep04_mix.wav!
 *
 * Signature "ONE-TRACK READING" (单轨阅读 · 文画一体) Craft:
 *  - ZERO simultaneous dual-text overload anywhere in the entire 69 seconds!
 *  - Pure visual storytelling scenes carry short crisp 66px bottom subtitles;
 *  - Diegetic text-visual scenes embed typography directly into the architectural space & hide bottom subtitles completely.
 */
export const Ep04Video: React.FC<{ includeAudio?: boolean }> = ({ includeAudio = true }) => {
  return (
    <FontLoader corpus={EP04_CHINESE_GLYPHS_CORPUS}>
      <AbsoluteFill style={{ backgroundColor: '#020305', overflow: 'hidden' }}>
        {includeAudio && <Audio src={staticFile('audio/ep04_mix.mp3')} volume={1} />}

        {/* Scene 1: 0.00s - 3.97s (0..119) Black-Gold Card Draw over Brushed-Steel Elevator Hall */}
        <Sequence from={0} durationInFrames={120}>
          <Ep04Scene1Cards />
        </Sequence>

        {/* Scene 2: 4.00s - 18.13s (120..544) Pure Acting: Elevator Hesitation -> Overhead Frozen Crowd -> Seam Riser */}
        <Sequence from={120} durationInFrames={425}>
          <Ep04Scene2Hesitation />
        </Sequence>

        {/* Scene 3: 18.15s - 27.13s (545..814) DROP! Moses-Parting Golden Corridor -> Wide Open Portal (No Bottom Sub) */}
        <Sequence from={545} durationInFrames={270}>
          <Ep04Scene3DropParting />
        </Sequence>

        {/* Scene 4: 27.15s - 34.77s (815..1043) Expanding Metal Frame Naming & Elasticity Contrast (No Bottom Sub) */}
        <Sequence from={815} durationInFrames={229}>
          <Ep04Scene4LawReveal />
        </Sequence>

        {/* Scene 5: 34.80s - 46.50s (1044..1395) Minimalist Physics Wave: Hesitant Ripple vs. Resolute Beam */}
        <Sequence from={1044} durationInFrames={352}>
          <Ep04Scene5Mechanism />
        </Sequence>

        {/* Scene 6: 46.53s - 58.30s (1396..1749) Single-Focus Boardroom Seat & Golden Boundary Wall (No Bottom Sub) */}
        <Sequence from={1396} durationInFrames={354}>
          <Ep04Scene6RealLife />
        </Sequence>

        {/* Scene 7: 58.33s - 64.47s (1750..1934) Minimalist Editorial Boundary Contrast (No Bottom Sub) */}
        <Sequence from={1750} durationInFrames={185}>
          <Ep04Scene7Boundary />
        </Sequence>

        {/* Scene 8: 64.50s - 69.00s (1935..2069) Poetic Open Golden Corridor Finale (No Bottom Sub) */}
        <Sequence from={1935} durationInFrames={135}>
          <Ep04Scene8Finale />
        </Sequence>

        {/* Global Cinema Chrome with 66px Mobile-First Monumental Songti Subtitles */}
        <CinemaChrome
          subtitles={EP04_SUBTITLES}
          citations={EP04_CITATIONS}
          durationInFrames={EP04_DURATION_IN_FRAMES}
          seriesLabel="人性定律"
          episodeLabel="第 04 期"
          badgeRevealFrame={116}
          watermark="人性档案 Archive"
          subtitleFontSize={66}
          subtitleBottom={52}
        />
      </AbsoluteFill>
    </FontLoader>
  );
};
