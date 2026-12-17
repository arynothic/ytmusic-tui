# ytmusic-tui website

Landing and documentation site (Next.js App Router, TypeScript, Tailwind CSS v4). Fully static.

```sh
cd website
npm install
npm run dev     # http://localhost:3000
npm run build   # static production build
```

Content lives in `src/data/` (commands, config keys, install methods, sample tracks), so docs
changes rarely touch components. The TUI preview logic is a pure reducer in
`src/components/tuiState.ts`.
