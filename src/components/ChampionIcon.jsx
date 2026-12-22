import React from 'react';

export function ChampionIcon({ id, primary, className = '', style }) {
  const portraits = {
    xciendan: (
      <>
        <defs>
          <radialGradient id="icXci" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#090d1f" />
          </radialGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="10" fill="url(#icXci)" stroke="#f5c542" strokeWidth="2.2" />
        <ellipse cx="24" cy="11" rx="12" ry="3.5" fill="none" stroke="#fef08a" strokeWidth="2.2" />
        <path d="M5 24 L15 20 L14 31 Z M43 24 L33 20 L34 31 Z" fill="#fef08a" opacity="0.65" />
        <path d="M10 43 L16 30 H32 L38 43 Z" fill="#f8fafc" stroke="#f5c542" strokeWidth="1.6" />
        <path d="M24 30 V43" stroke="#38bdf8" strokeWidth="2.4" />
        <path d="M17 20 C17 12 31 12 31 20 L29 29 C26 32 22 32 19 29 Z" fill="#e0f2fe" stroke="#f5c542" strokeWidth="1.4" />
        <path d="M19.5 21 H22.5 M25.5 21 H28.5" stroke="#0ea5e9" strokeWidth="2.2" strokeLinecap="round" />
      </>
    ),
    xcerzen: (
      <>
        <defs>
          <radialGradient id="icXce" cx="50%" cy="40%" r="68%">
            <stop offset="0%" stopColor="#7f1d1d" />
            <stop offset="65%" stopColor="#180812" />
            <stop offset="100%" stopColor="#050307" />
          </radialGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="10" fill="url(#icXce)" stroke="#ef4444" strokeWidth="2.2" />
        <path d="M7 41 L41 7 M41 41 L7 7" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" opacity="0.95" />
        <path d="M11 37 L37 11 M37 37 L11 11" stroke="#09090b" strokeWidth="1.2" />
        <path d="M9 44 L15 28 L24 11 L33 28 L39 44 Z" fill="#09090b" stroke="#991b1b" strokeWidth="1.6" />
        <path d="M16 25 C16 17 32 17 32 25 L29 33 H19 Z" fill="#18181b" />
        <path d="M18.5 24.5 L22.5 25.5 M29.5 24.5 L25.5 25.5" stroke="#ff3b3b" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="20.5" cy="25" r="1" fill="#fde047" />
        <circle cx="27.5" cy="25" r="1" fill="#fde047" />
      </>
    ),
    zaric: (
      <>
        <defs>
          <radialGradient id="icZar" cx="50%" cy="45%" r="68%">
            <stop offset="0%" stopColor="#27272a" />
            <stop offset="65%" stopColor="#09090b" />
            <stop offset="100%" stopColor="#000000" />
          </radialGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="10" fill="url(#icZar)" stroke="#e4e4e7" strokeWidth="2.2" />
        <path d="M6 14 H42 M6 36 H42" stroke="#a855f7" strokeWidth="1" opacity="0.5" strokeDasharray="5 3" />
        <path d="M10 44 C11 31 15 28 24 28 C33 28 37 31 38 44 Z" fill="#050507" stroke="#52525b" strokeWidth="1.5" />
        <ellipse cx="16.5" cy="21" rx="5.5" ry="3.5" fill="#ffffff" />
        <ellipse cx="31.5" cy="21" rx="5.5" ry="3.5" fill="#ffffff" />
        <circle cx="16.5" cy="21" r="1.4" fill="#000" />
        <circle cx="31.5" cy="21" r="1.4" fill="#000" />
        <path d="M13 31 Q24 39 35 31" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
        <path d="M18 33 V36 M24 34 V37 M30 33 V36" stroke="#ffffff" strokeWidth="1.4" />
      </>
    ),
    hence: (
      <>
        <defs>
          <radialGradient id="icHen" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="55%" stopColor="#0e7490" />
            <stop offset="100%" stopColor="#08121f" />
          </radialGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="10" fill="url(#icHen)" stroke="#22d3ee" strokeWidth="2.2" />
        <path d="M6 17 C16 8 32 8 42 17 M8 27 C17 20 31 20 40 27" fill="none" stroke="#67e8f9" strokeWidth="2" opacity="0.8" strokeLinecap="round" />
        <path d="M14 21 L18 11 L24 15 L30 9 L34 21 Z" fill="#fb923c" stroke="#fef08a" strokeWidth="1" />
        <path d="M10 44 L16 30 H32 L38 44 Z" fill="#1e293b" stroke="#fb923c" strokeWidth="1.6" />
        <circle cx="24" cy="23" r="6.5" fill="#fed7aa" stroke="#fb923c" strokeWidth="1.4" />
        <path d="M20 22 H22.5 M25.5 22 H28" stroke="#06b6d4" strokeWidth="2.2" strokeLinecap="round" />
      </>
    ),
    lenzo: (
      <>
        <defs>
          <linearGradient id="icLen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="50%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="10" fill="url(#icLen)" stroke="#60a5fa" strokeWidth="2.4" />
        <path d="M5 44 L8 25 L16 21 L32 21 L40 25 L43 44 Z" fill="#334155" stroke="#93c5fd" strokeWidth="1.8" />
        <path d="M24 29 L31 32 V38 C31 41 28 43 24 44 C20 43 17 41 17 38 V32 Z" fill="#1e293b" stroke="#f5c542" strokeWidth="1.6" />
        <path d="M15 24 L17 12 H31 L33 24 L29 29 H19 Z" fill="#475569" stroke="#e2e8f0" strokeWidth="1.5" />
        <rect x="18" y="18" width="12" height="3.5" rx="1.2" fill="#f59e0b" />
        <path d="M19 19.7 H29" stroke="#fef08a" strokeWidth="1.2" />
      </>
    ),
    zakon: (
      <>
        <defs>
          <radialGradient id="icZak" cx="50%" cy="35%" r="68%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="60%" stopColor="#14532d" />
            <stop offset="100%" stopColor="#05130b" />
          </radialGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="10" fill="url(#icZak)" stroke="#4ade80" strokeWidth="2.2" />
        <path d="M14 15 L18 7 L24 12 L30 7 L34 15 Z" fill="#f5c542" stroke="#fef08a" strokeWidth="1.2" />
        <path d="M10 44 L16 29 H32 L38 44 Z" fill="#0f291a" stroke="#f5c542" strokeWidth="1.6" />
        <path d="M24 29 L28 38 L24 42 L20 38 Z" fill="#4ade80" />
        <circle cx="24" cy="22" r="7" fill="#dcfce7" stroke="#f5c542" strokeWidth="1.5" />
        <circle cx="21.5" cy="22" r="1.7" fill="#16a34a" />
        <circle cx="26.5" cy="22" r="1.7" fill="#16a34a" />
      </>
    ),
    ken: (
      <>
        <defs>
          <radialGradient id="icKen" cx="50%" cy="40%" r="68%">
            <stop offset="0%" stopColor="#e879f9" />
            <stop offset="55%" stopColor="#581c87" />
            <stop offset="100%" stopColor="#0c0417" />
          </radialGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="10" fill="url(#icKen)" stroke="#c084fc" strokeWidth="2.2" />
        <circle cx="24" cy="24" r="17" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="5 3" />
        <path d="M10 44 L16 30 H32 L38 44 Z" fill="#1e1033" stroke="#22d3ee" strokeWidth="1.6" />
        <circle cx="24" cy="21" r="7.5" fill="#180c29" stroke="#e879f9" strokeWidth="1.6" />
        <ellipse cx="24" cy="21" rx="5.5" ry="3" fill="#22d3ee" />
        <circle cx="24" cy="21" r="1.6" fill="#ffffff" />
      </>
    ),
    heder: (
      <>
        <defs>
          <radialGradient id="icHed" cx="50%" cy="35%" r="68%">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="55%" stopColor="#0e7490" />
            <stop offset="100%" stopColor="#041521" />
          </radialGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="10" fill="url(#icHed)" stroke="#f5c542" strokeWidth="2.2" />
        <circle cx="24" cy="22" r="15" fill="none" stroke="#fde047" strokeWidth="2" strokeDasharray="4 3" />
        <path d="M24 9 V22 L33 27" fill="none" stroke="#fde047" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M9 44 L16 30 H32 L39 44 Z" fill="#0c2638" stroke="#f5c542" strokeWidth="1.6" />
        <circle cx="24" cy="22" r="7" fill="#ecfeff" stroke="#f5c542" strokeWidth="1.6" />
        <path d="M20 21.5 H22.5 M25.5 21.5 H28" stroke="#0891b2" strokeWidth="2.2" strokeLinecap="round" />
      </>
    ),
    sceon: (
      <>
        <defs>
          <radialGradient id="icSce" cx="50%" cy="40%" r="68%">
            <stop offset="0%" stopColor="#a5b4fc" />
            <stop offset="55%" stopColor="#312e81" />
            <stop offset="100%" stopColor="#09081c" />
          </radialGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="10" fill="url(#icSce)" stroke="#818cf8" strokeWidth="2.2" />
        <ellipse cx="9.5" cy="24" rx="4.5" ry="11" fill="#09081c" stroke="#2dd4bf" strokeWidth="2" />
        <ellipse cx="38.5" cy="24" rx="4.5" ry="11" fill="#09081c" stroke="#c084fc" strokeWidth="2" />
        <path d="M12 44 L17 29 L24 12 L31 29 L36 44 Z" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.6" />
        <circle cx="24" cy="23" r="5.5" fill="#0f0e26" />
        <circle cx="21.5" cy="23" r="1.8" fill="#2dd4bf" />
        <circle cx="26.5" cy="23" r="1.8" fill="#c084fc" />
      </>
    ),
    outpersoned: (
      <>
        <defs>
          <linearGradient id="icOut" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2dd4bf" />
            <stop offset="50%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="10" fill="url(#icOut)" stroke="#2dd4bf" strokeWidth="2.2" />
        <path d="M11 16 C17 7 31 7 37 16 V28 C37 36 30 41 24 44 C18 41 11 36 11 28 Z" fill="#0f172a" stroke="#f8fafc" strokeWidth="1.6" />
        <path d="M24 9 V43" stroke="#f8fafc" strokeWidth="1.2" opacity="0.7" />
        <path d="M11 28 V16 C15 10 20 8 24 9 V43 C17 40 11 35 11 28 Z" fill="#14b8a6" opacity="0.35" />
        <path d="M37 28 V16 C33 10 28 8 24 9 V43 C31 40 37 35 37 28 Z" fill="#ec4899" opacity="0.35" />
        <ellipse cx="18" cy="22" rx="2.8" ry="2" fill="#2dd4bf" />
        <ellipse cx="30" cy="22" rx="2.8" ry="2" fill="#ec4899" />
        <path d="M17 31 Q24 36 31 31" fill="none" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />
        <circle cx="8" cy="11" r="2" fill="#2dd4bf" />
        <circle cx="40" cy="36" r="2" fill="#ec4899" />
      </>
    )
  };
  return (
    <svg viewBox="0 0 48 48" width="44" height="44" className={className} style={style}>
      {portraits[id] || <circle cx="24" cy="24" r="14" fill={primary} />}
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
  className = '',
  style
}) {
  const fillBody = isHurt ? '#ffffff' : id === 'zaric' ? '#09090b' : id === 'lenzo' ? '#1e293b' : '#1b1730';
  const strokeMain = isHurt ? '#ef4444' : primary;
  return (
    <svg
      viewBox="0 0 120 150"
      width="110"
      height="138"
      className={`${className} fighter-bob`}
      style={{
        opacity: isDodging ? 0.45 : 1,
        transform: mirrored ? 'scaleX(-1)' : undefined,
        ...style
      }}
    >
      <ellipse cx="60" cy="140" rx="38" ry="8" fill="rgba(0,0,0,0.6)" />
      {id === 'xciendan' && (
        <>
          <ellipse cx="60" cy="18" rx="18" ry="5" fill="none" stroke="#fde047" strokeWidth="3" />
          <path d="M60 64 L10 38 L22 86 Z M60 64 L110 38 L98 86 Z" fill="#f5c542" opacity="0.28" stroke="#fde047" strokeWidth="1.5" />
        </>
      )}
      {id === 'xcerzen' && (
        <>
          <path d="M18 112 L102 28 M102 112 L18 28" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" opacity="0.9" />
          <path d="M36 52 L16 118 L60 108 L104 118 L84 52 Z" fill="#09090b" opacity="0.65" />
        </>
      )}
      {id === 'hence' && (
        <path d="M16 90 Q60 116 104 90 M22 72 Q60 92 98 72" fill="none" stroke="#22d3ee" strokeWidth="3" opacity="0.7" strokeLinecap="round" />
      )}
      {id === 'lenzo' && (
        <path d="M26 52 L94 52 L102 120 L60 132 L18 120 Z" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="2.8" opacity="0.65" />
      )}
      {id === 'zakon' && <path d="M60 12 L72 30 L48 30 Z" fill="#f5c542" opacity="0.9" />}
      {id === 'ken' && <circle cx="60" cy="68" r="46" fill="none" stroke="#a855f7" strokeWidth="2.5" strokeDasharray="8 6" opacity="0.65" />}
      {id === 'heder' && (
        <>
          <circle cx="60" cy="66" r="46" fill="none" stroke="#f5c542" strokeWidth="2.5" strokeDasharray="6 5" opacity="0.75" />
          <path d="M60 22 V66 L86 78" fill="none" stroke="#22d3ee" strokeWidth="2.5" opacity="0.65" />
        </>
      )}
      {id === 'sceon' && <ellipse cx="60" cy="72" rx="46" ry="26" fill="none" stroke="#818cf8" strokeWidth="3" opacity="0.7" />}
      {id === 'outpersoned' && <path d="M30 56 L18 120 L60 108 L102 120 L90 56 Z" fill="#134e4a" stroke="#2dd4bf" strokeWidth="2" opacity="0.55" />}

      <rect x="40" y="96" width="14" height="40" rx="5" fill="#110e1f" stroke={strokeMain} strokeWidth="2.2" />
      <rect x="66" y="96" width="14" height="40" rx="5" fill="#110e1f" stroke={strokeMain} strokeWidth="2.2" />
      <rect x="20" y="56" width="14" height="38" rx="6" fill={fillBody} stroke={strokeMain} strokeWidth="2.2" transform="rotate(10 27 56)" />
      <rect x="86" y="56" width="14" height="38" rx="6" fill={fillBody} stroke={strokeMain} strokeWidth="2.2" transform="rotate(-12 93 56)" />
      <circle cx="33" cy="56" r="9" fill={fillBody} stroke={strokeMain} strokeWidth="2" />
      <circle cx="87" cy="56" r="9" fill={fillBody} stroke={strokeMain} strokeWidth="2" />
      <path d="M36 52 H84 L80 100 H40 Z" fill={fillBody} stroke={strokeMain} strokeWidth="2.8" />
      <circle cx="60" cy="73" r="10" fill={secondary || '#0f172a'} stroke={strokeMain} strokeWidth="2.4" />
      <circle cx="60" cy="73" r="4.5" fill={strokeMain} />
      <circle cx="60" cy="34" r="18" fill={fillBody} stroke={strokeMain} strokeWidth="2.8" />
      <ellipse cx="53" cy="33" rx="3.4" ry="2.2" fill={id === 'zaric' ? '#fff' : id === 'xcerzen' ? '#ff3b3b' : strokeMain} />
      <ellipse cx="67" cy="33" rx="3.4" ry="2.2" fill={id === 'zaric' ? '#fff' : id === 'xcerzen' ? '#ff3b3b' : strokeMain} />
      {isGuarding && <circle cx="60" cy="72" r="54" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="8 5" />}
    </svg>
  );
}
