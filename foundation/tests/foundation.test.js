import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { localDateKey, localWeekKey, timerRemaining, createTaskAdapter } from '../shared/core.js';
import { readStore, writeStore, validatePreferences } from '../shared/store.js';

test('local dates and wall-clock timers', () => {
  assert.equal(localDateKey(new Date(2026, 11, 31)), '2026-12-31');
  assert.equal(localWeekKey(new Date(2027, 0, 3)), '2026-12-28');
  assert.equal(timerRemaining({ deadline: 1000 }, 1200), 0);
  assert.equal(timerRemaining({ deadline: null, remainingMs: 500 }), 500);
});

test('store validates, persists and rejects stale writes', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'komorebi-test-'));
  try {
    assert.equal(readStore(root, 'preferences', validatePreferences), null);
    writeStore(root, 'preferences', { clock: { scale: 1 } }, 0, validatePreferences);
    assert.equal(readStore(root, 'preferences', validatePreferences).revision, 1);
    assert.throws(() => writeStore(root, 'preferences', {}, 0, validatePreferences), /conflict/);
    assert.throws(() => writeStore(root, 'preferences', { clock: { scale: -1 } }, 1, validatePreferences));
    fs.writeFileSync(path.join(root, 'preferences.json'), '{');
    assert.throws(() => writeStore(root, 'preferences', {}, 1, validatePreferences));
    assert.equal(fs.readFileSync(path.join(root, 'preferences.json'), 'utf8'), '{');
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('task adapter reports disconnection and validates writes', async () => {
  const adapter = createTaskAdapter();
  assert.equal((await adapter.read()).status, 'disconnected');
  await assert.rejects(adapter.setCompletion({ id: 'x', completed: true }));
});
