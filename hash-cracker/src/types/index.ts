// ─────────────────────────────────────────────
//  Shared types for the hash-cracker application
// ─────────────────────────────────────────────

export type Confidence = "HIGH" | "POSSIBLE" | "LOW";
export type SecurityRating = "WEAK" | "MODERATE" | "STRONG" | "UNKNOWN";
export type LogLevel = "info" | "ok" | "warn" | "err";

export interface HashTypeResult {
  type: string;
  confidence: Confidence;
  desc: string;
}

export interface SecurityAssessment {
  rating: SecurityRating;
  message: string;
}

export interface CrackResult {
  found: boolean;
  plaintext?: string;
  candidatesTested: number;
  elapsedMs: number;
}

export interface AttackProgress {
  tested: number;
  total: number;
  ratePer1s: number;
  percent: number;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: LogLevel;
  tag: string;
  message: string; // may contain inline HTML spans for highlights
}
