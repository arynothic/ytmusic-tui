import {
  Database,
  Disc3,
  Download,
  ListMusic,
  Mic2,
  Search,
  type LucideIcon,
} from 'lucide-react';

interface Feature {
  icon: LucideIcon;
  title: string;
  body: string;
  code: string;
  span?: string;
  accent: string;
}

const features: Feature[] = [
  {
    icon: Search,
    title: 'Search everything',
    body: 'Songs, videos, albums, artists, playlists and podcasts, with a type filter and a result limit.',
    code: 'ytmusic search "daft punk" -t albums -l 5',
    span: 'lg:col-span-2',
    accent: 'text-cyan',
  },
  {
    icon: ListMusic,
    title: 'A real queue engine',
    body: 'Shuffle, repeat off | all | one, reorder with move, jump with queue play. Save and restore named queues, persisted in SQLite.',
    code: 'ytmusic queue save focus',
    accent: 'text-green',
  },
  {
    icon: Mic2,
    title: 'Lyrics, plain & LRC',
    body: 'Fetch lyrics for the current track or any searched song. Misses are cached too, so you never re-ask for nothing.',
    code: 'ytmusic lyrics',
    accent: 'text-amber',
  },
  {
    icon: Disc3,
    title: 'Artist & album pages',
    body: 'Top songs, albums and singles for an artist, or the full track list for an album.',
    code: 'ytmusic artist "Coldplay"\nytmusic album "Parachutes"',
    accent: 'text-green',
  },
  {
    icon: Download,
    title: 'Offline audio downloads',
    body: 'yt-dlp does the work, with a progress indicator, embedded metadata and album artwork. Pick bestaudio, mp3, flac or opus.',
    code: 'ytmusic download "Fix You"',
    span: 'lg:col-span-2',
    accent: 'text-cyan',
  },
  {
    icon: Database,
    title: 'SQLite cache & history',
    body: 'Repeat lookups are instant thanks to node:sqlite. Clear cache.db or history.db whenever you like.',
    code: 'ytmusic cache clear --history',
    accent: 'text-amber',
  },
];

export function Features() {
  return (
    <section id="features" className="section border-t border-line">
      <div className="wrap">
        <p className="eyebrow">What you get</p>
        <h2 className="h2 mt-3 max-w-[20ch]">Everything the web player does, minus the browser.</h2>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, body, code, span, accent }) => (
            <article key={title} className={`card card-hover flex flex-col p-5 ${span ?? ''}`}>
              <Icon size={20} className={accent} aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-secondary">{body}</p>
              <pre className="term mt-4 whitespace-pre-wrap break-all rounded-lg border border-line p-3 text-[12.5px]">
                {code.split('\n').map((l, i) => (
                  <span key={i} className="block">
                    <span className="select-none text-green">$ </span>
                    <span className="text-fg">{l}</span>
                  </span>
                ))}
              </pre>
            </article>
          ))}
        </div>

        <div className="card mt-4 grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h3 className="text-lg font-semibold tracking-tight">Works anonymously, out of the box</h3>
            <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-secondary">
              No account, cookies or login needed to search, play, manage the queue, browse artist
              and album pages, or fetch lyrics. Logging in is optional and only unlocks personal
              playlist management.
            </p>
          </div>
          <code className="rounded-lg border border-line bg-screen px-3 py-2 font-mono text-xs text-muted">
            ytmusic login <span className="text-amber"># optional</span>
          </code>
        </div>
      </div>
    </section>
  );
}
