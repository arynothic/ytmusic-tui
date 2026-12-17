'use client';

import { Play, RotateCcw } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { fmt, queueTracks } from '@/data/tracks';
import { TermWindow } from './TermWindow';

interface Daemon {
  idx: number;
  playing: boolean;
  vol: number;
  pos: number;
  stopped: boolean;
}
interface Line {
  kind: 'cmd' | 'out';
  text: string;
}

const START: Daemon = { idx: 0, playing: true, vol: 80, pos: 102, stopped: false };
const COMMANDS = ['now', 'pause', 'resume', 'volume 60', 'next', 'prev'] as const;
const AUTO = ['now', 'pause', 'volume 60', 'next', 'now'];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function run(cmd: string, d: Daemon): { out: string; next: Daemon } {
  const t = queueTracks[d.idx]!;
  const label = (i: number) => `${queueTracks[i]!.title} — ${queueTracks[i]!.artist}`;
  if (d.stopped && cmd !== 'now') return { out: '✖ Nothing is playing. Start with `ytmusic play`.', next: d };
  switch (cmd) {
    case 'now':
      return d.stopped
        ? { out: '✖ Nothing is playing.', next: d }
        : {
            out: `${d.playing ? '▶' : '⏸'} ${t.title} — ${t.artist}\n  ${fmt(d.pos)} / ${fmt(t.dur)} · vol ${d.vol} · ${d.idx + 1}/${queueTracks.length}`,
            next: d,
          };
    case 'pause':
      return { out: '⏸ Paused', next: { ...d, playing: false } };
    case 'resume':
      return { out: '▶ Playing', next: { ...d, playing: true } };
    case 'volume 60':
      return { out: '🔊 Volume 60', next: { ...d, vol: 60 } };
    case 'next': {
      const i = (d.idx + 1) % queueTracks.length;
      return { out: `⏭ Now playing: ${label(i)}`, next: { ...d, idx: i, pos: 0, playing: true } };
    }
    case 'prev': {
      const i = (d.idx + queueTracks.length - 1) % queueTracks.length;
      return { out: `⏮ Now playing: ${label(i)}`, next: { ...d, idx: i, pos: 0, playing: true } };
    }
    default:
      return { out: `unknown command: ${cmd}`, next: d };
  }
}

function Prompt({ n, children }: { n: string; children?: React.ReactNode }) {
  return (
    <>
      <span className="text-muted">{n}</span>
      <span className="text-green">$ </span>
      {children}
    </>
  );
}

