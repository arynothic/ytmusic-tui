export interface ConfigKey {
  key: string;
  def: string;
  desc: string;
}

export const configKeys: ConfigKey[] = [
  { key: 'player.backend', def: 'auto', desc: 'auto, mpv or vlc. Auto tries mpv first, then VLC.' },
  { key: 'player.volume', def: '80', desc: 'Initial volume, 0–100.' },
  { key: 'player.mpvPath', def: 'PATH', desc: 'Explicit path to mpv. Overrides PATH lookup.' },
  { key: 'player.vlcPath', def: 'PATH', desc: 'Explicit path to VLC. Overrides PATH lookup.' },
  { key: 'cache.searchTtlSeconds', def: '300', desc: 'How long search results stay cached.' },
  { key: 'cache.metadataTtlSeconds', def: '86400', desc: 'TTL for artist, album and track metadata.' },
  { key: 'cache.streamTtlSeconds', def: '18000', desc: 'TTL for resolved stream URLs.' },
  { key: 'cache.maxEntries', def: '5000', desc: 'Upper bound on cached entries.' },
  { key: 'download.directory', def: '~/Music/ytmusic', desc: 'Where ytmusic download saves files.' },
  { key: 'download.audioFormat', def: 'bestaudio', desc: 'bestaudio, mp3, flac or opus.' },
  { key: 'search.limit', def: '20', desc: 'Default number of search results (1–50).' },
  { key: 'youtube.cookiesFrom', def: '(unset)', desc: 'Browser to borrow a YouTube session from, e.g. chrome or firefox:/path/to/profile.' },
  { key: 'logging.level', def: 'info', desc: 'fatal, error, warn, info, debug, trace or silent.' },
  { key: 'logging.pretty', def: 'false', desc: 'Human-readable log lines.' },
  { key: 'rateLimit.requestsPerSecond', def: '5', desc: 'Token-bucket request rate.' },
];

export interface TreeEntry {
  name: string;
  note: string;
}

export const configTree: TreeEntry[] = [
  { name: 'config.json', note: 'settings (ytmusic config set …)' },
  { name: 'cache.db', note: 'node:sqlite response cache' },
  { name: 'history.db', note: 'local play history' },
  { name: 'credentials', note: 'optional login cookie, mode 0600' },
  { name: 'mpv.sock', note: 'JSON IPC socket of the detached player' },
  { name: 'ytmusic-cli.log', note: 'diagnostic log' },
];

export const browsers = ['chrome', 'firefox', 'brave', 'edge', 'opera', 'chromium'] as const;

export const troubleshooting = [
  {
    q: 'Sign in to confirm you’re not a bot',
    a: 'Log into YouTube in your browser, then point yt-dlp at that session. Also update yt-dlp.',
    code: 'ytmusic config set youtube.cookiesFrom chrome\nyt-dlp -U',
  },
  {
    q: '`yt-dlp` or `mpv` not found',
    a: 'Install both from the setup strip above. If they live somewhere unusual, set player.mpvPath or put them on PATH.',
    code: 'ytmusic config set player.mpvPath /usr/local/bin/mpv',
  },
  {
    q: '`ytmusic pause` says nothing is playing',
    a: 'Nothing is loaded yet. Start playback first with ytmusic play or ytmusic tui.',
    code: 'ytmusic play "Fix You"\nytmusic pause',
  },
  {
    q: 'Search returns no results',
    a: 'Most likely a stale cache. Clear it and retry; otherwise check your network.',
    code: 'ytmusic cache clear',
  },
  {
    q: '`AUTH_REQUIRED` on playlist commands',
    a: 'Only playlist commands need a login. Everything else works anonymously, so log in or skip them.',
    code: 'ytmusic login',
  },
  {
    q: 'Playback keeps going after I close the terminal',
    a: 'By design. mpv is detached and keeps playing; only the TUI advances the queue automatically. Use ytmusic next from any terminal.',
    code: 'ytmusic next',
  },
  {
    q: 'Diagnostics',
    a: 'Find the config directory and its log, then raise the log level.',
    code: 'ytmusic config path\nytmusic config set logging.level debug',
  },
];
