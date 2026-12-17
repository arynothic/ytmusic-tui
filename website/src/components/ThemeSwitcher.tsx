'use client';

import { Check, Palette } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'ytmusic-theme';

const themes = [
  { id: 'default', label: 'Obsidian' },
  { id: 'tokyo', label: 'Tokyo Night' },
  { id: 'catppuccin', label: 'Catppuccin' },
  { id: 'gruvbox', label: 'Gruvbox' },
  { id: 'nord', label: 'Nord' },
  { id: 'paper', label: 'Paper (light)' },
  { id: 'omarchy', label: 'Omarchy (your theme)' },
] as const;

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<string>('default');
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme ?? 'default');
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const pick = (id: string) => {
    document.documentElement.dataset.theme = id;
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch {
      /* storage unavailable: the theme still applies for this visit */
    }
    setTheme(id);
    setOpen(false);
  };

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="Change colour theme"
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-1.5 rounded-lg border border-rim px-2.5 py-1.5 text-xs text-secondary transition-colors hover:border-cyan/50 hover:text-fg"
      >
        <Palette size={14} />
        <span className="hidden sm:inline">Theme</span>
      </button>
      {open ? (
        <div
          role="radiogroup"
          aria-label="Colour theme"
          className="absolute right-0 top-full z-50 mt-2 w-64 max-sm:fixed max-sm:inset-x-3 max-sm:top-14 max-sm:w-auto rounded-xl border border-rim bg-panel p-1.5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)]"
        >
          {themes.map((t) => (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={theme === t.id}
              onClick={() => pick(t.id)}
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm text-secondary hover:bg-raised hover:text-fg"
            >
              {/* data-theme on the swatch scopes the palette to just this element */}
              <span
                data-theme={t.id}
                aria-hidden="true"
                className="flex items-center gap-1 rounded-md border border-rim bg-bg px-1.5 py-1"
              >
                <span className="size-2 rounded-full bg-cyan" />
                <span className="size-2 rounded-full bg-green" />
                <span className="size-2 rounded-full bg-amber" />
              </span>
              <span className="flex-1">{t.label}</span>
              {theme === t.id ? <Check size={14} className="text-cyan" /> : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
