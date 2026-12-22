export const TAGS = {
  UNTAGGED: 'UNTAGGED',
  TRAIT: 'Trait',
  SIGNATURE: 'Signature',
  HIGH_TRAIT: 'High Trait',
  HIGH_SIGNATURE: 'High Signature',
  WEAPON: 'Weapon'
};

export const CHAMPIONS = [
  {
    id: 'xciendan',
    name: 'Xciendan',
    nickname: 'A Servant of Heaven',
    cls: 'Brawler / Tank',
    tier: 'Base',
    primary: '#f5c542',
    secondary: '#ffffff',
    maxHp: 1120,
    atk: 118,
    tgh: 42,
    voiceline: 'Stand proud. You are strong.',
    passive: { name: 'Heavenly Humanity', tag: TAGS.UNTAGGED, desc: 'Calm precision: heals +20 HP and raises ATK +6% every turn.' },
    skills: [
      { name: 'Master Martial Strike', tag: TAGS.SIGNATURE, cost: 0, gain: 24, pwr: 1.0, sfx: 'punch', desc: 'Clean bare-handed strike. +24 EN.' },
      { name: 'Pulsar Dodge Guard', tag: TAGS.TRAIT, cost: 15, gain: 15, type: 'guard', block: 0.6, counter: 0.45, sfx: 'buff', desc: 'Blocks 60% dmg & counters next hit.' },
      { name: 'Space-Time Punch', tag: TAGS.HIGH_SIGNATURE, cost: 30, gain: 0, pwr: 1.55, pierce: 0.25, sfx: 'heavy', desc: 'Tears space-time, ignoring 25% TGH.' },
      { name: 'Way-Beyond Ascension', tag: TAGS.UNTAGGED, cost: 100, ult: true, pwr: 2.8, ignoreShield: true, sfx: 'beam', desc: 'ULT: Divine combo ignoring shields.' }
    ]
  },
  {
    id: 'zakon',
    name: 'Zakon Veres',
    nickname: 'The Discontinued God',
    cls: 'Brawler / Tank',
    tier: 'Base (Semi-god)',
    primary: '#4ade80',
    secondary: '#f5c542',
    maxHp: 1100,
    atk: 120,
    tgh: 44,
    voiceline: 'Godhood belongs to the powerful.',
    passive: { name: 'Adaptive Immortality', tag: TAGS.UNTAGGED, desc: 'Revives once at 20% HP with +15% TGH.' },
    skills: [
      { name: 'Telepathic Strike', tag: TAGS.SIGNATURE, cost: 0, gain: 24, pwr: 1.0, sfx: 'punch', desc: 'Direct telekinetic blow. +24 EN.' },
      { name: 'Master Strategist', tag: TAGS.TRAIT, cost: 18, gain: 18, type: 'buff', tghBuff: 0.25, critBoost: true, sfx: 'buff', desc: 'Raises TGH +25% & next hit crits.' },
      { name: 'Greed', tag: TAGS.HIGH_TRAIT, cost: 28, gain: 15, pwr: 1.1, stealEn: 22, sfx: 'gun', desc: 'Steals 22 EN & deals solid DMG.' },
      { name: 'Made in Heaven Slash', tag: TAGS.WEAPON, cost: 100, ult: true, pwr: 2.85, sfx: 'slash', desc: 'ULT: Spiritual katana annihilation.' }
    ]
  },
  {
    id: 'xcerzen',
    name: 'Xcerzen',
    nickname: "Dark Dimension's Assassin",
    cls: 'Hybrid',
    tier: 'Base',
    primary: '#ef4444',
    secondary: '#18181b',
    maxHp: 1000,
    atk: 120,
    tgh: 28,
    voiceline: 'The shadow never dies.',
    passive: { name: "Assassin's Shadows: Dark Lethality", tag: TAGS.UNTAGGED, desc: 'Repeats offensive attacks 2 more times (3x total staggered hits).' },
    skills: [
      { name: 'Dual Dark Katanas', tag: TAGS.WEAPON, cost: 0, gain: 22, pwr: 0.96, sfx: 'slash', desc: 'Twin-blade slash. 3x via passive.' },
      { name: 'Overwhelming Darkness', tag: TAGS.SIGNATURE, cost: 22, gain: 10, pwr: 0.66, sfx: 'horror', blind: 2, desc: 'Blinds foe (2t) + 3x shadow hits.' },
      { name: 'Black Plasma Ray Gun', tag: TAGS.WEAPON, cost: 34, gain: 0, pwr: 1.26, sfx: 'gun', dot: 3, desc: 'Anti-matter shot + Maggots (3t).' },
      { name: "Assassin's Shadows", tag: TAGS.HIGH_SIGNATURE, cost: 100, ult: true, pwr: 2.55, sfx: 'slash', desc: 'ULT: 2 full clones surge (3x total hits).' }
    ]
  },
  {
    id: 'ken',
    name: 'Ken Bonx',
    nickname: 'The Unstable',
    cls: 'Hybrid',
    tier: 'Base',
    primary: '#a855f7',
    secondary: '#22d3ee',
    maxHp: 1080,
    atk: 126,
    tgh: 32,
    voiceline: 'My head hurts too much...',
    passive: { name: 'Unstable DNA', tag: TAGS.UNTAGGED, desc: 'Randomly surges +0% to +25% DMG each attack.' },
    skills: [
      { name: 'Erratic Strike', tag: TAGS.TRAIT, cost: 0, gain: 24, pwr: 1.02, sfx: 'punch', desc: 'Wild Dark-Matter strike. +24 EN.' },
      { name: 'I Am Atomic', tag: TAGS.HIGH_SIGNATURE, cost: 34, gain: 0, pwr: 1.55, pierce: 0.4, sfx: 'heavy', desc: 'DNA blast piercing 40% TGH.' },
      { name: 'Dark Matter Surge', tag: TAGS.HIGH_TRAIT, cost: 10, gain: 32, type: 'surge', selfDmgPct: 0.08, sfx: 'horror', desc: '-8% HP for +30% ATK & +32 EN.' },
      { name: 'The Energy Dimension', tag: TAGS.SIGNATURE, cost: 100, ult: true, pwr: 3.0, sfx: 'beam', desc: 'ULT: Massive dimensional beam.' }
    ]
  },
  {
    id: 'nexz',
    name: 'Nexz Ladev',
    nickname: 'Vicious Thief',
    cls: 'Hybrid',
    tier: 'Base',
    primary: '#eab308',
    secondary: '#312e81',
    maxHp: 980,
    atk: 112,
    tgh: 26,
    voiceline: "Nice move, I'll be taking it from you now.",
    passive: { name: 'Vicious Thief', tag: TAGS.TRAIT, desc: 'Double battle IQ; steals EN and disrupts tagged skills.' },
    skills: [
      { name: 'Pillage: Moves', tag: TAGS.SIGNATURE, cost: 0, gain: 24, pwr: 1.0, stealEn: 12, sfx: 'slash', desc: 'Swipes 12 EN & strikes. +24 EN.' },
      { name: 'Pillage: Trait', tag: TAGS.TRAIT, cost: 20, gain: 12, pwr: 0.9, sfx: 'buff', desc: 'Suppresses foe guard/buff momentum.' },
      { name: 'Pillage: Materials', tag: TAGS.WEAPON, cost: 28, gain: 10, pwr: 1.35, pierce: 0.3, sfx: 'gun', desc: 'Weaponized steal piercing 30% TGH.' },
      { name: 'Destructive Steal', tag: TAGS.HIGH_TRAIT, cost: 100, ult: true, pwr: 2.85, ignoreShield: true, sfx: 'heavy', desc: 'ULT: Heavy stat-pillage finisher.' }
    ]
  },
  {
    id: 'kylan',
    name: 'Kylan Bush',
    nickname: 'The Copycat',
    cls: 'Hybrid',
    tier: 'Base',
    primary: '#facc15',
    secondary: '#2563eb',
    maxHp: 1040,
    atk: 119,
    tgh: 35,
    voiceline: "Don't be so sure... You're fighting against yourself.",
    passive: { name: 'True Versatility', tag: TAGS.UNTAGGED, desc: '25% chance to double effectiveness of your move.' },
    skills: [
      { name: 'Copy Eyes Strike', tag: TAGS.SIGNATURE, cost: 0, gain: 24, pwr: 1.02, sfx: 'punch', desc: 'Reads stance & strikes. +24 EN.' },
      { name: 'True Copy Feint', tag: TAGS.TRAIT, cost: 20, gain: 14, type: 'dodge', sfx: 'buff', desc: 'Mirror illusion: 55% dodge this turn.' },
      { name: "A Copycat's Zone", tag: TAGS.HIGH_TRAIT, cost: 26, gain: 20, type: 'buff', atkBuff: 0.25, critBoost: true, sfx: 'buff', desc: '+25% ATK, +20 EN, guaranteed crit.' },
      { name: 'Perfect Copy Barrage', tag: TAGS.HIGH_SIGNATURE, cost: 100, ult: true, pwr: 2.9, ignoreShield: true, sfx: 'beam', desc: 'ULT: Full-arsenal mirrored finisher.' }
    ]
  },
  {
    id: 'lenzo',
    name: 'Lenzo Tungsten',
    nickname: 'The Heavy Tank',
    cls: 'Brawler / Tank',
    tier: 'Base',
    primary: '#60a5fa',
    secondary: '#ef4444',
    maxHp: 2000,
    atk: 112,
    tgh: 56,
    voiceline: 'Come on! Attack harder!',
    passive: { name: 'Adaptive Tank', tag: TAGS.UNTAGGED, desc: 'Every hit taken grants +3% ATK, +1% Dodge, and +5 EN.' },
    skills: [
      { name: 'Heavy Counter Jab', tag: TAGS.SIGNATURE, cost: 0, gain: 24, pwr: 1.0, sfx: 'punch', desc: 'Scales with Adaptive Tank.' },
      { name: 'Concussion Blows', tag: TAGS.HIGH_SIGNATURE, cost: 28, gain: 8, pwr: 1.15, stunChance: 0.65, sfx: 'heavy', desc: '65% chance to STUN target 1 turn.' },
      { name: 'Brutal Guard', tag: TAGS.TRAIT, cost: 16, gain: 16, type: 'guard', block: 0.65, counter: 0.55, sfx: 'buff', desc: '65% block + counter.' },
      { name: 'Death Rush', tag: TAGS.UNTAGGED, cost: 100, ult: true, pwr: 2.85, hits: 5, sfx: 'heavy', desc: 'ULT: 5-hit phantom punch barrage.' }
    ]
  },
  {
    id: 'outpersoned',
    name: 'OutPersoned w/ Gemmi',
    nickname: 'Ghost of Loki',
    cls: 'Hybrid',
    tier: 'Base',
    primary: '#2dd4bf',
    secondary: '#ec4899',
    maxHp: 1020,
    atk: 118,
    tgh: 38,
    voiceline: 'I am who I make myself.',
    passive: { name: 'Eye of The Analyst', tag: TAGS.UNTAGGED, desc: 'Unlocks 5th skill Perfect Mimicry (0 EN • 5T CD).' },
    skills: [
      { name: 'Illusionist Strike', tag: TAGS.SIGNATURE, cost: 0, gain: 24, pwr: 1.0, sfx: 'slash', desc: 'Feint strike. +24 EN.' },
      { name: 'Master Illusionist', tag: TAGS.TRAIT, cost: 22, gain: 12, type: 'dodge', sfx: 'buff', desc: 'Reverses perception: 55% dodge.' },
      { name: 'Gemmi Overclock', tag: TAGS.HIGH_TRAIT, cost: 15, gain: 25, type: 'buff', atkBuff: 0.25, sfx: 'buff', desc: '+25% ATK & +25 EN.' },
      { name: 'Perfect Mimicry (ULT)', tag: TAGS.HIGH_SIGNATURE, cost: 100, ult: true, pwr: 3.0, copyUlt: true, ignoreShield: true, sfx: 'beam', desc: "ULT: Copies foe's ULT." },
      { name: 'Perfect Mimicry', tag: TAGS.UNTAGGED, cost: 0, type: 'mimic', sfx: 'buff', desc: '5TH: Become any champion (0 EN • 5T CD).' }
    ]
  },
  {
    id: 'eobard',
    name: 'Eobard Deathscream',
    nickname: 'Executioner of Uprisers',
    cls: 'Brawler / Marksman',
    tier: 'Base',
    primary: '#f43f5e',
    secondary: '#1e1b4b',
    maxHp: 1050,
    atk: 121,
    tgh: 36,
    voiceline: 'Everyone has one life. Don\'t make me take yours.',
    passive: { name: "Death's Intent", tag: TAGS.HIGH_SIGNATURE, desc: 'Ignores stun/immobilize effects trying to stop his advance.' },
    skills: [
      { name: 'Master Executioner', tag: TAGS.SIGNATURE, cost: 0, gain: 24, pwr: 1.02, sfx: 'slash', desc: 'One-handed cleave + punch. +24 EN.' },
      { name: "Death's Throw", tag: TAGS.TRAIT, cost: 24, gain: 12, pwr: 1.2, drainEn: 18, sfx: 'gun', desc: 'Homing harpoon/trident; drains 18 EN.' },
      { name: 'Deadly Stun', tag: TAGS.HIGH_TRAIT, cost: 30, gain: 8, pwr: 1.25, stunChance: 0.6, sfx: 'heavy', desc: 'Soul headbutt; 60% STUN chance.' },
      { name: "Executioner's Sword", tag: TAGS.WEAPON, cost: 100, ult: true, pwr: 2.9, ignoreShield: true, sfx: 'slash', desc: 'ULT: Soul-severing execution strike.' }
    ]
  },
  {
    id: 'raqo',
    name: 'Raqo Nedr',
    nickname: 'The Asura',
    cls: 'Hybrid',
    tier: 'Base',
    primary: '#f97316',
    secondary: '#7c2d12',
    maxHp: 1090,
    atk: 123,
    tgh: 40,
    voiceline: "Running won't save you.",
    passive: { name: 'ASURA', tag: TAGS.UNTAGGED, desc: '3 heads & 4 arms; resists counter-stagger and pressure.' },
    skills: [
      { name: 'Four-Arm Barrage', tag: TAGS.SIGNATURE, cost: 0, gain: 24, hits: 2, pwr: 1.02, sfx: 'punch', desc: 'Twin-limb rush. +24 EN.' },
      { name: "A Coward's Karma", tag: TAGS.TRAIT, cost: 20, gain: 14, type: 'buff', atkBuff: 0.2, critBoost: true, sfx: 'buff', desc: 'Locks onto foe: +20% ATK & crit.' },
      { name: 'Anti-God Intent', tag: TAGS.HIGH_TRAIT, cost: 32, gain: 8, pwr: 1.48, pierce: 0.35, sfx: 'heavy', desc: 'Spirit-piercing blow ignoring 35% TGH.' },
      { name: 'Asura Wrath', tag: TAGS.UNTAGGED, cost: 100, ult: true, pwr: 2.9, hits: 4, sfx: 'beam', desc: 'ULT: 4-angle multi-limb onslaught.' }
    ]
  }
];
