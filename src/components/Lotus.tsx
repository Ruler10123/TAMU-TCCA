// Line drawing of a lotus, the flower Tzu Chi uses as its emblem of purity.
export default function Lotus({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M60 6c-9 10-13 22-13 34 0 8 5 14 13 18 8-4 13-10 13-18 0-12-4-24-13-34z" />
      <path d="M47 40c-8-10-19-16-31-18 2 14 9 26 20 32 7 4 16 5 24 4" />
      <path d="M73 40c8-10 19-16 31-18-2 14-9 26-20 32-7 4-16 5-24 4" />
      <path d="M36 54c-10 0-21-3-30-9 9-2 19-1 27 3" />
      <path d="M84 54c10 0 21-3 30-9-9-2-19-1-27 3" />
    </svg>
  );
}
