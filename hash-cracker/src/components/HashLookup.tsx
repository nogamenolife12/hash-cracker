import { useState } from "react";
import type { KeyboardEvent } from "react";
import { Search, ShieldAlert, ShieldCheck } from "lucide-react";
import { detectHashTypes, assessSecurity } from "../lib/hashDetector";
import { FAMOUS_LEAKED_HASHES } from "../lib/breachData";

export function HashLookup() {
  const [inputHash, setInputHash] = useState("");
  const [result, setResult] = useState<{
    searched: boolean;
    found: boolean;
    password?: string;
    source?: string;
    detectedType: string;
    securityRating: string;
    securityMessage: string;
  } | null>(null);

  function handleCheck() {
    const cleanHash = inputHash.trim().toLowerCase();
    if (!cleanHash) return;

    const detections = detectHashTypes(cleanHash);
    const primary = detections[0];
    const security = assessSecurity(primary.type);
    const leakInfo = FAMOUS_LEAKED_HASHES[cleanHash];

    setResult({
      searched: true,
      found: !!leakInfo,
      password: leakInfo?.password,
      source: leakInfo?.source,
      detectedType: primary.type,
      securityRating: security.rating,
      securityMessage: security.message,
    });
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      handleCheck();
    }
  }

  const ratingColors = {
    WEAK: "var(--red)",
    MODERATE: "var(--amber)",
    STRONG: "var(--green)",
    UNKNOWN: "var(--text-muted)",
  };

  return (
    <div 
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "14px",
        marginTop: "10px",
      }}
    >
      <h2 
        style={{
          fontFamily: "var(--mono)",
          fontSize: "12px",
          color: "var(--green)",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        Check a Hash Against Known Leaks
      </h2>

      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        <span className="prompt-sym" style={{ fontFamily: "var(--mono)" }}>$</span>
        <input
          type="text"
          className="hash-input"
          value={inputHash}
          onChange={(e) => setInputHash(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="paste hash to lookup (e.g. 5f4dcc3b5aa765d61d8327deb882cf99)..."
          spellCheck={false}
          autoComplete="off"
          style={{ flex: 1 }}
        />
        <button
          className="btn btn-primary"
          onClick={handleCheck}
          disabled={!inputHash.trim()}
          style={{ display: "flex", alignItems: "center", gap: "6px" }}
        >
          <Search size={14} /> Check
        </button>
      </div>

      {result && result.searched && (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "4px" }}>
          {result.found ? (
            <div 
              style={{
                background: "var(--red-10)",
                border: "0.5px solid var(--red)",
                borderRadius: "var(--radius-md)",
                padding: "14px",
                display: "flex",
                gap: "12px",
                alignItems: "flex-start",
              }}
            >
              <ShieldAlert size={20} style={{ color: "var(--red)", flexShrink: 0, marginTop: "2px" }} />
              <div style={{ fontFamily: "var(--mono)", fontSize: "12px" }}>
                <div style={{ color: "var(--red)", fontWeight: 700, fontSize: "13px", marginBottom: "6px" }}>
                  FOUND IN BREACH DATA
                </div>
                <div style={{ color: "var(--text)", marginBottom: "4px" }}>
                  <span style={{ color: "var(--text-muted)" }}>Plaintext Password:</span>{" "}
                  <span style={{ color: "var(--green)", fontWeight: 600 }}>{result.password}</span>
                </div>
                <div style={{ color: "var(--text)" }}>
                  <span style={{ color: "var(--text-muted)" }}>Breach Source:</span>{" "}
                  <span>{result.source}</span>
                </div>
              </div>
            </div>
          ) : (
            <div 
              style={{
                background: "var(--green-10)",
                border: "0.5px solid var(--green)",
                borderRadius: "var(--radius-md)",
                padding: "14px",
                display: "flex",
                gap: "12px",
                alignItems: "flex-start",
              }}
            >
              <ShieldCheck size={20} style={{ color: "var(--green)", flexShrink: 0, marginTop: "2px" }} />
              <div style={{ fontFamily: "var(--mono)", fontSize: "12px" }}>
                <div style={{ color: "var(--green)", fontWeight: 700, fontSize: "13px", marginBottom: "6px" }}>
                  NOT IN KNOWN BREACH SAMPLES
                </div>
                <p style={{ color: "#bbb", lineHeight: "1.4" }}>
                  This hash was not found in our database of famous leaks. Please note that this lookup uses a small sample database (top 40 common leaks) and does not guarantee the hash is globally safe.
                </p>
              </div>
            </div>
          )}

          {/* Algorithm Info & Security Rating */}
          <div 
            style={{
              background: "rgba(20, 20, 20, 0.4)",
              border: "0.5px solid var(--border)",
              borderRadius: "var(--radius-md)",
              padding: "14px",
              fontFamily: "var(--mono)",
              fontSize: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
              <div>
                <span style={{ color: "var(--text-muted)" }}>Detected Algorithm:</span>{" "}
                <span style={{ color: "var(--text)", fontWeight: 600 }}>{result.detectedType}</span>
              </div>
              <div>
                <span style={{ color: "var(--text-muted)" }}>Security Rating:</span>{" "}
                <span 
                  style={{ 
                    color: ratingColors[result.securityRating as keyof typeof ratingColors] || "var(--text)", 
                    fontWeight: 700 
                  }}
                >
                  {result.securityRating}
                </span>
              </div>
            </div>
            <div style={{ borderTop: "0.5px solid var(--border)", paddingTop: "8px", color: "#bbb", fontSize: "11px", lineHeight: "1.5" }}>
              {result.securityMessage}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
