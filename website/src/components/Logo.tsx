export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect x="1.5" y="1.5" width="29" height="29" rx="8" className="fill-bg stroke-cyan" strokeWidth="1.5" />
      <path d="M8 17l3-3-3-3" fill="none" className="stroke-green" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 21v-4M18 22v-8M22 21v-5" className="stroke-amber" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
