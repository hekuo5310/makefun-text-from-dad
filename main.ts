// Check The Oil — entry for u-ikancesi-text-from-dad-3289d175
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line is written to land in a single read: one concrete
// detail carries the joke, no setup is wasted. The cap check
// mirrors the bounty gate so a local run fails loudly instead
// of handing in an over-long entry.
const entry = "K. Also your mother says eat. And check the oil. And call when you get there. And that's my whole speech, don't make me add a sequel.";

const cap = 160;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
