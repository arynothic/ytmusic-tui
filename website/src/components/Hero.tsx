import { InstallWidget } from './InstallWidget';

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="hero-glow absolute inset-0 -z-10" aria-hidden="true" />
      <div className="grain absolute inset-0 -z-10" aria-hidden="true" />
      <div className="wrap pb-6 pt-14 text-center sm:pt-20">
        <p className="mx-auto inline-flex max-w-full items-center gap-2 rounded-full border border-rim bg-panel/70 px-3.5 py-1.5 font-mono text-[11.5px] text-secondary backdrop-blur">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-green opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-green" />
          </span>
          Zero native deps · Node ≥ 22 · Anonymous out of the box
        </p>

        <h1 className="mx-auto mt-6 max-w-[16ch] text-[clamp(40px,7.5vw,80px)] font-bold leading-[1.02] tracking-[-0.035em]">
          YouTube Music, right in your{' '}
          <span className="bg-gradient-to-r from-cyan via-green to-amber bg-clip-text text-transparent">
            terminal.
          </span>
        </h1>

        <p className="lede mx-auto mt-6">
          <code className="font-mono text-fg">ytmusic</code> lets you search, play, queue, read
          synced lyrics, download audio and launch a full-screen TUI, with{' '}
          <code className="font-mono text-fg">mpv</code> running detached in the background so
          playback follows you across shells.
        </p>

        <div className="mt-10">
          <InstallWidget />
        </div>

        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-xs text-muted">
          <span>Linux</span>
          <span>macOS</span>
          <span>Windows</span>
          <span className="text-line">|</span>
          <span>MIT licensed</span>
          <span>v0.1.2</span>
        </p>
      </div>
    </section>
  );
}
