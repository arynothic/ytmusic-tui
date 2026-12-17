import { NPM, REPO } from '@/data/install';
import { Logo } from './Logo';

const links = [
  ['GitHub', REPO],
  ['Issues', `${REPO}/issues`],
  ['Changelog', `${REPO}/blob/main/CHANGELOG.md`],
  ['Contributing', `${REPO}/blob/main/CONTRIBUTING.md`],
  ['npm: ytmusic-tui', NPM],
] as const;

export function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <div className="wrap flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <Logo size={24} />
            <span className="font-mono font-semibold">ytmusic</span>
          </div>
          <p className="mt-3 max-w-[44ch] text-sm text-muted">
            A fast, modern terminal client for YouTube Music. MIT licensed. Not affiliated with
            YouTube or Google.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {links.map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" className="text-secondary hover:text-fg">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
