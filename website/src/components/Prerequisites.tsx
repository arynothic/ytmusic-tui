'use client';

import { useId, useState } from 'react';
import { osPresets, requirements } from '@/data/install';
import { CopyButton } from './CopyButton';

export function Prerequisites() {
  const [os, setOs] = useState(0);
  const base = useId();
  const preset = osPresets[os]!;

  return (
    <section id="setup" className="section border-t border-line">
      <div className="wrap">
        <p className="eyebrow">1-minute setup</p>
        <h2 className="h2 mt-3">Three things on your PATH.</h2>
        <p className="lede mt-4">
          Everything else is bundled. Check your OS below and copy the one-liner for the player and
          the stream resolver.
        </p>

        <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {requirements.map((r, i) => (
            <li key={r.name} className="card card-hover p-5">
              <span className="font-mono text-xs text-cyan">0{i + 1}</span>
              <h3 className="mt-2 font-mono text-lg font-semibold">{r.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary">{r.why}</p>
            </li>
          ))}
        </ul>

        <div className="card mt-6 p-5">
          <div role="tablist" aria-label="Operating system" className="flex flex-wrap gap-1.5">
            {osPresets.map((p, i) => (
              <button
                key={p.id}
                role="tab"
                type="button"
                id={`${base}-${p.id}`}
                aria-selected={i === os}
                aria-controls={`${base}-panel`}
                onClick={() => setOs(i)}
                className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                  i === os
                    ? 'border-cyan/50 bg-cyan/10 text-cyan'
                    : 'border-line text-muted hover:text-secondary'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-${preset.id}`}>
            <div className="mt-4 flex items-center gap-3 rounded-lg border border-line bg-screen p-3">
              <pre className="term min-w-0 flex-1 bg-transparent">
                <span className="select-none text-green">$ </span>
                <span className="text-fg">{preset.command}</span>
              </pre>
              <CopyButton text={preset.command} />
            </div>
            {preset.note ? (
              <p className="mt-3 flex gap-2 text-[13px] text-amber">
                <span aria-hidden="true">⚠</span>
                <span>
                  {preset.note.split('`').map((part, i) =>
                    i % 2 ? (
                      <code key={i} className="font-mono">
                        {part}
                      </code>
                    ) : (
                      part
                    ),
                  )}
                </span>
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
