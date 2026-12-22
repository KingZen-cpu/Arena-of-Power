import React, { useMemo, useState } from 'react';
import { CHAMPIONS, TAG_RULES, resolveChampion } from './data/champions.js';
import { createFighter, executeMove, getTurnOrder, tickCooldowns } from './engine/combat.js';
import { pickAiMove } from './engine/ai.js';

export default function App() {
  const [playerId, setPlayerId] = useState(CHAMPIONS[0].id);
  const [enemyId, setEnemyId] = useState(CHAMPIONS[2].id);
  const [ascended, setAscended] = useState(false);
  const [showCodex, setShowCodex] = useState(false);
  const [battle, setBattle] = useState(null);

  const selectedRaw = useMemo(() => CHAMPIONS.find((c) => c.id === playerId) || CHAMPIONS[0], [playerId]);
  const enemyRaw = useMemo(() => CHAMPIONS.find((c) => c.id === enemyId) || CHAMPIONS[2], [enemyId]);
  const playerPreview = useMemo(() => resolveChampion(selectedRaw, ascended), [selectedRaw, ascended]);
  const enemyPreview = useMemo(() => resolveChampion(enemyRaw, ascended), [enemyRaw, ascended]);

  const randomizeMatchup = () => {
    const a = CHAMPIONS[Math.floor(Math.random() * CHAMPIONS.length)];
    let b = CHAMPIONS[Math.floor(Math.random() * CHAMPIONS.length)];
    if (CHAMPIONS.length > 1 && b.id === a.id) {
      b = CHAMPIONS[(CHAMPIONS.findIndex((c) => c.id === a.id) + 1) % CHAMPIONS.length];
    }
    setPlayerId(a.id);
    setEnemyId(b.id);
  };

  const startBattle = () => {
    const p = createFighter(playerPreview, 'player');
    const e = createFighter(enemyPreview, 'enemy');
    setBattle({
      turn: 1,
      player: p,
      enemy: e,
      winner: null,
      log: [`Arena of Power initialized! ${p.name} vs ${e.name}.`],
    });
  };

  const playTurn = (move) => {
    if (!battle || battle.winner || move.currentCd > 0) return;
    const p = structuredClone(battle.player);
    const e = structuredClone(battle.enemy);
    const pMove = p.moves.find((m) => m.id === move.id) || p.moves[0];
    const eMove = pickAiMove(e, p);
    const logs = [`— Turn ${battle.turn} —`];

    const [first, second] = getTurnOrder(p, e);
    logs.push(...executeMove(first, second, first.side === 'player' ? pMove : eMove));
    if (second.hp > 0) {
      logs.push(...executeMove(second, first, second.side === 'player' ? pMove : eMove));
    }

    tickCooldowns(p);
    tickCooldowns(e);

    let winner = null;
    if (e.hp <= 0) winner = p.name;
    else if (p.hp <= 0) winner = e.name;

    setBattle({
      turn: battle.turn + 1,
      player: p,
      enemy: e,
      winner,
      log: [...logs, ...(winner ? [`🏆 ${winner} wins the Erenium Core!`] : []), ...battle.log].slice(0, 20),
    });
  };

  const hpBar = (f) => Math.max(0, Math.round((f.hp / f.maxHp) * 100));

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', background: '#0b0f19', color: '#f1f5f9', minHeight: '100vh', padding: 14 }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, gap: 8, flexWrap: 'wrap' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 22, letterSpacing: 1 }}>ARENA OF POWER</h1>
            <small style={{ color: '#94a3b8' }}>1,000-Mile Dome • Tag-Enforced Combat • {CHAMPIONS.length} Champions</small>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button onClick={() => setAscended((v) => !v)} style={btnStyle(ascended ? '#d97706' : '#334155')}>
              {ascended ? 'Ascended: ON' : 'Ascended: OFF'}
            </button>
            <button onClick={() => setShowCodex((v) => !v)} style={btnStyle('#1e293b')}>
              {showCodex ? 'Close Codex' : 'Lore & Tag Codex'}
            </button>
          </div>
        </header>

        {!battle && (
          <div style={cardStyle}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12, marginBottom: 14 }}>
              <label style={{ minWidth: 0 }}>
                <div style={{ marginBottom: 6, color: '#94a3b8', fontSize: 13 }}>Your Champion</div>
                <select value={playerId} onChange={(e) => setPlayerId(e.target.value)} style={selectStyle}>
                  {CHAMPIONS.map((c) => <option key={c.id} value={c.id}>{c.name} — {c.universe}</option>)}
                </select>
              </label>
              <label style={{ minWidth: 0 }}>
                <div style={{ marginBottom: 6, color: '#94a3b8', fontSize: 13 }}>Opponent</div>
                <select value={enemyId} onChange={(e) => setEnemyId(e.target.value)} style={selectStyle}>
                  {CHAMPIONS.map((c) => <option key={c.id} value={c.id}>{c.name} — {c.universe}</option>)}
                </select>
              </label>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12, marginBottom: 14 }}>
              {[playerPreview, enemyPreview].map((f, idx) => (
                <div key={f.id + idx} style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 8, padding: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <strong>{f.name}</strong>
                    <span style={{ fontSize: 11, color: f.form === 'ascended' ? '#fbbf24' : '#94a3b8' }}>
                      {f.form === 'ascended' ? 'ASCENDED' : f.hasAscended ? 'ASCENDABLE' : 'BASE'}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>{f.cls} • {f.universe}</div>
                  <div style={{ fontSize: 12, color: '#cbd5e1', marginTop: 8 }}>
                    HP {f.hp} • ATK {f.atk} • SPD {f.spd} • TGH {f.tgh}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button onClick={randomizeMatchup} style={{ ...btnStyle('#334155'), padding: '12px 16px' }}>
                Randomize
              </button>
              <button onClick={startBattle} style={{ ...btnStyle('#2563eb'), flex: 1, minWidth: 180, padding: 12, fontSize: 15 }}>
                ENTER THE ARENA
              </button>
            </div>
          </div>
        )}

        {battle && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12, marginBottom: 12 }}>
              {[battle.player, battle.enemy].map((f) => (
                <div key={f.side} style={cardStyle}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                    <strong>{f.name}</strong>
                    <span style={{ fontSize: 12, color: '#94a3b8' }}>{f.hp}/{f.maxHp} HP</span>
                  </div>
                  <div style={{ background: '#1e293b', height: 10, borderRadius: 6, overflow: 'hidden', margin: '8px 0' }}>
                    <div style={{ width: `${hpBar(f)}%`, background: f.side === 'player' ? '#22c55e' : '#ef4444', height: '100%', transition: 'width 0.25s' }} />
                  </div>
                  <div style={{ fontSize: 12, color: '#cbd5e1' }}>
                    ATK {Math.round(f.atk * f.atkMult)} (x{f.atkMult}) • SPD {Math.round(f.spd * f.spdMult)} (x{f.spdMult}) • TGH {Math.round(f.tgh * f.tghMult)} (x{f.tghMult})
                  </div>
                </div>
              ))}
            </div>

            {battle.winner ? (
              <div style={{ ...cardStyle, textAlign: 'center', marginBottom: 12 }}>
                <h2 style={{ margin: '0 0 8px' }}>🏆 {battle.winner} Wins!</h2>
                <button onClick={() => setBattle(null)} style={btnStyle('#2563eb')}>New Match</button>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10, marginBottom: 12 }}>
                {battle.player.moves.map((m) => (
                  <button
                    key={m.id}
                    disabled={m.currentCd > 0}
                    onClick={() => playTurn(m)}
                    style={{ ...cardStyle, textAlign: 'left', cursor: m.currentCd > 0 ? 'not-allowed' : 'pointer', opacity: m.currentCd > 0 ? 0.5 : 1 }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 13 }}>
                      <strong>{m.name}</strong>
                      <span style={{ color: '#f59e0b', whiteSpace: 'nowrap' }}>
                        {m.currentCd > 0 ? `CD ${m.currentCd}` : (TAG_RULES[m.tag]?.label || '')}
                      </span>
                    </div>
                    <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 4 }}>{m.desc}</div>
                  </button>
                ))}
              </div>
            )}

            <div style={cardStyle}>
              <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Combat Log</div>
              {battle.log.map((line, i) => (
                <div key={i} style={{ fontSize: 13, padding: '3px 0', borderBottom: '1px solid #1e293b' }}>{line}</div>
              ))}
            </div>
          </>
        )}

        {showCodex && (
          <div style={{ ...cardStyle, marginTop: 12 }}>
            <h3 style={{ marginTop: 0 }}>Lore & Tag Codex — {playerPreview.name}</h3>
            <p style={{ fontSize: 13, color: '#cbd5e1' }}>{playerPreview.lore}</p>
            <div style={{ fontSize: 12, color: '#f59e0b', marginBottom: 4 }}>Limits</div>
            <ul style={{ marginTop: 0, paddingLeft: 18, fontSize: 12, color: '#cbd5e1' }}>
              {playerPreview.limits.map((l, i) => <li key={i}>{l}</li>)}
            </ul>
            <div style={{ fontSize: 12, color: '#38bdf8', marginBottom: 4 }}>Tag Rules</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 8, fontSize: 12 }}>
              {Object.entries(TAG_RULES).map(([k, v]) => (
                <div key={k} style={{ background: '#0f172a', padding: 8, borderRadius: 6 }}>
                  <strong>{v.label}</strong>
                  <div style={{ color: '#94a3b8' }}>{v.note}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const cardStyle = { background: '#111827', border: '1px solid #1f2937', borderRadius: 10, padding: 14 };
const selectStyle = { width: '100%', maxWidth: '100%', padding: 10, borderRadius: 8, background: '#0f172a', color: '#f1f5f9', border: '1px solid #334155', boxSizing: 'border-box' };
const btnStyle = (bg) => ({ background: bg, color: '#fff', border: 'none', borderRadius: 8, padding: '8px 14px', fontWeight: 600, cursor: 'pointer' });
