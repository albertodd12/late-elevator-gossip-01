// Funniest One-Line Excuse for Being Late — entry (Node 22).
// Elevator collects gossip floor by floor; politeness prevents escape.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — the elevator stopped at every floor like it was collecting gossip, and I was too polite to interrupt.";

// Gate guard: UTF-8 text of 1-140 characters, one line.
if (LINE.trim().length === 0 || LINE.length > 140) {
  throw new Error(`entry.txt would fail the gate: ${LINE.length} characters`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry.txt would fail the gate: not one line");
}
if (!LINE.includes("collecting gossip")) {
  throw new Error("entry.txt would fail the brief: gossip beat missing");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; // judge reads entry.txt here
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
