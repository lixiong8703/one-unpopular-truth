import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one sentence, one unpopular truth, picked from 18 candidates
// by a pairwise knockout scored on the bounty's judge brief (a real
// one-sentence truth first, then rings true on sight, then says the thing
// people half know, then tight enough to repeat, then fresh).
const LINE =
  "The friend who says \"let me know if you need anything\" is offering a feeling, not help.";

// Gate self-check, mirroring the sealed scorer's caps: the file must be
// UTF-8 text of 1-200 characters, a single line, not only white space.
// The brief also caps the sentence at 25 words, so verify that too.
function verifyLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
  const words = line.trim().split(/\s+/).length;
  if (words > 25) {
    throw new Error(`entry must be at most 25 words, got ${words}`);
  }
}

verifyLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
