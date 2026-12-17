'use client';

import { useEffect, useReducer, useRef, useState } from 'react';
import { fmt } from '@/data/tracks';
import { initialState, searchResults, tuiReducer } from './tuiState';

const ROWS = 8;
const BAR = 26;

const HINT_QUEUE =
  'space play/pause · n next · p prev · ↑↓ select · Enter play · d remove · s shuffle · r repeat · +/- vol · ←→ seek · / search · q quit';
const HINT_SEARCH =
  'type to search · Enter search/play · Tab enqueue · ↑↓ select · Esc back · Ctrl-C quit';

interface Chip {
  label: string;
  key: string;
  title: string;
  ctrl?: boolean;
}

const queueChips: Chip[] = [
  { label: 'Space', key: ' ', title: 'Play / pause' },
  { label: 'p', key: 'p', title: 'Previous' },
  { label: 'n', key: 'n', title: 'Next' },
  { label: '↑', key: 'ArrowUp', title: 'Select up' },
  { label: '↓', key: 'ArrowDown', title: 'Select down' },
  { label: 'Enter', key: 'Enter', title: 'Play selected' },
  { label: 'd', key: 'd', title: 'Remove selected' },
  { label: 's', key: 's', title: 'Toggle shuffle' },
  { label: 'r', key: 'r', title: 'Cycle repeat' },
  { label: '−', key: '-', title: 'Volume down' },
  { label: '+', key: '+', title: 'Volume up' },
  { label: '←', key: 'ArrowLeft', title: 'Seek back 10s' },
  { label: '→', key: 'ArrowRight', title: 'Seek forward 10s' },
  { label: '/', key: '/', title: 'Search' },
  { label: 'q', key: 'q', title: 'Quit the TUI' },
];

const searchChips: Chip[] = [
  { label: 'Enter', key: 'Enter', title: 'Play selected result' },
  { label: 'Tab', key: 'Tab', title: 'Enqueue selected result' },
  { label: '↑', key: 'ArrowUp', title: 'Select up' },
  { label: '↓', key: 'ArrowDown', title: 'Select down' },
  { label: 'Esc', key: 'Escape', title: 'Back to queue' },
  { label: 'Ctrl-C', key: 'c', ctrl: true, title: 'Quit' },
];

const HANDLED = new Set([
  ' ', 'n', 'p', 'k', 'j', 'd', 's', 'r', '+', '=', '-', '_', '/', 'q',
  'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter', 'Escape', 'Backspace', 'Tab',
]);

