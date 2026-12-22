import { TAGS } from '../data/champions.js';

export function getTghMitigation(tgh, pierce = 0) {
  const safeTgh = Math.max(0, Number(tgh) || 0);
  const effectiveTgh = safeTgh * (1 - Math.min(0.85, Math.max(0, pierce)));
  return 100 / (100 + effectiveTgh);
}

export function getInitiativeOrder(champA, champB) {
  const tghA = Number(champA?.tgh ?? 50);
  const tghB = Number(champB?.tgh ?? 50);
  if (tghA !== tghB) return tghA < tghB ? [0, 1] : [1, 0];
  return [0, 1];
}

export function createFighter(champ, side) {
  return {
    ...champ,
    side,
    hp: champ.maxHp,
    en: 30,
    maxEn: 100,
    tghMult: 1,
    atkMult: 1,
    stun: 0,
    blind: 0,
    dot: 0,
    guard: null,
    dodgeTurn: false,
    critNext: false,
    fearStacks: 0,
    revived: false,
    dodgeChance: 0,
    mimicCd: 0,
    mimicForm: null,
    sealedTags: []
  };
}

export function isSkillSealed(fighter, skill) {
  if (!fighter?.sealedTags?.length || !skill?.tag) return false;
  return fighter.sealedTags.includes(skill.tag);
}

export function calculateDamage(attacker, defender, skill, opts = {}) {
  const { isTournament = false, crit = false, echoMult = 1 } = opts;
  const effId = attacker?.mimicForm ? attacker.mimicForm.id : attacker?.id;

  let atk = (attacker?.atk || 100) * (attacker?.atkMult || 1);
  if (effId === 'zaric' && (defender?.fearStacks || 0) > 0) {
    atk *= 1 + defender.fearStacks * 0.2;
  }
  if (attacker?.blind > 0) {
    atk *= 0.82;
  }

  let power = skill?.pwr || 1.0;
  if (skill?.copyUlt) power = 2.95;

  const cap = isTournament ? 0.45 : 0.65;
  const pierce = Math.min(cap, skill?.pierce || 0);
  const tgh = (defender?.tgh || 35) * (defender?.tghMult || 1);
  const mitigation = getTghMitigation(tgh, pierce);

  let raw = atk * power * mitigation * echoMult;
  if (crit) raw *= 1.45;
  if (defender?.guard && !skill?.ignoreShield) {
    raw *= 1 - (defender.guard.block || 0.5);
  }

  return {
    damage: Math.max(12, Math.round(raw)),
    mitigation,
    tag: skill?.tag || TAGS.UNTAGGED
  };
}
