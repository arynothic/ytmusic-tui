import type { ReactNode } from 'react';

interface Props {
  title: string;
  children: ReactNode;
  right?: ReactNode;
  className?: string;
}

/** A Linux/macOS-style terminal window frame. */
export function TermWindow({ title, children, right, className = '' }: Props) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-rim bg-screen shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8)] ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-line bg-panel px-3.5 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-red/70" />
          <span className="size-2.5 rounded-full bg-amber/70" />
          <span className="size-2.5 rounded-full bg-green/70" />
        </div>
        <span className="truncate font-mono text-xs text-muted">{title}</span>
        {right ? <div className="ml-auto flex items-center gap-2">{right}</div> : null}
      </div>
      {children}
    </div>
  );
}
