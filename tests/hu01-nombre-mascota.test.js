import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setup } from './helpers.js';

test('HU-01: rechaza un nombre de mascota vacío', async () => {
  const { app } = await setup();
  await assert.rejects(
    app.bookingService.requestBooking({ ownerId: 'own_1', petName: '   ', slotId: 'slot_a' }),
    { code: 'VALIDATION' },
  );
});

test('HU-01: rechaza nombres de más de 40 caracteres', async () => {
  const { app } = await setup();
  await assert.rejects(
    app.bookingService.requestBooking({ ownerId: 'own_1', petName: 'a'.repeat(41), slotId: 'slot_a' }),
    /máximo 40 caracteres/,
  );
});

test('HU-01: guarda el nombre sin espacios sobrantes', async () => {
  const { app } = await setup();
  const booking = await app.bookingService.requestBooking({ ownerId: 'own_1', petName: '  Luna  ', slotId: 'slot_a' });
  assert.equal(booking.petName, 'Luna');
});
