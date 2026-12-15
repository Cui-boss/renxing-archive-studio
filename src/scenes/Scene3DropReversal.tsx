import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MoonWindowScene } from '../components/AtmospherePrimitives';
import { DarkPhoneShell } from '../components/DarkPhoneUI';
import { beatPulse, DROP_FRAME } from '../timeline';

interface FlyingReply {
  sender: string;
  text: string;
  delay: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  depth: 'far' | 'mid' | 'near';
}

const FLYING_REPLIES: FlyingReply[] = [
  { sender: '热心同事', text: '好啊没问题！我现在就去买', delay: 2, startX: 980, startY: 360, endX: 1435, endY: 295, depth: 'near' },
  { sender: '对方', text: '要冰的还是常温的？', delay: 8, startX: 910, startY: 400, endX: 485, endY: 255, depth: 'mid' },
  { sender: '对方', text: '刚买好啦，顺便多带了块小蛋糕！', delay: 14, startX: 1000, startY: 340, endX: 1445, endY: 465, depth: 'near' },
  { sender: '对方', text: '不用转啦，这点小事客气啥', delay: 20, startX: 880, startY: 380, endX: 410, endY: 465, depth: 'near' },
  { sender: '对方', text: '你平时喝无糖的吗？', delay: 26, startX: 960, startY: 320, endX: 1210, endY: 155, depth: 'mid' },
  { sender: '对方', text: '下次有事直接喊我就行！', delay: 34, startX: 940, startY: 410, endX: 545, endY: 645, depth: 'near' },
  { sender: '对方', text: '我就在楼下便利店，两分钟到', delay: 42, startX: 990, startY: 350, endX: 1385, endY: 645, depth: 'mid' },
  { sender: '对方', text: '中午一起吃个饭呗？', delay: 50, startX: 910, startY: 360, endX: 465, endY: 340, depth: 'near' },
  { sender: '对方', text: '顺手的事，别见外！', delay: 58, startX: 980, startY: 380, endX: 1345, endY: 300, depth: 'near' },
  { sender: '对方', text: '正好我也想找你聊个事', delay: 68, startX: 920, startY: 350, endX: 500, endY: 540, depth: 'near' },
  { sender: '对方', text: '以后多联系啊！', delay: 78, startX: 970, startY: 370, endX: 1320, endY: 495, depth: 'near' },
  // Ambient background blurred flyers for lush 3D depth-of-field motion
  { sender: '', text: '马上到！', delay: 4, startX: 960, startY: 350, endX: 210, endY: 180, depth: 'far' },
  { sender: '', text: '没问题交给我', delay: 11, startX: 960, startY: 370, endX: 1710, endY: 210, depth: 'far' },
  { sender: '', text: '小事一桩', delay: 18, startX: 960, startY: 380, endX: 180, endY: 660, depth: 'far' },
  { sender: '', text: '帮完感觉很开心', delay: 28, startX: 960, startY: 340, endX: 1740, endY: 690, depth: 'far' },
  { sender: '', text: '下次直接说', delay: 38, startX: 960, startY: 360, endX: 240, endY: 420, depth: 'far' },
  { sender: '', text: '正好顺路', delay: 48, startX: 960, startY: 390, endX: 1690, endY: 460, depth: 'far' },
];

const CHECKLIST = [
  { label: '主动找你聊天', at: 8 },
  { label: '约你一起吃饭', at: 23 },
  { label: '主动帮你说话', at: 38 },
  { label: '把你当自己人', at: 53 },
];

/**
 * Scene 3 (global frames 545 - 814, 18.15s - 27.13s):
 * EXACT BEAT DROP REVERSAL!
 *  - 0..110f (18.15s-21.83s): Barrage of enthusiastic reply bubbles flooding out of the window!
 *  - 111..191f (21.85s-24.53s): Cold window flips to AMBER GOLD + beat-hit words "顺手的事！ / 以后常联系啊"
 *  - 192..269f (24.55s-27.13s): Warm amber phone checklist ticking off on the beats
 */
