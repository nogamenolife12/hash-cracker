// ─────────────────────────────────────────────
//  useCracker — business logic hook
//  All state lives here; components stay dumb.
// ─────────────────────────────────────────────

import { useCallback, useRef, useState } from "react";
import type { AttackProgress, LogEntry, LogLevel } from "../types";
import { assessSecurity, detectHashTypes, isAttackFeasible } from "../lib/hashDetector";
import { runDictionaryAttack } from "../lib/attackRunner";
import { WORDLIST } from "../lib/wordlist";

function makeId(): string {
  return Math.random().toString(36).slice(2, 9);
}

function nowTs(): string {
  const d = new Date();
  return `${String(d.getMinutes()).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}`;
}

function entry(level: LogLevel, tag: string, message: string): LogEntry {
  return { id: makeId(), timestamp: nowTs(), level, tag, message };
}

// ─────────────────────────────────────────────

export interface CrackerState {
  log:           LogEntry[];
  progress:      AttackProgress | null;
  isRunning:     boolean;
  crackedCount:  number;
  wordlistSize:  number;
  speed:         string;
}

export interface CrackerActions {
  analyze:      (hash: string) => Promise<void>;
  detectOnly:   (hash: string) => void;
  clearLog:     () => void;
  abort:        () => void;
}

export function useCracker(): [CrackerState, CrackerActions] {
  const [log,          setLog]          = useState<LogEntry[]>(() => [
    entry("info", "SYS", `hashcrack ready — paste a hash and hit Analyze`),
    entry("info", "SYS", `wordlist loaded: ${WORDLIST.length.toLocaleString()} candidates`),
    entry("info", "SYS", "supports MD5 · SHA1/224/256/384/512 · NTLM · bcrypt · Argon2 · and more"),
  ]);
  const [progress,     setProgress]     = useState<AttackProgress | null>(null);
  const [isRunning,    setIsRunning]    = useState(false);
  const [crackedCount, setCrackedCount] = useState(0);
  const [speed,        setSpeed]        = useState("—");

  const abortRef = useRef<AbortController | null>(null);

  // ── helpers ──────────────────────────────────

  function push(...entries: LogEntry[]) {
    setLog(prev => [...prev, ...entries]);
  }

  function pushDivider() {
    push({ id: makeId(), timestamp: nowTs(), level: "info", tag: "─", message: "─────────────────────────────────────" });
  }

  // ── detect only ──────────────────────────────

  const detectOnly = useCallback((hash: string) => {
    if (!hash.trim()) { push(entry("err", "ERR", "No hash provided.")); return; }
    pushDivider();
    push(entry("info", "IN",  `Input: ${hash.slice(0, 32)}${hash.length > 32 ? "…" : ""} (${hash.length} chars)`));

    const types = detectHashTypes(hash);
    types.forEach((t, i) => {
      const level: LogLevel = t.confidence === "HIGH" ? "ok" : t.confidence === "POSSIBLE" ? "warn" : "err";
      push(entry(level, i === 0 ? "DET" : "ALT", `[${t.confidence}] ${t.type} — ${t.desc}`));
    });

    const { rating, message } = assessSecurity(types[0].type);
    const secLevel: LogLevel  = rating === "STRONG" ? "ok" : rating === "MODERATE" ? "warn" : "err";
    push(entry(secLevel, "SEC", `${rating} — ${message}`));
  }, []);

  // ── full analysis + attack ────────────────────

  const analyze = useCallback(async (hash: string) => {
    if (!hash.trim()) { push(entry("err", "ERR", "No hash provided.")); return; }
    if (isRunning)    { push(entry("warn", "ATK", "Attack already in progress. Abort first.")); return; }

    pushDivider();
    push(entry("info", "IN",  `Input: ${hash.slice(0, 48)}${hash.length > 48 ? "…" : ""}`));
    push(entry("info", "IN",  `Length: ${hash.length} characters`));

    const types   = detectHashTypes(hash);
    const primary = types[0];

    types.forEach((t, i) => {
      const level: LogLevel = t.confidence === "HIGH" ? "ok" : t.confidence === "POSSIBLE" ? "warn" : "err";
      push(entry(level, i === 0 ? "DET" : "ALT", `[${t.confidence}] ${t.type} — ${t.desc}`));
    });

    const { rating, message } = assessSecurity(primary.type);
    const secLevel: LogLevel  = rating === "STRONG" ? "ok" : rating === "MODERATE" ? "warn" : "err";
    push(entry(secLevel, "SEC", `${rating} — ${message}`));

    if (!isAttackFeasible(primary.type)) {
      push(entry("warn", "ATK", `${primary.type} uses adaptive cost factor — dictionary attack not feasible by design.`));
      push(entry("ok",   "ATK", "This is correct behaviour. bcrypt / Argon2 are intentionally expensive to compute."));
      return;
    }

    // ── kick off the attack ───────────────────
    setIsRunning(true);
    setProgress({ tested: 0, total: WORDLIST.length, ratePer1s: 0, percent: 0 });
    push(entry("info", "ATK", `Starting dictionary attack — ${WORDLIST.length.toLocaleString()} candidates against ${primary.type}`));

    abortRef.current = new AbortController();

    const result = await runDictionaryAttack(
      hash,
      primary.type,
      (p) => {
        setProgress(p);
        setSpeed(p.ratePer1s > 0 ? `${p.ratePer1s.toLocaleString()}/s` : "—");
      },
      abortRef.current.signal,
    );

    setIsRunning(false);
    setSpeed("—");

    if (result.found && result.plaintext !== undefined) {
      setCrackedCount(c => c + 1);
      push(
        entry("ok",  "WIN", `CRACKED — plaintext: "${result.plaintext}"`),
        entry("ok",  "WIN", `Tested ${result.candidatesTested.toLocaleString()} candidates in ${(result.elapsedMs / 1000).toFixed(2)}s`),
        entry("err", "SEC", "This password would be trivially cracked in a real attack. Use a password manager."),
      );
      setProgress(p => p ? { ...p, percent: 100 } : null);
    } else {
      push(
        entry("warn", "ATK", `Dictionary exhausted — no match in ${result.candidatesTested.toLocaleString()} words (${(result.elapsedMs / 1000).toFixed(2)}s)`),
        entry("info", "TIP", "Hash may not be a common password, may be salted, or the type detection may be off."),
        entry("info", "TIP", "Real attackers use billions of words + GPU acceleration (10B+ hashes/sec for MD5)."),
      );
      setProgress(p => p ? { ...p, percent: 100 } : null);
    }
  }, [isRunning]);

  // ── abort ────────────────────────────────────

  const abort = useCallback(() => {
    abortRef.current?.abort();
    setIsRunning(false);
    setSpeed("—");
    push(entry("warn", "ATK", "Attack aborted by user."));
  }, []);

  // ── clear ────────────────────────────────────

  const clearLog = useCallback(() => {
    setLog([entry("info", "SYS", "Log cleared.")]);
    setProgress(null);
  }, []);

  return [
    { log, progress, isRunning, crackedCount, wordlistSize: WORDLIST.length, speed },
    { analyze, detectOnly, clearLog, abort },
  ];
}
