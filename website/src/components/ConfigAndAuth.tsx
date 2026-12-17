'use client';

import { FileText, Folder, KeyRound, Globe } from 'lucide-react';
import { useState } from 'react';
import { browsers, configKeys, configTree } from '@/data/config';
import { CopyButton } from './CopyButton';
import { Troubleshooting } from './Troubleshooting';

export function ConfigAndAuth() {
  const [browser, setBrowser] = useState<(typeof browsers)[number]>('chrome');
  const cmd = `ytmusic config set youtube.cookiesFrom ${browser}`;

  return (
    <section id="config" className="section border-t border-line">
      <div className="wrap">
        <p className="eyebrow">Config &amp; auth</p>
        <h2 className="h2 mt-3 max-w-[22ch]">Two kinds of sign-in. Only one is usually needed.</h2>

        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <article className="card p-6">
            <div className="flex items-center gap-2 text-green">
              <Globe size={18} aria-hidden="true" />
              <h3 className="text-lg font-semibold text-fg">Anonymous playback</h3>
              <span className="ml-auto rounded-full border border-green/40 px-2 py-0.5 font-mono text-[10.5px]">
                recommended
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-secondary">
              If YouTube answers with <em>“Sign in to confirm you’re not a bot”</em>, point yt-dlp at
              your browser’s existing YouTube session. No cookie pasting. It passes{' '}
              <code className="font-mono text-fg">--cookies-from-browser</code> to yt-dlp.
            </p>
            <div role="radiogroup" aria-label="Browser" className="mt-4 flex flex-wrap gap-1.5">
              {browsers.map((b) => (
                <button
                  key={b}
                  type="button"
                  role="radio"
                  aria-checked={b === browser}
                  onClick={() => setBrowser(b)}
                  className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
                    b === browser
                      ? 'border-green/60 bg-green/10 text-green'
                      : 'border-line text-muted hover:text-secondary'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
            <div className="mt-4 flex items-start gap-3 rounded-lg border border-line bg-screen p-3">
              <pre className="term min-w-0 flex-1 bg-transparent">
                <span className="select-none text-green">$ </span>
                <span className="text-fg">{cmd}</span>
              </pre>
              <CopyButton text={cmd} />
            </div>
            <p className="mt-3 text-xs text-muted">
              Also accepts <code className="font-mono">firefox:/path/to/profile</code>. Keep yt-dlp
              fresh with <code className="font-mono">yt-dlp -U</code>.
            </p>
          </article>

          <article className="card p-6">
            <div className="flex items-center gap-2 text-amber">
              <KeyRound size={18} aria-hidden="true" />
              <h3 className="text-lg font-semibold text-fg">Library &amp; playlists</h3>
              <span className="ml-auto rounded-full border border-amber/40 px-2 py-0.5 font-mono text-[10.5px]">
                optional
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-secondary">
              <code className="font-mono text-fg">ytmusic login</code> stores a cookie so{' '}
              <code className="font-mono text-fg">ytmusic playlist …</code> can manage your library.
              Nothing else needs it. The file is written with <code className="font-mono text-fg">0600</code>{' '}
              permissions.
            </p>
            <div className="mt-4 flex items-start gap-3 rounded-lg border border-line bg-screen p-3">
              <pre className="term min-w-0 flex-1 bg-transparent">
                <span className="block"><span className="text-green">$ </span><span className="text-fg">ytmusic login --file ./cookie.txt</span></span>
                <span className="block text-muted">~/.config/ytmusic-cli/credentials (0600)</span>
              </pre>
              <CopyButton text="ytmusic login --file ./cookie.txt" />
            </div>
          </article>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <article className="card p-6">
            <h3 className="text-lg font-semibold">Config directory</h3>
            <p className="mt-2 text-sm text-secondary">
              <code className="font-mono text-fg">~/.config/ytmusic-cli</code>, or{' '}
              <code className="font-mono text-fg">$YTMUSIC_CONFIG_HOME</code>, or{' '}
              <code className="font-mono text-fg">$XDG_CONFIG_HOME/ytmusic-cli</code>.
            </p>
            <div className="term mt-4 overflow-x-auto rounded-lg border border-line p-3" role="tree" aria-label="Config directory">
              <div className="flex items-center gap-2 text-cyan" role="treeitem" aria-selected="false">
                <Folder size={14} aria-hidden="true" /> ytmusic-cli/
              </div>
              {configTree.map((f, i) => (
                <div key={f.name} className="flex items-center gap-2" role="treeitem" aria-selected="false">
                  <span className="text-muted">{i === configTree.length - 1 ? '└─' : '├─'}</span>
                  <FileText size={13} className="text-muted" aria-hidden="true" />
                  <span className="inline-block w-[16ch] shrink-0 text-fg">{f.name}</span>
                  <span className="text-muted"># {f.note}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted">
              Every key has an env override: <code className="font-mono text-secondary">YTMUSIC_PLAYER_VOLUME=60</code>.
              Run <code className="font-mono text-secondary">ytmusic config path</code> to print the directory.
            </p>
          </article>

          <article className="card p-6">
            <h3 className="text-lg font-semibold">Config keys</h3>
            <div className="mt-4 hidden grid-cols-[minmax(0,1.4fr)_minmax(0,0.7fr)_minmax(0,2fr)] gap-x-4 border-b border-line pb-2 font-mono text-[11px] uppercase tracking-wider text-muted sm:grid">
              <span>key</span>
              <span>default</span>
              <span>what it does</span>
            </div>
            <ul className="divide-y divide-line">
              {configKeys.map((k) => (
                <li
                  key={k.key}
                  className="grid gap-x-4 gap-y-0.5 py-2.5 text-sm sm:grid-cols-[minmax(0,1.4fr)_minmax(0,0.7fr)_minmax(0,2fr)]"
                >
                  <code className="break-all font-mono text-[12.5px] text-cyan">{k.key}</code>
                  <code className="font-mono text-[12.5px] text-fg">
                    <span className="mr-1 text-muted sm:hidden">default</span>
                    {k.def}
                  </code>
                  <span className="text-secondary">{k.desc}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-16">
          <Troubleshooting />
        </div>
      </div>
    </section>
  );
}
