// Design notes for this entry:
// - Counting the cool-side flips gives the pillow a specific grievance
//   with a number in it, which reads like a real 12 a.m. text.
// - "Committed relationship" is the last beat, so the closing period
//   snaps the punchline shut instead of trailing off.
// Revision notes (second pass):
// - Lowercase throughout keeps the text-message voice; capitalising
//   would make the pillow sound like it drafted the complaint.
// - Three flips is the right count: one is an accident, three is a
//   pattern the pillow is entitled to bring up at midnight.
// Your Pillow Texts You at Midnight: one short funny line ending with
// a period, at most 140 characters, written to /output/entry.txt. The
// "u up?" opener sets the midnight-text voice, and the cool-side flips
// plus drool make it a complaint only a pillow could send.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  'u up? you flipped me for the cool side three times tonight, drooled on me, and still call this a committed relationship.';
const cap = 140;
if (!entry.endsWith('.')) throw new Error('Pillow text must finish with a period.');
if (entry.length > cap) {
  throw new Error(`Entry is ${entry.length} characters, over the ${cap}-character cap.`);
}

for (const cue of ['u up?', 'cool side', 'committed relationship']) {
  if (!entry.includes(cue)) throw new Error(`Pillow text is missing the ${cue} cue.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
