import { type Track, queueTracks, searchPool } from '@/data/tracks';

export type Repeat = 'off' | 'all' | 'one';
export type Mode = 'queue' | 'search';

export interface TuiState {
  queue: Track[];
  idx: number;
  sel: number;
  playing: boolean;
  pos: number;
  vol: number;
  shuffle: boolean;
  repeat: Repeat;
  mode: Mode;
  query: string;
  rsel: number;
  quit: boolean;
  flash: string;
}

export type TuiAction =
  | { type: 'key'; key: string; ctrl?: boolean; rand: number }
  | { type: 'tick'; rand: number }
  | { type: 'query'; value: string }
  | { type: 'row'; index: number; play: boolean }
  | { type: 'relaunch' };

export const initialState: TuiState = {
  queue: queueTracks,
  idx: 0,
  sel: 0,
  playing: true,
  pos: 102,
  vol: 80,
  shuffle: false,
  repeat: 'all',
  mode: 'queue',
  query: '',
  rsel: 0,
  quit: false,
  flash: '',
};

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function searchResults(query: string): Track[] {
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];
  return searchPool.filter((t) => {
    const hay = `${t.title} ${t.artist}`.toLowerCase();
    return tokens.every((tok) => hay.includes(tok));
  });
}

function advance(s: TuiState, dir: 1 | -1, rand: number): TuiState {
  const n = s.queue.length;
  if (n === 0) return s;
  let next: number;
  if (dir === 1 && s.shuffle && n > 1) next = (s.idx + 1 + Math.floor(rand * (n - 1))) % n;
  else next = s.idx + dir;
  if (next >= n) {
    if (s.repeat === 'all') next = 0;
    else return { ...s, playing: false, pos: 0 };
  }
  if (next < 0) next = s.repeat === 'all' ? n - 1 : 0;
  return { ...s, idx: next, sel: next, pos: 0, playing: true };
}

function playAt(s: TuiState, i: number): TuiState {
  if (!s.queue[i]) return s;
  return { ...s, idx: i, sel: i, pos: 0, playing: true };
}

function queueKey(s: TuiState, key: string, rand: number): TuiState {
  const n = s.queue.length;
  switch (key) {
    case ' ':
      return n ? { ...s, playing: !s.playing } : s;
    case 'n':
      return advance(s, 1, rand);
    case 'p':
      return s.pos > 3 ? { ...s, pos: 0 } : advance(s, -1, rand);
    case 'ArrowUp':
    case 'k':
      return { ...s, sel: clamp(s.sel - 1, 0, Math.max(0, n - 1)) };
    case 'ArrowDown':
    case 'j':
      return { ...s, sel: clamp(s.sel + 1, 0, Math.max(0, n - 1)) };
    case 'Enter':
      return playAt(s, s.sel);
    case 'd': {
      if (!n) return s;
      const queue = s.queue.filter((_, i) => i !== s.sel);
      if (queue.length === 0) return { ...s, queue, idx: 0, sel: 0, playing: false, pos: 0 };
      let idx = s.idx;
      let pos = s.pos;
      if (s.sel < s.idx) idx -= 1;
      else if (s.sel === s.idx) {
        idx = Math.min(idx, queue.length - 1);
        pos = 0;
      }
      return { ...s, queue, idx, pos, sel: clamp(s.sel, 0, queue.length - 1) };
    }
    case 's':
      return { ...s, shuffle: !s.shuffle };
    case 'r':
      return { ...s, repeat: s.repeat === 'off' ? 'all' : s.repeat === 'all' ? 'one' : 'off' };
    case '+':
    case '=':
      return { ...s, vol: clamp(s.vol + 5, 0, 100) };
    case '-':
    case '_':
      return { ...s, vol: clamp(s.vol - 5, 0, 100) };
    case 'ArrowRight': {
      const dur = s.queue[s.idx]?.dur ?? 0;
      return { ...s, pos: clamp(s.pos + 10, 0, Math.max(0, dur - 1)) };
    }
    case 'ArrowLeft':
      return { ...s, pos: clamp(s.pos - 10, 0, s.pos) };
    case '/':
      return { ...s, mode: 'search', query: '', rsel: 0 };
    case 'q':
      return { ...s, quit: true };
    default:
      return s;
  }
}

function searchKey(s: TuiState, key: string, ctrl: boolean): TuiState {
  const results = searchResults(s.query);
  if (ctrl) return key === 'c' ? { ...s, quit: true } : s;
  switch (key) {
    case 'Escape':
      return { ...s, mode: 'queue', query: '', rsel: 0 };
    case 'Backspace':
      return { ...s, query: s.query.slice(0, -1), rsel: 0 };
    case 'ArrowUp':
      return { ...s, rsel: clamp(s.rsel - 1, 0, Math.max(0, results.length - 1)) };
    case 'ArrowDown':
      return { ...s, rsel: clamp(s.rsel + 1, 0, Math.max(0, results.length - 1)) };
    case 'Enter': {
      const track = results[s.rsel];
      if (!track) return s;
      const at = s.queue.length ? s.idx + 1 : 0;
      const queue = [...s.queue.slice(0, at), track, ...s.queue.slice(at)];
      return { ...s, queue, idx: at, sel: at, pos: 0, playing: true, mode: 'queue', query: '', rsel: 0 };
    }
    case 'Tab': {
      const track = results[s.rsel];
      if (!track) return s;
      const wasEmpty = s.queue.length === 0;
      return {
        ...s,
        queue: [...s.queue, track],
        playing: wasEmpty ? true : s.playing,
        pos: wasEmpty ? 0 : s.pos,
        flash: `Queued: ${track.title}`,
      };
    }
    default:
      return key.length === 1 ? { ...s, query: s.query + key, rsel: 0 } : s;
  }
}

export function tuiReducer(s: TuiState, a: TuiAction): TuiState {
  switch (a.type) {
    case 'relaunch':
      return { ...s, quit: false, mode: 'queue', query: '' };
    case 'query':
      return { ...s, query: a.value, rsel: 0 };
    case 'row':
      if (s.mode === 'search') return { ...s, rsel: a.index };
      return a.play ? playAt(s, a.index) : { ...s, sel: a.index };
    case 'tick': {
      if (!s.playing) return s;
      const dur = s.queue[s.idx]?.dur ?? 0;
      if (s.pos + 1 >= dur) return s.repeat === 'one' ? { ...s, pos: 0 } : advance(s, 1, a.rand);
      return { ...s, pos: s.pos + 1 };
    }
    case 'key': {
      if (s.quit) return s;
      const base = { ...s, flash: '' };
      return s.mode === 'queue' ? queueKey(base, a.key, a.rand) : searchKey(base, a.key, !!a.ctrl);
    }
  }
}
