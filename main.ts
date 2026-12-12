// The Houseplant's Long Memory
// make.fun bounty entry — one line, passive-aggressive note from a
// neglected houseplant. Writes the line to entry.txt in the output
// directory (MAKEFUN_OUTPUT_DIR, default /output), the judged artifact.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised: "memorise" leans into the plant's long memory, the em dash
// lets the courtesy curdle, and "wonderfully hydrated" is the polite
// compliment that does the cutting.
const line =
  'No trouble at all — my drooping leaves have had weeks to memorise you drinking water three feet away, and you looked wonderfully hydrated.';

console.log(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
