import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const expected = 'u up? you flipped me for the cool side three times tonight, drooled on me, and still call this a committed relationship.';
test('writes the exact entry within 140 characters', () => {
  const outputDir = mkdtempSync(join(tmpdir(), 'entry-'));
  const run = spawnSync(process.execPath, [join(root, 'main.ts')], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir }, encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(readFileSync(join(outputDir, 'entry.txt'), 'utf8'), expected + '\n');
  assert.ok(expected.length <= 140, `${expected.length} chars`);
  assert.ok(expected.endsWith('.'), 'ends with a period');
  for (const cue of ['u up?', 'cool side', 'drooled']) assert.ok(expected.includes(cue), cue);
});
