'use client';

import { ChevronDown, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { type CategoryId, categories, commands } from '@/data/commands';
import { CopyButton } from './CopyButton';

export function CommandExplorer() {
  const [cat, setCat] = useState<CategoryId | 'all'>('all');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<string | null>('play');

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return commands.filter((c) => {
      if (cat !== 'all' && c.category !== cat) return false;
      if (!needle) return true;
      return [c.name, c.syntax, c.summary, ...(c.aliases ?? []), ...(c.flags?.map((f) => f.flag) ?? [])]
        .join(' ')
        .toLowerCase()
        .includes(needle);
    });
  }, [cat, q]);

  return (
    <section id="commands" className="section border-t border-line">
      <div className="wrap">
        <p className="eyebrow">Reference</p>
        <h2 className="h2 mt-3">Every command, flag and alias.</h2>
        <p className="lede mt-4">
          Search or filter, then expand a command for its syntax, flags, a copyable example and
          sample output.
        </p>

        <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center">
          <div role="tablist" aria-label="Command categories" className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 md:flex-wrap">
            {categories.map((c) => (
              <button
                key={c.id}
                role="tab"
                type="button"
                aria-selected={cat === c.id}
                onClick={() => setCat(c.id)}
                className={`shrink-0 rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                  cat === c.id
                    ? 'border-cyan/50 bg-cyan/10 text-cyan'
                    : 'border-line text-muted hover:text-secondary'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <label className="relative md:ml-auto md:w-64">
            <span className="sr-only">Search commands</span>
            <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search commands…"
              className="w-full rounded-lg border border-rim bg-panel py-2 pl-9 pr-3 text-sm placeholder:text-muted"
            />
          </label>
        </div>

        <p className="mt-4 font-mono text-xs text-muted" aria-live="polite">
          {list.length} {list.length === 1 ? 'command' : 'commands'}
        </p>

        <ul className="mt-3 space-y-2">
          {list.map((c) => {
            const isOpen = open === c.id;
            const panel = `cmd-${c.id}`;
            return (
              <li key={c.id} className={`card overflow-hidden ${isOpen ? '!border-rim' : ''}`}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panel}
                  onClick={() => setOpen(isOpen ? null : c.id)}
                  className="flex w-full items-start gap-3 p-4 text-left hover:bg-raised/40"
                >
                  <span className="grid min-w-0 flex-1 gap-1 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-6">
                    <code className="break-words font-mono text-[13px] text-fg">{c.syntax}</code>
                    <span className="text-sm text-muted md:truncate">{c.summary}</span>
                  </span>
                  {c.requiresLogin ? (
                    <span className="mt-0.5 shrink-0 rounded-full border border-amber/40 px-2 py-0.5 font-mono text-[10.5px] text-amber">
                      login
                    </span>
                  ) : null}
                  <ChevronDown
                    size={16}
                    className={`mt-1 shrink-0 text-muted transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen ? (
                  <div id={panel} className="space-y-4 border-t border-line p-4">
                    <p className="text-sm leading-relaxed text-secondary">{c.summary}</p>

                    {c.aliases ? (
                      <p className="text-sm text-muted">
                        Alias:{' '}
                        {c.aliases.map((a) => (
                          <code key={a} className="mr-2 font-mono text-fg">
                            ytmusic {a}
                          </code>
                        ))}
                      </p>
                    ) : null}

                    {c.flags ? (
                      <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
                        {c.flags.map((f) => (
                          <div key={f.flag} className="contents">
                            <dt>
                              <code className="font-mono text-cyan">{f.flag}</code>
                            </dt>
                            <dd className="text-secondary">{f.desc}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}

                    <div className="overflow-hidden rounded-lg border border-line bg-screen">
                      <div className="flex items-center gap-3 border-b border-line p-3">
                        <pre className="term min-w-0 flex-1 bg-transparent">
                          <span className="select-none text-green">$ </span>
                          <span className="text-fg">{c.example}</span>
                        </pre>
                        <CopyButton text={c.example} />
                      </div>
                      <pre className="term p-3 text-secondary">{c.output}</pre>
                    </div>
                    <p className="text-[11.5px] text-muted">Output shown is illustrative.</p>
                  </div>
                ) : null}
              </li>
            );
          })}
          {list.length === 0 ? (
            <li className="card p-8 text-center text-sm text-muted">
              No command matches “{q}”. Try “queue” or “volume”.
            </li>
          ) : null}
        </ul>
      </div>
    </section>
  );
}
