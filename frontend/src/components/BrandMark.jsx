export default function BrandMark({ light = false }) {
  return (
    <span className={`brand ${light ? 'brand--light' : ''}`}>
      <svg className="brand__icon" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="currentColor" className="brand__tile" />
        <path d="M10 46 L24 24 L32 34 L40 20 L54 46 Z" className="brand__peak" />
        <circle cx="46" cy="16" r="4" fill="#e2683c" />
      </svg>
      <span className="brand__name">Moraine</span>
    </span>
  );
}
