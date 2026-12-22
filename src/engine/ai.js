export function chooseCpuSkillIndex(cpu, champions) {
  if (!cpu || !Array.isArray(cpu.skills) || cpu.skills.length === 0) return 0;

  if (cpu.id === 'outpersoned' && (cpu.mimicCd || 0) === 0 && !cpu.mimicForm && cpu.hp < cpu.maxHp * 0.7) {
    const mimicIdx = cpu.skills.findIndex((s) => s.type === 'mimic');
    if (mimicIdx !== -1) return mimicIdx;
  }

  if (cpu.en >= 100) {
    const ultIdx = cpu.skills.findIndex((s) => s.ult);
    if (ultIdx !== -1) return ultIdx;
  }

  const guardIdx = cpu.skills.findIndex((s) => s.type === 'guard');
  if (guardIdx !== -1 && cpu.hp < cpu.maxHp * 0.45 && cpu.en >= (cpu.skills[guardIdx].cost || 0) && Math.random() < 0.55) {
    return guardIdx;
  }

  const affordable = cpu.skills
    .map((s, i) => ({ s, i }))
    .filter(({ s }) => !s.ult && s.type !== 'mimic' && cpu.en >= (s.cost || 0));

  if (!affordable.length) return 0;
  return affordable[Math.floor(Math.random() * affordable.length)].i;
}

export function pickMimicChampion(champions) {
  const pool = (champions || []).filter((c) => c.id !== 'outpersoned');
  if (!pool.length) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}