export function TuiScreen() {
  const [s, dispatch] = useReducer(tuiReducer, initialState);
  const [focused, setFocused] = useState(false);
  const screen = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!s.playing || s.quit) return;
    const id = setInterval(() => dispatch({ type: 'tick', rand: Math.random() }), 1000);
    return () => clearInterval(id);
  }, [s.playing, s.quit]);

  const press = (key: string, ctrl = false) =>
    dispatch({ type: 'key', key, ctrl, rand: Math.random() });

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.metaKey || e.altKey) return;
    if (e.ctrlKey) {
      if (e.key === 'c') {
        e.preventDefault();
        press('c', true);
      }
      return;
    }
    const searching = s.mode === 'search';
    const printable = e.key.length === 1;
    if (!HANDLED.has(e.key) && !(searching && printable)) return;
    // Tab only means "enqueue" while searching; otherwise let focus move on.
    if (e.key === 'Tab' && !searching) return;
    e.preventDefault();
    press(e.key);
  };

  const track = s.queue[s.idx];
  const dur = track?.dur ?? 0;
  const filled = dur ? Math.round((s.pos / dur) * BAR) : 0;
  const results = searchResults(s.query);
  const list = s.mode === 'queue' ? s.queue : results;
  const cursor = s.mode === 'queue' ? s.sel : s.rsel;
  const start = Math.max(0, Math.min(cursor - 4, list.length - ROWS));
  const visible = list.slice(start, start + ROWS);
  const searching = s.mode === 'search';
  const chips = searching ? searchChips : queueChips;

  return (
    <div>
      <div
        ref={screen}
        tabIndex={0}
        role="application"
        aria-label="Simulated ytmusic TUI. Focus it, then use the keyboard shortcuts shown in the footer."
        onKeyDown={onKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onClick={() => screen.current?.focus()}
        className={`term relative cursor-text !rounded-none p-3 outline-none transition-shadow sm:p-4 ${
          focused ? 'shadow-[inset_0_0_0_1px_rgba(34,211,238,0.45)]' : ''
        }`}
      >
        {s.quit ? (
          <div className="min-w-[560px]" style={{ minHeight: 'calc(var(--row) * 15)' }}>
            <div>
              <span className="text-green">$ </span>
              <span className="text-fg">ytmusic now</span>
            </div>
            <div className="text-green">
              {s.playing ? '▶' : '⏸'} {track ? `${track.title} — ${track.artist}` : 'nothing playing'}
            </div>
            <div>
              {'  '}
              {fmt(s.pos)} / {fmt(dur)} · vol {s.vol}
            </div>
            <div className="text-muted"># TUI closed. mpv is detached, so playback keeps going.</div>
            <div className="mt-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  dispatch({ type: 'relaunch' });
                }}
                className="rounded-md border border-cyan/50 bg-cyan/10 px-3 py-0.5 text-cyan hover:bg-cyan/20"
              >
                $ ytmusic tui ↵
              </button>
            </div>
          </div>
        ) : (
          <div className="min-w-[560px]">
            {/* Now Playing */}
            <div className="rounded-[10px] border border-cyan px-3">
              <div className="flex justify-between">
                <span className="font-bold text-cyan">ytmusic</span>
                {s.playing ? (
                  <span className="text-green">▶ Playing</span>
                ) : (
                  <span className="text-amber">⏸ Paused</span>
                )}
              </div>
              <div className="truncate">
                {track ? (
                  <>
                    <span className="font-bold text-fg">{track.title}</span> — {track.artist}
                  </>
                ) : (
                  <span className="text-muted">Nothing playing</span>
                )}
              </div>
              <div className="flex flex-wrap gap-x-3">
                <span>
                  <span className="text-green">{'█'.repeat(filled)}</span>
                  <span className="text-muted">{'─'.repeat(BAR - filled)}</span>
                </span>
                <span>
                  {fmt(s.pos)} / {fmt(dur)}
                </span>
                <span>vol {s.vol}</span>
                <span className="text-muted">
                  {s.queue.length ? s.idx + 1 : 0}/{s.queue.length}
                  {s.shuffle ? ' · shuffle' : ''} · repeat {s.repeat}
                </span>
              </div>
            </div>

            {/* Main panel */}
            <div
              className={`mt-1 border px-3 transition-colors duration-200 ${
                searching ? 'border-amber' : 'border-rim'
              }`}
              style={{ minHeight: `calc(var(--row) * ${ROWS + 2} + 2px)` }}
            >
              <div className="flex justify-between">
                {searching ? (
                  <span>
                    <span className="font-bold text-amber">Search: </span>
                    <span className="text-fg">{s.query}</span>
                    <span className="cursor text-amber">▌</span>
                  </span>
                ) : (
                  <span className="font-bold text-fg">Queue ({s.queue.length})</span>
                )}
                {s.flash ? <span className="text-green">{s.flash}</span> : null}
              </div>
              {visible.length === 0 ? (
                <div className="text-muted">
                  {searching
                    ? s.query
                      ? 'No matches in the sample library.'
                      : 'Try “daft”, “cold” or “m83”.'
                    : 'Queue is empty. Press / to search.'}
                </div>
              ) : (
                visible.map((t, i) => {
                  const index = start + i;
                  const isSel = index === cursor;
                  const isCur = !searching && index === s.idx;
                  return (
                    <div
                      key={`${t.title}-${index}`}
                      onClick={() => dispatch({ type: 'row', index, play: false })}
                      onDoubleClick={() => !searching && dispatch({ type: 'row', index, play: true })}
                      className={`flex cursor-pointer gap-2 ${
                        isSel ? 'bg-cyan/10 text-cyan' : isCur ? 'text-green' : ''
                      }`}
                    >
                      <span className="w-3 shrink-0">{isSel ? '›' : ''}</span>
                      <span className="w-3 shrink-0 text-green">{isCur ? '▶' : ''}</span>
                      <span className="min-w-0 flex-1 truncate">
                        <span className={isSel ? 'font-bold' : 'text-fg'}>{t.title}</span>
                        <span className="text-muted"> — {t.artist}</span>
                      </span>
                      <span className="shrink-0 text-muted">{fmt(t.dur)}</span>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="mt-1 whitespace-normal text-[12px] leading-[18px] text-muted">
              {searching ? HINT_SEARCH : HINT_QUEUE}
            </div>
          </div>
        )}
      </div>

      {/* Controls: keyboard-focus switch + clickable chips + touch search input */}
      <div className="border-t border-line bg-panel/50 p-3">
        <div className="mb-2.5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <button
            type="button"
            role="switch"
            aria-checked={focused}
            onClick={() => (focused ? screen.current?.blur() : screen.current?.focus())}
            className="inline-flex items-center gap-2 text-xs text-secondary"
          >
            <span
              className={`relative h-4 w-7 rounded-full transition-colors ${focused ? 'bg-cyan' : 'bg-raised'}`}
            >
              <span
                className={`absolute top-0.5 size-3 rounded-full bg-fg transition-all ${focused ? 'left-3.5' : 'left-0.5'}`}
              />
            </span>
            Keyboard focus
          </button>
          <span className="rounded-full border border-line px-2.5 py-0.5 text-[11.5px] text-muted">
            Simulated preview using sample tracks — no audio plays in browser.
          </span>
        </div>

        {searching ? (
          <input
            value={s.query}
            onChange={(e) => dispatch({ type: 'query', value: e.target.value })}
            onKeyDown={(e) => {
              if (['Enter', 'Escape', 'ArrowUp', 'ArrowDown', 'Tab'].includes(e.key)) {
                e.preventDefault();
                press(e.key);
              }
            }}
            placeholder="Type here to search (for touch devices)"
            aria-label="Search query"
            className="mb-2.5 w-full rounded-lg border border-amber/40 bg-screen px-3 py-1.5 font-mono text-[13px] text-fg placeholder:text-muted"
          />
        ) : null}

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="TUI controls">
          {chips.map((c) => (
            <button
              key={c.label}
              type="button"
              title={c.title}
              aria-label={c.title}
              onClick={() => press(c.key, c.ctrl)}
              className="transition-transform active:translate-y-px"
            >
              <kbd className="cursor-pointer hover:border-cyan/60 hover:text-cyan">{c.label}</kbd>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
