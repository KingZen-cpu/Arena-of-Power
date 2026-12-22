import { TAG_RULES } from '../data/champions.js';

export function createFighter(champ, side) {
  return {
    side,
    id: champ.id,
    name: champ.name,
    title: champ.title,
    universe: champ.universe,
    cls: champ.cls,
    form: champ.form || 'base',
    maxHp: champ.hp,
    hp: champ.hp,
    atk: champ.atk,
    spd: champ.spd,
    tgh: champ.tgh,
    atkMult: 1,
    spdMult: 1,
    tghMult: 1,
    limits: champ.limits || [],
    lore: champ.lore || '',
    moves: champ.moves.map((m) => ({ ...m, currentCd: 0 })),
  };
}

export function calcMitigation(effectiveTgh) {
  return 100 / (100 + Math.max(0, effectiveTgh));
}

export function getTurnOrder(a, b) {
  const spdA = a.spd * a.spdMult + a.tgh * 0.15;
  const spdB = b.spd * b.spdMult + b.tgh * 0.15;
  if (spdA >= spdB) return [a, b];
  return [b, a];
}

export function tickCooldowns(fighter) {
  fighter.moves.forEach((m) => {
    if (m.currentCd > 0) m.currentCd -= 1;
  });
}

export function executeMove(attacker, defender, move) {
  const logs = [];
  if (move.cd > 0) move.currentCd = move.cd + 1;

  // Apply self buffs / heals
  if (move.buff) {
    if (move.buff.atk) attacker.atkMult = Math.min(2.2, +(attacker.atkMult * move.buff.atk).toFixed(2));
    if (move.buff.spd) attacker.spdMult = Math.min(2.2, +(attacker.spdMult * move.buff.spd).toFixed(2));
    if (move.buff.tgh) attacker.tghMult = Math.min(2.2, +(attacker.tghMult * move.buff.tgh).toFixed(2));
    logs.push(`${attacker.name} powers up with ${move.name}!`);
  }
  if (move.heal) {
    const healed = Math.min(attacker.maxHp - attacker.hp, move.heal);
    attacker.hp += healed;
    logs.push(`${attacker.name} recovers ${healed} HP via ${move.name}.`);
  }

  // Apply debuffs
  if (move.debuff) {
    if (move.debuff.atk) defender.atkMult = Math.max(0.5, +(defender.atkMult * move.debuff.atk).toFixed(2));
    if (move.debuff.spd) defender.spdMult = Math.max(0.5, +(defender.spdMult * move.debuff.spd).toFixed(2));
    logs.push(`${defender.name}'s stats are suppressed by ${move.name}!`);
  }

  // Copy / Steal Tag Enforcement
  if (move.copyTag || move.stealTag) {
    const targetPool = defender.moves.filter((m) => {
      const rule = TAG_RULES[m.tag] || TAG_RULES.untagged;
      if (move.stealTag) return rule.stealable || attacker.form === 'ascended';
      return rule.copyable || (attacker.id === 'kylan' && attacker.atkMult >= 1.25);
    });
    if (targetPool.length > 0) {
      const picked = targetPool[Math.floor(Math.random() * targetPool.length)];
      const tagLabel = (TAG_RULES[picked.tag] || TAG_RULES.untagged).label;
      logs.push(`${attacker.name} ${move.stealTag ? 'steals' : 'copies'} ${picked.name} ${tagLabel}!`);
    } else {
      logs.push(`${move.name} blocked — target's remaining skills are UNTAGGED!`);
    }
  }

  // Damage
  if (move.power > 0) {
    const effectiveAtk = attacker.atk * attacker.atkMult;
    const effectiveTgh = move.ignoreGuard ? defender.tgh * 0.35 : defender.tgh * defender.tghMult;
    const mit = calcMitigation(effectiveTgh);
    const hits = move.hits || 1;
    let total = 0;
    for (let i = 0; i < hits; i += 1) {
      const variance = 0.92 + Math.random() * 0.16;
      const dmg = Math.max(12, Math.round(effectiveAtk * move.power * mit * variance));
      total += dmg;
    }
    defender.hp = Math.max(0, defender.hp - total);
    logs.push(
      `${attacker.name} uses ${move.name}${hits > 1 ? ` (${hits} hits)` : ''} → ${total} DMG${move.ignoreGuard ? ' [PIERCE]' : ''}!`
    );
  }

  return logs;
}
