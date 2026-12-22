* {
  box-sizing: border-box;
}

html,
body,
#root {
  margin: 0;
  padding: 0;
  height: 100%;
  width: 100%;
  background: #04020a;
  color: #f1f5f9;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
  overflow: hidden;
}

@keyframes idleBob {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-4px);
  }
}

.fighter-bob {
  animation: idleBob 2.6s ease-in-out infinite;
}

.aop-shell {
  height: 100dvh;
  width: 100vw;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow: hidden;
}

.aop-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 12px;
  background: #100b24;
  border: 1px solid rgba(251, 191, 36, 0.4);
  flex-shrink: 0;
}

.aop-title {
  font-size: 13px;
  font-weight: 900;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #fcd34d;
}

.aop-turn {
  font-size: 11px;
  font-weight: 700;
  color: #67e8f9;
}

.aop-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 12px;
  overflow-y: auto;
}

.aop-card {
  border-radius: 16px;
  background: #110d24;
  border: 2px solid #334155;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.aop-card--p1 {
  border-color: #22d3ee;
}

.aop-card--p2 {
  border-color: #f472b6;
}

.aop-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.aop-slot {
  font-size: 11px;
  font-weight: 900;
  text-transform: uppercase;
  color: #cbd5e1;
}

.aop-select {
  background: #0f172a;
  color: #f8fafc;
  border: 1px solid #475569;
  border-radius: 8px;
  padding: 6px 8px;
  font-size: 12px;
  font-weight: 700;
  max-width: 190px;
}

.aop-name {
  font-size: 20px;
  font-weight: 900;
  line-height: 1.2;
}

.aop-quote {
  font-size: 12px;
  font-style: italic;
  color: #fde68a;
}

.aop-stats {
  font-size: 12px;
  color: #e2e8f0;
  font-variant-numeric: tabular-nums;
}

.aop-passive {
  padding: 10px;
  border-radius: 12px;
  background: rgba(0, 0, 0, 0.42);
  border: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 12px;
  line-height: 1.4;
}

.aop-passive-tag {
  color: #67e8f9;
  font-weight: 800;
  margin-right: 4px;
}

.aop-shield-wrap {
  width: 100%;
  height: 100%;
  min-height: 220px;
  display: grid;
  place-items: center;
  padding: 16px;
  background: #090616;
}

.aop-shield-card {
  max-width: 360px;
  width: 100%;
  border-radius: 16px;
  border: 2px solid rgba(244, 63, 94, 0.75);
  background: #140d26;
  padding: 16px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.aop-shield-title {
  font-size: 12px;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #fb7185;
}

.aop-shield-msg {
  margin: 0;
  font-size: 12px;
  color: #cbd5e1;
  word-break: break-word;
}

.aop-btn {
  padding: 9px 14px;
  border: 0;
  border-radius: 12px;
  background: #fbbf24;
  color: #09090b;
  font-size: 12px;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  cursor: pointer;
}
