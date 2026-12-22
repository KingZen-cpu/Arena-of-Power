import React from 'react';

const STAR_DATA = [
  [38, 32, 1.8], [92, 88, 1.2], [148, 28, 2.4], [204, 112, 1.5], [268, 46, 2.1],
  [325, 134, 1.3], [380, 24, 1.9], [442, 92, 1.4], [505, 58, 2.3], [568, 128, 1.2],
  [630, 38, 2.0], [692, 102, 1.5], [755, 22, 2.4], [818, 86, 1.3], [882, 48, 1.9],
  [945, 118, 1.4], [1008, 34, 2.2], [1072, 96, 1.5], [1135, 52, 2.0], [1180, 138, 1.3],
  [72, 185, 1.4], [176, 224, 1.2], [295, 202, 1.6], [462, 190, 1.3], [728, 178, 1.7],
  [910, 212, 1.4], [1048, 196, 1.3], [1152, 232, 1.5], [122, 310, 1.1], [1090, 290, 1.2]
];

const LIGHTSTICK_COLORS = ['#22d3ee', '#f472b6', '#f5c542', '#a855f7', '#4ade80'];

export default function CanonArenaBackground({ screen, p1Name, p2Name }) {
  return (
    <div className="cab-root">
      <div className="cab-sky" />
      <div className="cab-nebula-l" />
      <div className="cab-nebula-r" />

      <div className="cab-planet">
        <svg viewBox="0 0 120 120" width="100%" height="100%">
          <defs>
            <radialGradient id="planetGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#e9d5ff" />
              <stop offset="55%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </radialGradient>
          </defs>
          <ellipse cx="60" cy="62" rx="52" ry="13" fill="none" stroke="#67e8f9" strokeWidth="3.5" opacity="0.55" transform="rotate(-18 60 62)" />
          <circle cx="60" cy="60" r="27" fill="url(#planetGrad)" />
          <path d="M12 68 A52 13 -18 0 0 108 56" fill="none" stroke="#c4b5fd" strokeWidth="4" opacity="0.7" />
        </svg>
      </div>

      <svg className="cab-stars" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
        {STAR_DATA.map(([cx, cy, r], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill={i % 4 === 0 ? '#bae6fd' : i % 4 === 1 ? '#fef08a' : i % 4 === 2 ? '#f5d0fe' : '#ffffff'}
            style={{
              animation: `starTwinkle ${2.1 + (i % 5) * 0.55}s ease-in-out infinite`,
              animationDelay: `${(i % 7) * 0.25}s`
            }}
          />
        ))}
      </svg>

      <div className="cab-spot-l" />
      <div className="cab-spot-r" />

      <svg className="cab-dome" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice">
        <defs>
          <pattern id="hexGrid" width="46" height="40" patternUnits="userSpaceOnUse">
            <path d="M23 0 L46 11.5 L46 28.5 L23 40 L0 28.5 L0 11.5 Z" fill="none" stroke="#22d3ee" strokeWidth="1.2" strokeOpacity="0.45" />
          </pattern>
          <radialGradient id="domeSheen" cx="50%" cy="18%" r="72%">
            <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#6366f1" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#05030b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="domeRimGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <path d="M18 600 A582 545 0 0 1 1182 600 Z" fill="url(#domeSheen)" />
        <path d="M18 600 A582 545 0 0 1 1182 600 Z" fill="url(#hexGrid)" stroke="url(#domeRimGlow)" strokeWidth="5" />
        <path d="M125 600 A475 440 0 0 1 1075 600" fill="none" stroke="#c084fc" strokeWidth="2" strokeOpacity="0.4" strokeDasharray="12 8" />
      </svg>

      <svg className="cab-mountains" viewBox="0 0 1200 180" preserveAspectRatio="none">
        <path d="M0,180 L90,74 L190,124 L305,46 L425,116 L545,36 L665,112 L790,50 L910,122 L1035,44 L1130,102 L1200,72 L1200,180 Z" fill="#171033" />
        <path d="M0,180 L150,112 L290,145 L460,82 L610,138 L760,88 L930,142 L1090,94 L1200,128 L1200,180 Z" fill="#100a24" />
      </svg>

      <div className="cab-floor">
        <div className="cab-ring" />
      </div>

      <div className="cab-jumbo">
        <div className="cab-jumbo-title">
          {screen === 'home' ? '● LIVE: ARENA OF POWER' : `● ${p1Name} VS ${p2Name}`}
        </div>
        <div className="cab-eq">
          {[35, 78, 52, 96, 62, 88, 42, 92, 68, 84, 48, 74, 58, 90, 44, 80].map((h, i) => (
            <span
              key={i}
              className="cab-eq-bar"
              style={{
                height: `${h}%`,
                animation: `eqBar ${0.7 + (i % 4) * 0.22}s ease-in-out infinite alternate`,
                animationDelay: `${i * 65}ms`
              }}
            />
          ))}
        </div>
      </div>

      <div className="cab-drone cab-drone-l">
        <div className="cab-drone-body">
          <div className="cab-drone-dot" />
          <div className="cab-cone" />
        </div>
      </div>

      <div className="cab-drone cab-drone-r">
        <div className="cab-drone-body cab-drone-body--amber">
          <div className="cab-drone-dot" />
          <div className="cab-cone cab-cone--amber" />
        </div>
      </div>

      <div className="cab-crowd">
        <div className="cab-crowd-row" style={{ opacity: 0.72, transform: 'scale(0.92)' }}>
          {Array.from({ length: 24 }).map((_, i) => {
            const col = LIGHTSTICK_COLORS[i % LIGHTSTICK_COLORS.length];
            return (
              <div key={`b-${i}`} className="cab-fan">
                <div
                  className="cab-stick"
                  style={{
                    backgroundColor: col,
                    boxShadow: `0 0 8px ${col}`,
                    animation: `waveStick ${0.75 + (i % 3) * 0.16}s ease-in-out infinite alternate`,
                    animationDelay: `${(i % 6) * 0.11}s`
                  }}
                />
                <div className="cab-head" />
                <div className="cab-torso" />
              </div>
            );
          })}
        </div>
        <div className="cab-crowd-row">
          {Array.from({ length: 28 }).map((_, i) => {
            const col = LIGHTSTICK_COLORS[(i + 2) % LIGHTSTICK_COLORS.length];
            return (
              <div key={`f-${i}`} className="cab-fan">
                <div
                  className="cab-stick"
                  style={{
                    backgroundColor: col,
                    boxShadow: `0 0 10px ${col}`,
                    animation: `waveStick ${0.65 + (i % 4) * 0.14}s ease-in-out infinite alternate`,
                    animationDelay: `${(i % 8) * 0.09}s`
                  }}
                />
                <div className="cab-head" />
                <div className="cab-torso" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
