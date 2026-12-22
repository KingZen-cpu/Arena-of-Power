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

  return (
    <div className="h-dvh w-screen overflow-hidden bg-[#04020a] text-slate-100 p-3 flex flex-col gap-3">
      <header className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#100b24] border border-amber-400/40">
        <span className="text-xs sm:text-sm font-black tracking-widest uppercase text-amber-300">
          Arena of Power • Modular Build
        </span>
        <span className="text-[11px] font-bold text-cyan-300">
          Turn 1: {firstChamp.name} (TGH {firstChamp.tgh})
        </span>
      </header>

      <ErrorBoundary label="Roster Stage Shield">
        <main className="flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-auto">
          {[
            { label: 'Player 1', idx: p1Idx, setIdx: setP1Idx, champ: p1, accent: 'border-cyan-400' },
            { label: 'Opponent', idx: p2Idx, setIdx: setP2Idx, champ: p2, accent: 'border-pink-400' }
          ].map((slot) => (
            <section key={slot.label} className={`rounded-2xl bg-[#110d24] border-2 ${slot.accent} p-3 flex flex-col gap-2`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-slate-300">{slot.label}</span>
                <select
                  value={slot.idx}
                  onChange={(e) => slot.setIdx(Number(e.target.value))}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs font-bold"
                >
                  {CHAMPIONS.map((c, i) => (
                    <option key={c.id} value={i}>{c.name} ({c.tier})</option>
                  ))}
                </select>
              </div>
              <div className="text-lg font-black" style={{ color: slot.champ.primary }}>{slot.champ.name}</div>
              <div className="text-xs italic text-amber-200/90">"{slot.champ.voiceline}"</div>
              <div className="text-[11px] text-slate-300">
                HP {slot.champ.maxHp} • ATK {slot.champ.atk} • TGH {slot.champ.tgh} ({Math.round(getTghMitigation(slot.champ.tgh) * 100)}% unmitigated)
              </div>
              <div className="p-2 rounded-xl bg-black/40 border border-white/10 text-[11px]">
                <strong className="text-cyan-300">[{slot.champ.passive.tag}] {slot.champ.passive.name}:</strong> {slot.champ.passive.desc}
              </div>
            </section>
          ))}
        </main>
      </ErrorBoundary>
    </div>
  );
}
