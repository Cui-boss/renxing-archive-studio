import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MoonWindowScene } from '../components/AtmospherePrimitives';
import { DarkKeyboard, DarkPhoneShell } from '../components/DarkPhoneUI';

const MSG_FAVOR_1 = '顺手帮你带了杯咖啡，放你桌上了';
const MSG_SMALL_ASK = '顺路能帮我带瓶水吗？回头转你';

/**
 * Scene 2 (global frames 120 - 544, 4.00s - 18.13s):
 * Slow melancholic strings pain-point arc in icy moonlit dark blue:
 *  - 0..135f  (4.0s-8.5s):  Front silhouette + dark phone typing overly-eager favor
 *  - 135..209f (8.5s-11.0s): Lonely side silhouette waiting under cold moon
 *  - 210..269f (11.0s-13.0s): Cold rejection chat close-up + giant cold words "越讨好 / 越冷淡"
 *  - 270..424f (13.0s-18.1s): Back to dark phone typing small favor request -> Send at 17.85s!
 */
export const Scene2PainPoint: React.FC = () => {
  const local = useCurrentFrame(); // 0 = global 120 (4.00s)
  const { fps } = useVideoConfig();

  // Sub-scene A: 0..134 (4.00s - 8.47s)
  if (local < 135) {
    const phoneEnter = spring({
      frame: Math.max(0, local - 18),
      fps,
      config: { damping: 18, stiffness: 95 },
    });
    const shiftX = interpolate(local, [14, 42], [0, -340], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    // Typing starts at global 5.30s => local 39f, 15 chars @ 4.5 frames/char
    const typedCount = Math.max(
      0,
      Math.min(MSG_FAVOR_1.length, Math.floor((local - 39) / 4.5))
    );
    const isTyping = local >= 39 && local < 39 + MSG_FAVOR_1.length * 4.5;
    const isSent = local >= 115; // global 7.85s
    const sendFlash = interpolate(local, [113, 116, 123], [0, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <AbsoluteFill>
        <MoonWindowScene
          frame={local}
          mode="front"
          warmth={0}
          windowShiftX={shiftX}
          zoom={interpolate(local, [0, 134], [1.0, 1.045])}
        />

        {/* Floating Dark Phone on Right */}
        {local >= 16 && (
          <div
            style={{
              position: 'absolute',
              right: 225,
              top: 86,
              transform: `translateY(${(1 - phoneEnter) * 95}px) rotate(-1.2deg)`,
              opacity: phoneEnter,
            }}
          >
            <DarkPhoneShell time="02:14" glowColor="#5d94d4" glowOpacity={0.22}>
              {/* Chat Header */}
              <div
                style={{
                  padding: '12px 22px',
                  borderBottom: '1px solid rgba(255,255,255,0.07)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ color: '#8f99aa', fontSize: 18 }}>取消</span>
                <span style={{ color: '#eef2f8', fontSize: 20, fontWeight: 600 }}>聊天</span>
                <div
                  style={{
                    padding: '6px 18px',
                    borderRadius: 18,
                    background: isSent
                      ? '#385880'
                      : typedCount > 0
                      ? '#3b73bd'
                      : '#222836',
                    color: typedCount > 0 ? '#ffffff' : '#6d7788',
                    fontSize: 16,
                    fontWeight: 600,
                    transform: `scale(${1 + sendFlash * 0.12})`,
                    boxShadow: sendFlash > 0.1 ? '0 0 22px rgba(96,162,245,0.85)' : 'none',
                  }}
                >
                  发送
                </div>
              </div>

              {/* Message Canvas */}
              <div
                style={{
                  flex: 1,
                  padding: '28px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                }}
              >
                <div
                  style={{
                    alignSelf: 'center',
                    fontSize: 14,
                    color: 'rgba(170,180,196,0.45)',
                    marginBottom: 8,
                  }}
                >
                  今天 02:14
                </div>

                {/* Sent bubble appears on send */}
                {isSent ? (
                  <div
                    style={{
                      alignSelf: 'flex-end',
                      maxWidth: '84%',
                      padding: '16px 20px',
                      borderRadius: '18px 4px 18px 18px',
                      background: 'linear-gradient(135deg, #2b4c77 0%, #1e3556 100%)',
                      color: '#f2f5fa',
                      fontSize: 22,
                      lineHeight: 1.5,
                      boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
                    }}
                  >
                    {MSG_FAVOR_1}
                  </div>
                ) : (
                  <div
                    style={{
                      padding: '18px 20px',
                      borderRadius: 16,
                      background: 'rgba(255,255,255,0.035)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      minHeight: 142,
                      color: '#eef2fa',
                      fontSize: 26,
                      lineHeight: 1.55,
                      fontWeight: 500,
                    }}
                  >
                    {typedCount === 0 ? (
                      <span style={{ color: 'rgba(170,180,198,0.4)' }}>输入想说的话...</span>
                    ) : (
                      <span>{MSG_FAVOR_1.slice(0, typedCount)}</span>
                    )}
                    {/* Blinking blue caret */}
                    <span
                      style={{
                        display: 'inline-block',
                        width: 2.5,
                        height: 28,
                        backgroundColor: '#5da6ff',
                        marginLeft: 4,
                        verticalAlign: 'middle',
                        opacity: Math.floor(local / 10) % 2 === 0 || isTyping ? 1 : 0,
                      }}
                    />
                  </div>
                )}
              </div>

              <DarkKeyboard activeKeyIndex={isTyping ? typedCount : -1} />
            </DarkPhoneShell>
          </div>
        )}
      </AbsoluteFill>
    );
  }

  // Sub-scene B: 135..209 (8.50s - 10.97s) Lonely side profile waiting
  if (local < 210) {
    const t = local - 135;
    return (
      <AbsoluteFill>
        <MoonWindowScene
          frame={local}
          mode="side"
          warmth={0}
          zoom={interpolate(t, [0, 74], [1.0, 1.05])}
          phoneGlow={0.65 + 0.15 * Math.sin(t * 0.14)}
        />
      </AbsoluteFill>
    );
  }

  // Sub-scene C: 210..269 (11.00s - 12.97s) Cold rejection close-up + "越讨好 / 越冷淡"
  if (local < 270) {
    const t = local - 210;
    const word1 = spring({ frame: t, fps, config: { damping: 16, stiffness: 150 } });
    const word2 = spring({
      frame: Math.max(0, t - 24),
      fps,
      config: { damping: 16, stiffness: 150 },
    });

    return (
      <AbsoluteFill>
        <MoonWindowScene
          frame={local}
          mode="front"
          warmth={0}
          windowShiftX={-410}
          zoom={1.12}
        />

        {/* Giant Icy Rejection Typography on Left */}
        <div
          style={{
            position: 'absolute',
            left: 88,
            top: 325,
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
            fontFamily: 'var(--font-serif)',
            fontWeight: 900,
            fontSize: 78,
            letterSpacing: '0.1em',
          }}
        >
          <div
            style={{
              color: '#dbe9fa',
              opacity: word1,
              transform: `translateX(${(1 - word1) * -36}px)`,
              textShadow: '0 0 32px rgba(130,185,245,0.45), 0 4px 16px rgba(0,0,0,0.9)',
            }}
          >
            越讨好
          </div>
          <div
            style={{
              color: '#88b8ea',
              opacity: word2,
              transform: `translateX(${(1 - word2) * -36}px)`,
              textShadow: '0 0 34px rgba(105,168,238,0.5), 0 4px 16px rgba(0,0,0,0.9)',
            }}
          >
            越冷淡
          </div>
        </div>

        {/* Close-up Cold Chat History Phone */}
        <div
          style={{
            position: 'absolute',
            right: 260,
            top: 66,
            transform: `scale(${interpolate(t, [0, 59], [1.02, 1.06])})`,
          }}
        >
          <DarkPhoneShell time="23:48" glowColor="#5687be" glowOpacity={0.22} width={520} height={860}>
            <div
              style={{
                padding: '14px 24px',
                borderBottom: '1px solid rgba(255,255,255,0.07)',
                textAlign: 'center',
                color: '#d4dce8',
                fontSize: 20,
                fontWeight: 500,
              }}
            >
              对方
            </div>

            <div
              style={{
                flex: 1,
                padding: '28px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
              }}
            >
              <div style={{ textAlign: 'center', color: '#6b7588', fontSize: 15 }}>
                23小时前
              </div>

              {/* Your eager messages */}
              <div
                style={{
                  alignSelf: 'flex-end',
                  maxWidth: '82%',
                  padding: '15px 20px',
                  borderRadius: '18px 4px 18px 18px',
                  background: '#223858',
                  color: '#dce5f2',
                  fontSize: 21,
                  lineHeight: 1.48,
                }}
              >
                顺手帮你带了杯咖啡，放你桌上了
              </div>
              <div
                style={{
                  alignSelf: 'flex-end',
                  maxWidth: '82%',
                  padding: '15px 20px',
                  borderRadius: '18px 4px 18px 18px',
                  background: '#223858',
                  color: '#dce5f2',
                  fontSize: 21,
                  lineHeight: 1.48,
                }}
              >
                周末有空吗？我请你吃那家新开的餐厅呀
              </div>
              <div style={{ alignSelf: 'flex-end', color: '#5b667a', fontSize: 14, marginTop: -10 }}>
                已读 · 昨天
              </div>

              <div style={{ textAlign: 'center', color: '#6b7588', fontSize: 15, marginTop: 12 }}>
                今天 21:30
              </div>

              {/* Cold short reply */}
              <div
                style={{
                  alignSelf: 'flex-start',
                  padding: '14px 22px',
                  borderRadius: '4px 18px 18px 18px',
                  background: '#1b202b',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: '#95a1b4',
                  fontSize: 22,
                }}
              >
                嗯，谢谢
              </div>
              <div
                style={{
                  alignSelf: 'flex-start',
                  padding: '14px 22px',
                  borderRadius: '4px 18px 18px 18px',
                  background: '#1b202b',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: '#95a1b4',
                  fontSize: 22,
                  opacity: interpolate(t, [14, 24], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  }),
                }}
              >
                最近比较忙，改天吧
              </div>
            </div>
          </DarkPhoneShell>
        </div>
      </AbsoluteFill>
    );
  }

  // Sub-scene D: 270..424 (13.00s - 18.13s) Switch strategy: ask for a tiny favor!
  const t = local - 270;
  // Typing starts at global 14.15s => local 304 (t=34), 14 chars @ 6 frames/char
  const typedCount = Math.max(0, Math.min(MSG_SMALL_ASK.length, Math.floor((t - 34) / 6)));
  const isTyping = t >= 34 && t < 34 + MSG_SMALL_ASK.length * 6;
  const pressSend = t >= 145; // global 17.85s
  const sendPulse = interpolate(t, [142, 146, 152], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Highlight "帮我带瓶水" in soft coral-red to mirror Ep4's "根本无解" red highlight!
  const typedStr = MSG_SMALL_ASK.slice(0, typedCount);
  const hlStart = 3; // index of '帮'
  const hlEnd = 8; // after '水'

  return (
    <AbsoluteFill>
      <MoonWindowScene
        frame={local}
        mode="front"
        warmth={interpolate(t, [140, 154], [0, 0.16], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })}
        windowShiftX={-340}
        zoom={interpolate(t, [0, 154], [1.02, 1.07])}
      />

      <div
        style={{
          position: 'absolute',
          right: 225,
          top: 86,
          transform: `rotate(-1.2deg) scale(${1 + sendPulse * 0.015})`,
        }}
      >
        <DarkPhoneShell
          time="02:14"
          glowColor={pressSend ? '#ff5f67' : '#5d94d4'}
          glowOpacity={pressSend ? 0.36 : 0.22}
        >
          {/* Header with coral-red Send button */}
          <div
            style={{
              padding: '12px 22px',
              borderBottom: '1px solid rgba(255,255,255,0.07)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ color: '#8f99aa', fontSize: 18 }}>取消</span>
            <span style={{ color: '#eef2f8', fontSize: 20, fontWeight: 600 }}>聊天</span>
            <div
              style={{
                padding: '6px 20px',
                borderRadius: 18,
                background: typedCount > 0 ? '#e34856' : '#252b38',
                color: typedCount > 0 ? '#ffffff' : '#6d7788',
                fontSize: 16,
                fontWeight: 700,
                transform: `scale(${1 + sendPulse * 0.22})`,
                boxShadow:
                  typedCount >= MSG_SMALL_ASK.length
                    ? '0 0 26px rgba(238,76,92,0.85)'
                    : 'none',
              }}
            >
              发送
            </div>
          </div>

          <div style={{ flex: 1, padding: '28px 24px', display: 'flex', flexDirection: 'column' }}>
            <div
              style={{
                padding: '22px 22px',
                borderRadius: 16,
                background: 'rgba(255,255,255,0.038)',
                border: '1px solid rgba(255,255,255,0.08)',
                minHeight: 160,
                fontSize: 29,
                lineHeight: 1.55,
                fontWeight: 600,
                color: '#f2f5fa',
              }}
            >
              {typedCount === 0 ? (
                <span style={{ color: 'rgba(170,180,198,0.38)', fontWeight: 400, fontSize: 24 }}>
                  输入想说的话...
                </span>
              ) : (
                <>
                  <span>{typedStr.slice(0, hlStart)}</span>
                  <span
                    style={{
                      color: '#ff5d67',
                      textShadow: '0 0 18px rgba(255,93,103,0.45)',
                    }}
                  >
                    {typedStr.slice(hlStart, hlEnd)}
                  </span>
                  <span>{typedStr.slice(hlEnd)}</span>
                </>
              )}
              <span
                style={{
                  display: 'inline-block',
                  width: 3,
                  height: 30,
                  backgroundColor: '#ff6670',
                  marginLeft: 4,
                  verticalAlign: 'middle',
                  opacity: Math.floor(t / 9) % 2 === 0 || isTyping ? 1 : 0,
                }}
              />
            </div>
          </div>

          <DarkKeyboard activeKeyIndex={isTyping ? typedCount + 4 : -1} />
        </DarkPhoneShell>
      </div>
    </AbsoluteFill>
  );
};
