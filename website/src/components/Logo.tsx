export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect x="1.5" y="1.5" width="29" height="29" rx="8" fill="#0a0c10" stroke="#22d3ee" strokeWidth="1.5" />
      <path d="M8 17l3-3-3-3" fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 21v-4M18 22v-8M22 21v-5" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
