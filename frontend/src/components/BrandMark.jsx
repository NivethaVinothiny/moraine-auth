export default function BrandMark({ compact = false }) {
  return (
    <span className={`brand ${compact ? 'brand--compact' : ''}`}>
      <svg className="brand__mark" viewBox="0 0 48 48" aria-hidden="true">
        <rect x="1" y="1" width="46" height="46" rx="14" className="brand__tile" />
        {/* open diary pages */}
        <path d="M12 15c4-1.6 8-1.4 12 1v19c-4-2.4-8-2.6-12-1z" className="brand__page" />
        <path d="M36 15c-4-1.6-8-1.4-12 1v19c4-2.4 8-2.6 12-1z" className="brand__page brand__page--right" />
        {/* gold brushstroke across the spread */}
        <path d="M10.5 30.5c6-5.5 13-8.5 27-9.5" className="brand__stroke" />
      </svg>
      {!compact && (
        <span className="brand__text">
          <span className="brand__name">Canvas Diaries</span>
          <span className="brand__sub">Studio</span>
        </span>
      )}
    </span>
  );
}
