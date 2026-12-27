/** PM monogram, drawn with strokes so it renders the same without web fonts. Shared with the favicon. */
export default function Monogram({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="7" fill="#C8FF00" />
      <path
        d="M6.5 23.5V8.5H11a4 4 0 0 1 0 8H6.5M17.5 23.5V8.5l4.25 8.5L26 8.5v15"
        fill="none"
        stroke="#080808"
        strokeWidth="3"
        strokeLinejoin="miter"
        strokeLinecap="square"
      />
    </svg>
  )
}
