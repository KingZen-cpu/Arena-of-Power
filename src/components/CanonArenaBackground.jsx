import React from 'react';

const LIGHTSTICK_COLORS = ['#22d3ee', '#f472b6', '#f5c542', '#a855f7', '#4ade80'];

export default function CanonArenaBackground({ screen, p1Name, p2Name }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse at 50% 12%, #28145e 0%, #0e0726 55%, #030208 100%)'
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 12,
          left: '50%',
          transform: 'translateX(-50%)',
          padding: '8px 18px',
          borderRadius: 12,
          background: 'rgba(7, 5, 20, 0.9)',
          border: '2px solid rgba(34, 211, 238, 0.7)',
          fontSize: 11,
          fontWeight: 900,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: '#fcd34d',
          whiteSpace: 'nowrap'
        }}
      >
        {screen === 'home' ? '● LIVE: ARENA OF POWER' : `● ${p1Name} VS ${p2Name}`}
      </div>

      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '20%',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-around',
          padding: '0 8px 8px',
          background: 'linear-gradient(to top, #04020a, rgba(16, 10, 36, 0.85), transparent)'
        }}
      >
        {Array.from({ length: 24 }).map((_, i) => {
          const col = LIGHTSTICK_COLORS[i % LIGHTSTICK_COLORS.length];
          return (
            <div
              key={i}
              style={{
                width: 4,
                height: 16 + (i % 3) * 5,
                borderRadius: 999,
                background: col,
                boxShadow: `0 0 10px ${col}`
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
