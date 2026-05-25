import type { BreachItem } from "../lib/breachData";

interface Props {
  breach: BreachItem;
}

export function BreachCard({ breach }: Props) {
  const severityColors = {
    CRITICAL: {
      color: "var(--red)",
      background: "var(--red-10)",
      border: "0.5px solid rgba(255, 68, 85, 0.25)"
    },
    HIGH: {
      color: "var(--amber)",
      background: "rgba(255, 184, 0, 0.1)",
      border: "0.5px solid rgba(255, 184, 0, 0.25)"
    },
    MEDIUM: {
      color: "var(--blue)",
      background: "rgba(77, 166, 255, 0.1)",
      border: "0.5px solid rgba(77, 166, 255, 0.25)"
    }
  };

  const badgeStyle = severityColors[breach.severity];

  return (
    <div 
      className="breach-card" 
      style={{
        background: "var(--surface-2)",
        border: "0.5px solid var(--border)",
        borderRadius: "var(--radius-md)",
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        transition: "all 0.15s ease",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3 style={{ fontFamily: "var(--mono)", fontSize: "14px", fontWeight: 700, color: "var(--text)" }}>
          {breach.company} — <span style={{ color: "var(--green)" }}>{breach.year}</span>
        </h3>
        <span 
          style={{
            fontFamily: "var(--mono)",
            fontSize: "10px",
            fontWeight: 700,
            padding: "2px 8px",
            borderRadius: "4px",
            letterSpacing: "0.05em",
            ...badgeStyle
          }}
        >
          {breach.severity}
        </span>
      </div>

      <div 
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
          gap: "12px",
          fontSize: "11px",
          fontFamily: "var(--mono)",
          borderTop: "0.5px solid var(--border)",
          borderBottom: "0.5px solid var(--border)",
          padding: "12px 0",
        }}
      >
        <div>
          <div style={{ color: "var(--text-muted)", fontSize: "9px", letterSpacing: "0.08em", marginBottom: "4px" }}>LEAKED PASSWORDS</div>
          <div style={{ color: "var(--text)", fontWeight: 500 }}>{breach.passwordsLeaked}</div>
        </div>
        <div>
          <div style={{ color: "var(--text-muted)", fontSize: "9px", letterSpacing: "0.08em", marginBottom: "4px" }}>ALGORITHM</div>
          <div style={{ color: "var(--text)", fontWeight: 500 }}>{breach.algorithm}</div>
        </div>
        <div>
          <div style={{ color: "var(--text-muted)", fontSize: "9px", letterSpacing: "0.08em", marginBottom: "4px" }}>TIME TO CRACK</div>
          <div style={{ color: "var(--text)", fontWeight: 500 }}>{breach.timeToCrack}</div>
        </div>
      </div>

      <div>
        <div style={{ fontFamily: "var(--mono)", color: "var(--text-muted)", fontSize: "9px", letterSpacing: "0.08em", marginBottom: "4px" }}>WHAT WENT WRONG</div>
        <p style={{ fontSize: "12px", color: "#bbb", lineHeight: "1.5", fontFamily: "var(--sans)" }}>
          {breach.whatWentWrong}
        </p>
      </div>
    </div>
  );
}
