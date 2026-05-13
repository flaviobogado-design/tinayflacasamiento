// Thin editorial heart between two hairlines. Replaces plain rule lines on
// section headers and inside the hero. Drawn as a single SVG path so it
// inherits text color via `currentColor`.
export default function HeartDivider({ light = false, width = 'w-8', className = '' }) {
  const tone = light ? 'text-bone/45' : 'text-stone/70'
  return (
    <div
      aria-hidden
      className={`flex items-center justify-center gap-3 ${tone} ${className}`}
    >
      <span className={`h-px ${width} bg-current opacity-60`} />
      <svg viewBox="0 0 16 14" className="w-3 h-3 fill-none stroke-current">
        <path
          d="M8 12.4 C8 12.4, 1.4 8.6, 1.4 4.7 A 3.3 3.3 0 0 1 8 3.6 A 3.3 3.3 0 0 1 14.6 4.7 C 14.6 8.6, 8 12.4, 8 12.4 Z"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className={`h-px ${width} bg-current opacity-60`} />
    </div>
  )
}
