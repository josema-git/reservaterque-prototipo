import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setup } from './helpers.js';
import { Caregiver } from '../src/domain/Caregiver.js';

test('HU-04: filtra los horarios por precio máximo', async () => {
  const { app, slot } = await setup();
  await app.repos.caregivers.save(new Caregiver({ id: 'cg_2', name: 'Cuidador', zone: 'Belén', services: ['paseo'], prices: { paseo: 40000 } }));
  const all = await app.availabilityService.search({ date: slot.date, service: 'paseo' });
  const cheap = await app.availabilityService.search({ date: slot.date, service: 'paseo', maxPrice: 30000 });
  assert.equal(all.length, 3);
  assert.equal(cheap.length, 2);
  assert.ok(cheap.every(({ caregiver }) => caregiver.priceFor('paseo') <= 30000));
});
