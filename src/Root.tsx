import React from 'react';
import { Composition, Still } from 'remotion';
import { MainVideo } from './MainVideo';
import { Ep02Video } from './ep02/Ep02Video';
import { EP02_DURATION_IN_FRAMES, EP02_FPS, EP02_HEIGHT, EP02_WIDTH } from './ep02/timeline';
import { Ep03Video } from './ep03/Ep03Video';
import { EP03_DURATION_IN_FRAMES, EP03_FPS, EP03_HEIGHT, EP03_WIDTH } from './ep03/timeline';
import { Ep04Video } from './ep04/Ep04Video';
import { EP04_DURATION_IN_FRAMES, EP04_FPS, EP04_HEIGHT, EP04_WIDTH } from './ep04/timeline';
import { Ep05Video } from './ep05/Ep05Video';
import { EP05_DURATION_IN_FRAMES, EP05_FPS, EP05_HEIGHT, EP05_WIDTH } from './ep05/timeline';
import { Ep06Video } from './ep06/Ep06Video';
import { EP06_DURATION_IN_FRAMES, EP06_FPS, EP06_HEIGHT, EP06_WIDTH } from './ep06/timeline';
import { Ep07Video } from './ep07/Ep07Video';
import { EP07_DURATION_IN_FRAMES, EP07_FPS, EP07_HEIGHT, EP07_WIDTH } from './ep07/timeline';
import { Ep08Video } from './ep08/Ep08Video';
import { EP08_DURATION_IN_FRAMES, EP08_FPS, EP08_HEIGHT, EP08_WIDTH } from './ep08/timeline';
import { Ep09Video } from './ep09/Ep09Video';
import { EP09_DURATION_IN_FRAMES, EP09_FPS, EP09_HEIGHT, EP09_WIDTH } from './ep09/timeline';
import { Ep10Video } from './ep10/Ep10Video';
import { EP10_DURATION_IN_FRAMES, EP10_FPS, EP10_HEIGHT, EP10_WIDTH } from './ep10/timeline';
import { DouyinCover, DouyinCoverProps } from './components/DouyinCover';
import { DouyinProfilePreview } from './components/DouyinProfilePreview';
import { DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH } from './timeline';

const DEFAULT_COVER_PROPS: DouyinCoverProps = {
  series: '人性定律',
  episode: '第 01 期',
  tag: '社交破冰 · 反直觉',
  title: '富兰克林效应',
  enTitle: 'BEN FRANKLIN EFFECT',
  hookPrefix: '想让人喜欢你，',
  hookHighlight: '别急着讨好',
  watermark: '人性档案 Archive',
  motif: 'moon_window',
  accent: 'gold',
  layout: 'vertical34',
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BenFranklinEffect"
        component={MainVideo}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ includeAudio: true }}
      />

      <Composition
        id="Ep02SpotlightEffect"
        component={Ep02Video}
        durationInFrames={EP02_DURATION_IN_FRAMES}
        fps={EP02_FPS}
        width={EP02_WIDTH}
        height={EP02_HEIGHT}
        defaultProps={{ includeAudio: true }}
      />

      <Composition
        id="Ep03SunkCostFallacy"
        component={Ep03Video}
        durationInFrames={EP03_DURATION_IN_FRAMES}
        fps={EP03_FPS}
        width={EP03_WIDTH}
        height={EP03_HEIGHT}
        defaultProps={{ includeAudio: true }}
      />

      <Composition
        id="Ep04ElevatorSubwayTheory"
        component={Ep04Video}
        durationInFrames={EP04_DURATION_IN_FRAMES}
        fps={EP04_FPS}
        width={EP04_WIDTH}
        height={EP04_HEIGHT}
        defaultProps={{ includeAudio: true }}
      />

      <Composition
        id="Ep05IkeaEffect"
        component={Ep05Video}
        durationInFrames={EP05_DURATION_IN_FRAMES}
        fps={EP05_FPS}
        width={EP05_WIDTH}
        height={EP05_HEIGHT}
        defaultProps={{ includeAudio: true }}
      />

      <Composition
        id="Ep06KickTheCatEffect"
        component={Ep06Video}
        durationInFrames={EP06_DURATION_IN_FRAMES}
        fps={EP06_FPS}
        width={EP06_WIDTH}
        height={EP06_HEIGHT}
        defaultProps={{ includeAudio: true }}
      />

      <Composition
        id="Ep07CobraEffect"
        component={Ep07Video}
        durationInFrames={EP07_DURATION_IN_FRAMES}
        fps={EP07_FPS}
        width={EP07_WIDTH}
        height={EP07_HEIGHT}
        defaultProps={{ includeAudio: true }}
      />

      <Composition
        id="Ep08BystanderEffect"
        component={Ep08Video}
        durationInFrames={EP08_DURATION_IN_FRAMES}
        fps={EP08_FPS}
        width={EP08_WIDTH}
        height={EP08_HEIGHT}
        defaultProps={{ includeAudio: true }}
      />

      <Composition
        id="Ep09AronsonEffect"
        component={Ep09Video}
        durationInFrames={EP09_DURATION_IN_FRAMES}
        fps={EP09_FPS}
        width={EP09_WIDTH}
        height={EP09_HEIGHT}
        defaultProps={{ includeAudio: true }}
      />

      <Composition
        id="Ep10WhiteBearEffect"
        component={Ep10Video}
        durationInFrames={EP10_DURATION_IN_FRAMES}
        fps={EP10_FPS}
        width={EP10_WIDTH}
        height={EP10_HEIGHT}
        defaultProps={{ includeAudio: true }}
      />

      {/* Universal Douyin 3:4 Vertical Cover (1080 x 1440) */}
      <Still
        id="DouyinCover34"
        component={DouyinCover}
        width={1080}
        height={1440}
        defaultProps={{ ...DEFAULT_COVER_PROPS, layout: 'vertical34' }}
      />

      {/* Universal Horizontal 16:9 Cover (1920 x 1080) */}
      <Still
        id="CoverHorizontal169"
        component={DouyinCover}
        width={1920}
        height={1080}
        defaultProps={{ ...DEFAULT_COVER_PROPS, layout: 'horizontal169' }}
      />

      {/* Mobile Douyin Profile 3-Column Grid Showcase Preview */}
      <Still
        id="DouyinProfilePreview"
        component={DouyinProfilePreview}
        width={1170}
        height={2160}
      />
    </>
  );
};
