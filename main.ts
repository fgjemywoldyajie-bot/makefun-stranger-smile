// Entry for make.fun — writes the judged artifact to /output/entry.txt.
// One sentence: a stranger's smile, framed as a grandmother's pocket remedy.
// Voice: warm, a little whimsical, genuinely kind — no punchline at anyone's expense.
// Deterministic: no network, no randomness, no clock. The same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT: string = "Your smile looks like the one my grandma kept in her pocket for bad days — the kind that makes strangers feel like old friends who just haven't met yet.";
// Guard: the gate requires 1–280 UTF-8 chars, one sentence, no links.
if (TEXT.length < 1 || TEXT.length > 280 || TEXT.includes("\n")) {
  throw new Error("entry text fails the gate: length " + TEXT.length);
}
const outDir: string = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log("wrote entry.txt (" + TEXT.length + " chars)");
