import React from 'react';

export function ChampionIcon({ id, primary, className = 'w-11 h-11' }) {
  const stroke = primary || '#f5c542';
  return (
    <svg viewBox="0 0 48 48" className={className}>
      <rect x="2" y="2" width="44" height="44" rx="10" fill="#120d26" stroke={stroke} strokeWidth="2.2" />
      <circle cx="24" cy="19" r="8" fill="#1e1b4b" stroke={stroke} strokeWidth="1.8" />
      <path d="M10 42 L16 29 H32 L38 42 Z" fill="#0f172a" stroke={stroke} strokeWidth="1.8" />
      <circle cx="21" cy="19" r="1.6" fill="#fff" />
      <circle cx="27" cy="19" r="1.6" fill="#fff" />
      <text x="24" y="45" textAnchor="middle" fontSize="6" fill={stroke} fontWeight="900">
        {(id || 'AOP').slice(0, 3).toUpperCase()}
      </text>
    </svg>
  );
}

export function ChampionBody({
  id,
  primary,
  secondary,
  mirrored = false,
  isHurt = false,
  isDodging = false,
  isGuarding = false,
  className = 'h-32 w-auto'
}) {
  const fillBody = isHurt ? '#ffffff' : id === 'lenzo' ? '#1e293b' : '#1b1730';
  const strokeMain = isHurt ? '#ef4444' : primary || '#f5c542';
  return (
    <svg
      viewBox="0 0 120 150"
      className={`${className} fighter-bob`}
      style={{
        opacity: isDodging ? 0.45 : 1,
        transform: mirrored ? 'scaleX(-1)' : undefined
      }}
    >
      <ellipse cx="60" cy="140" rx="38" ry="8" fill="rgba(0,0,0,0.6)" />
      <rect x="40" y="96" width="14" height="40" rx="5" fill="#110e1f" stroke={strokeMain} strokeWidth="2.2" />
      <rect x="66" y="96" width="14" height="40" rx="5" fill="#110e1f" stroke={strokeMain} strokeWidth="2.2" />
      <rect x="20" y="56" width="14" height="38" rx="6" fill={fillBody} stroke={strokeMain} strokeWidth="2.2" transform="rotate(10 27 56)" />
      <rect x="86" y="56" width="14" height="38" rx="6" fill={fillBody} stroke={strokeMain} strokeWidth="2.2" transform="rotate(-12 93 56)" />
      <path d="M36 52 H84 L80 100 H40 Z" fill={fillBody} stroke={strokeMain} strokeWidth="2.8" />
      <circle cx="60" cy="73" r="10" fill={secondary || '#0f172a'} stroke={strokeMain} strokeWidth="2.4" />
      <circle cx="60" cy="34" r="18" fill={fillBody} stroke={strokeMain} strokeWidth="2.8" />
      <ellipse cx="53" cy="33" rx="3.4" ry="2.2" fill={strokeMain} />
      <ellipse cx="67" cy="33" rx="3.4" ry="2.2" fill={strokeMain} />
      {isGuarding && <circle cx="60" cy="72" r="54" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="8 5" />}
    </svg>
  );
}
