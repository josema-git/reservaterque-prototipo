import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toCsv } from '../src/shared/csv.js';
import { setup } from './helpers.js';

test('HU-03: escapa comas, comillas y saltos de línea', () => {
  const csv = toCsv(['a', 'b'], [['Luna, la gata', 'dice "miau"'], ['línea\nnueva', 5]]);
  assert.equal(csv, 'a,b\r\n"Luna, la gata","dice ""miau"""\r\n"línea\nnueva",5');
});

test('HU-03: el CSV incluye encabezados y una fila por reserva', async () => {
  const { app } = await setup();
  await app.bookingService.requestBooking({ ownerId: 'own_1', petName: 'Toby', slotId: 'slot_a' });
  const lines = (await app.reportService.bookingsCsv()).split('\r\n');
  assert.equal(lines[0], 'id,servicio,mascota,cuidador,fecha,hora,valor,estado,reembolso');
  assert.equal(lines.length, 2);
  assert.match(lines[1], /Paseo,Toby,Cuidadora,/);
  assert.match(lines[1], /Esperando pago,0$/);
});
