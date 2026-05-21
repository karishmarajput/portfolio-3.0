export default function Ornament() {
  return (
    <div className="ornament">
      <hr />
      <svg viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="0.8" />
        <path d="M16 5 L27 22 L5 22 Z" stroke="currentColor" strokeWidth="0.8" />
        <line x1="16" y1="5" x2="16" y2="27" stroke="currentColor" strokeWidth="0.6" />
      </svg>
      <hr />
    </div>
  );
}
