// Check The Oil — a dad text in one line.
//
// The joke is the compression: a whole dad phone call squeezed
// into one text. It opens with the famous one-letter reply,
// then stacks the three orders every dad issues (eat, check
// the oil, call when you get there), and closes by threatening
// a sequel nobody asked for. Each clause is shorter than the
// worry behind it, which is exactly how dads text: the love
// is in the checklist, never in the punctuation.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  "K. Also your mother says eat. And check the oil. " +
  "And call when you get there. And that's my whole speech, " +
  "don't make me add a sequel.";

// The bounty gate allows at most 160 characters on one line;
// checking here means an over-long edit fails locally, in the
// open, instead of quietly scoring zero at grading time.
const cap = 160;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

// The grader reads /output/entry.txt; local runs may redirect
// the directory so a test never needs root-owned paths.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
