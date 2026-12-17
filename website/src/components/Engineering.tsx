const exits = [
  ['0', 'OK'],
  ['64', 'usage'],
  ['66', 'no input'],
  ['69', 'unavailable'],
  ['70', 'software'],
  ['74', 'I/O error'],
  ['77', 'no permission'],
  ['78', 'config'],
] as const;

const points = [
  ['Strict TypeScript', 'no any, anywhere.'],
  ['Zod at every boundary', 'config, API responses and CLI input are parsed, never trusted.'],
  ['Polite networking', 'token-bucket rate limiting and jittered backoff.'],
  ['EPIPE-safe output', 'pipe it into head, less or grep without stack traces.'],
  ['490+ hermetic tests', '≥ 90% coverage thresholds, nothing touches the real network.'],
  ['Zero native deps', 'node:sqlite and a 0600 credentials file. No install scripts.'],
] as const;

export function Engineering() {
  return (
    <section id="craft" className="section border-t border-line">
      <div className="wrap">
        <p className="eyebrow">Engineering craft</p>
        <h2 className="h2 mt-3 max-w-[20ch]">Boring where it should be.</h2>

        <div className="card mt-10 p-6">
          <p className="font-mono text-xs text-muted">dependency direction</p>
          <div className="term mt-3 !bg-transparent text-[13px] sm:text-sm">
            <span className="text-cyan">cli/commands</span> → <span className="text-green">services</span> →{' '}
            <span className="text-amber">core ports</span> ← <span className="text-fg">adapters</span>
          </div>
          <p className="mt-3 text-sm text-secondary">
            Clean Architecture: the core never imports an adapter, so swapping mpv for VLC, or the
            network for a fixture, is a one-file change.
          </p>
        </div>

        <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {points.map(([t, d]) => (
            <li key={t} className="card p-5">
              <h3 className="font-semibold tracking-tight">{t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-secondary">{d}</p>
            </li>
          ))}
        </ul>

        <div className="card mt-4 p-6">
          <h3 className="font-semibold tracking-tight">sysexits-style exit codes</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {exits.map(([code, label]) => (
              <li key={code} className="flex items-center gap-2 rounded-lg border border-line bg-screen px-3 py-1.5 font-mono text-xs">
                <span className={code === '0' ? 'text-green' : 'text-amber'}>{code}</span>
                <span className="text-muted">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
