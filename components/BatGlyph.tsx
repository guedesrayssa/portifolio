export function BatGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 40" fill="currentColor" aria-hidden="true">
      <path className="bat-wing bat-wing-left" d="M40 22C29 9 17 7 2 5c7 8 6 17 5 22 6-5 12-3 15 3 4-5 10-3 18 5Z" />
      <path className="bat-wing bat-wing-right" d="M40 22C51 9 63 7 78 5c-7 8-6 17-5 22-6-5-12-3-15 3-4-5-10-3-18 5Z" />
      <path d="m34 12 4 5h4l4-5 1 12-7 13-7-13Z" />
    </svg>
  );
}
