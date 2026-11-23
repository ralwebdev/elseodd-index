export const HandDrawnUnderline = ({ className = 'w-full h-3' }) => (
  <svg
    viewBox="0 0 180 14"
    fill="none"
    preserveAspectRatio="none"
    className={`sketch-underline ${className}`}
    aria-hidden="true"
  >
    <path
      d="M3 9.5 C42 4.5 118 3.2 177 8.2"
      stroke="#2684FF"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M28 11.8 C74 8.8 130 8.5 164 10.6"
      stroke="#2684FF"
      strokeWidth="1.4"
      strokeLinecap="round"
      opacity="0.55"
    />
  </svg>
);

export const NavActiveUnderline = () => (
  <svg
    viewBox="0 0 80 8"
    fill="none"
    preserveAspectRatio="none"
    className="w-full h-2 mt-0.5"
    aria-hidden="true"
  >
    <path
      d="M2 5.5 C24 2.2 54 2.0 78 4.8"
      stroke="#2684FF"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
  </svg>
);

export const VerticalBlueAccent = () => (
  <svg
    viewBox="0 0 10 38"
    fill="none"
    className="w-2.5 h-9 shrink-0"
    aria-hidden="true"
  >
    <path
      d="M4.5 2.5 C3.2 12.5 6.2 25.0 4.2 35.5"
      stroke="#2684FF"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
  </svg>
);

export const SketchArrowRight = () => (
  <svg viewBox="0 0 36 18" fill="none" className="w-8 h-4 shrink-0 text-[#747985]" aria-hidden="true">
    <path
      d="M2 10 C11 7.5 22 8.2 32 9.2"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <path
      d="M26.5 4.5 L33 9.2 L26.2 13.8"
      stroke="#2684FF"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SketchArrowDown = () => (
  <svg viewBox="0 0 18 28" fill="none" className="w-4 h-7 mx-auto text-[#747985]" aria-hidden="true">
    <path
      d="M9 2 C7.5 10 8.5 18 9.2 25"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <path
      d="M4.8 19.8 L9.2 25.5 L13.6 19.6"
      stroke="#2684FF"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
