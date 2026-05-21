export default function Sigil() {
  return (
    <svg className="kr-mark" viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="kr-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--gold)" stopOpacity=".95" />
          <stop offset="1" stopColor="var(--gold-soft)" stopOpacity=".75" />
        </linearGradient>
      </defs>

      {/* Scalloped seal edge */}
      <g fill="none" stroke="url(#kr-gold)" strokeWidth="1.4">
        <circle cx="32" cy="32" r="28" />
        <circle cx="32" cy="32" r="24" strokeOpacity=".5" strokeWidth="0.6" />
      </g>

      {/* Inner star/burst */}
      <g fill="none" stroke="url(#kr-gold)" strokeWidth="0.55" strokeOpacity=".4">
        <path d="M32 6 V12 M32 52 V58 M6 32 H12 M52 32 H58 M14 14 L18 18 M50 50 L46 46 M50 14 L46 18 M14 50 L18 46" />
      </g>

      {/* Wand crossing diagonally behind monogram */}
      <g transform="rotate(-32 32 32)">
        <line x1="10" y1="32" x2="54" y2="32" stroke="url(#kr-gold)" strokeWidth="1.4" strokeLinecap="round" opacity=".7" />
        <circle cx="54" cy="32" r="1.6" fill="url(#kr-gold)" />
        <path d="M56 30 L58 28 M56 34 L58 36 M58 32 L60 32" stroke="url(#kr-gold)" strokeWidth="0.6" strokeLinecap="round" opacity=".9" />
      </g>

      {/* Interlocked KR monogram */}
      <g fill="none" stroke="url(#kr-gold)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 18 V46" />
        <path d="M19 32 L32 18" />
        <path d="M19 32 L33 46" />
        <path d="M34 18 V46" />
        <path d="M34 18 H42 C46.5 18 46.5 30 42 30 H34" />
        <path d="M40 30 L46 46" />
      </g>

      {/* Small crown star */}
      <path
        d="M32 2 L33.2 5 L36 5 L33.8 7 L34.6 10 L32 8.3 L29.4 10 L30.2 7 L28 5 L30.8 5 Z"
        fill="url(#kr-gold)"
      />
    </svg>
  );
}
