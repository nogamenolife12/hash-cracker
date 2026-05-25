// ─────────────────────────────────────────────
//  App — root component
// ─────────────────────────────────────────────

import { useRef, useState } from 'react';
import type { KeyboardEvent } from "react";
import { Play, Search, Trash2, StopCircle } from "lucide-react";

import { useCracker }    from "./hooks/useCracker";
import { StatCard }      from "./components/StatCard";
import { LogPanel }      from "./components/LogPanel";
import { ProgressBar }   from "./components/ProgressBar";
import { ExampleBadges } from "./components/ExampleBadges";
import { HallOfShame }   from "./components/HallOfShame";

export default function App() {
  const [hash, setHash]  = useState("");
  const inputRef         = useRef<HTMLInputElement>(null);
  const [state, actions] = useCracker();
  const [activeTab, setActiveTab] = useState<"analyzer" | "shame">("analyzer");

  const { log, progress, isRunning, crackedCount, wordlistSize, speed } = state;
  const { analyze, detectOnly, clearLog, abort }                        = actions;

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") analyze(hash);
  }

  return (
    <div className="app">
      <div className="terminal-window">

        <header className="terminal-header">
          <div className="traffic-lights">
            <span className="dot dot-red"    />
            <span className="dot dot-yellow" />
            <span className="dot dot-green"  />
          </div>
          <span className="terminal-title">
            hashcrack v2.1 — hash analyzer &amp; dictionary attack engine
          </span>
        </header>

        <div className="terminal-tabs" style={{
          display: "flex",
          background: "#0a0a0a",
          borderBottom: "0.5px solid var(--border)",
          userSelect: "none"
        }}>
          <style>{`
            .tab-btn {
              flex: 1;
              background: transparent;
              border: none;
              border-bottom: 2px solid transparent;
              padding: 12px;
              font-family: var(--mono);
              font-size: 12px;
              color: var(--text-muted);
              cursor: pointer;
              transition: all 0.15s ease;
              outline: none;
              text-align: center;
            }
            .tab-btn:hover {
              color: var(--text);
            }
            .tab-btn.active {
              background: var(--surface) !important;
              color: var(--green) !important;
              border-bottom: 2px solid var(--green) !important;
              font-weight: 600;
            }
            .tab-btn:first-of-type {
              border-right: 0.5px solid var(--border);
            }
          `}</style>
          <button 
            className={`tab-btn ${activeTab === 'analyzer' ? 'active' : ''}`}
            onClick={() => setActiveTab('analyzer')}
          >
            Analyzer
          </button>
          <button 
            className={`tab-btn ${activeTab === 'shame' ? 'active' : ''}`}
            onClick={() => setActiveTab('shame')}
          >
            Hall of Shame
          </button>
        </div>

        <main className="terminal-body">
          {activeTab === 'analyzer' ? (
            <>
              <div className="stats-row">
                <StatCard label="WORDLIST SIZE"  value={wordlistSize.toLocaleString()} />
                <StatCard label="HASHES CRACKED" value={crackedCount} />
                <StatCard label="ATTACK SPEED"   value={speed} />
              </div>

              <div className="input-row">
                <span className="prompt-sym">$</span>
                <input
                  ref={inputRef}
                  className="hash-input"
                  type="text"
                  value={hash}
                  onChange={e => setHash(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="paste hash here… e.g. 5f4dcc3b5aa765d61d8327deb882cf99"
                  spellCheck={false}
                  autoComplete="off"
                  aria-label="Hash input"
                />
              </div>

              <div className="btn-row">
                {isRunning ? (
                  <button className="btn btn-danger" onClick={abort}>
                    <StopCircle size={14} /> Abort
                  </button>
                ) : (
                  <button
                    className="btn btn-primary"
                    onClick={() => analyze(hash)}
                    disabled={!hash.trim()}
                  >
                    <Play size={14} /> Analyze + Crack
                  </button>
                )}
                <button
                  className="btn"
                  onClick={() => detectOnly(hash)}
                  disabled={!hash.trim() || isRunning}
                >
                  <Search size={14} /> Detect Type
                </button>
                <button className="btn btn-ghost" onClick={clearLog} disabled={isRunning}>
                  <Trash2 size={14} /> Clear
                </button>
              </div>

              <ExampleBadges onSelect={h => { setHash(h); inputRef.current?.focus(); }} />

              <ProgressBar progress={progress} />

              <LogPanel entries={log} />
            </>
          ) : (
            <HallOfShame />
          )}
        </main>
      </div>
    </div>
  );
}

