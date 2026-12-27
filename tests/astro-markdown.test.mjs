import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import test from 'node:test';

test('Starlight registers Markdown plugins without Astro deprecation warnings', () => {
  // Astro warns once per process, after integrations have updated the site config.
  const result = spawnSync(process.execPath, [
    '--input-type=module', '--eval', "import { sync } from 'astro'; await sync({});",
  ], {
    cwd: new URL('../', import.meta.url),
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
    encoding: 'utf8',
  });
  const output = result.stdout + result.stderr;
  assert.ifError(result.error);
  assert.equal(result.status, 0, output);
  assert.doesNotMatch(output, /markdown\.(?:remarkPlugins|rehypePlugins|remarkRehype).*deprecated/i);
});
