import { BREACH_TIMELINE } from "../lib/breachData";
import { BreachCard } from "./BreachCard";
import { HashLookup } from "./HashLookup";

export function HallOfShame() {
  return (
    <div className="hall-of-shame" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <style>{`
        .timeline-scrollable {
          max-height: 380px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding-right: 8px;
        }
        .timeline-scrollable::-webkit-scrollbar {
          width: 4px;
        }
        .timeline-scrollable::-webkit-scrollbar-track {
          background: transparent;
        }
        .timeline-scrollable::-webkit-scrollbar-thumb {
          background: #2a2a2a;
          border-radius: 2px;
        }
        .breach-card:hover {
          border-color: var(--border-hover) !important;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
        }
      `}</style>
      
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <h2 
          style={{
            fontFamily: "var(--mono)",
            fontSize: "12px",
            color: "var(--green)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Breach Timeline
        </h2>
        <div className="timeline-scrollable">
          {BREACH_TIMELINE.map((breach) => (
            <BreachCard key={breach.id} breach={breach} />
          ))}
        </div>
      </div>

      <div style={{ borderTop: "0.5px solid var(--border)", margin: "4px 0" }} />

      <HashLookup />
    </div>
  );
}
export default HallOfShame;
