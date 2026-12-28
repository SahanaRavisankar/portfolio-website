import assert from 'node:assert/strict';
import { test } from 'node:test';
import { existsSync } from 'node:fs';
import { downloads } from '../../data/content.js';
import { runCommand } from './commands.js';

test('terminal commands', () => {
  assert.equal(runCommand([], '  WORK ').target, 'work');
  assert.equal(runCommand([], 'whoami').target, undefined);
  assert.equal(runCommand([], 'constructor').log[0].text, 'Unknown command. Type help.');
  assert.deepEqual(runCommand([{ text: 'x' }], 'clear').log, []);
  assert.deepEqual(runCommand([], '   ').log, []);
});

test('every download link has a file', () => {
  assert.equal(runCommand([], 'resume').target, 'downloads');
  for (const file of downloads.flatMap((d) => d.files)) assert.ok(existsSync(new URL(file.href)), file.href);
});
