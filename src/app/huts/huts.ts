export interface Hut {
  id: string;
  name: string;
  /** Metres above sea level. */
  altitude: number;
  beds: number;
  /** Hours of ascent from the valley. */
  ascent: number;
  position: [lat: number, lng: number];
  /** Heights along the way up, evenly spaced, in metres. */
  profile: number[];
}

/** All huts are invented. */
export const HUTS: readonly Hut[] = [
  { id: 'nebelstein', name: 'Nebelstein', altitude: 1840, beds: 42, ascent: 2.5, position: [47.31, 11.02], profile: [860, 980, 1190, 1240, 1480, 1610, 1840] },
  { id: 'karwinkel', name: 'Karwinkel', altitude: 2215, beds: 28, ascent: 4, position: [47.12, 11.38], profile: [1020, 1310, 1420, 1390, 1760, 2090, 2215] },
  { id: 'gamsegg', name: 'Gamsegg', altitude: 1620, beds: 60, ascent: 1.5, position: [47.44, 10.87], profile: [910, 1040, 1130, 1290, 1330, 1540, 1620] },
  { id: 'silberkar', name: 'Silberkar', altitude: 2580, beds: 18, ascent: 5.5, position: [46.98, 11.71], profile: [1150, 1480, 1900, 1820, 2140, 2490, 2580] },
  { id: 'murmelboden', name: 'Murmelboden', altitude: 1975, beds: 36, ascent: 3, position: [47.2, 10.66], profile: [1080, 1120, 1450, 1700, 1680, 1790, 1975] },
];

export function findHut(id: string | undefined): Hut | undefined {
  return HUTS.find((hut) => hut.id === id);
}

export function nearestHut(lat: number, lng: number): Hut {
  const distance = ({ position }: Hut) => Math.hypot(position[0] - lat, position[1] - lng);
  return HUTS.reduce((best, hut) => (distance(hut) < distance(best) ? hut : best));
}
