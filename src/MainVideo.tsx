import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import './styles/fonts.css';
import { FontLoader } from './components/FontLoader';
import { CinemaChrome } from './components/CinemaChrome';
import { Scene1CardIntro } from './scenes/Scene1CardIntro';
import { Scene2PainPoint } from './scenes/Scene2PainPoint';
import { Scene3DropReversal } from './scenes/Scene3DropReversal';
import { Scene4LawReveal } from './scenes/Scene4LawReveal';
import { Scene5Authority } from './scenes/Scene5Authority';
import { Scene6MindMechanism } from './scenes/Scene6MindMechanism';
import { Scene7CrowdIgnite } from './scenes/Scene7CrowdIgnite';
import { Scene8Boundary } from './scenes/Scene8Boundary';
import { Scene9GoldenFinale } from './scenes/Scene9GoldenFinale';

/**
 * Master Timeline Assembly — 《富兰克林效应 (Ben Franklin Effect)》
 * 1920x1080 @ 30fps, 2070 frames (69.00s) synced frame-for-frame to master_mix.mp3
 */
export const MainVideo: React.FC<{ includeAudio?: boolean }> = ({
  includeAudio = true,
}) => {
  return (
    <FontLoader>
      <AbsoluteFill style={{ backgroundColor: '#050608', overflow: 'hidden' }}>
        {/* Master Mixed Audio: Extracted Ep4 BGM + Synthesized Foley SFX */}
        {includeAudio && <Audio src={staticFile('audio/master_mix.mp3')} volume={1} />}

        {/* Scene 1: 0.00s - 3.97s (0..119) Black-Gold Tarot Card Deck Intro */}
        <Sequence from={0} durationInFrames={120}>
          <Scene1CardIntro />
        </Sequence>

        {/* Scene 2: 4.00s - 18.13s (120..544) Cold Moonlit Pain-Point & Strategy Shift */}
        <Sequence from={120} durationInFrames={425}>
          <Scene2PainPoint />
        </Sequence>

        {/* Scene 3: 18.15s - 27.13s (545..814) EXACT BEAT DROP! Reply Flood + Gold Shift + Checklist */}
        <Sequence from={545} durationInFrames={270}>
          <Scene3DropReversal />
        </Sequence>

        {/* Scene 4: 27.15s - 34.77s (815..1043) Law Reveal & Golden Window Eruption */}
        <Sequence from={815} durationInFrames={229}>
          <Scene4LawReveal />
        </Sequence>

        {/* Scene 5: 34.80s - 39.97s (1044..1199) Archival Manuscript Highlight + Offline Table Lamp */}
        <Sequence from={1044} durationInFrames={156}>
          <Scene5Authority />
        </Sequence>

        {/* Scene 6: 40.00s - 52.77s (1200..1583) Venetian Blinds Glowing Eyes Psychology */}
        <Sequence from={1200} durationInFrames={384}>
          <Scene6MindMechanism />
        </Sequence>

        {/* Scene 7: 52.80s - 61.53s (1584..1846) Crowd Ignition Cascade + Golden Close-up */}
        <Sequence from={1584} durationInFrames={263}>
          <Scene7CrowdIgnite />
        </Sequence>

        {/* Scene 8: 61.55s - 64.83s (1847..1945) Boundary Warning Knocked Away */}
        <Sequence from={1847} durationInFrames={99}>
          <Scene8Boundary />
        </Sequence>

        {/* Scene 9: 64.85s - 69.00s (1946..2069) Golden Moonlight Finale & Closing Aphorism */}
        <Sequence from={1946} durationInFrames={124}>
          <Scene9GoldenFinale />
        </Sequence>

        {/* Global Cinema Chrome: Film Grain, Vignette, Badges, Citations & Subtitles */}
        <CinemaChrome />
      </AbsoluteFill>
    </FontLoader>
  );
};
