export interface BreachItem {
  id: string;
  company: string;
  year: number;
  passwordsLeaked: string;
  algorithm: string;
  timeToCrack: string;
  whatWentWrong: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM";
}

export const BREACH_TIMELINE: BreachItem[] = [
  {
    id: "rockyou-2009",
    company: "RockYou",
    year: 2009,
    passwordsLeaked: "32 million",
    algorithm: "MD5, no salt",
    timeToCrack: "cracked in under 1 hour by researchers",
    whatWentWrong: "Stored plaintext AND MD5 with no salt. Largest breach of its time.",
    severity: "CRITICAL",
  },
  {
    id: "linkedin-2012",
    company: "LinkedIn",
    year: 2012,
    passwordsLeaked: "6.5 million",
    algorithm: "SHA1, no salt",
    timeToCrack: "cracked within days",
    whatWentWrong: "Used SHA1 without salting. All identical passwords had identical hashes.",
    severity: "CRITICAL",
  },
  {
    id: "adobe-2013",
    company: "Adobe",
    year: 2013,
    passwordsLeaked: "153 million",
    algorithm: "3DES (encryption, not hashing)",
    timeToCrack: "cracked via crossword-puzzle attack",
    whatWentWrong: "Used encryption instead of hashing. Password hints stored in plaintext next to hashes.",
    severity: "CRITICAL",
  },
  {
    id: "ashley-madison-2015",
    company: "Ashley Madison",
    year: 2015,
    passwordsLeaked: "36 million",
    algorithm: "bcrypt + MD5 hybrid",
    timeToCrack: "bcrypt safe, MD5 portion cracked",
    whatWentWrong: "Mixed bcrypt (safe) with MD5 for 'speed'. The MD5 hashes were all cracked.",
    severity: "HIGH",
  },
  {
    id: "myspace-2016",
    company: "MySpace",
    year: 2016,
    passwordsLeaked: "360 million",
    algorithm: "SHA1, no salt",
    timeToCrack: "cracked quickly",
    whatWentWrong: "Ancient SHA1 hashes from 2008 data finally leaked. No salting meant rainbow tables worked perfectly.",
    severity: "CRITICAL",
  },
  {
    id: "collection-1-2019",
    company: "Collection #1",
    year: 2019,
    passwordsLeaked: "773 million records",
    algorithm: "mixed algorithms",
    timeToCrack: "majority cracked",
    whatWentWrong: "Aggregated breach. Contained hashes from dozens of previous leaks, many already cracked.",
    severity: "HIGH",
  },
  {
    id: "zynga-2019",
    company: "Zynga",
    year: 2019,
    passwordsLeaked: "218 million",
    algorithm: "SHA1, no salt",
    timeToCrack: "cracked rapidly",
    whatWentWrong: "Game company stored SHA1 without salt. Gamers' passwords reused across other platforms.",
    severity: "HIGH",
  },
  {
    id: "canva-2019",
    company: "Canva",
    year: 2019,
    passwordsLeaked: "137 million",
    algorithm: "bcrypt",
    timeToCrack: "mostly safe",
    whatWentWrong: "Used bcrypt correctly. One of the few large breaches where passwords were largely protected.",
    severity: "MEDIUM",
  },
];

export interface LeakedHashInfo {
  password: string;
  source: string;
}

