import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toMinutes, addDays } from '../src/shared/time.js';
import { formatCOP } from '../src/shared/format.js';
import { KeyedMutex } from '../src/shared/KeyedMutex.js';

test('HU-05: toMinutes convierte HH:MM a minutos del día', () => {
  assert.equal(toMinutes('00:00'), 0);
  assert.equal(toMinutes('07:30'), 450);
  assert.equal(toMinutes('23:59'), 1439);
});

test('HU-05: addDays cruza el cambio de mes y de año', () => {
  assert.equal(addDays('2026-11-30', 1), '2026-12-01');
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(addDays('2026-03-01', -1), '2026-02-28');
});

test('HU-05: formatCOP no muestra decimales', () => {
  assert.match(formatCOP(25000), /25\.000/);
  assert.doesNotMatch(formatCOP(25000), /,\d{2}$/);
});

test('HU-05: KeyedMutex ejecuta en orden las tareas de una misma clave', async () => {
  const mutex = new KeyedMutex();
  const order = [];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  await Promise.all([
    mutex.run('slot:1', async () => { await wait(20); order.push('a'); }),
    mutex.run('slot:1', async () => { order.push('b'); }),
  ]);
  assert.deepEqual(order, ['a', 'b']);
});
