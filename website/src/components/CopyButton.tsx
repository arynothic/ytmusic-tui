'use client';

import { Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface Props {
  text: string;
  /** Visible label next to the icon. Hidden on the compact variant. */
  label?: string;
  className?: string;
  ariaLabel?: string;
}

async function writeClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for insecure contexts / older browsers.
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }
}

export function CopyButton({ text, label = 'Copy', className = '', ariaLabel }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const onClick = async () => {
    if (await writeClipboard(text)) {
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel ?? `Copy: ${text.split('\n')[0]}`}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-colors ${
        copied
          ? 'border-green/50 bg-green/10 text-green'
          : 'border-rim bg-raised/60 text-secondary hover:border-cyan/50 hover:text-fg'
      } ${className}`}
    >
      <span key={String(copied)} className="pop inline-flex" aria-hidden="true">
        {copied ? <Check size={14} /> : <Copy size={14} />}
      </span>
      <span aria-live="polite">{copied ? 'Copied!' : label}</span>
    </button>
  );
}
