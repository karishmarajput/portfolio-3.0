const Glyphs = {
  hat: (
    <svg viewBox="0 0 64 64" fill="none">
      <path d="M10 50 C18 46 46 46 54 50 C58 52 56 56 50 56 H14 C8 56 6 52 10 50 Z" fill="currentColor" opacity=".25" />
      <path d="M14 49 C16 30 24 18 30 10 C32 7 35 8 35 12 C34 22 30 32 26 39 C28 41 30 43 32 44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M10 50 C18 46 46 46 54 50" stroke="currentColor" strokeWidth="2" fill="none" />
    </svg>
  ),
  vault: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <circle cx="12" cy="12" r="3.5" />
      <line x1="12" y1="8" x2="12" y2="9.5" />
      <line x1="12" y1="14.5" x2="12" y2="16" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 3 L20 6 V13 C20 17 16 20 12 21 C8 20 4 17 4 13 V6 Z" />
      <path d="M9 12 L11 14 L15 10" />
    </svg>
  ),
  maze: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="3" width="18" height="18" />
      <path d="M3 9 H15 V13 H9 V21 M21 9 H17 V17 H9 M3 15 H7" />
    </svg>
  ),
  potion: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M10 3 H14 V8 L18 16 C19 19 17 21 14 21 H10 C7 21 5 19 6 16 L10 8 Z" />
      <line x1="9" y1="3" x2="15" y2="3" />
      <circle cx="11" cy="16" r="1" fill="currentColor" />
      <circle cx="14" cy="14" r=".6" fill="currentColor" />
    </svg>
  ),
  charms: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M5 6 L11 12 L5 18" />
      <path d="M13 18 H19" />
    </svg>
  ),
  conjuring: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <ellipse cx="12" cy="6" rx="7" ry="2" />
      <path d="M5 6 V18 C5 19.5 8 20 12 20 S19 19.5 19 18 V6" />
      <path d="M5 12 C5 13 8 13.5 12 13.5 S19 13 19 12" />
    </svg>
  ),
  divination: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="12" cy="11" r="6" />
      <path d="M6 19 L18 19" />
      <path d="M9 11 C10 9 14 9 15 11" />
      <circle cx="12" cy="11" r="1.5" fill="currentColor" />
    </svg>
  ),
  apparition: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M4 16 H20" />
      <path d="M7 13 C9 8 15 8 17 13" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  ),
  defence: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M12 3 L19 6 V12 C19 16 15.5 19 12 20.5 C8.5 19 5 16 5 12 V6 Z" />
      <path d="M9 11 L12 14 L16 9" />
    </svg>
  ),
  runes: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M6 4 V20" />
      <path d="M6 8 L12 4 L12 12 L18 8 V20" />
    </svg>
  ),
  owl: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="8.5" cy="10" r="2" />
      <circle cx="15.5" cy="10" r="2" />
      <circle cx="8.5" cy="10" r=".6" fill="currentColor" />
      <circle cx="15.5" cy="10" r=".6" fill="currentColor" />
      <path d="M5 14 C5 18 8 20 12 20 C16 20 19 18 19 14" />
      <path d="M12 14 L11 16 L13 16 Z" fill="currentColor" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 1C5.93 1 1 5.93 1 12c0 4.86 3.15 8.98 7.52 10.44.55.1.75-.24.75-.53 0-.26-.01-1.13-.01-2.05-3.06.56-3.85-.75-4.1-1.43-.14-.36-.74-1.45-1.27-1.74-.43-.23-1.05-.8-.02-.81 1.06-.02 1.81.97 2.06 1.37 1.21 2.03 3.13 1.46 3.89 1.11.12-.87.47-1.46.86-1.79-2.72-.31-5.55-1.36-5.55-6.04 0-1.34.48-2.44 1.27-3.3-.13-.31-.55-1.57.12-3.27 0 0 1.04-.33 3.4 1.27.99-.27 2.04-.41 3.09-.41s2.1.14 3.09.41c2.36-1.6 3.4-1.27 3.4-1.27.67 1.7.25 2.96.12 3.27.79.86 1.27 1.95 1.27 3.3 0 4.69-2.84 5.73-5.55 6.04.44.38.81 1.11.81 2.24 0 1.62-.01 2.93-.01 3.33 0 .29.2.64.76.53C19.85 20.98 23 16.85 23 12 23 5.93 18.07 1 12 1z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M20 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1zM8.34 18.34H5.67V9.99h2.67v8.35zM7 8.81a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1zm11.34 9.53h-2.66v-4.06c0-.97-.02-2.21-1.35-2.21-1.35 0-1.55 1.05-1.55 2.13v4.14H10.1V9.99h2.56v1.14h.04c.36-.67 1.22-1.38 2.52-1.38 2.7 0 3.2 1.78 3.2 4.09v4.5z" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="M3 7 L12 13 L21 7" />
    </svg>
  ),
  download: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 4 V15 M7 11 L12 16 L17 11 M5 20 H19" />
    </svg>
  ),
  sigil: (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M50 5 L95 90 L5 90 Z" />
      <circle cx="50" cy="62" r="22" />
      <line x1="50" y1="5" x2="50" y2="95" />
    </svg>
  ),
};

export default Glyphs;
