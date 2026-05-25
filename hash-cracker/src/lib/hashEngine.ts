// ─────────────────────────────────────────────
//  Hash computation engine
//  Uses browser SubtleCrypto for SHA variants,
//  pure-TS MD5 for everything else.
// ─────────────────────────────────────────────

import { md5 } from "./md5";

type SupportedAlgo = "SHA-1" | "SHA-224" | "SHA-256" | "SHA-384" | "SHA-512";

async function subtle(algo: SupportedAlgo, str: string): Promise<string> {
  const buf = await crypto.subtle.digest(algo, new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf))
    .map(b => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Compute the hash of `input` for the given `hashType`.
 * Returns null for types we cannot compute (bcrypt, Argon2, etc.)
 */
export async function computeHash(hashType: string, input: string): Promise<string | null> {
  switch (hashType) {
    case "MD5":
    case "NTLM":
    case "LM":
    case "MySQL323":
      return md5(input);

    case "SHA1":
    case "MySQL5":
      return subtle("SHA-1", input);

    case "SHA224":
      return subtle("SHA-224", input);

    case "SHA256":
    case "Keccak-256":
      return subtle("SHA-256", input);

    case "SHA384":
      return subtle("SHA-384", input);

    case "SHA512":
    case "Whirlpool":
      return subtle("SHA-512", input);

    // Cannot compute in-browser without a native library
    case "bcrypt":
    case "MD5-crypt":
    case "SHA256-crypt":
    case "SHA512-crypt":
    case "Argon2":
    case "scrypt":
    case "CRC32":
    default:
      return null;
  }
}
