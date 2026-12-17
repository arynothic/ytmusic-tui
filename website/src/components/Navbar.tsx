import { Github, Package } from 'lucide-react';
import { NPM, REPO, VERSION } from '@/data/install';
import { CopyButton } from './CopyButton';
import { Logo } from './Logo';
import { ThemeSwitcher } from './ThemeSwitcher';

const links = [
  { href: '#install', label: 'Install' },
  { href: '#tui', label: 'Interactive TUI' },
  { href: '#commands', label: 'Commands' },
  { href: '#config', label: 'Config & Auth' },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/70 backdrop-blur-xl backdrop-saturate-150">
      <div className="wrap flex h-14 items-center gap-4">
        <a href="#top" className="flex items-center gap-2.5" aria-label="ytmusic home">
          <Logo />
          <span className="font-mono text-[15px] font-semibold tracking-tight">ytmusic</span>
          <span className="rounded-full border border-line bg-panel px-2 py-0.5 font-mono text-[10.5px] text-muted">
            v{VERSION}
          </span>
        </a>

        <nav aria-label="Primary" className="mx-auto hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="whitespace-nowrap rounded-lg px-3 py-1.5 text-sm text-secondary transition-colors hover:bg-raised/70 hover:text-fg"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <ThemeSwitcher />
          <CopyButton
            text="npm i -g ytmusic-tui"
            label="npm i -g ytmusic-tui"
            className="hidden xl:inline-flex"
          />
          <a
            href={REPO}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub repository arynothic/ytmusic-cli"
            className="inline-flex items-center gap-1.5 rounded-lg border border-rim px-2.5 py-1.5 text-xs text-secondary transition-colors hover:border-cyan/50 hover:text-fg"
          >
            <Github size={14} />
            <span className="hidden whitespace-nowrap xl:inline">arynothic/ytmusic-cli</span>
          </a>
          <a
            href={NPM}
            target="_blank"
            rel="noreferrer"
            aria-label="ytmusic-tui on npm"
            className="inline-flex items-center gap-1.5 rounded-lg border border-rim px-2.5 py-1.5 text-xs text-secondary transition-colors hover:border-cyan/50 hover:text-fg"
          >
            <Package size={14} />
            <span className="hidden sm:inline">npm</span>
          </a>
        </div>
      </div>
      {/* mobile link row */}
      <nav aria-label="Sections" className="wrap flex gap-1 overflow-x-auto pb-2 md:hidden">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="shrink-0 rounded-lg px-2.5 py-1 text-[13px] text-secondary hover:text-fg"
          >
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