export function DaemonDemo() {
  const [d, setD] = useState<Daemon>(START);
  const dRef = useRef(d);
  const [lines, setLines] = useState<Line[]>([]);
  const [typing, setTyping] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const alive = useRef(true);
  const reduced = useRef(false);

  useEffect(() => {
    alive.current = true;
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return () => {
      alive.current = false;
    };
  }, []);

  const commit = (next: Daemon) => {
    dRef.current = next;
    setD(next);
  };

  useEffect(() => {
    if (!d.playing || d.stopped) return;
    const id = setInterval(() => {
      const cur = dRef.current;
      const dur = queueTracks[cur.idx]!.dur;
      commit(
        cur.pos + 1 >= dur
          ? { ...cur, idx: (cur.idx + 1) % queueTracks.length, pos: 0 }
          : { ...cur, pos: cur.pos + 1 },
      );
    }, 1000);
    return () => clearInterval(id);
  }, [d.playing, d.stopped]);

  const exec = useCallback(async (cmd: string) => {
    const full = `ytmusic ${cmd}`;
    if (reduced.current) {
      setTyping(null);
    } else {
      for (let i = 1; i <= full.length; i++) {
        if (!alive.current) return;
        setTyping(full.slice(0, i));
        await sleep(24);
      }
      await sleep(220);
    }
    if (!alive.current) return;
    const { out, next } = run(cmd, dRef.current);
    commit(next);
    setTyping(null);
    setLines((l) => [...l.slice(-14), { kind: 'cmd', text: full }, { kind: 'out', text: out }]);
  }, []);

  const runOne = async (cmd: string) => {
    if (busy) return;
    setBusy(true);
    await exec(cmd);
    if (alive.current) setBusy(false);
  };

  const runAuto = async () => {
    if (busy) return;
    setBusy(true);
    commit(START);
    setLines([]);
    for (const c of AUTO) {
      await exec(c);
      await sleep(reduced.current ? 0 : 450);
      if (!alive.current) return;
    }
    setBusy(false);
  };

  const reset = () => {
    commit(START);
    setLines([]);
    setTyping(null);
    setBusy(false);
  };

  const t = queueTracks[d.idx]!;

  return (
    <div className="p-3 sm:p-4">
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <TermWindow title="Terminal 1 — zsh">
          <pre className="term min-h-[196px] p-3">
            <span className="text-green">$ </span>
            <span className="text-fg">ytmusic play &quot;Get Lucky&quot;</span>
            {'\n'}
            <span className="text-green">✔ Now playing: Get Lucky — Daft Punk (4:08)</span>
            {'\n'}
            <span className="text-green">$ </span>
            <span className="text-fg">exit</span>
            {'\n'}
            <span className="text-muted"># window closed. mpv keeps playing.</span>
          </pre>
        </TermWindow>

        <TermWindow title="Terminal 2 — a different shell">
          <div className="term h-[196px] overflow-y-auto p-3" aria-live="polite">
            {lines.length === 0 && typing === null ? (
              <span className="text-muted"># pick a command below, or run the demo ↓</span>
            ) : null}
            {lines.map((l, i) =>
              l.kind === 'cmd' ? (
                <div key={i}>
                  <Prompt n="" />
                  <span className="text-fg">{l.text}</span>
                </div>
              ) : (
                <div key={i} className="text-secondary">
                  {l.text}
                </div>
              ),
            )}
            {typing !== null ? (
              <div>
                <Prompt n="" />
                <span className="text-fg">{typing}</span>
                <span className="cursor text-cyan">▌</span>
              </div>
            ) : null}
          </div>
        </TermWindow>
      </div>

      {/* The shared daemon */}
      <div
        className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-line bg-panel px-4 py-3 font-mono text-xs"
        aria-label="mpv daemon state"
      >
        <span className="flex items-end gap-0.5" aria-hidden="true" style={{ height: 14 }}>
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="eq-bar w-[3px] rounded-sm bg-green"
              style={{
                height: 14,
                animationDelay: `${i * 0.15}s`,
                animationPlayState: d.playing && !d.stopped ? 'running' : 'paused',
                transform: d.playing && !d.stopped ? undefined : 'scaleY(0.2)',
              }}
            />
          ))}
        </span>
        <span className="text-cyan">mpv</span>
        <span className="text-muted">⇄ ~/.config/ytmusic-cli/mpv.sock</span>
        <span className="text-secondary">
          {d.stopped ? 'stopped' : `${t.title} · ${fmt(d.pos)} · vol ${d.vol} · ${d.playing ? 'playing' : 'paused'}`}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5" role="group" aria-label="Run a command in Terminal 2">
        {COMMANDS.map((c) => (
          <button
            key={c}
            type="button"
            disabled={busy}
            onClick={() => runOne(c)}
            className="rounded-lg border border-rim bg-raised/50 px-2.5 py-1.5 font-mono text-xs text-secondary transition-colors hover:border-cyan/50 hover:text-fg disabled:opacity-40"
          >
            ytmusic {c}
          </button>
        ))}
        <button
          type="button"
          disabled={busy}
          onClick={runAuto}
          className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-cyan px-3 py-1.5 text-xs font-semibold text-black transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          <Play size={13} /> Run demo
        </button>
        <button
          type="button"
          onClick={reset}
          aria-label="Reset demo"
          className="rounded-lg border border-rim p-1.5 text-muted hover:text-fg"
        >
          <RotateCcw size={14} />
        </button>
      </div>
    </div>
  );
}
