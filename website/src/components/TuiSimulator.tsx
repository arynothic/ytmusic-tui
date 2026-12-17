'use client';

import { useId, useState } from 'react';
import { DaemonDemo } from './DaemonDemo';
import { TermWindow } from './TermWindow';
import { TuiScreen } from './TuiScreen';

const tabs = [
  { id: 'tui', label: 'ytmusic tui' },
  { id: 'daemon', label: 'Multi-terminal daemon' },
] as const;

export function TuiSimulator() {
  const [tab, setTab] = useState<(typeof tabs)[number]['id']>('tui');
  const base = useId();

  return (
    <section id="tui" className="section">
      <div className="wrap">
        <p className="eyebrow">Try it</p>
        <h2 className="h2 mt-3 max-w-[22ch]">A faithful preview, live in your browser.</h2>
        <p className="lede mt-4">
          Click the screen and use the real keys, or tap the chips underneath. The second tab shows
          why playback survives closing a terminal: one detached <code className="font-mono text-fg">mpv</code>,
          controlled from anywhere over <code className="font-mono text-fg">mpv.sock</code>.
        </p>

        <div className="mt-10">
          <TermWindow
            title={tab === 'tui' ? 'ytmusic tui' : 'two shells, one mpv'}
            right={
              <div role="tablist" aria-label="Simulator" className="flex rounded-lg border border-line bg-bg/60 p-0.5">
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    role="tab"
                    type="button"
                    id={`${base}-${t.id}`}
                    aria-selected={tab === t.id}
                    aria-controls={`${base}-panel`}
                    onClick={() => setTab(t.id)}
                    className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      tab === t.id ? 'bg-raised text-fg' : 'text-muted hover:text-secondary'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            }
          >
            <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-${tab}`}>
              {tab === 'tui' ? <TuiScreen /> : <DaemonDemo />}
            </div>
          </TermWindow>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="card p-5">
            <h3 className="text-lg font-semibold">Keyboard first</h3>
            <p className="mt-1 text-sm text-muted">Every key in the simulator is a real binding.</p>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
              {(
                [
                  ['Space', 'play / pause'],
                  ['n / p', 'next / previous'],
                  ['↑ ↓  j k', 'move selection'],
                  ['Enter', 'play selected'],
                  ['d', 'remove from queue'],
                  ['s / r', 'shuffle / cycle repeat'],
                  ['+ / −', 'volume'],
                  ['← →', 'seek 10 seconds'],
                  ['/', 'search · Tab enqueues · Esc back'],
                  ['q', 'quit the TUI (music keeps playing)'],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="contents">
                  <dt>
                    <kbd>{k}</kbd>
                  </dt>
                  <dd className="text-secondary">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="card p-5">
            <h3 className="text-lg font-semibold">Why the daemon matters</h3>
            <ul className="mt-3 space-y-3 text-sm text-secondary">
              <li>
                <code className="font-mono text-fg">ytmusic play</code> starts mpv detached with a
                fixed JSON IPC socket.
              </li>
              <li>
                Every later command (<code className="font-mono text-fg">pause</code>,{' '}
                <code className="font-mono text-fg">next</code>,{' '}
                <code className="font-mono text-fg">now</code>,{' '}
                <code className="font-mono text-fg">volume 75</code>) reconnects from any terminal.
              </li>
              <li>Close the window or quit the TUI with q. Playback keeps going.</li>
              <li>VLC with its RC interface is supported as a fallback.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
