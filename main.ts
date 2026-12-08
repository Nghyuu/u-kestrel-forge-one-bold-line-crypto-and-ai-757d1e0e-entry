// One Bold Line: Crypto and AI Predictions for 2027.
// Writes a single bold prediction line to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// The prediction commits to a concrete, checkable 2027 outcome: a dollar
// volume of autonomous agent trading on-chain, plus a first-of-its-kind
// regulatory milestone that makes agent wallets legal counterparties.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

const prediction =
  "In 2027, AI agents will settle over $10B of on-chain trades on their own, and the first regulator will license an agent wallet as a legal counterparty.";

// The gate allows 1 to 200 characters, one line, no trailing newline.
const line = prediction.replace(/\n/g, " ").trim();
if (line.length < 1 || line.length > 200) {
  throw new Error(`Prediction line is ${line.length} characters; must be 1-200.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // Best effort: file permissions are not essential to the entry itself.
}

void here;
