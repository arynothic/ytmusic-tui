import { ChevronDown } from 'lucide-react';
import { troubleshooting } from '@/data/config';
import { CopyButton } from './CopyButton';

function inline(text: string) {
  return text.split('`').map((part, i) =>
    i % 2 ? (
      <code key={i} className="font-mono text-[0.92em] text-cyan">
        {part}
      </code>
    ) : (
      part
    ),
  );
}

export function Troubleshooting() {
  return (
    <div>
      <h3 className="text-2xl font-semibold tracking-tight">Troubleshooting</h3>
      <div className="mt-5 space-y-2">
        {troubleshooting.map((t) => (
          <details key={t.q} className="card group overflow-hidden">
            <summary className="flex cursor-pointer list-none items-center gap-3 p-4 text-[15px] font-medium marker:hidden hover:bg-raised/40 [&::-webkit-details-marker]:hidden">
              <span className="min-w-0 flex-1">{inline(t.q)}</span>
              <ChevronDown
                size={16}
                className="shrink-0 text-muted transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="space-y-3 border-t border-line p-4">
              <p className="text-sm leading-relaxed text-secondary">{inline(t.a)}</p>
              <div className="flex items-start gap-3 rounded-lg border border-line bg-screen p-3">
                <pre className="term min-w-0 flex-1 bg-transparent">
                  {t.code.split('\n').map((l, i) => (
                    <span key={i} className="block">
                      <span className="select-none text-green">$ </span>
                      <span className="text-fg">{l}</span>
                    </span>
                  ))}
                </pre>
                <CopyButton text={t.code} />
              </div>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
