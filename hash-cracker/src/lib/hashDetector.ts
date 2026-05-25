// ─────────────────────────────────────────────
//  Hash detection & security assessment logic
// ─────────────────────────────────────────────

import type { Confidence, HashTypeResult, SecurityAssessment, SecurityRating } from "../types";

interface HashRule {
  type: string;
  confidence: Confidence;
  desc: string;
  match: (h: string) => boolean;
}

const RULES: HashRule[] = [
  // ── Length + hex ──────────────────────────────────────────────────────────
  { type: "MD5",         confidence: "HIGH",     desc: "Message Digest 5 — 128-bit. Cryptographically broken; collision attacks trivial.",     match: h => h.length === 32  && isHex(h) },
  { type: "NTLM",        confidence: "POSSIBLE",  desc: "Windows NT LAN Manager — same length as MD5, used for Windows authentication.",        match: h => h.length === 32  && isHex(h) },
  { type: "LM",          confidence: "POSSIBLE",  desc: "LAN Manager — legacy Windows (pre-Vista). Split DES, extremely weak.",                 match: h => h.length === 32  && isHex(h) },
  { type: "MySQL323",    confidence: "POSSIBLE",  desc: "Old MySQL (<4.1) password hash. Extremely weak, do not use.",                          match: h => h.length === 32  && isHex(h) },
  { type: "SHA1",        confidence: "HIGH",      desc: "Secure Hash Algorithm 1 — 160-bit. Deprecated; collision attacks demonstrated.",       match: h => h.length === 40  && isHex(h) },
  { type: "MySQL5",      confidence: "POSSIBLE",  desc: "MySQL 4.1+ — double SHA1 with no salt.",                                              match: h => h.length === 40  && isHex(h) },
  { type: "SHA224",      confidence: "HIGH",      desc: "SHA-2 family, 224-bit truncation. Rarely used in practice.",                           match: h => h.length === 56  && isHex(h) },
  { type: "SHA256",      confidence: "HIGH",      desc: "SHA-2 family, 256-bit. Current web standard — adequate without salting.",              match: h => h.length === 64  && isHex(h) },
  { type: "Keccak-256",  confidence: "POSSIBLE",  desc: "Ethereum-style Keccak (pre-standard SHA3). Common in blockchain contexts.",            match: h => h.length === 64  && isHex(h) },
  { type: "SHA384",      confidence: "HIGH",      desc: "SHA-2 family, 384-bit. Stronger variant, less commonly seen.",                         match: h => h.length === 96  && isHex(h) },
  { type: "SHA512",      confidence: "HIGH",      desc: "SHA-2 family, 512-bit. Strongest SHA-2 variant.",                                     match: h => h.length === 128 && isHex(h) },
  { type: "Whirlpool",   confidence: "POSSIBLE",  desc: "Whirlpool — ISO standardised 512-bit hash. Uncommon.",                                match: h => h.length === 128 && isHex(h) },
  { type: "CRC32",       confidence: "HIGH",      desc: "CRC32 — cyclic redundancy check. Not a cryptographic hash. Purely for data integrity.", match: h => h.length === 8   && isHex(h) },
  // ── Prefixed formats ──────────────────────────────────────────────────────
  { type: "bcrypt",      confidence: "HIGH",      desc: "Adaptive password hash with cost factor. Designed for passwords — intentionally slow.", match: h => /^\$2[ayb]\$/.test(h) && h.length >= 60 },
  { type: "MD5-crypt",   confidence: "HIGH",      desc: "Unix MD5-crypt ($1$). Salted but outdated — superseded by SHA-crypt.",                 match: h => h.startsWith("$1$") },
  { type: "SHA256-crypt",confidence: "HIGH",      desc: "Unix SHA-256-crypt ($5$). Salted + iterated. Reasonable for system passwords.",        match: h => h.startsWith("$5$") },
  { type: "SHA512-crypt",confidence: "HIGH",      desc: "Unix SHA-512-crypt ($6$). Modern Linux default (/etc/shadow).",                        match: h => h.startsWith("$6$") },
  { type: "Argon2",      confidence: "HIGH",      desc: "Memory-hard password hash — PHC winner. Current best practice for passwords.",         match: h => /^\$argon2/.test(h) },
  { type: "scrypt",      confidence: "HIGH",      desc: "Memory-hard key derivation function. Used in litecoin and modern systems.",            match: h => /^\$s0\$/.test(h) },
];

function isHex(h: string): boolean {
  return /^[0-9a-f]+$/.test(h);
}

// ─────────────────────────────────────────────
//  Public API
// ─────────────────────────────────────────────

/** Returns all matching hash type candidates, most likely first. */
export function detectHashTypes(rawHash: string): HashTypeResult[] {
  const h = rawHash.trim().toLowerCase();
  const matches = RULES.filter(r => r.match(h)).map(({ type, confidence, desc }) => ({ type, confidence, desc }));

  if (matches.length === 0) {
    return [{ type: "UNKNOWN", confidence: "LOW", desc: "Unrecognised format — may be custom, truncated, or unsupported." }];
  }

  // Deduplicate — only return the first occurrence of each type
  const seen = new Set<string>();
  return matches.filter(m => { if (seen.has(m.type)) return false; seen.add(m.type); return true; });
}

const WEAK_TYPES     = new Set(["MD5","SHA1","LM","MySQL323","CRC32","DES-crypt","NTLM","MySQL5"]);
const MODERATE_TYPES = new Set(["SHA224","SHA256","MD5-crypt","Keccak-256"]);
const STRONG_TYPES   = new Set(["SHA384","SHA512","bcrypt","SHA256-crypt","SHA512-crypt","Argon2","Whirlpool","scrypt"]);

/** Assesses the security strength of a detected hash type. */
export function assessSecurity(type: string): SecurityAssessment {
  const rating: SecurityRating =
    WEAK_TYPES.has(type)     ? "WEAK"     :
    MODERATE_TYPES.has(type) ? "MODERATE" :
    STRONG_TYPES.has(type)   ? "STRONG"   : "UNKNOWN";

  const messages: Record<SecurityRating, string> = {
    WEAK:     `${type} is cryptographically broken. Trivially reversible. Never use for password storage.`,
    MODERATE: `${type} provides adequate bit strength but lacks adaptive work factor. Prefer bcrypt or Argon2 for passwords.`,
    STRONG:   `${type} includes adaptive cost factor or sufficient bit strength for secure password storage.`,
    UNKNOWN:  `Security rating unavailable for this hash type.`,
  };

  return { rating, message: messages[rating] };
}

/** Returns true if a dictionary attack is feasible against this hash type. */
export function isAttackFeasible(type: string): boolean {
  const noAttack = new Set(["bcrypt","SHA256-crypt","SHA512-crypt","MD5-crypt","Argon2","scrypt","UNKNOWN"]);
  return !noAttack.has(type);
}
