import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const [agents, readme] = await Promise.all([
  readFile(new URL('../AGENTS.md', import.meta.url), 'utf8'),
  readFile(new URL('../README.md', import.meta.url), 'utf8')
]);

test('homepage AGENTS.md identifies its ForgeKit template and workflow foundations', () => {
  assert.match(agents, /ForgeKit.*Project AI Agent Instructions template/);
  assert.match(agents, /ForgeKit.*First Project Workflow/);
  assert.match(agents, /adapted implementation, not a verbatim copy/);
  assert.match(agents, /No file, branch, issue, pull request, release or deployment.*changed/s);
  assert.match(readme, /agent-instructions template/);
});

test('homepage agent instructions keep every linked project read-only', () => {
  assert.match(agents, /only repository agents may modify for homepage work/);
  assert.match(agents, /Treat every linked project repository and deployed project application as read-only/);
  assert.match(agents, /GitHub Pages is the only production host/);
  assert.match(agents, /Keep ForgeKit featured first/);
  assert.match(agents, /Physical Android\/iOS testing and manual screen-reader testing are explicitly deferred/);
});

test('homepage agent instructions define a verifiable completion standard', () => {
  assert.match(agents, /## Definition of done/);
  for (const expected of [
    'smallest complete change',
    'automated tests',
    'GitHub Pages deployment',
    'post-deployment',
    'Not tested'
  ]) {
    assert.ok(agents.includes(expected), 'Missing definition-of-done requirement: ' + expected);
  }
});
