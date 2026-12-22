import React, { useMemo, useState } from 'react';
import { CHAMPIONS } from './data/champions.js';
import { getInitiativeOrder, getTghMitigation } from './engine/combat.js';
import ErrorBoundary from './components/ErrorBoundary.jsx';

export default function App() {
  const [p1Idx, setP1Idx] = useState(0);
  const [p2Idx, setP2Idx] = useState(6);

  const p1 = CHAMPIONS[p1Idx];
  const p2 = CHAMPIONS[p2Idx];
  const order = useMemo(() => getInitiativeOrder(p1, p2), [p1, p2]);
  const firstChamp = CHAMPIONS[order[0] === 0 ? p1Idx : p2Idx];

  const slots = [
    { label: 'Player 1', idx: p1Idx, setIdx: setP1Idx, champ: p1, mod: 'aop-card--p1' },
    { label: 'Opponent', idx: p2Idx, setIdx: setP2Idx, champ: p2, mod: 'aop-card--p2' }
  ];

  return (
    <div className="aop-shell">
      <header className="aop-header">
        <span className="aop-title">Arena of Power • Modular Build</span>
        <span className="aop-turn">
          Turn 1: {firstChamp.name} (TGH {firstChamp.tgh})
        </span>
      </header>

      <ErrorBoundary label="Roster Stage Shield">
        <main className="aop-grid">
          {slots.map((slot) => (
            <section key={slot.label} className={`aop-card ${slot.mod}`}>
              <div className="aop-row">
                <span className="aop-slot">{slot.label}</span>
                <select
                  value={slot.idx}
                  onChange={(e) => slot.setIdx(Number(e.target.value))}
                  className="aop-select"
                >
                  {CHAMPIONS.map((c, i) => (
                    <option key={c.id} value={i}>
                      {c.name} ({c.tier})
                    </option>
                  ))}
                </select>
              </div>

              <div className="aop-name fighter-bob" style={{ color: slot.champ.primary }}>
                {slot.champ.name}
              </div>

              <div className="aop-quote">"{slot.champ.voiceline}"</div>

              <div className="aop-stats">
                HP {slot.champ.maxHp} • ATK {slot.champ.atk} • TGH {slot.champ.tgh} (
                {Math.round(getTghMitigation(slot.champ.tgh) * 100)}% unmitigated)
              </div>

              <div className="aop-passive">
                <span className="aop-passive-tag">
                  [{slot.champ.passive.tag}] {slot.champ.passive.name}:
                </span>
                <span>{slot.champ.passive.desc}</span>
              </div>
            </section>
          ))}
        </main>
      </ErrorBoundary>
    </div>
  );
}
