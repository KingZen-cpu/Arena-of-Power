export function pickAiMove(fighter, opponent) {
  const ready = fighter.moves.filter((m) => m.currentCd === 0);
  if (ready.length === 0) return fighter.moves[0];

  const hpPct = fighter.hp / fighter.maxHp;
  if (hpPct < 0.45) {
    const healMove = ready.find((m) => m.heal);
    if (healMove) return healMove;
  }

  const finisher = ready.find((m) => m.power >= 1.6 && opponent.hp <= fighter.atk * fighter.atkMult * m.power);
  if (finisher) return finisher;

  const weighted = ready.map((m) => {
    let score = (m.power || 0.7) * 10;
    if (m.buff && fighter.atkMult < 1.2) score += 9;
    if (m.ignoreGuard) score += 4;
    if (m.copyTag || m.stealTag) score += 5;
    return { m, score: score + Math.random() * 4 };
  });
  weighted.sort((a, b) => b.score - a.score);
  return weighted[0].m;
}
