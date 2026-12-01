/** Logo officiel IB Club : marque blanche sur pastille orange */
export function Logo({ size = 40, className = '' }: { size?: number; className?: string; variant?: 'light' | 'dark' }) {
  return (
    <span
      className={`inline-grid shrink-0 place-items-center rounded-[28%] bg-[#ff7900] ${className}`}
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-white.png" alt="IB Club" style={{ width: size * 0.78 }} />
    </span>
  );
}
