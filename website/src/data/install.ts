export interface InstallMethod {
  id: 'npm' | 'npx' | 'source';
  label: string;
  short: string;
  blocks: { title?: string; code: string }[];
  examples?: string[];
}

export const REPO = 'https://github.com/arynothic/ytmusic-cli';
export const NPM = 'https://www.npmjs.com/package/ytmusic-tui';
export const VERSION = '0.1.2';

export const installMethods: InstallMethod[] = [
  {
    id: 'npm',
    label: 'Install globally',
    short: 'npm',
    blocks: [{ code: 'npm install -g ytmusic-tui\nytmusic --version' }],
  },
  {
    id: 'npx',
    label: 'Try without installing',
    short: 'npx',
    blocks: [{ code: 'npx -y ytmusic-tui tui' }],
    examples: [
      'npx -y ytmusic-tui tui',
      'npx -y ytmusic-tui play "Get Lucky"',
      'npx -y ytmusic-tui search "daft punk"',
      'npx -y ytmusic-tui now',
    ],
  },
  {
    id: 'source',
    label: 'From source',
    short: 'pnpm',
    blocks: [
      {
        code: `git clone ${REPO}.git\ncd ytmusic-cli\ncorepack enable && pnpm install && pnpm build && npm link`,
      },
    ],
  },
];

export interface OsPreset {
  id: string;
  label: string;
  command: string;
  note?: string;
}

export const osPresets: OsPreset[] = [
  { id: 'mac', label: 'macOS (Homebrew)', command: 'brew install mpv yt-dlp' },
  { id: 'arch', label: 'Arch / Omarchy', command: 'sudo pacman -S mpv yt-dlp' },
  {
    id: 'deb',
    label: 'Ubuntu / Debian',
    command: 'sudo apt install mpv yt-dlp',
    note: 'Distro yt-dlp builds go stale quickly. Keep it fresh with `yt-dlp -U`, or install it with pipx.',
  },
  { id: 'win', label: 'Windows (winget)', command: 'winget install mpv yt-dlp' },
];

export const requirements = [
  {
    name: 'Node.js ≥ 22',
    why: 'Provides the built-in node:sqlite, so there is nothing native to compile.',
  },
  {
    name: 'mpv  (or VLC)',
    why: 'mpv is the preferred player. VLC with its RC interface is the fallback.',
  },
  { name: 'yt-dlp', why: 'Resolves stream URLs and powers downloads.' },
];
