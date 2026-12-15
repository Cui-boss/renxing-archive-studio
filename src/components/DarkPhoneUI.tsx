import React from 'react';

interface DarkPhoneShellProps {
  children: React.ReactNode;
  time?: string;
  glowColor?: string;
  glowOpacity?: number;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

/**
 * Refined dark-mode iPhone-style device shell matching @十月Archive Ep4:
 * subtle metallic bevel, dynamic island, atmospheric glow onto dark background.
 */
export const DarkPhoneShell: React.FC<DarkPhoneShellProps> = ({
  children,
  time = '02:14',
  glowColor = '#6fa8e8',
  glowOpacity = 0.24,
  width = 480,
  height = 840,
  style,
}) => {
  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        borderRadius: 52,
        padding: 12,
        background:
          'linear-gradient(155deg, rgba(130,146,168,0.42) 0%, rgba(36,42,54,0.85) 38%, rgba(16,20,28,0.96) 100%)',
        boxShadow: `0 0 85px ${glowColor}${Math.round(glowOpacity * 255)
          .toString(16)
          .padStart(2, '0')}, 0 36px 80px rgba(0,0,0,0.88)`,
        fontFamily: 'var(--font-sans)',
        ...style,
      }}
    >
      {/* Inner OLED screen */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          borderRadius: 42,
          background: 'linear-gradient(180deg, #13161e 0%, #0d1016 55%, #090b10 100%)',
          overflow: 'hidden',
          border: '1px solid rgba(255,255,255,0.07)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Status bar + Dynamic Island */}
        <div
          style={{
            height: 50,
            padding: '14px 28px 0 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            color: 'rgba(232,236,244,0.82)',
            fontSize: 16,
            fontWeight: 500,
            flexShrink: 0,
            position: 'relative',
          }}
        >
          <span>{time}</span>
          {/* Dynamic island */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 12,
              transform: 'translateX(-50%)',
              width: 112,
              height: 28,
              borderRadius: 16,
              backgroundColor: '#040507',
              border: '1px solid rgba(255,255,255,0.05)',
            }}
          />
          {/* Minimal signal & battery */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 12 }}>
              <div style={{ width: 3, height: 4, background: '#cfd5e0', borderRadius: 1 }} />
              <div style={{ width: 3, height: 7, background: '#cfd5e0', borderRadius: 1 }} />
              <div style={{ width: 3, height: 10, background: '#cfd5e0', borderRadius: 1 }} />
              <div style={{ width: 3, height: 12, background: '#cfd5e0', borderRadius: 1 }} />
            </div>
            <div
              style={{
                width: 24,
                height: 12,
                borderRadius: 3,
                border: '1.5px solid rgba(220,226,236,0.75)',
                padding: 1.5,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  width: '72%',
                  height: '100%',
                  background: '#cfd5e0',
                  borderRadius: 1.5,
                }}
              />
            </div>
          </div>
        </div>

        {/* Screen body */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          {children}
        </div>
      </div>
    </div>
  );
};

/**
 * Realistic Dark Pinyin Keyboard with active key highlight synced to typing cadence
 */
export const DarkKeyboard: React.FC<{ activeKeyIndex?: number }> = ({
  activeKeyIndex = -1,
}) => {
  const rows = [
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
    ['⇧', 'z', 'x', 'c', 'v', 'b', 'n', 'm', '⌫'],
  ];
  const keySequence = ['s', 'h', 'b', 'g', 'n', 'd', 'k', 'f', 'w', 'l', 'm', 'y', 'j', 'p', 't'];
  const activeChar =
    activeKeyIndex >= 0 ? keySequence[activeKeyIndex % keySequence.length] : '';

  return (
    <div
      style={{
        background: '#171a22',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '10px 8px 16px 8px',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        flexShrink: 0,
      }}
    >
      {/* Candidate bar */}
      <div
        style={{
          display: 'flex',
          gap: 18,
          padding: '2px 12px 6px 12px',
          color: 'rgba(218,224,235,0.65)',
          fontSize: 16,
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        <span style={{ color: '#e9edf5', fontWeight: 500 }}>的</span>
        <span>帮</span>
        <span>了</span>
        <span>吗</span>
        <span>顺</span>
        <span>回</span>
      </div>

      {rows.map((row, rIdx) => (
        <div
          key={rIdx}
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 5,
            padding: rIdx === 1 ? '0 18px' : '0 4px',
          }}
        >
          {row.map((k) => {
            const isPressed = k === activeChar;
            const isSpecial = k === '⇧' || k === '⌫';
            return (
              <div
                key={k}
                style={{
                  flex: isSpecial ? 1.35 : 1,
                  height: 40,
                  borderRadius: 6,
                  background: isPressed
                    ? '#4f78ad'
                    : isSpecial
                    ? '#232834'
                    : '#2c313f',
                  color: isPressed ? '#ffffff' : '#dce1ec',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: isSpecial ? 17 : 19,
                  fontWeight: 400,
                  boxShadow: isPressed
                    ? '0 0 12px rgba(105,165,235,0.65)'
                    : '0 1px 0 rgba(0,0,0,0.45)',
                  transform: isPressed ? 'scale(0.95)' : 'scale(1)',
                }}
              >
                {k}
              </div>
            );
          })}
        </div>
      ))}

      {/* Bottom row */}
      <div style={{ display: 'flex', gap: 6, padding: '0 4px' }}>
        <div
          style={{
            width: 72,
            height: 40,
            borderRadius: 6,
            background: '#232834',
            color: '#b6becd',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 15,
          }}
        >
          123
        </div>
        <div
          style={{
            flex: 1,
            height: 40,
            borderRadius: 6,
            background: '#2c313f',
            color: '#c8d0de',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 15,
          }}
        >
          空格
        </div>
        <div
          style={{
            width: 88,
            height: 40,
            borderRadius: 6,
            background: '#2c3548',
            color: '#e5eaf2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 15,
          }}
        >
          完成
        </div>
      </div>
    </div>
  );
};
