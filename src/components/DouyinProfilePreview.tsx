import React from 'react';
import { AbsoluteFill } from 'remotion';
import { DouyinCover, DouyinCoverProps } from './DouyinCover';

interface GridSample extends DouyinCoverProps {
  likes: string;
  pinned?: boolean;
}

const SAMPLE_EPISODES: GridSample[] = [
  {
    series: '人性定律',
    episode: '第 01 期',
    tag: '社交破冰 · 反直觉',
    title: '富兰克林效应',
    enTitle: 'BEN FRANKLIN EFFECT',
    hookPrefix: '想让人喜欢你，',
    hookHighlight: '别急着讨好',
    motif: 'moon_window',
    likes: '16.5万',
    pinned: true,
  },
  {
    series: '人性定律',
    episode: '第 02 期',
    tag: '高情商 · 话术反转',
    title: '以谢代歉',
    enTitle: "THANK, DON'T SORRY",
    hookPrefix: '做错事别只会说抱歉，',
    hookHighlight: '改口谢谢',
    motif: 'lamp_table',
    likes: '12.8万',
  },
  {
    series: '人性定律',
    episode: '第 03 期',
    tag: '拿捏心理 · 套话术',
    title: '坎宁安定律',
    enTitle: "CUNNINGHAM'S LAW",
    hookPrefix: '想拿正解别硬问，',
    hookHighlight: '先抛个错',
    motif: 'glowing_eyes',
    likes: '19.2万',
  },
  {
    series: '人性定律',
    episode: '第 04 期',
    tag: '危机化解 · 控场术',
    title: '抢先自曝',
    enTitle: 'STEALING THUNDER',
    hookPrefix: '怕被抓把柄，不如',
    hookHighlight: '先自己说破',
    motif: 'cards_gold',
    likes: '9.4万',
  },
  {
    series: '人性定律',
    episode: '第 05 期',
    tag: '套真话 · 避客套',
    title: '弃评求策',
    enTitle: 'ADVICE OVER FEEDBACK',
    hookPrefix: '问怎么样听客套，问',
    hookHighlight: '下次怎么弄',
    motif: 'book_glow',
    likes: '11.3万',
  },
  {
    series: '人性定律',
    episode: '第 06 期',
    tag: '群体博弈 · 影响力',
    title: '旁观者效应',
    enTitle: 'BYSTANDER EFFECT',
    hookPrefix: '求助别喊所有人，',
    hookHighlight: '只盯紧一个',
    motif: 'crowd_ignite',
    likes: '14.7万',
  },
];

/**
 * Mobile Douyin Profile Page 3-Column Grid Preview (1170 x 2160)
 * Demonstrates exact alignment, thumbnail readability, and safe-zone compliance across 6 episodes.
 */
