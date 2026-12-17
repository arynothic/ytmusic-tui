export type CategoryId = 'playback' | 'search' | 'queue' | 'playlists' | 'lyrics' | 'config';

export const categories: { id: CategoryId | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'playback', label: 'Playback & TUI' },
  { id: 'search', label: 'Search & Browse' },
  { id: 'queue', label: 'Queue' },
  { id: 'playlists', label: 'Playlists (Auth)' },
  { id: 'lyrics', label: 'Lyrics & Download' },
  { id: 'config', label: 'Config, Auth & Cache' },
];

export interface Flag {
  flag: string;
  desc: string;
}

export interface Command {
  id: string;
  category: CategoryId;
  /** Short display name, also searched. */
  name: string;
  syntax: string;
  summary: string;
  aliases?: string[];
  flags?: Flag[];
  requiresLogin?: boolean;
  example: string;
  output: string;
}

export const commands: Command[] = [
  // ---- Playback & TUI
  {
    id: 'tui',
    category: 'playback',
    name: 'tui',
    syntax: 'ytmusic tui',
    summary:
      'Open the full-screen terminal UI: now playing, queue, live search and keybindings. The queue advances automatically while it is open.',
    example: 'ytmusic tui',
    output: '(full-screen UI. Press / to search, q to quit. Playback keeps going after you quit.)',
  },
  {
    id: 'play',
    category: 'playback',
    name: 'play',
    syntax: 'ytmusic play <query> [--shuffle]',
    summary:
      'Play the first (or picked) match. The remaining results become the queue. Spawns a detached mpv you can control from any terminal.',
    flags: [{ flag: '--shuffle', desc: 'Shuffle the resulting queue.' }],
    example: 'ytmusic play "Get Lucky"',
    output: '✔ Now playing: Get Lucky — Daft Punk (4:08)',
  },
  {
    id: 'now',
    category: 'playback',
    name: 'now',
    syntax: 'ytmusic now',
    summary: 'Show the current track, position and volume by asking the running player.',
    example: 'ytmusic now',
    output: '▶ Get Lucky — Daft Punk\n  01:42 / 04:08 · vol 80 · 1/5',
  },
  {
    id: 'pause',
    category: 'playback',
    name: 'pause',
    syntax: 'ytmusic pause',
    summary: 'Pause playback.',
    example: 'ytmusic pause',
    output: '⏸ Paused',
  },
  {
    id: 'resume',
    category: 'playback',
    name: 'resume',
    syntax: 'ytmusic resume',
    summary: 'Resume paused playback.',
    example: 'ytmusic resume',
    output: '▶ Playing',
  },
  {
    id: 'stop',
    category: 'playback',
    name: 'stop',
    syntax: 'ytmusic stop',
    summary: 'Stop playback and shut down the background player.',
    example: 'ytmusic stop',
    output: '■ Stopped',
  },
  {
    id: 'next',
    category: 'playback',
    name: 'next',
    syntax: 'ytmusic next',
    summary: 'Skip to the next track in the queue.',
    example: 'ytmusic next',
    output: '⏭ Now playing: Instant Crush — Daft Punk (5:37)',
  },
  {
    id: 'previous',
    category: 'playback',
    name: 'previous',
    syntax: 'ytmusic previous',
    aliases: ['prev'],
    summary: 'Go back to the previous track.',
    example: 'ytmusic prev',
    output: '⏮ Now playing: Get Lucky — Daft Punk (4:08)',
  },
  {
    id: 'volume',
    category: 'playback',
    name: 'volume',
    syntax: 'ytmusic volume <0-100>',
    summary: 'Set the player volume.',
    example: 'ytmusic volume 60',
    output: '🔊 Volume 60',
  },
  {
    id: 'seek',
    category: 'playback',
    name: 'seek',
    syntax: 'ytmusic seek <seconds>',
    summary: 'Seek within the current track.',
    example: 'ytmusic seek 90',
    output: '⏩ Seeked to 01:30',
  },

  // ---- Search & Browse
  {
    id: 'search',
    category: 'search',
    name: 'search',
    syntax: 'ytmusic search <query> [-t, --type <type>] [-l, --limit <n>]',
    summary: 'Search YouTube Music. Results are cached, so repeat lookups are instant.',
    flags: [
      {
        flag: '-t, --type <type>',
        desc: 'songs | videos | albums | artists | playlists | podcasts',
      },
      { flag: '-l, --limit <n>', desc: 'Number of results (default from search.limit).' },
    ],
    example: 'ytmusic search "daft punk" -t songs -l 3',
    output:
      ' 1  Get Lucky            Daft Punk        4:08\n 2  One More Time        Daft Punk        5:20\n 3  Instant Crush        Daft Punk        5:37',
  },
  {
    id: 'artist',
    category: 'search',
    name: 'artist',
    syntax: 'ytmusic artist <name>',
    summary: 'Artist page: top songs, albums and singles.',
    example: 'ytmusic artist "Coldplay"',
    output:
      'Coldplay\n\nTop songs\n  1  Yellow\n  2  Fix You\n  3  The Scientist\n\nAlbums\n  Parachutes · A Rush of Blood to the Head · X&Y',
  },
  {
    id: 'album',
    category: 'search',
    name: 'album',
    syntax: 'ytmusic album <name>',
    summary: 'Album page with its track list.',
    example: 'ytmusic album "Parachutes"',
    output: 'Parachutes — Coldplay (2000)\n\n  1  Don’t Panic\n  2  Shiver\n  3  Spies\n  4  Sparks\n  5  Yellow',
  },

  // ---- Queue
  {
    id: 'queue-show',
    category: 'queue',
    name: 'queue show',
    syntax: 'ytmusic queue [show]',
    summary: 'Print the current queue. This is the default when no subcommand is given.',
    example: 'ytmusic queue',
    output: ' ▶ 1  Get Lucky        Daft Punk\n   2  Instant Crush     Daft Punk\n   3  Yellow            Coldplay',
  },
  {
    id: 'queue-add',
    category: 'queue',
    name: 'queue add',
    syntax: 'ytmusic queue add <query>',
    summary: 'Search and append the first match to the queue.',
    example: 'ytmusic queue add "Fix You"',
    output: '✔ Queued: Fix You — Coldplay (4:55)',
  },
  {
    id: 'queue-remove',
    category: 'queue',
    name: 'queue remove',
    syntax: 'ytmusic queue remove <index>',
    summary: 'Remove the track at a 1-based index.',
    example: 'ytmusic queue remove 3',
    output: '✔ Removed: Yellow — Coldplay',
  },
  {
    id: 'queue-move',
    category: 'queue',
    name: 'queue move',
    syntax: 'ytmusic queue move <from> <to>',
    summary: 'Reorder the queue by moving a track to a new position.',
    example: 'ytmusic queue move 4 1',
    output: '✔ Moved 4 → 1',
  },
  {
    id: 'queue-clear',
    category: 'queue',
    name: 'queue clear',
    syntax: 'ytmusic queue clear',
    summary: 'Empty the queue.',
    example: 'ytmusic queue clear',
    output: '✔ Queue cleared',
  },
  {
    id: 'queue-shuffle',
    category: 'queue',
    name: 'queue shuffle',
    syntax: 'ytmusic queue shuffle [on|off]',
    summary: 'Turn shuffle on or off. With no argument it reports the current state.',
    example: 'ytmusic queue shuffle on',
    output: '🔀 Shuffle on',
  },
  {
    id: 'queue-repeat',
    category: 'queue',
    name: 'queue repeat',
    syntax: 'ytmusic queue repeat [off|all|one]',
    summary: 'Set the repeat mode.',
    example: 'ytmusic queue repeat all',
    output: '🔁 Repeat all',
  },
  {
    id: 'queue-play',
    category: 'queue',
    name: 'queue play',
    syntax: 'ytmusic queue play <index>',
    summary: 'Jump to and play the track at an index.',
    example: 'ytmusic queue play 2',
    output: '✔ Now playing: Instant Crush — Daft Punk (5:37)',
  },
  {
    id: 'queue-save',
    category: 'queue',
    name: 'queue save',
    syntax: 'ytmusic queue save <name>',
    summary: 'Save the current queue under a name. Stored in SQLite (cache.db).',
    example: 'ytmusic queue save focus',
    output: '✔ Saved queue "focus" (5 tracks)',
  },
  {
    id: 'queue-restore',
    category: 'queue',
    name: 'queue restore',
    syntax: 'ytmusic queue restore <name>',
    summary: 'Restore a saved queue.',
    example: 'ytmusic queue restore focus',
    output: '✔ Restored "focus" (5 tracks)',
  },
  {
    id: 'queue-saved',
    category: 'queue',
    name: 'queue saved',
    syntax: 'ytmusic queue saved',
    summary: 'List saved queues.',
    example: 'ytmusic queue saved',
    output: '  focus     5 tracks\n  workout  18 tracks',
  },
  {
    id: 'queue-delete',
    category: 'queue',
    name: 'queue delete',
    syntax: 'ytmusic queue delete <name>',
    summary: 'Delete a saved queue.',
    example: 'ytmusic queue delete workout',
    output: '✔ Deleted "workout"',
  },

  // ---- Playlists (need login)
  {
    id: 'playlist-list',
    category: 'playlists',
    name: 'playlist list',
    syntax: 'ytmusic playlist list',
    summary: 'List your library playlists.',
    requiresLogin: true,
    example: 'ytmusic playlist list',
    output: '  1  Late night drive   24 tracks\n  2  Focus              61 tracks',
  },
  {
    id: 'playlist-show',
    category: 'playlists',
    name: 'playlist show',
    syntax: 'ytmusic playlist show <idOrTitle>',
    summary: 'Show the tracks in a playlist.',
    requiresLogin: true,
    example: 'ytmusic playlist show "Late night drive"',
    output: '  1  Nightcall        Kavinsky\n  2  A Real Hero      College',
  },
  {
    id: 'playlist-create',
    category: 'playlists',
    name: 'playlist create',
    syntax: 'ytmusic playlist create <title>',
    summary: 'Create a new playlist.',
    requiresLogin: true,
    example: 'ytmusic playlist create "Road trip"',
    output: '✔ Created "Road trip"',
  },
  {
    id: 'playlist-rename',
    category: 'playlists',
    name: 'playlist rename',
    syntax: 'ytmusic playlist rename <idOrTitle> <title>',
    summary: 'Rename a playlist.',
    requiresLogin: true,
    example: 'ytmusic playlist rename "Road trip" "Highway"',
    output: '✔ Renamed to "Highway"',
  },
  {
    id: 'playlist-delete',
    category: 'playlists',
    name: 'playlist delete',
    syntax: 'ytmusic playlist delete <idOrTitle>',
    summary: 'Delete a playlist.',
    requiresLogin: true,
    example: 'ytmusic playlist delete "Highway"',
    output: '✔ Deleted "Highway"',
  },
  {
    id: 'playlist-add',
    category: 'playlists',
    name: 'playlist add',
    syntax: 'ytmusic playlist add <idOrTitle> <query>',
    summary: 'Search for a track and add the first match to a playlist.',
    requiresLogin: true,
    example: 'ytmusic playlist add "Focus" "Weightless"',
    output: '✔ Added Weightless — Marconi Union to "Focus"',
  },
  {
    id: 'playlist-remove',
    category: 'playlists',
    name: 'playlist remove',
    syntax: 'ytmusic playlist remove <idOrTitle> <index>',
    summary: 'Remove the track at an index from a playlist.',
    requiresLogin: true,
    example: 'ytmusic playlist remove "Focus" 2',
    output: '✔ Removed track 2 from "Focus"',
  },

  // ---- Lyrics & Download
  {
    id: 'lyrics',
    category: 'lyrics',
    name: 'lyrics',
    syntax: 'ytmusic lyrics [query]',
    summary:
      'Lyrics for the current track, or for a searched song. Plain and synced (LRC) lyrics are supported, and misses are cached too.',
    example: 'ytmusic lyrics "Fix You"',
    output: 'When you try your best, but you don’t succeed\nWhen you get what you want, but not what you need\n…',
  },
  {
    id: 'download',
    category: 'lyrics',
    name: 'download',
    syntax: 'ytmusic download <query>',
    summary:
      'Download audio through yt-dlp with a progress indicator, embedded metadata and album artwork. Format comes from download.audioFormat.',
    example: 'ytmusic download "Fix You"',
    output: '⬇ Fix You — Coldplay\n[██████████████████] 100%\n✔ Saved ~/Music/ytmusic/Coldplay - Fix You.opus',
  },

  // ---- Config, Auth & Cache
  {
    id: 'login',
    category: 'config',
    name: 'login',
    syntax: 'ytmusic login [--cookie <cookie> | --file <path>]',
    summary:
      'Optional. Store a YouTube Music cookie to unlock playlist management. It is kept in a 0600 credentials file.',
    flags: [
      { flag: '--cookie <cookie>', desc: 'Pass the cookie header value directly.' },
      { flag: '--file <path>', desc: 'Read the cookie from a file.' },
    ],
    example: 'ytmusic login --file ./cookie.txt',
    output: '✔ Logged in. Credentials saved to ~/.config/ytmusic-cli/credentials',
  },
  {
    id: 'logout',
    category: 'config',
    name: 'logout',
    syntax: 'ytmusic logout',
    summary: 'Remove stored credentials.',
    example: 'ytmusic logout',
    output: '✔ Logged out',
  },
  {
    id: 'config',
    category: 'config',
    name: 'config',
    syntax: 'ytmusic config [list|path|get <key>|set <key> <value>]',
    aliases: ['config ls'],
    summary: 'Inspect and change settings. list (alias ls) prints everything, path prints the config directory.',
    example: 'ytmusic config set youtube.cookiesFrom chrome',
    output: '✔ youtube.cookiesFrom = chrome',
  },
  {
    id: 'cache-clear',
    category: 'config',
    name: 'cache clear',
    syntax: 'ytmusic cache clear [--history]',
    summary: 'Clear cached responses. Add --history to wipe local play history as well.',
    flags: [{ flag: '--history', desc: 'Also clear history.db.' }],
    example: 'ytmusic cache clear --history',
    output: '✔ Cache cleared (history cleared)',
  },
];