export const Scene3DropReversal: React.FC = () => {
  const local = useCurrentFrame(); // 0 = global 545 (DROP!)
  const { fps } = useVideoConfig();
  const globalFrame = DROP_FRAME + local;
  const pulse = beatPulse(globalFrame);

  // Sub-scene A: 0..110 (18.15s - 21.83s) Enthusiastic barrage from window
  if (local < 111) {
    const flash = interpolate(local, [0, 3, 14], [0.55, 0.85, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <AbsoluteFill>
        <MoonWindowScene
          frame={globalFrame}
          mode="front"
          warmth={interpolate(local, [0, 110], [0.06, 0.32])}
          zoom={1.0 + pulse * 0.012}
          beatBoost={pulse}
        />

        {/* Subtle kinetic Drop flash */}
        {flash > 0.01 && (
          <AbsoluteFill
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(255,220,145,0.45), transparent 65%)',
              opacity: flash,
            }}
          />
        )}

        {/* 3D Depth-of-Field Reply Bubbles Bursting from Window */}
        {FLYING_REPLIES.map((b, idx) => {
          const dt = local - b.delay;
          if (dt < 0) return null;
          const p = spring({
            frame: dt,
            fps,
            config: { damping: 16, stiffness: 88, mass: 0.9 },
          });
          const drift = dt * 0.55;
          const x = b.startX + (b.endX - b.startX) * p + (b.endX > 960 ? drift : -drift);
          const y = b.startY + (b.endY - b.startY) * p;
          const scale =
            (b.depth === 'far' ? 0.72 : b.depth === 'mid' ? 0.9 : 1.06) *
            (0.35 + 0.65 * p);
          const blurPx = b.depth === 'far' ? 3.2 : b.depth === 'mid' ? 0.6 : 0;
          const fadeOut = interpolate(dt, [36, 56], [1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const opacity = Math.min(p * 1.4, 1) * (b.depth === 'far' ? 0.45 : 0.94) * fadeOut;

          if (opacity <= 0.01) return null;

          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: x,
                top: y,
                transform: `translate(-50%, -50%) scale(${scale})`,
                opacity,
                filter: blurPx > 0 ? `blur(${blurPx}px)` : undefined,
                padding: b.depth === 'far' ? '10px 18px' : '14px 22px',
                borderRadius: 14,
                background:
                  b.depth === 'near'
                    ? 'linear-gradient(140deg, rgba(32,36,46,0.92), rgba(18,22,30,0.94))'
                    : 'rgba(24,30,42,0.78)',
                border:
                  b.depth === 'near'
                    ? '1.2px solid rgba(255, 206, 114, 0.48)'
                    : '1px solid rgba(176, 206, 240, 0.25)',
                boxShadow:
                  b.depth === 'near'
                    ? '0 14px 36px rgba(0,0,0,0.65), 0 0 22px rgba(246,184,78,0.18)'
                    : '0 8px 20px rgba(0,0,0,0.45)',
                fontFamily: 'var(--font-sans)',
                whiteSpace: 'nowrap',
              }}
            >
              {b.sender && (
                <div style={{ fontSize: 13, color: '#f2be62', marginBottom: 4, fontWeight: 500 }}>
                  {b.sender}
                </div>
              )}
              <div style={{ fontSize: b.depth === 'far' ? 19 : 25, color: '#f6f3ec', fontWeight: 600 }}>
                {b.text}
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
    );
  }

  // Sub-scene B: 111..191 (21.85s - 24.53s) Side profile Cold -> Warm Amber Gold + Beat Words!
  if (local < 192) {
    const t = local - 111;
    const warmth = interpolate(t, [0, 12], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const line1 = spring({ frame: t, fps, config: { damping: 14, stiffness: 160 } });
    const line2 = spring({
      frame: Math.max(0, t - 26),
      fps,
      config: { damping: 14, stiffness: 160 },
    });

    return (
      <AbsoluteFill>
        <MoonWindowScene
          frame={globalFrame}
          mode="side"
          warmth={warmth}
          zoom={1.0 + pulse * 0.012}
          beatBoost={pulse}
          phoneGlow={1}
        />

        {/* Subtle warm background chat echoes */}
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 980 + ((i * 193) % 740),
              top: 170 + ((i * 127) % 620),
              width: 110 + (i % 3) * 34,
              height: 28,
              borderRadius: 8,
              background: 'rgba(255, 200, 102, 0.08)',
              border: '1px solid rgba(255, 204, 110, 0.16)',
              opacity: warmth * 0.7,
            }}
          />
        ))}

        {/* Beat-punched Golden Kinetic Headlines */}
        <div
          style={{
            position: 'absolute',
            left: 880,
            top: 280,
            display: 'flex',
            flexDirection: 'column',
            gap: 34,
            fontFamily: 'var(--font-serif)',
            fontWeight: 900,
          }}
        >
          <div
            style={{
              fontSize: 96,
              letterSpacing: '0.1em',
              color: '#fff4d6',
              opacity: line1,
              transform: `translateY(${(1 - line1) * 28}px) scale(${0.92 + 0.08 * line1})`,
              textShadow:
                '0 0 40px rgba(255, 192, 74, 0.55), 0 5px 18px rgba(0,0,0,0.9)',
            }}
          >
            顺手的事！
          </div>
          <div
            style={{
              fontSize: 88,
              letterSpacing: '0.1em',
              color: '#f8be52',
              opacity: line2,
              transform: `translateY(${(1 - line2) * 28}px) scale(${0.92 + 0.08 * line2})`,
              textShadow:
                '0 0 46px rgba(255, 178, 52, 0.7), 0 5px 18px rgba(0,0,0,0.9)',
            }}
          >
            以后常联系啊
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Sub-scene C: 192..269 (24.55s - 27.13s) Warm amber phone checklist ticking off!
  const t = local - 192;
  return (
    <AbsoluteFill>
      <MoonWindowScene
        frame={globalFrame}
        mode="front"
        warmth={1}
        windowShiftX={-380}
        zoom={1.06 + pulse * 0.01}
        beatBoost={pulse}
      />

      <div
        style={{
          position: 'absolute',
          right: 260,
          top: 72,
          transform: `rotate(1.6deg) scale(${interpolate(t, [0, 77], [1.0, 1.045])})`,
        }}
      >
        <DarkPhoneShell
          time="02:20"
          glowColor="#f4a836"
          glowOpacity={0.34}
          width={530}
          height={850}
        >
          {/* Warm Post/Chat Status Header */}
          <div
            style={{
              padding: '18px 26px',
              borderBottom: '1px solid rgba(255,204,112,0.14)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ color: '#f7c15c', fontSize: 15, fontWeight: 600 }}>
                关系状态 · 升温中
              </div>
              <div style={{ color: '#f3efe6', fontSize: 22, fontWeight: 700, marginTop: 4 }}>
                顺路能帮我带瓶水吗？
              </div>
            </div>
            <div
              style={{
                padding: '6px 14px',
                borderRadius: 16,
                background: 'rgba(247, 193, 92, 0.16)',
                border: '1px solid rgba(247, 193, 92, 0.45)',
                color: '#ffd27a',
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              热络互动
            </div>
          </div>

          {/* Checklist Card */}
          <div
            style={{
              flex: 1,
              padding: '28px 26px',
              display: 'flex',
              flexDirection: 'column',
              gap: 22,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                color: '#f5be58',
                fontSize: 20,
                fontWeight: 600,
              }}
            >
              <span>好感度自动正向反馈</span>
              <span style={{ fontSize: 15, color: 'rgba(245,190,88,0.72)' }}>持续升温</span>
            </div>

            {CHECKLIST.map((item, idx) => {
              const checked = t >= item.at;
              const checkSpring = checked
                ? spring({ frame: t - item.at, fps, config: { damping: 14, stiffness: 190 } })
                : 0;

              return (
                <div
                  key={item.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 20,
                    padding: '20px 22px',
                    borderRadius: 16,
                    background: checked
                      ? 'linear-gradient(120deg, rgba(246,184,72,0.16) 0%, rgba(246,184,72,0.04) 100%)'
                      : 'rgba(255,255,255,0.025)',
                    border: checked
                      ? '1.5px solid rgba(246, 192, 86, 0.58)'
                      : '1px solid rgba(255,255,255,0.07)',
                    transform: `translateX(${checked ? 0 : 8}px) scale(${1 + (checkSpring - 1) * 0.05})`,
                  }}
                >
                  {/* Animated Checkbox */}
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      border: checked ? '2px solid #f7c35c' : '2px solid rgba(255,255,255,0.22)',
                      background: checked ? '#f7c35c' : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#110d05',
                      fontSize: 22,
                      fontWeight: 900,
                      boxShadow: checked ? '0 0 18px rgba(247,195,92,0.65)' : 'none',
                      flexShrink: 0,
                    }}
                  >
                    {checked ? '✓' : ''}
                  </div>

                  {/* Label + sleek progress bar */}
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        color: checked ? '#fff4d8' : '#7b8494',
                        fontSize: 25,
                        fontWeight: 600,
                        letterSpacing: '0.04em',
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        marginTop: 10,
                        height: 6,
                        borderRadius: 3,
                        background: 'rgba(255,255,255,0.07)',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: `${(0.35 + idx * 0.14) * 100 * checkSpring}%`,
                          height: '100%',
                          borderRadius: 3,
                          background: 'linear-gradient(90deg, #e89a2c, #ffd67a)',
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </DarkPhoneShell>
      </div>
    </AbsoluteFill>
  );
};
