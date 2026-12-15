import React from 'react';
import { Composition, Still } from 'remotion';
import { MainVideo } from './MainVideo';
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
