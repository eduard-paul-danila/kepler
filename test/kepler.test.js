const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { Readable } = require('stream');
const { isHabitablePlanet } = require('../src/habitability');
const { findHabitablePlanets, fromFile } = require('../src/findHabitablePlanets');

const planet = (overrides) => ({ koi_disposition: 'CONFIRMED', koi_insol: '1', koi_prad: '1', ...overrides });

test('accepts an Earth-like confirmed planet', () => {
  assert.equal(isHabitablePlanet(planet()), true);
});

test('rejects unconfirmed, too hot, too cold or too large planets', () => {
  assert.equal(isHabitablePlanet(planet({ koi_disposition: 'CANDIDATE' })), false);
  assert.equal(isHabitablePlanet(planet({ koi_insol: '1.5' })), false);
  assert.equal(isHabitablePlanet(planet({ koi_insol: '0.2' })), false);
  assert.equal(isHabitablePlanet(planet({ koi_prad: '2' })), false);
});

test('streams a CSV, skipping comment lines', async () => {
  const csv = [
    '# produced by a test',
    'kepler_name,koi_disposition,koi_insol,koi_prad',
    'Kepler-A b,CONFIRMED,0.9,1.1',
    'Kepler-B c,FALSE POSITIVE,0.9,1.1',
    'Kepler-C d,CONFIRMED,3.2,1.1',
  ].join('\n');

  const planets = await findHabitablePlanets(Readable.from([csv]));
  assert.deepEqual(planets, [{ name: 'Kepler-A b', insolation: 0.9, radius: 1.1 }]);
});

test('finds the 8 habitable planets in the real NASA dataset', async () => {
  const planets = await fromFile(path.join(__dirname, '..', 'kepler_data.csv'));
  assert.equal(planets.length, 8);
});
