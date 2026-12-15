import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { DustParticles, GlowingMindSilhouette } from '../components/AtmospherePrimitives';
import { DarkPhoneShell } from '../components/DarkPhoneUI';
import { beatPulse } from '../timeline';

/**
 * Scene 6 (global frames 1200 - 1583, 40.00s - 52.77s):
 * Iconic Episode 4 Glowing-Eyes Inner Psychology Breakdown!
 *  - 0..136f   (40.00s-44.53s): Cold venetian blinds silhouette + "无事献殷勤 / 肯定有所图"
 *  - 137..229f (44.55s-47.63s): Over-the-shoulder phone scrolling past flattering messages
 *  - 230..308f (47.65s-50.27s): Crimson alert eyes (Cognitive Dissonance!)
 *  - 309..383f (50.30s-52.77s): MASSIVE BASS HIT -> Radiant Gold eyes + "我愿意帮他 / 说明我喜欢他"!
 */
export const Scene6MindMechanism: React.FC = () => {
  const local = useCurrentFrame(); // 0 = global 1200
  const globalFrame = 1200 + local;
  const { fps } = useVideoConfig();
  const pulse = beatPulse(globalFrame);

  // Sub-scene A: 0..136 (40.00s - 44.53s) Cold Suspicion
  if (local < 137) {
    const l1 = spring({
      frame: Math.max(0, local - 68), // 42.25s accent!
      fps,
      config: { damping: 14, stiffness: 165 },
    });
    const l2 = spring({
      frame: Math.max(0, local - 95), // 43.15s accent!
      fps,
      config: { damping: 14, stiffness: 165 },
    });

    return (
      <AbsoluteFill
        style={{
          background: 'radial-gradient(ellipse 85% 80% at 24% 48%, #0e1828 0%, #05070c 78%)',
        }}
      >
        <GlowingMindSilhouette frame={globalFrame} mood="cold" />

        {/* Right Kinetic Icy Headlines */}
        <div
          style={{
            position: 'absolute',
            left: 840,
            top: 325,
            display: 'flex',
            flexDirection: 'column',
            gap: 32,
            fontFamily: 'var(--font-serif)',
            fontWeight: 900,
          }}
        >
          {local >= 68 && (
            <div
              style={{
                fontSize: 94,
                letterSpacing: '0.1em',
                color: '#dcebf9',
                opacity: l1,
                transform: `translateY(${(1 - l1) * 28}px) scale(${0.92 + 0.08 * l1})`,
                textShadow:
                  '0 0 36px rgba(132, 192, 250, 0.55), 0 5px 18px rgba(0,0,0,0.9)',
              }}
            >
              无事献殷勤
            </div>
          )}
          {local >= 95 && (
            <div
              style={{
                fontSize: 94,
                letterSpacing: '0.1em',
                color: '#9ec8f5',
                opacity: l2,
                transform: `translateY(${(1 - l2) * 28}px) scale(${0.92 + 0.08 * l2})`,
                textShadow:
                  '0 0 42px rgba(110, 178, 248, 0.65), 0 5px 18px rgba(0,0,0,0.9)',
              }}
            >
              肯定有所图
            </div>
          )}
        </div>
      </AbsoluteFill>
    );
  }

  // Sub-scene B: 137..229 (44.55s - 47.63s) Phone Feed Swiping Past Flattering Messages
  if (local < 230) {
    const t = local - 137;
    const scrollY = interpolate(t, [10, 42, 54, 86], [0, -195, -195, -390], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    const feedCards = [
      { time: '10分钟前', tag: '已读', text: '今天降温，记得多穿点别感冒呀' },
      { time: '昨天', tag: '已读', text: '顺手点了杯奶茶放前台了，趁热喝' },
      { time: '3天前', tag: '已读', text: '有什么事随时叫我，我都在！' },
      { time: '刚刚', tag: '新消息', text: '顺路能帮我带瓶水吗？回头转你', highlight: true },
    ];

    return (
      <AbsoluteFill
        style={{
          background: 'radial-gradient(ellipse 85% 80% at 24% 48%, #0d1624 0%, #05070c 80%)',
        }}
      >
        {/* Left venetian blinds & shoulder silhouette */}
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <rect
              key={i}
              x="0"
              y={140 + i * 38}
              width="580"
              height="16"
              rx="2"
              fill="#a8c8ea"
              opacity={0.45 - i * 0.025}
            />
          ))}
          <path
            d="M -60 1080 L -20 710 C 20 620 96 585 170 572 C 138 530 132 456 154 405 C 180 345 256 332 308 364 C 356 394 374 456 354 516 L 344 554 C 425 588 485 654 512 752 L 545 1080 Z"
            fill="#06080d"
            stroke="#78aee6"
            strokeOpacity="0.32"
            strokeWidth="2.5"
          />
        </svg>

        {/* Center-Right Phone Feed */}
        <div
          style={{
            position: 'absolute',
            left: '53%',
            top: '48%',
            transform: 'translate(-40%, -50%)',
          }}
        >
          <DarkPhoneShell time="02:14" glowColor="#5b90cc" glowOpacity={0.22} width={520} height={830}>
            <div
              style={{
                padding: '14px 26px',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ color: '#e6ecf5', fontSize: 21, fontWeight: 600 }}>消息列表</span>
              <span
                style={{
                  padding: '4px 12px',
                  borderRadius: 12,
                  background: 'rgba(130,152,184,0.16)',
                  color: '#8f9fb8',
                  fontSize: 14,
                }}
              >
                免打扰
              </span>
            </div>

            <div style={{ flex: 1, overflow: 'hidden', padding: '18px 20px' }}>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 18,
                  transform: `translateY(${scrollY}px)`,
                }}
              >
                {feedCards.map((c, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '22px 22px',
                      borderRadius: 18,
                      background: c.highlight
                        ? 'linear-gradient(135deg, rgba(58,28,32,0.85), rgba(26,16,20,0.92))'
                        : 'rgba(255,255,255,0.04)',
                      border: c.highlight
                        ? '1.5px solid rgba(255, 94, 106, 0.58)'
                        : '1px solid rgba(255,255,255,0.07)',
                      boxShadow: c.highlight ? '0 0 28px rgba(255,84,96,0.22)' : 'none',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: 10,
                        fontSize: 14,
                        color: c.highlight ? '#ff7d87' : '#7a8599',
                      }}
                    >
                      <span>{c.time}</span>
                      <span>{c.tag}</span>
                    </div>
                    <div
                      style={{
                        fontSize: 24,
                        lineHeight: 1.48,
                        color: c.highlight ? '#fff2f3' : '#b7c2d4',
                        fontWeight: c.highlight ? 600 : 400,
                      }}
                    >
                      {c.text}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </DarkPhoneShell>
        </div>
      </AbsoluteFill>
    );
  }

  // Sub-scene C: 230..383 (47.65s - 52.77s) Crimson Alert -> Radiant Gold Flip at local 309 (50.30s)!
  const isGold = local >= 309;
  const g1 = isGold
    ? spring({ frame: local - 309, fps, config: { damping: 14, stiffness: 170 } })
    : 0;
  const g2 = local >= 327
    ? spring({ frame: local - 327, fps, config: { damping: 14, stiffness: 170 } })
    : 0;
  const flash = isGold
    ? interpolate(local, [309, 312, 324], [0.55, 0.85, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <AbsoluteFill
      style={{
        background: isGold
          ? 'radial-gradient(ellipse 85% 80% at 24% 48%, #221606 0%, #070503 78%)'
          : 'radial-gradient(ellipse 85% 80% at 24% 48%, #22090e 0%, #070406 78%)',
      }}
    >
      <GlowingMindSilhouette
        frame={globalFrame}
        mood={isGold ? 'gold' : 'alert'}
        scale={1 + pulse * 0.01}
      />

      {isGold && (
        <DustParticles
          frame={globalFrame}
          count={52}
          color="#ffd072"
          opacity={0.55}
          speed={1.05}
        />
      )}

      {flash > 0.01 && (
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(circle at 24% 42%, rgba(255,212,112,0.55), transparent 65%)',
            opacity: flash,
          }}
        />
      )}

      {/* Golden Cognitive Dissonance Resolution Words */}
      {isGold && (
        <div
          style={{
            position: 'absolute',
            left: 830,
            top: 320,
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
              color: '#ffca62',
              opacity: g1,
              transform: `translateY(${(1 - g1) * 28}px) scale(${0.92 + 0.08 * g1})`,
              textShadow:
                '0 0 46px rgba(255, 182, 54, 0.7), 0 5px 18px rgba(0,0,0,0.9)',
            }}
          >
            我愿意帮他
          </div>
          {local >= 327 && (
            <div
              style={{
                fontSize: 96,
                letterSpacing: '0.1em',
                color: '#fff4d6',
                opacity: g2,
                transform: `translateY(${(1 - g2) * 28}px) scale(${0.92 + 0.08 * g2})`,
                textShadow:
                  '0 0 46px rgba(255, 198, 86, 0.65), 0 5px 18px rgba(0,0,0,0.9)',
              }}
            >
              说明我喜欢他
            </div>
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};
