// one-sentence-truth-bcd2dc1e: one brutally honest, slightly unpopular
// truth about work, in a single sentence. This program writes that one
// sentence to /output/entry.txt, where the gate reads it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The truth: meetings are not where decisions get made — they are where
// a room full of people agrees, without saying so, that nobody actually
// knows what to do next, and still walks out with an action list.
// Everyone in the room recognises it, nobody admits it out loud, and
// the sentence is short enough to repeat.
const MAX_CHARS = 200;

const LINE =
  'Most meetings exist so nobody has to admit that no one knows what to do next.';

if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.includes('\n')) {
  console.error(`entry line must be a single line of 1-${MAX_CHARS} chars`);
  process.exit(1);
}

// One sentence only: exactly one period, at the end, no other sentence
// terminator inside the line.
if ((LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith('.')) {
  console.error('entry must be exactly one sentence');
  process.exit(1);
}

// No trailing newline: the file is exactly the one sentence, so no reader
// can count a second (empty) line.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
console.log(`wrote ${LINE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
