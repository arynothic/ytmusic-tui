export interface Track {
  title: string;
  artist: string;
  /** Duration in seconds. */
  dur: number;
}

export const queueTracks: Track[] = [
  { title: 'Get Lucky', artist: 'Daft Punk', dur: 248 },
  { title: 'Instant Crush', artist: 'Daft Punk', dur: 337 },
  { title: 'Yellow', artist: 'Coldplay', dur: 269 },
  { title: 'Fix You', artist: 'Coldplay', dur: 295 },
  { title: 'Midnight City', artist: 'M83', dur: 243 },
];

/** Pool the simulated search filters over. */
export const searchPool: Track[] = [
  ...queueTracks,
  { title: 'One More Time', artist: 'Daft Punk', dur: 320 },
  { title: 'Around the World', artist: 'Daft Punk', dur: 429 },
  { title: 'The Scientist', artist: 'Coldplay', dur: 309 },
  { title: 'Clocks', artist: 'Coldplay', dur: 307 },
  { title: 'Nightcall', artist: 'Kavinsky', dur: 258 },
  { title: 'Weightless', artist: 'Marconi Union', dur: 480 },
  { title: 'Reunion', artist: 'M83', dur: 235 },
  { title: 'Genesis', artist: 'Justice', dur: 234 },
];

export const fmt = (s: number): string =>
  `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
