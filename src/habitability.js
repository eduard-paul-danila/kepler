// Rough "Earth-like" criteria, following the Kepler habitable-zone heuristics:
// - the planet is a confirmed exoplanet,
// - it receives between 0.36 and 1.11 times the light Earth gets (koi_insol),
// - it is smaller than 1.6 Earth radii (koi_prad), i.e. likely rocky.
const MIN_INSOLATION = 0.36;
const MAX_INSOLATION = 1.11;
const MAX_RADIUS = 1.6;

function isHabitablePlanet(planet) {
  const insolation = Number(planet.koi_insol);
  const radius = Number(planet.koi_prad);

  return (
    planet.koi_disposition === 'CONFIRMED' &&
    insolation > MIN_INSOLATION &&
    insolation < MAX_INSOLATION &&
    radius < MAX_RADIUS
  );
}

module.exports = { isHabitablePlanet, MIN_INSOLATION, MAX_INSOLATION, MAX_RADIUS };
