import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scheduleAgenda } from '../src/data/schedule.mjs';

test('calculates consecutive sessions and breaks without losing presenter overrides', () => {
  const items = scheduleAgenda({
    startTime: '09:50',
    items: [
      { title: 'Session', minutes: 25, presenter: 'Facilitator' },
      { title: 'Break', minutes: 15, type: 'break' },
    ],
  });
  assert.deepEqual(items.map(({ start, end }) => [start, end]), [['09:50', '10:15'], ['10:15', '10:30']]);
  assert.equal(items[0].presenter, 'Facilitator');
});

test('rejects invalid times, durations and a schedule crossing midnight', () => {
  assert.throws(() => scheduleAgenda({ startTime: '9:00', items: [] }), /HH:MM/);
  assert.throws(() => scheduleAgenda({ startTime: '09:00', items: [{ title: 'Session', minutes: 0 }] }), /positive/);
  assert.throws(() => scheduleAgenda({ startTime: '23:50', items: [{ title: 'Session', minutes: 15 }] }), /midnight/);
});
