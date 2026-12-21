#!/usr/bin/env node
const path = require('path');
const { fromFile } = require('./src/findHabitablePlanets');

const file = process.argv[2] || path.join(__dirname, 'kepler_data.csv');

fromFile(file)
  .then((planets) => {
    console.table(planets);
    console.log(`${planets.length} habitable planets found`);
  })
  .catch((err) => {
    console.error('Could not read the Kepler data:', err.message);
    process.exitCode = 1;
  });
