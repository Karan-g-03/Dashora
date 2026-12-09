export default function BrandMark({ light = false }) {
  return (
    <span className={`brand-mark${light ? ' brand-mark-light' : ''}`}>
      <svg className="brand-symbol" viewBox="0 0 42 42" role="img" aria-label="Dashora">
        <rect x="1" y="1" width="40" height="40" rx="14" fill="currentColor" />
        <path d="M22 8 11 23h8l-1 11 13-17h-9l2-9Z" fill="#17152B" />
      </svg>
      <span>DASHORA<span className="brand-period">.</span></span>
    </span>
  );
}
