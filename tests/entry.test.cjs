const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { test } = require('node:test');

test('entry.txt contains one nonempty line under 140 characters and a final newline', (t) => {
  const temp = mkdtempSync(join(tmpdir(), 'pitch-'));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const outputDir = join(temp, 'nested', 'output');

  execFileSync(process.execPath, [join(__dirname, '..', 'main.ts')], {
    env: { ...process.env, OUTPUT_DIR: outputDir },
  });

  const entry = readFileSync(join(outputDir, 'entry.txt'), 'utf8');
  assert.match(entry, /^[^\r\n]+\n$/);
  assert.ok([...entry.slice(0, -1)].length < 140);
});
