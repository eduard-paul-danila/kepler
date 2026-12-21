const fs = require('fs');
const { pipeline } = require('stream/promises');
const { Writable } = require('stream');
const { parse } = require('csv-parse');
const { isHabitablePlanet } = require('./habitability');

/**
 * Streams a NASA Exoplanet Archive CSV and keeps only the planets that look habitable.
 * The file is never loaded in memory as a whole: rows flow through the parser one by one.
 *
 * @param {NodeJS.ReadableStream} source CSV stream
 * @returns {Promise<Array<{name: string, insolation: number, radius: number}>>}
 */
async function findHabitablePlanets(source) {
  const planets = [];

  await pipeline(
    source,
    parse({ comment: '#', columns: true }),
    new Writable({
      objectMode: true,
      write(row, _encoding, done) {
        if (isHabitablePlanet(row)) {
          planets.push({
            name: row.kepler_name,
            insolation: Number(row.koi_insol),
            radius: Number(row.koi_prad),
          });
        }
        done();
      },
    }),
  );

  return planets;
}

function fromFile(path) {
  return findHabitablePlanets(fs.createReadStream(path));
}

module.exports = { findHabitablePlanets, fromFile };
