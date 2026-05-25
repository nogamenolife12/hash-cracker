// ─────────────────────────────────────────────
//  LogPanel — scrollable terminal output log
// ─────────────────────────────────────────────

import { useEffect, useRef } from "react";
import type { LogEntry } from "../types";

interface Props {
  entries: LogEntry[];
}

const TAG_CLASS: Record<string, string> = {
  info: "tag-info",
  ok:   "tag-ok",
  warn: "tag-warn",
  err:  "tag-err",
};

export function LogPanel({ entries }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [entries]);

  return (
    <div className="log-panel" role="log" aria-live="polite" aria-label="Analysis output">
      {entries.map(e => (
        e.tag === "─"
          ? <hr key={e.id} className="log-divider" />
          : (
            <div key={e.id} className="log-line">
              <span className="log-ts">{e.timestamp}</span>
              <span className={`log-tag ${TAG_CLASS[e.level] ?? "tag-info"}`}>{e.tag}</span>
              <span className="log-msg">{e.message}</span>
            </div>
          )
      ))}
      <div ref={bottomRef} />
    </div>
  );
}
