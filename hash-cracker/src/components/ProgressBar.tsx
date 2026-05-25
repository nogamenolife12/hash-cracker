// ─────────────────────────────────────────────
//  ProgressBar — attack progress indicator
// ─────────────────────────────────────────────

import type { AttackProgress } from "../types";

interface Props {
  progress: AttackProgress | null;
}

export function ProgressBar({ progress }: Props) {
  if (!progress) return null;

  const { tested, total, percent } = progress;

  return (
    <div className="progress-wrap" aria-label="Attack progress">
      <p className="progress-label">
        Testing {tested.toLocaleString()} / {total.toLocaleString()} — {percent}%
      </p>
      <div className="progress-track" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
