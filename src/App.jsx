import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CHAMPIONS } from './data/champions.js';
import { calculateDamage, createFighter, getInitiativeOrder, getTghMitigation, isSkillSealed } from './engine/combat.js';
import { AudioEngine, MusicEngine } from './engine/audio.js';
import { chooseCpuSkillIndex, pickMimicChampion } from './engine/ai.js';
import { ChampionBody, ChampionIcon } from './components/ChampionIcon.jsx';
import CanonArenaBackground from './components/CanonArenaBackground.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';

export default function App() {
  const [screen, setScreen] = useState('home'); // 'home' | 'select' | 'battle'
  const [mode, setMode] = useState('cpu'); // 'cpu' | '2p'
  const [picks, setPicks] = useState([0, 6]);
  const [inspectIdx, setInspectIdx] = useState(null);
  const [muted, setMuted] = useState(false);
  const [musicMuted, setMusicMuted] = useState(false);
  const [fighters, setFighters] = useState([null, null]);
  const [turnIndex, setTurnIndex] = useState(0);
  const [turnCount, setTurnCount] = useState(1);
  const [busy, setBusy] = useState(false);
  const [winner, setWinner] = useState(null);
  const [mimicOpen, setMimicOpen] = useState(false);
  const [logText, setLogText] = useState('Ready for broadcast.');

  const fightersRef = useRef([null, null]);
  const turnIdxRef = useRef(0);
  const turnCountRef = useRef(1);
  const overRef = useRef(false);
  const runSkillRef = useRef(null);

  const activeTrack = winner ? 'victory' : screen;

  useEffect(() => {
    AudioEngine.muted = muted;
  }, [muted]);

  useEffect(() => {
    MusicEngine.setMuted(musicMuted);
  }, [musicMuted]);

  useEffect(() => {
    const unlock = () => {
      MusicEngine.ensure();
      MusicEngine.playTrack(activeTrack);
    };
    if (MusicEngine.unlocked) MusicEngine.playTrack(activeTrack);
    window.addEventListener('pointerdown', unlock, { once: true });
    return () => window.removeEventListener('pointerdown', unlock);
  }, [activeTrack]);

  useEffect(() => () => MusicEngine.stop(), []);

  const syncFighters = useCallback((next) => {
    fightersRef.current = next.map((f) => (f ? { ...f } : null));
    setFighters(fightersRef.current);
  }, []);

  const endTurn = useCallback(() => {
    if (overRef.current) return;
    const arr = fightersRef.current;
    const prevIdx = turnIdxRef.current;
    const nextIdx = 1 - prevIdx;
    const prev = arr[prevIdx];
    const next = arr[nextIdx];

    if (next.dot > 0 && next.hp > 0) {
      next.dot -= 1;
      next.hp = Math.max(0, next.hp - 40);
    }
    if ((next.mimicCd || 0) > 0) next.mimicCd -= 1;
    next.dodgeTurn = false;

    syncFighters(arr);
    if (next.hp <= 0) {
      overRef.current = true;
      AudioEngine.play('victory');
      setWinner({ ...prev });
      setLogText(`K.O.! ${prev.name} wins!`);
      return;
    }

    turnIdxRef.current = nextIdx;
    setTurnIndex(nextIdx);
    if (nextIdx === 0) {
      turnCountRef.current += 1;
      setTurnCount(turnCountRef.current);
    }

    if (next.stun > 0) {
      next.stun -= 1;
      syncFighters(arr);
      setLogText(`${next.name} is stunned and skips the turn.`);
      setTimeout(() => endTurn(), 550);
      return;
    }

    setBusy(false);
    setMimicOpen(false);

    if (mode === 'cpu' && nextIdx === 1) {
      setBusy(true);
      setTimeout(() => {
        if (overRef.current) return;
        const cpuIdx = chooseCpuSkillIndex(fightersRef.current[1], CHAMPIONS);
        runSkillRef.current?.(cpuIdx, true);
      }, 650);
    }
  }, [mode, syncFighters]);

  const executeSkill = useCallback((skillIdx, fromCpu = false) => {
    if ((busy && !fromCpu) || overRef.current) return;
    const arr = fightersRef.current;
    const attacker = arr[turnIdxRef.current];
    const defender = arr[1 - turnIdxRef.current];
    if (!attacker || !defender) return;

    const list = attacker.mimicForm ? attacker.mimicForm.skills : attacker.skills;
    const skill = list[skillIdx];
    if (!skill || isSkillSealed(attacker, skill)) return;

    const cost = attacker.mimicForm ? 0 : (skill.cost || 0);
    if (attacker.en < cost) return;

    if (skill.type === 'mimic') {
      if ((attacker.mimicCd || 0) > 0) return;
      if (mode === 'cpu' && attacker.side === 1) {
        const chosen = pickMimicChampion(CHAMPIONS);
        if (chosen) {
          attacker.mimicForm = chosen;
          attacker.mimicCd = 5;
          syncFighters(arr);
          setLogText(`${attacker.name} mimicked ${chosen.name} (0 EN • 5T CD)!`);
        }
        return;
      }
      AudioEngine.play('click');
      setMimicOpen(true);
      return;
    }

    setBusy(true);
    setMimicOpen(false);
    attacker.en = Math.min(100, Math.max(0, attacker.en - cost + (skill.gain || 0)));
    AudioEngine.play(skill.sfx || 'hit');

    const finish = () => {
      if (attacker.mimicForm) attacker.mimicForm = null;
      syncFighters(arr);
      endTurn();
    };

    if (skill.type === 'guard') {
      attacker.guard = { block: skill.block || 0.5, counter: skill.counter || 0.35 };
      setLogText(`${attacker.name} raised ${skill.name}.`);
      syncFighters(arr);
      setTimeout(finish, 450);
      return;
    }

    if (skill.type === 'dodge') {
      attacker.dodgeTurn = true;
      setLogText(`${attacker.name} activated ${skill.name}.`);
      syncFighters(arr);
      setTimeout(finish, 450);
      return;
    }

    if (skill.type === 'buff') {
      if (skill.atkBuff) attacker.atkMult += skill.atkBuff;
      if (skill.tghBuff) attacker.tghMult += skill.tghBuff;
      if (skill.critBoost) attacker.critNext = true;
      setLogText(`${attacker.name} used ${skill.name}.`);
      syncFighters(arr);
      setTimeout(finish, 450);
      return;
    }

    if (skill.type === 'surge') {
      attacker.hp = Math.max(1, attacker.hp - Math.round(attacker.maxHp * (skill.selfDmgPct || 0.08)));
      attacker.atkMult += 0.3;
      setLogText(`${attacker.name} triggered ${skill.name} (+30% ATK).`);
      syncFighters(arr);
      setTimeout(finish, 450);
      return;
    }

    const hits = skill.hits || 1;
    let total = 0;
    for (let h = 0; h < hits; h++) {
      if (defender.dodgeTurn && Math.random() < 0.55) {
        AudioEngine.play('dodge');
        continue;
      }
      const crit = Math.random() < (attacker.critNext ? 1 : 0.14);
      if (crit) attacker.critNext = false;
      const { damage } = calculateDamage(attacker, defender, skill, { crit, echoMult: 1 / hits });
      defender.hp = Math.max(0, defender.hp - damage);
      total += damage;

      if (defender.id === 'lenzo' && defender.hp > 0) {
        defender.atkMult = Number((defender.atkMult + 0.03).toFixed(2));
        defender.dodgeChance = Number(((defender.dodgeChance || 0) + 0.01).toFixed(2));
        defender.en = Math.min(100, defender.en + 5);
      }
    }

    defender.guard = null;
    if (skill.stealEn) {
      const stolen = Math.min(defender.en, skill.stealEn);
      defender.en -= stolen;
      attacker.en = Math.min(100, attacker.en + stolen);
    }
    if (skill.drainEn) defender.en = Math.max(0, defender.en - skill.drainEn);
    if (skill.dot) defender.dot = skill.dot;
    if (skill.stunChance && Math.random() < skill.stunChance) defender.stun = 1;

    if (defender.hp <= 0 && defender.id === 'zakon' && !defender.revived) {
      defender.revived = true;
      defender.hp = Math.round(defender.maxHp * 0.2);
      defender.tghMult += 0.15;
      AudioEngine.play('heal');
      setLogText(`${defender.name} revived via Adaptive Immortality!`);
      syncFighters(arr);
      setTimeout(finish, 550);
      return;
    }

    setLogText(`${attacker.name} used ${skill.name} for ${total} DMG.`);
    syncFighters(arr);
    if (defender.hp <= 0) {
      overRef.current = true;
      AudioEngine.play('victory');
      setWinner({ ...attacker });
      setLogText(`K.O.! ${attacker.name} wins!`);
      return;
    }
    setTimeout(finish, 500);
  }, [busy, endTurn, mode, syncFighters]);

  useEffect(() => {
    runSkillRef.current = executeSkill;
  }, [executeSkill]);

  const startMatch = useCallback(() => {
    AudioEngine.play('heavy');
    const c1 = CHAMPIONS[picks[0]];
    const c2 = CHAMPIONS[picks[1]];
    const f1 = createFighter(c1, 0);
    const f2 = createFighter(c2, 1);
    const order = getInitiativeOrder(c1, c2);

    overRef.current = false;
    turnIdxRef.current = order[0];
    turnCountRef.current = 1;

    syncFighters([f1, f2]);
    setTurnIndex(order[0]);
    setTurnCount(1);
    setWinner(null);
    setInspectIdx(null);
    setMimicOpen(false);
    setBusy(false);
    setLogText(`Turn 1: ${order[0] === 0 ? f1.name : f2.name} acts first (lower TGH).`);
    setScreen('battle');

    if (mode === 'cpu' && order[0] === 1) {
      setBusy(true);
      setTimeout(() => {
        if (!overRef.current) runSkillRef.current?.(chooseCpuSkillIndex(f2, CHAMPIONS), true);
      }, 650);
    }
  }, [mode, picks, syncFighters]);

  const p1 = CHAMPIONS[picks[0]];
  const p2 = CHAMPIONS[picks[1]];
  const inspected = inspectIdx !== null ? CHAMPIONS[inspectIdx] : null;
  const active = fighters[turnIndex];
  const isCpuTurn = mode === 'cpu' && turnIndex === 1;

  return (
    <div className="aop-shell" style={{ position: 'relative' }}>
      <CanonArenaBackground screen={screen} p1Name={p1.name} p2Name={p2.name} />

      <header className="aop-header" style={{ position: 'relative', zIndex: 2 }}>
        <span className="aop-title">Arena of Power 1v1</span>
        <div style={{ display: 'flex', gap: 6 }}>
          <button type="button" className="aop-btn" onClick={() => setMusicMuted((m) => !m)}>
            {musicMuted ? 'Music Off' : 'Music On'}
          </button>
          <button type="button" className="aop-btn" onClick={() => setMuted((m) => !m)}>
            {muted ? 'SFX Off' : 'SFX On'}
          </button>
          {screen !== 'home' && (
            <button type="button" className="aop-btn" onClick={() => { setWinner(null); setScreen('home'); }}>
              Home
            </button>
          )}
        </div>
      </header>

      <ErrorBoundary label="Arena View Shield">
        {screen === 'home' && (
          <main className="aop-card" style={{ position: 'relative', zIndex: 2, margin: 'auto', maxWidth: 460, width: '100%', textAlign: 'center' }}>
            <div className="aop-name" style={{ color: '#fcd34d' }}>1v1 Championship</div>
            <div className="aop-stats">10 Canon Champions • TGH Initiative • Modular PWA</div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 8 }}>
              <button type="button" className="aop-btn" onClick={() => { AudioEngine.play('click'); setMode('cpu'); setScreen('select'); }}>
                VS A.I.
              </button>
              <button type="button" className="aop-btn" onClick={() => { AudioEngine.play('click'); setMode('2p'); setScreen('select'); }}>
                Local 1v1
              </button>
            </div>
          </main>
        )}

        {screen === 'select' && (
          <main className="aop-card" style={{ position: 'relative', zIndex: 2, flex: 1, minHeight: 0, overflow: 'hidden' }}>
            <div className="aop-row">
              <span className="aop-turn">P1: {p1.name} (TGH {p1.tgh})</span>
              <span className="aop-turn">P2: {p2.name} (TGH {p2.tgh})</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 8, overflowY: 'auto' }}>
              {CHAMPIONS.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => { AudioEngine.play('click'); setInspectIdx(idx); }}
                  className="aop-card"
                  style={{
                    padding: 8,
                    alignItems: 'center',
                    borderColor: picks[0] === idx ? '#22d3ee' : picks[1] === idx ? '#f472b6' : '#334155'
                  }}
                >
                  <ChampionIcon id={c.id} primary={c.primary} className="w-11 h-11" />
                  <span style={{ fontSize: 10, fontWeight: 900, color: c.primary }}>{c.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>

            <button type="button" className="aop-btn" onClick={startMatch}>
              FIGHT!
            </button>
          </main>
        )}

        {screen === 'battle' && fighters[0] && fighters[1] && (
          <main style={{ position: 'relative', zIndex: 2, flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="aop-grid" style={{ gridTemplateColumns: '1fr 1fr', flex: '0 0 auto' }}>
              {[0, 1].map((side) => {
                const f = fighters[side];
                return (
                  <div key={side} className={`aop-card ${side === 0 ? 'aop-card--p1' : 'aop-card--p2'}`} style={{ padding: 10 }}>
                    <div className="aop-row">
                      <strong style={{ color: f.primary }}>{f.name}</strong>
                      <span className="aop-stats">HP {f.hp}/{f.maxHp} • EN {f.en}</span>
                    </div>
                    <div className="aop-stats">TGH {f.tgh} ({Math.round(getTghMitigation(f.tgh * f.tghMult) * 100)}% unmitigated)</div>
                  </div>
                );
              })}
            </div>

            <div className="aop-card" style={{ flex: 1, minHeight: 0, justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ width: '100%', display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end', flex: 1 }}>
                <ChampionBody id={fighters[0].id} primary={fighters[0].primary} secondary={fighters[0].secondary} isGuarding={!!fighters[0].guard} className="h-36 w-auto" />
                <ChampionBody id={fighters[1].id} primary={fighters[1].primary} secondary={fighters[1].secondary} mirrored isGuarding={!!fighters[1].guard} className="h-36 w-auto" />
              </div>
              <div className="aop-quote">Turn {turnCount} • {logText}</div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 6 }}>
              {(active?.mimicForm ? active.mimicForm.skills : active?.skills || []).map((s, idx) => {
                const effCost = active?.mimicForm ? 0 : (s.cost || 0);
                const disabled = busy || !!winner || isCpuTurn || (active?.en || 0) < effCost || (s.type === 'mimic' && (active?.mimicCd || 0) > 0);
                return (
                  <button
                    key={s.name}
                    type="button"
                    className="aop-btn"
                    disabled={disabled}
                    onClick={() => executeSkill(idx)}
                    style={{ opacity: disabled ? 0.45 : 1 }}
                  >
                    {s.name} ({s.ult ? 'ULT' : `${effCost} EN`})
                  </button>
                );
              })}
            </div>
          </main>
        )}
      </ErrorBoundary>

      {inspected && (
        <div className="aop-shield-wrap" style={{ position: 'fixed', inset: 0, zIndex: 20 }} onClick={() => setInspectIdx(null)}>
          <div className="aop-shield-card" onClick={(e) => e.stopPropagation()}>
            <div className="aop-name" style={{ color: inspected.primary }}>{inspected.name}</div>
            <div className="aop-quote">"{inspected.voiceline}"</div>
            <div className="aop-stats">HP {inspected.maxHp} • ATK {inspected.atk} • TGH {inspected.tgh}</div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
              <button type="button" className="aop-btn" onClick={() => { setPicks((p) => [inspectIdx, p[1]]); setInspectIdx(null); }}>Set P1</button>
              <button type="button" className="aop-btn" onClick={() => { setPicks((p) => [p[0], inspectIdx]); setInspectIdx(null); }}>Set P2</button>
              <button type="button" className="aop-btn" onClick={() => setInspectIdx(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {mimicOpen && (
        <div className="aop-shield-wrap" style={{ position: 'fixed', inset: 0, zIndex: 25 }} onClick={() => setMimicOpen(false)}>
          <div className="aop-shield-card" onClick={(e) => e.stopPropagation()}>
            <div className="aop-shield-title">Perfect Mimicry (0 EN • 5T CD)</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
              {CHAMPIONS.filter((c) => c.id !== 'outpersoned').map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="aop-btn"
                  onClick={() => {
                    const actor = fightersRef.current[turnIdxRef.current];
                    if (!actor) return;
                    actor.mimicForm = c;
                    actor.mimicCd = 5;
                    syncFighters(fightersRef.current);
                    AudioEngine.play('mimic');
                    setMimicOpen(false);
                    setLogText(`${actor.name} mimicked ${c.name}!`);
                  }}
                >
                  {c.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {winner && (
        <div className="aop-shield-wrap" style={{ position: 'fixed', inset: 0, zIndex: 30 }}>
          <div className="aop-shield-card">
            <div className="aop-shield-title">Victory</div>
            <div className="aop-name" style={{ color: winner.primary }}>{winner.name}</div>
            <div className="aop-quote">"{winner.voiceline}"</div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
              <button type="button" className="aop-btn" onClick={startMatch}>Rematch</button>
              <button type="button" className="aop-btn" onClick={() => { setWinner(null); setScreen('select'); }}>Select</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
