import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Toddler's One-Line Negotiation: one line, at most 120 characters,
// spoken by a toddler negotiating one more story page with a parent.
// The joke is the child's logic: he blinked during the jump, so in his
// reality Froggy never landed and is still waiting up there.
const line =
  "One more page, please. I blinked when Froggy jumped, so he didn't land yet — he's still up there waiting.";

if (line.length < 1 || line.length > 120 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-120 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
