import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  DaylightBeams,
  FloatingDustMotes,
} from '../components/WhiteBearStoryPrimitives';

/**
 * Scene 6 (50.00s - 59.47s, global f1500..f1784, local f0..f284):
 * TWO CLEAN, EDITORIAL, ONE-AT-A-TIME EVERYDAY PLAYBOOK CARDS (Mode B — 100% hidden bottom sub!)
 *  - Playbook 01 (local f0..f141, 50.00s - 54.70s): 正向替换法 · 给大脑换个具体焦点
 *  - Playbook 02 (local f142..f284, 54.73s - 59.47s): 允许它经过 · 停止与念头死磕
 */
export const Ep10Scene6Playbooks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isSecond = frame >= 142;
  const fLocal = isSecond ? frame - 142 : frame;

  const cardIn = spring({
    frame: fLocal,
    fps,
    config: { damping: 15, stiffness: 155 },
  });
  const step2In = spring({
    frame: Math.max(0, fLocal - 26),
    fps,
    config: { damping: 14, stiffness: 165 },
  });
  const exitFade = !isSecond
    ? interpolate(frame, [132, 141], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 90% 82% at 50% 42%, #fffcf5 0%, #f6ebd6 62%, #ebd8b4 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <DaylightBeams mode="warm" opacity={0.42} />
      <FloatingDustMotes frame={frame} warm count={15} />

      {/* Top Clean Step Indicator Pills */}
      <div
        style={{
          position: 'absolute',
          top: 94,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
        }}
      >
        {[
          { idx: 1, label: '01 · 正向替换法' },
          { idx: 2, label: '02 · 允许它经过' },
        ].map((tab) => {
          const active = (tab.idx === 1 && !isSecond) || (tab.idx === 2 && isSecond);
          return (
            <div
              key={tab.idx}
              style={{
                padding: '10px 30px',
                borderRadius: 999,
                background: active ? '#d6821c' : 'rgba(255, 250, 240, 0.78)',
                border: active ? '2px solid #b8660c' : '1.5px solid rgba(188, 152, 102, 0.44)',
                fontFamily: 'var(--font-sans)',
                fontWeight: 800,
                fontSize: 28,
                letterSpacing: '0.12em',
                color: active ? '#ffffff' : '#856b4e',
                boxShadow: active ? '0 10px 26px rgba(196, 118, 22, 0.24)' : 'none',
              }}
            >
              {tab.label}
            </div>
          );
        })}
      </div>

      {/* Main Playbook Card */}
      <div
        style={{
          width: 1560,
          minHeight: 650,
          marginTop: 58,
          borderRadius: 36,
          background: '#fffdf9',
          border: '3.5px solid #d68d2e',
          boxShadow:
            '0 28px 78px rgba(136, 94, 38, 0.16), 0 0 0 12px rgba(244, 206, 134, 0.22)',
          padding: '54px 76px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          opacity: cardIn * exitFade,
          transform: `translateY(${(1 - cardIn) * 28}px) scale(${0.96 + cardIn * 0.04})`,
        }}
      >
        {/* Header Row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '2px solid rgba(212, 168, 106, 0.34)',
            paddingBottom: 24,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: 28,
                letterSpacing: '0.16em',
                color: '#c26b12',
                marginBottom: 8,
              }}
            >
              {!isSecond ? '破局心法 01 · 转移焦点' : '破局心法 02 · 停止对抗'}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 900,
                fontSize: 70,
                letterSpacing: '0.08em',
                color: '#221a12',
              }}
            >
              {!isSecond ? '用「具体行动」替代「不要想」' : '允许念头经过，放弃和它死磕'}
            </div>
          </div>

          <div
            style={{
              width: 108,
              height: 108,
              borderRadius: 28,
              background: 'linear-gradient(135deg, #fef2d6 0%, #f5d393 100%)',
              border: '2.5px solid #d68a28',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Georgia, serif',
              fontWeight: 900,
              fontSize: 54,
              color: '#a8560a',
            }}
          >
            {!isSecond ? '01' : '02'}
          </div>
        </div>

        {/* Clean Two-Column Comparison Inside Card (Left Mistake -> Right Action!) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.28fr',
            gap: 38,
            marginTop: 34,
            flex: 1,
          }}
        >
          {/* Left Box: Common Trap */}
          <div
            style={{
              borderRadius: 26,
              background: '#f5f8fc',
              border: '2.5px solid #8ea6bf',
              padding: '34px 36px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 18,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignSelf: 'flex-start',
                padding: '6px 20px',
                borderRadius: 999,
                background: '#cf3c3c',
                fontFamily: 'var(--font-sans)',
                fontWeight: 800,
                fontSize: 26,
                letterSpacing: '0.1em',
                color: '#ffffff',
              }}
            >
              ✕ 越做越内耗
            </div>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 900,
                fontSize: 44,
                lineHeight: 1.42,
                color: '#34475c',
              }}
            >
              {!isSecond ? (
                <>
                  反复命令自己：
                  <br />
                  <span style={{ color: '#c43232' }}>“不要想这件事”</span>
                </>
              ) : (
                <>
                  拼命压抑抗拒：
                  <br />
                  <span style={{ color: '#c43232' }}>“绝不能失眠 / 紧张”</span>
                </>
              )}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 600,
                fontSize: 28,
                lineHeight: 1.5,
                color: '#62768c',
              }}
            >
              {!isSecond
                ? '没有替代目标，后台监控只能不断扫描旧念头。'
                : '越是如临大敌，大脑警报拉得越响。'}
            </div>
          </div>

          {/* Right Box: Winning Everyday Action */}
          <div
            style={{
              borderRadius: 26,
              background: 'linear-gradient(145deg, #fffaf0 0%, #fcebd0 100%)',
              border: '3px solid #d68522',
              padding: '34px 40px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 18,
              opacity: step2In,
              transform: `translateX(${(1 - step2In) * 26}px)`,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignSelf: 'flex-start',
                padding: '6px 22px',
                borderRadius: 999,
                background: '#c96e10',
                fontFamily: 'var(--font-sans)',
                fontWeight: 800,
                fontSize: 26,
                letterSpacing: '0.1em',
                color: '#ffffff',
              }}
            >
              ✓ 立刻这样换指令
            </div>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 900,
                fontSize: 46,
                lineHeight: 1.38,
                color: '#251a12',
              }}
            >
              {!isSecond ? (
                <>
                  给大脑安排一件
                  <span style={{ color: '#b85c08' }}>眼前的具体小事</span>
                </>
              ) : (
                <>
                  坦然接纳当下状态，
                  <span style={{ color: '#b85c08' }}>允许它短暂停留</span>
                </>
              )}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: 30,
                lineHeight: 1.52,
                color: '#5a432a',
              }}
            >
              {!isSecond
                ? '泡一杯热茶 · 写三行待办清单 · 下楼快走十分钟，用新任务自然接管注意力。'
                : '“允许自己先清醒一会儿 / 允许心跳快两拍”——一旦停止对抗，后台监控就会自动关闭。'}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
