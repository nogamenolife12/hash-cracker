// ─────────────────────────────────────────────
//  Dictionary attack runner
// ─────────────────────────────────────────────

import type { AttackProgress, CrackResult } from "../types";
import { computeHash } from "./hashEngine";
import { WORDLIST } from "./wordlist";

const BATCH_SIZE = 250; // words tested per async tick (keeps UI responsive)

/**
 * Run a dictionary attack against `targetHash` using the detected `hashType`.
 *
 * @param targetHash  The raw hash string (lowercase) to crack.
 * @param hashType    The detected algorithm name.
 * @param onProgress  Called after each batch with live progress data.
 * @param signal      AbortSignal — resolve to stop the attack early.
 */
export async function runDictionaryAttack(
  targetHash: string,
  hashType: string,
  onProgress: (p: AttackProgress) => void,
  signal: AbortSignal,
): Promise<CrackResult> {
  const total     = WORDLIST.length;
  const startTime = performance.now();
  const target    = targetHash.trim().toLowerCase();

  for (let i = 0; i < total; i += BATCH_SIZE) {
    if (signal.aborted) break;

    const batch = WORDLIST.slice(i, i + BATCH_SIZE);

    for (const word of batch) {
      const hash = await computeHash(hashType, word);
      if (hash !== null && hash === target) {
        const elapsedMs = performance.now() - startTime;
        return { found: true, plaintext: word, candidatesTested: i + batch.indexOf(word) + 1, elapsedMs };
      }
    }

    // Emit progress after each batch
    const elapsed   = (performance.now() - startTime) / 1000;
    const tested    = Math.min(i + BATCH_SIZE, total);
    const ratePer1s = elapsed > 0 ? Math.round(tested / elapsed) : 0;

    onProgress({
      tested,
      total,
      ratePer1s,
      percent: Math.round((tested / total) * 100),
    });

    // Yield to the event loop so the UI can repaint
    await new Promise<void>(r => setTimeout(r, 0));
  }

  return {
    found:            false,
    candidatesTested: total,
    elapsedMs:        performance.now() - startTime,
  };
}
