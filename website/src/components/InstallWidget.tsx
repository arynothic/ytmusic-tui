'use client';

import { useId, useState } from 'react';
import { installMethods } from '@/data/install';
import { CopyButton } from './CopyButton';
import { TermWindow } from './TermWindow';

export function InstallWidget() {
  const [active, setActive] = useState(0);
  const [example, setExample] = useState(0);
  const base = useId();
  const method = installMethods[active]!;

  const onKey = (e: React.KeyboardEvent) => {
    const n = installMethods.length;
    if (e.key === 'ArrowRight') setActive((active + 1) % n);
    else if (e.key === 'ArrowLeft') setActive((active + n - 1) % n);
    else return;
    e.preventDefault();
    setExample(0);
    document.getElementById(`${base}-tab-${(active + (e.key === 'ArrowRight' ? 1 : n - 1)) % n}`)?.focus();
  };

  const code = method.examples ? method.examples[example]! : method.blocks[0]!.code;

  return (
    <div id="install" className="mx-auto w-full max-w-[720px]">
      <TermWindow title="~ — install">
        <div
          role="tablist"
          aria-label="Install method"
          onKeyDown={onKey}
          className="relative grid grid-cols-3 border-b border-line bg-panel/60"
        >
          {installMethods.map((m, i) => (
            <button
              key={m.id}
              id={`${base}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls={`${base}-panel`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => {
                setActive(i);
                setExample(0);
              }}
              className={`px-2 py-2.5 text-center transition-colors ${
                i === active ? 'text-fg' : 'text-muted hover:text-secondary'
              }`}
            >
              <span className="block text-[13px] font-medium">{m.label}</span>
              <span className="block font-mono text-[11px] opacity-70">{m.short}</span>
            </button>
          ))}
          <span
            aria-hidden="true"
            className="absolute bottom-0 h-0.5 bg-cyan transition-transform duration-300 ease-out"
            style={{
              width: `${100 / installMethods.length}%`,
              transform: `translateX(${active * 100}%)`,
            }}
          />
        </div>

        <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${active}`}>
          {method.examples ? (
            <div className="flex flex-wrap gap-1.5 border-b border-line px-3.5 py-2.5">
              {method.examples.map((ex, i) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => setExample(i)}
                  aria-pressed={i === example}
                  className={`rounded-md border px-2 py-0.5 font-mono text-[11px] transition-colors ${
                    i === example
                      ? 'border-cyan/50 bg-cyan/10 text-cyan'
                      : 'border-line text-muted hover:text-secondary'
                  }`}
                >
                  {ex.replace('npx -y ytmusic-tui ', '')}
                </button>
              ))}
            </div>
          ) : null}
          <div className="flex items-start gap-3 p-4">
            <pre className="term min-w-0 flex-1 bg-transparent">
              {code.split('\n').map((line, i) => (
                <span key={i} className="block">
                  <span className="select-none text-green">$ </span>
                  <span className="text-fg">{line}</span>
                </span>
              ))}
            </pre>
            <CopyButton text={code} />
          </div>
        </div>
      </TermWindow>
      <p className="mt-3 text-center text-[13px] text-muted">
        Zero install scripts &amp; no native compilation required.
      </p>
    </div>
  );
}