export const DouyinProfilePreview: React.FC = () => {
  // Each 3:4 tile in 1170px phone width with 4px gutters: (1170 - 8) / 3 = 387.33px wide, 516.4px tall
  const tileW = 387;
  const tileH = 516;
  const scale = tileW / 1080;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#111216',
        fontFamily: 'var(--font-sans)',
        color: '#f4f4f6',
      }}
    >
      {/* Top Mock Phone Status Bar */}
      <div
        style={{
          height: 82,
          padding: '28px 44px 0 44px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 28,
          fontWeight: 600,
          background: 'linear-gradient(180deg, #1d1810 0%, #141418 100%)',
        }}
      >
        <span>15:30</span>
        <span style={{ fontSize: 22, color: 'rgba(242,191,94,0.85)', letterSpacing: '0.1em' }}>
          抖音手机主页 · 三列排版实景预览
        </span>
        <span style={{ fontSize: 24, color: '#d0d3db' }}>5G  92%</span>
      </div>

      {/* Mock Douyin Creator Header */}
      <div
        style={{
          padding: '44px 44px 36px 44px',
          background:
            'linear-gradient(180deg, #1d170f 0%, #141418 75%, #111216 100%)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          {/* Black-Gold Emblem Avatar */}
          <div
            style={{
              width: 158,
              height: 158,
              borderRadius: '50%',
              background: 'radial-gradient(circle at 38% 35%, #2b1f0d, #0a0907)',
              border: '3px solid #f2bf5e',
              boxShadow: '0 0 32px rgba(242,191,94,0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-serif)',
              fontSize: 54,
              fontWeight: 900,
              color: '#f7ca6e',
            }}
          >
            档
          </div>

          <div style={{ flex: 1 }}>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 44,
                fontWeight: 900,
                letterSpacing: '0.06em',
                color: '#fff8e8',
              }}
            >
              人性档案 Archive
            </div>
            <div style={{ fontSize: 24, color: '#9a9fa9', marginTop: 10 }}>
              抖音号：renxing_archive
            </div>
            <div style={{ display: 'flex', gap: 36, marginTop: 22, fontSize: 26 }}>
              <span>
                <strong style={{ color: '#fff', fontSize: 30 }}>128.6万</strong>{' '}
                <span style={{ color: '#8e939e' }}>获赞</span>
              </span>
              <span>
                <strong style={{ color: '#fff', fontSize: 30 }}>36.2万</strong>{' '}
                <span style={{ color: '#8e939e' }}>粉丝</span>
              </span>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 28,
            fontSize: 26,
            lineHeight: 1.55,
            color: '#d4d6dc',
          }}
        >
          拆解顶级心理学与人性底层规律 · 每期 60 秒看透社交博弈
        </div>

        {/* Collection Tag */}
        <div
          style={{
            marginTop: 24,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 22px',
            borderRadius: 10,
            background: 'rgba(242, 191, 94, 0.12)',
            border: '1px solid rgba(242, 191, 94, 0.35)',
            color: '#f4c76e',
            fontSize: 24,
            fontWeight: 600,
          }}
        >
          <span>◆ 合集 · 人性定律 | 拿捏心理</span>
          <span style={{ color: 'rgba(244,199,110,0.65)' }}>共 6 集 ›</span>
        </div>
      </div>

      {/* Douyin Profile Tabs */}
      <div
        style={{
          height: 82,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          fontSize: 30,
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div
          style={{
            position: 'relative',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            color: '#fff',
            fontWeight: 700,
          }}
        >
          作品 6
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: -10,
              right: -10,
              height: 5,
              borderRadius: 3,
              background: '#f2bf5e',
            }}
          />
        </div>
        <div style={{ color: '#7a7f8a' }}>合集 1</div>
        <div style={{ color: '#7a7f8a' }}>喜欢</div>
      </div>

      {/* 3-Column Douyin 3:4 Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(3, ${tileW}px)`,
          gap: 4,
          paddingTop: 4,
          justifyContent: 'center',
        }}
      >
        {SAMPLE_EPISODES.map((ep, idx) => (
          <div
            key={idx}
            style={{
              position: 'relative',
              width: tileW,
              height: tileH,
              overflow: 'hidden',
              background: '#050506',
            }}
          >
            {/* Scaled 1080x1440 Universal Cover */}
            <div
              style={{
                width: 1080,
                height: 1440,
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
              }}
            >
              <DouyinCover {...ep} layout="vertical34" />
            </div>

            {/* Simulated Douyin Top-Left Pinned Tag (checks top safe zone) */}
            {ep.pinned && (
              <div
                style={{
                  position: 'absolute',
                  left: 12,
                  top: 12,
                  padding: '4px 12px',
                  borderRadius: 6,
                  background: '#f5b82e',
                  color: '#161108',
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                置顶
              </div>
            )}

            {/* Simulated Douyin Bottom-Left Likes Counter (proves ZERO text collision!) */}
            <div
              style={{
                position: 'absolute',
                left: 14,
                bottom: 12,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 23,
                fontWeight: 600,
                color: '#ffffff',
                textShadow: '0 2px 8px rgba(0,0,0,0.92)',
              }}
            >
              <span>♡</span>
              <span>{ep.likes}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom explanatory note bar */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 112,
          background: '#0c0d10',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 24,
          color: '#a8adb8',
          letterSpacing: '0.06em',
        }}
      >
        每期统一 3:4 金框网格 · 顶线与大字水平齐平 · 左下角避让点赞区
      </div>
    </AbsoluteFill>
  );
};