// 40 famous leaked MD5 hashes of common passwords from RockYou list
export const FAMOUS_LEAKED_HASHES: Record<string, LeakedHashInfo> = {
  "e10adc3949ba59abbe56e057f20f883e": { password: "123456", source: "RockYou 2009" },
  "5f4dcc3b5aa765d61d8327deb882cf99": { password: "password", source: "RockYou 2009" },
  "25f9e794323b453885f5181f1b624d0b": { password: "123456789", source: "RockYou 2009" },
  "726d689018e7e102b7d1e44f83cfd50d": { password: "12345678", source: "RockYou 2009" },
  "827ccb0eea8a706c4c34a16891f84e7b": { password: "12345", source: "RockYou 2009" },
  "d8578edf8458ce06fbc5bb76a58c5ca4": { password: "qwerty", source: "RockYou 2009" },
  "e807f1fcf82d132f9bb018ca6738a19f": { password: "1234567890", source: "RockYou 2009" },
  "f3abb86bd34cf4d52698f14c0da1dc60": { password: "1234567", source: "RockYou 2009" },
  "5f2467d024b45579b29e06180a9d9494": { password: "iloveyou", source: "RockYou 2009" },
  "96e79218965eb72c92a549dd5a330112": { password: "111111", source: "RockYou 2009" },
  "4297f44b13955235245b2497399d7a93": { password: "123123", source: "RockYou 2009" },
  "42b4742a048742cf6f76e33ec27b5797": { password: "12345678901", source: "RockYou 2009" },
  "74ff8961726a457494f1ffc47fcf6456": { password: "dragon", source: "RockYou 2009" },
  "67c51478abf86e9f29107936a7eb4232": { password: "letmein", source: "RockYou 2009" },
  "40be4e59b9a2a2b5dffb918c0e86b3d7": { password: "welcome", source: "RockYou 2009" },
  "8e16972620f4c39e248bcf6274092b77": { password: "matthew", source: "RockYou 2009" },
  "d690a6e03de077b310ebdf289459f20e": { password: "monkey", source: "RockYou 2009" },
  "4cb9c8a8048fd0229447c9b8811240b5": { password: "football", source: "RockYou 2009" },
  "2be139df38740c4974f141154c153835": { password: "charlie", source: "RockYou 2009" },
  "8cf64731f82d1264c70d4218ebf1b34e": { password: "princess", source: "RockYou 2009" },
  "21232f297a57a5a743894a0e4a801fc3": { password: "admin", source: "RockYou 2009 / Default" },
  "d1b7d53fdfc746ab274b706c051a84f3": { password: "rockyou", source: "RockYou 2009" },
  "3bf1114a80d4c728e9323c280e556488": { password: "shadow", source: "RockYou 2009" },
  "96245050f2fb16f21789c629fb8119eb": { password: "superman", source: "RockYou 2009" },
  "678d46db157fae1d51a9bfd79122c346": { password: "jessica", source: "RockYou 2009" },
  "d53d712f5a8c9f5d34cae965f7c3c2e4": { password: "nicole", source: "RockYou 2009" },
  "b9f3d5612efde3be1d4cf41bc5b53d10": { password: "beautiful", source: "RockYou 2009" },
  "aa4c6a964d420f188360d5bfa780d603": { password: "daniel", source: "RockYou 2009" },
  "83f211516e889a74f4b449f85c1e7a68": { password: "soccer", source: "RockYou 2009" },
  "061d41870fa45512726359f13e71d49e": { password: "cookie", source: "RockYou 2009" },
  "11e2f7596ff18182b881518f8e910242": { password: "amanda", source: "RockYou 2009" },
  "9e472a11b6088f11b6b553655160fa11": { password: "jennifer", source: "RockYou 2009" },
  "03071ff15202685799797204f11466de": { password: "starwars", source: "RockYou 2009" },
  "9e1c0d48f9d8544e3111b7d5982e5699": { password: "mustang", source: "RockYou 2009" },
  "124806a64f52e505ad42861e6878b301": { password: "killer", source: "RockYou 2009" },
  "a63b2f67977462c1404c00424564c785": { password: "baseball", source: "RockYou 2009" },
  "bb14125f190e2b4f53580579e02c63eb": { password: "computer", source: "RockYou 2009" },
  "e4a3070444356ec39d5b4a4504179e8e": { password: "cheerleader", source: "RockYou 2009" },
  "69ab82eb0d39e7631317efc85fe97aa9": { password: "tiffany", source: "RockYou 2009" },
  "55f3089d7fa9a930a08e154f85e50db2": { password: "championship", source: "RockYou 2009" },
};
