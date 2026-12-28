import assert from 'node:assert/strict';
import { test } from 'node:test';
import { send } from './send.js';

const reply = (ok, success) => async () => ({ ok, json: async () => ({ success }) });

test('send reports success only when the service confirms it', async () => {
  assert.equal(await send(null, reply(true, true)), true);
  assert.equal(await send(null, reply(true, false)), false);
  assert.equal(await send(null, reply(false, true)), false);
  assert.equal(await send(null, async () => { throw new Error('offline'); }), false);
});
