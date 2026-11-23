import React, { useState, useEffect, useRef } from 'react';

/* ============================================================================
   GLOBAL STYLES & FONT IMPORTS
   Clean DM Sans for body/headings, Caveat used sparingly for handwritten
   accents, plus subtle animations respecting prefers-reduced-motion.
   ============================================================================ */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap');

    :root {
      --bg-white: #FFFFFF;
      --text-charcoal: #252B39;
      --accent-blue: #2684FF;
      --text-muted: #747985;
      --border-light: #E4E7EB;
      --bg-soft-blue: #EDF5FF;
      --bg-subtle: #F8FAFC;
    }

    body {
      font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      color: var(--text-charcoal);
      background-color: var(--bg-white);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .font-sketch {
      font-family: 'Caveat', cursive;
    }

    /* Subtle notebook dot grid used very lightly in select empty/accent areas */
    .notebook-dots {
      background-image: radial-gradient(#CBD5E1 1px, transparent 1px);
      background-size: 20px 20px;
    }

    /* Logo inner spiral smooth hover rotation */
    .elseodd-spiral {
      transform-origin: 185px 46px;
      transition: transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .elseodd-logo-group:hover .elseodd-spiral {
      transform: rotate(360deg);
    }

    /* Sketch stroke reveal for underlines */
    .sketch-underline path {
      stroke-dasharray: 320;
      stroke-dashoffset: 0;
      transition: stroke-dashoffset 0.45s ease-out;
    }

    /* Nav hover underline reveal */
    .nav-hover-line {
      transform: scaleX(0);
      transform-origin: left center;
      transition: transform 0.25s ease-out;
    }
    .group:hover .nav-hover-line {
      transform: scaleX(1);
    }

    /* Subtle icon lift and tilt on activity hover */
    .sketch-icon-hover {
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .group:hover .sketch-icon-hover {
      transform: translateY(-3px) rotate(-3deg);
    }

    /* Button arrow slide */
    .arrow-slide {
      transition: transform 0.22s ease-out;
    }
    .group:hover .arrow-slide {
      transform: translateX(4px);
    }

    /* Section soft fade-in */
    .reveal-section {
      opacity: 0;
      transform: translateY(14px);
      transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    .reveal-section.is-visible {
      opacity: 1;
      transform: translateY(0);
    }

    /* Respect reduced motion accessibility preferences */
    @media (prefers-reduced-motion: reduce) {
      .elseodd-spiral,
      .sketch-underline path,
      .nav-hover-line,
      .sketch-icon-hover,
      .arrow-slide,
      .reveal-section {
        transition: none !important;
        animation: none !important;
        transform: none !important;
        opacity: 1 !important;
      }
      .elseodd-logo-group:hover .elseodd-spiral {
        transform: none !important;
      }
    }
  `}</style>
);

/* ============================================================================
   INTERSECTION OBSERVER REVEAL WRAPPER
   Gently fades sections into view as the user scrolls.
   ============================================================================ */
const RevealSection = ({ children, className = '', id }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Immediately reveal if reduced motion is preferred or IntersectionObserver unavailable
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      id={id}
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

/* ============================================================================
   ELSEODD.COM LOGO COMPONENT
   Faithfully reproduces the hand-drawn, marker/watercolor-filled wordmark:
   - "else" in dark charcoal (#252B39) slightly offset inside irregular outlines
   - "odd" in bright blue (#2684FF) slightly offset inside irregular outlines
   - Distinctive spiral inside the "o" (no plant/leaf), subtle spin on hover
   - ".com" in lighter muted gray (#747985) sketchy lowercase strokes
   ============================================================================ */
const ElseoddLogo = ({ className = 'h-9 w-auto' }) => (
  <svg
    viewBox="0 0 368 82"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`elseodd-logo-group select-none ${className}`}
    role="img"
    aria-label="elseodd.com"
  >
    {/* ==================== "e" (1) — Dark Charcoal ==================== */}
    <g>
      {/* Slightly offset watercolor/marker fill */}
      <path
        d="M44.5 52.8 C40.5 60.5 31.8 65.8 22.8 65.4 C11.2 64.9 4.5 56.2 4.8 45.2 C5.1 33.8 13.8 25.4 25.4 25.4 C37.2 25.4 45.2 33.6 45.5 45.2 C45.5 47.4 44.8 48.8 42.6 48.9 L17.6 49.0 C18.8 54.4 23.2 56.8 28.4 56.5 C32.6 56.3 36.2 54.4 39.2 51.2 Z M17.5 41.2 L33.4 41.0 C32.5 35.8 29.0 33.2 25.2 33.2 C21.2 33.2 18.2 36.0 17.5 41.2 Z"
        fill="#252B39"
        fillRule="evenodd"
        opacity="0.93"
      />
      {/* Slightly irregular charcoal hand-drawn outline */}
      <path
        d="M43.2 53.2 C39.4 61.1 30.8 66.2 21.8 65.8 C10.4 65.2 3.8 56.5 4.2 45.4 C4.5 34.0 13.0 25.2 24.8 25.1 C36.8 25.0 44.8 33.4 45.1 45.1 C45.2 47.2 44.4 48.5 42.2 48.6 L17.2 48.7 C18.6 54.0 22.8 56.4 28.0 56.2 C32.2 56.0 35.8 54.0 38.8 50.8 L43.2 53.2 Z"
        stroke="#1C212C"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.2 41.0 L33.1 40.9 C32.2 35.6 28.6 33.0 24.8 33.0 C20.8 33.0 17.9 35.8 17.2 41.0 Z"
        stroke="#1C212C"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>

    {/* ==================== "l" — Dark Charcoal ==================== */}
    <g>
      <path
        d="M55.6 13.6 L65.8 13.2 L66.3 64.5 L55.4 64.8 Z"
        fill="#252B39"
        opacity="0.93"
      />
      <path
        d="M54.6 12.9 C57.8 12.6 62.2 12.6 65.2 12.9 C65.7 28.5 65.4 48.2 65.8 64.2 C62.0 64.6 58.2 64.5 54.8 64.4 C54.5 47.6 54.8 29.8 54.6 12.9 Z"
        stroke="#1C212C"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>

    {/* ==================== "s" — Dark Charcoal ==================== */}
    <g>
      <path
        d="M107.2 34.4 C103.5 31.2 98.2 29.6 93.4 29.8 C89.2 30.0 86.4 31.8 86.5 34.2 C86.6 36.8 89.6 38.0 95.5 39.2 C104.2 41.0 110.2 44.4 110.2 52.6 C110.2 60.8 102.5 65.8 92.2 65.8 C84.5 65.8 78.0 63.2 74.2 59.4 L78.8 52.4 C82.5 55.6 87.2 57.6 92.0 57.5 C96.4 57.4 99.4 55.8 99.4 53.2 C99.4 50.4 96.4 49.0 90.2 47.6 C81.6 45.8 75.8 42.2 75.8 34.6 C75.8 27.0 82.8 21.8 93.0 21.8 C99.8 21.8 105.5 24.0 109.4 27.6 Z"
        fill="#252B39"
        opacity="0.93"
      />
      <path
        d="M106.4 34.0 C102.8 30.9 97.6 29.4 92.8 29.6 C88.6 29.8 85.8 31.6 85.9 34.0 C86.0 36.6 89.0 37.8 94.9 39.0 C103.6 40.8 109.6 44.2 109.6 52.4 C109.6 60.6 101.8 65.5 91.5 65.5 C83.8 65.5 77.4 62.9 73.6 59.1 L78.2 52.1 C81.9 55.3 86.6 57.3 91.4 57.2 C95.8 57.1 98.8 55.5 98.8 52.9 C98.8 50.1 95.8 48.7 89.6 47.3 C81.0 45.5 75.2 41.9 75.2 34.3 C75.2 26.7 82.2 21.5 92.4 21.5 C99.2 21.5 104.9 23.7 108.8 27.3 L106.4 34.0 Z"
        stroke="#1C212C"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>

    {/* ==================== "e" (2) — Dark Charcoal ==================== */}
    <g>
      <path
        d="M155.8 52.8 C151.8 60.5 143.1 65.8 134.1 65.4 C122.5 64.9 115.8 56.2 116.1 45.2 C116.4 33.8 125.1 25.4 136.7 25.4 C148.5 25.4 156.5 33.6 156.8 45.2 C156.8 47.4 156.1 48.8 153.9 48.9 L128.9 49.0 C130.1 54.4 134.5 56.8 139.7 56.5 C143.9 56.3 147.5 54.4 150.5 51.2 Z M128.8 41.2 L144.7 41.0 C143.8 35.8 140.3 33.2 136.5 33.2 C132.5 33.2 129.5 36.0 128.8 41.2 Z"
        fill="#252B39"
        fillRule="evenodd"
        opacity="0.93"
      />
      <path
        d="M154.5 53.2 C150.7 61.1 142.1 66.2 133.1 65.8 C121.7 65.2 115.1 56.5 115.5 45.4 C115.8 34.0 124.3 25.2 136.1 25.1 C148.1 25.0 156.1 33.4 156.4 45.1 C156.5 47.2 155.7 48.5 153.5 48.6 L128.5 48.7 C129.9 54.0 134.1 56.4 139.3 56.2 C143.5 56.0 147.1 54.0 150.1 50.8 L154.5 53.2 Z"
        stroke="#1C212C"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M128.5 41.0 L144.4 40.9 C143.5 35.6 139.9 33.0 136.1 33.0 C132.1 33.0 129.2 35.8 128.5 41.0 Z"
        stroke="#1C212C"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>

    {/* ==================== "o" with Spiral — Bright Blue ==================== */}
    <g>
      {/* Bright blue watercolor/marker ring fill slightly offset */}
      <path
        d="M186.2 26.2 C198.4 26.2 207.2 34.8 207.0 46.2 C206.8 57.6 198.0 66.2 185.8 66.2 C173.6 66.2 164.8 57.4 165.0 46.0 C165.2 34.6 174.0 26.2 186.2 26.2 Z M186.0 35.4 C179.4 35.4 174.5 39.9 174.5 46.1 C174.5 52.3 179.4 56.8 186.0 56.8 C192.6 56.8 197.5 52.3 197.5 46.1 C197.5 39.9 192.6 35.4 186.0 35.4 Z"
        fill="#2684FF"
        fillRule="evenodd"
        opacity="0.94"
      />
      {/* Hand-drawn slightly open/sketchy charcoal outer ring */}
      <path
        d="M188.0 25.0 C174.8 24.4 163.8 33.6 163.6 46.0 C163.4 58.2 172.8 66.8 185.5 66.6 C198.4 66.4 207.6 57.6 207.4 45.4 C207.2 34.4 198.8 26.4 187.4 26.2"
        stroke="#1C212C"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Distinctive dark charcoal hand-drawn inner spiral */}
      <g className="elseodd-spiral">
        <path
          d="M185.2 46.2 C185.2 44.2 187.4 43.4 188.8 44.8 C190.6 46.6 189.6 50.2 186.4 51.0 C182.2 52.0 178.4 48.6 178.8 44.0 C179.2 38.4 184.4 35.2 189.8 36.2 C195.8 37.3 198.8 43.4 197.2 49.4 C195.6 55.2 189.4 58.4 183.2 57.2"
          stroke="#1C212C"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>

    {/* ==================== "d" (1) — Bright Blue ==================== */}
    <g>
      {/* Offset blue fill */}
      <path
        d="M244.4 13.6 L254.6 13.4 L254.8 64.8 L244.8 65.0 L244.6 59.2 C241.4 63.4 236.2 66.0 230.2 66.0 C219.2 66.0 211.8 57.4 211.8 45.8 C211.8 34.0 219.4 25.4 230.6 25.4 C236.4 25.4 241.2 27.8 244.4 31.8 Z M233.4 34.4 C227.2 34.4 222.8 39.2 222.8 45.8 C222.8 52.4 227.2 57.2 233.4 57.2 C239.6 57.2 244.2 52.4 244.2 45.8 C244.2 39.2 239.6 34.4 233.4 34.4 Z"
        fill="#2684FF"
        fillRule="evenodd"
        opacity="0.94"
      />
      {/* Slightly offset irregular charcoal outline */}
      <path
        d="M243.4 12.8 L253.6 12.6 C254.0 29.8 253.8 47.4 254.0 64.2 L243.8 64.4 L243.6 58.8 C240.4 63.2 235.2 65.8 229.0 65.8 C218.2 65.8 210.8 57.2 210.8 45.6 C210.8 33.8 218.4 25.2 229.6 25.2 C235.4 25.2 240.2 27.6 243.4 31.6 L243.4 12.8 Z"
        stroke="#1C212C"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M232.4 34.2 C226.2 34.2 221.8 39.0 221.8 45.6 C221.8 52.2 226.2 57.0 232.4 57.0 C238.6 57.0 243.2 52.2 243.2 45.6 C243.2 39.0 238.6 34.2 232.4 34.2 Z"
        stroke="#1C212C"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>

    {/* ==================== "d" (2) — Bright Blue ==================== */}
    <g>
      {/* Offset blue fill */}
      <path
        d="M292.6 13.6 L302.8 13.2 L303.2 64.6 L293.0 64.8 L292.8 59.0 C289.6 63.2 284.4 66.0 278.4 66.0 C267.4 66.0 260.0 57.4 260.0 45.8 C260.0 34.0 267.6 25.4 278.8 25.4 C284.6 25.4 289.4 27.8 292.6 31.8 Z M281.6 34.4 C275.4 34.4 271.0 39.2 271.0 45.8 C271.0 52.4 275.4 57.2 281.6 57.2 C287.8 57.2 292.4 52.4 292.4 45.8 C292.4 39.2 287.8 34.4 281.6 34.4 Z"
        fill="#2684FF"
        fillRule="evenodd"
        opacity="0.94"
      />
      {/* Slightly offset irregular charcoal outline (deliberately quirky right stem) */}
      <path
        d="M291.6 12.6 L303.4 12.0 C303.8 29.5 302.6 47.4 302.8 64.2 L292.2 64.5 L292.0 58.8 C288.8 63.2 283.6 65.8 277.4 65.8 C266.6 65.8 259.2 57.2 259.2 45.6 C259.2 33.8 266.8 25.2 278.0 25.2 C283.8 25.2 288.6 27.6 291.6 31.6 L291.6 12.6 Z"
        stroke="#1C212C"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M280.6 34.2 C274.4 34.2 270.0 39.0 270.0 45.6 C270.0 52.2 274.4 57.0 280.6 57.0 C286.8 57.0 291.4 52.2 291.4 45.6 C291.4 39.0 286.8 34.2 280.6 34.2 Z"
        stroke="#1C212C"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>

    {/* ==================== ".com" — Muted Gray Sketchy Strokes ==================== */}
    <g stroke="#747985" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {/* Dot */}
      <circle cx="311.2" cy="61.2" r="1.4" fill="#747985" />
      {/* c */}
      <path d="M327.2 52.4 C324.4 49.8 318.8 50.2 317.6 55.6 C316.5 60.8 320.6 64.2 326.8 62.2" />
      {/* o */}
      <path d="M337.0 50.6 C332.8 50.6 330.6 53.8 330.8 57.4 C331.0 61.2 333.8 63.4 337.6 63.2 C341.4 63.0 343.6 59.8 343.4 56.2 C343.2 52.4 340.6 50.6 337.0 50.6 Z" />
      {/* m */}
      <path d="M348.2 63.0 L348.4 51.4 C349.6 50.4 354.6 50.2 355.4 54.4 L355.4 62.8 M355.4 54.4 C356.8 50.2 362.0 50.2 362.6 54.8 L362.8 63.0" />
    </g>
  </svg>
);

/* ============================================================================
   HAND-DRAWN DECORATIVE STROKES & UNDERLINES
   ============================================================================ */
const HandDrawnUnderline = ({ className = 'w-full h-3' }) => (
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

const NavActiveUnderline = () => (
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

const VerticalBlueAccent = () => (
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

/* ============================================================================
   CUSTOM HAND-DRAWN SVG ILLUSTRATIONS
   Charcoal (#252B39) slightly uneven strokes + selective bright blue (#2684FF)
   accents on transparent backgrounds.
   ============================================================================ */

/* Home Hero Illustration:
   Stack of books, laboratory flask with blue liquid/bubbles, small die (dice),
   coffee mug with steam wisps, and a simple mechanical gear. */
const HeroLabSketch = () => (
  <svg
    viewBox="0 0 460 360"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full max-w-[460px] h-auto mx-auto"
    role="img"
    aria-label="Hand-drawn sketch of a researcher's desk with books, laboratory flask, coffee mug, die, and mechanical gear"
  >
    {/* Subtle desk baseline */}
    <path
      d="M24 304 C135 301 310 306 436 302"
      stroke="#252B39"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M52 313 C140 311 215 314 285 312"
      stroke="#E4E7EB"
      strokeWidth="2"
      strokeLinecap="round"
    />

    {/* Subtle floating sketch marks / notebook annotations */}
    <path
      d="M372 52 L378 58 M378 52 L372 58"
      stroke="#2684FF"
      strokeWidth="1.8"
      strokeLinecap="round"
      opacity="0.7"
    />
    <circle cx="88" cy="76" r="3" stroke="#2684FF" strokeWidth="1.6" opacity="0.7" />
    <path
      d="M398 118 C406 116 414 119 420 116"
      stroke="#747985"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeDasharray="3 4"
    />

    {/* ==================== 1. MECHANICAL GEAR (top-right background) ==================== */}
    <g transform="translate(292, 64)">
      {/* Soft pale blue inner accent */}
      <circle cx="36" cy="36" r="19" fill="#EDF5FF" />
      {/* Gear outer teeth path */}
      <path
        d="M32 4 L40 4 L42 12 C46 13 49 15 52 17 L60 13 L65 19 L60 26 C62 29 63 33 63 37 L71 39 L70 47 L62 48 C60 52 58 55 55 58 L59 65 L52 70 L46 64 C42 66 38 67 34 67 L32 75 L24 74 L24 66 C20 64 17 62 14 59 L7 63 L3 56 L9 50 C7 46 6 42 6 38 L-1 36 L0 28 L8 27 C10 23 12 20 15 17 L11 10 L18 6 L24 12 C27 10 30 9 32 4 Z"
        stroke="#252B39"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#FFFFFF"
      />
      {/* Inner blue accent ring */}
      <circle
        cx="35"
        cy="39"
        r="12"
        stroke="#2684FF"
        strokeWidth="2.2"
        strokeDasharray="24 5 18 4"
      />
      <circle cx="35" cy="39" r="4.5" stroke="#252B39" strokeWidth="2" />
    </g>

    {/* ==================== 2. STACK OF BOOKS (left) ==================== */}
    <g transform="translate(38, 174)">
      {/* Bottom thick book */}
      <path
        d="M8 92 L134 90 C138 90 140 94 140 106 C140 118 138 126 132 127 L8 128 C3 128 2 118 2 110 C2 100 4 92 8 92 Z"
        fill="#FFFFFF"
        stroke="#252B39"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Spine detail on bottom book */}
      <path d="M18 93 L18 127 M26 93 L26 127" stroke="#252B39" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M44 109 L106 108" stroke="#747985" strokeWidth="1.6" strokeLinecap="round" />

      {/* Middle blue-accented notebook */}
      <path
        d="M16 58 L128 56 C132 56 134 62 134 73 C134 83 131 89 126 90 L16 91 C11 91 10 83 10 74 C10 65 12 58 16 58 Z"
        fill="#EDF5FF"
        stroke="#252B39"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M26 58 L26 90" stroke="#2684FF" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M44 73 L96 72" stroke="#2684FF" strokeWidth="2" strokeLinecap="round" />

      {/* Top slightly tilted sketchbook */}
      <path
        d="M12 26 L122 22 C126 22 129 28 129 38 C129 48 126 54 121 55 L14 58 C9 58 8 50 8 42 C8 34 9 26 12 26 Z"
        fill="#FFFFFF"
        stroke="#252B39"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Page lines on right edge */}
      <path d="M116 32 C121 36 121 44 116 49" stroke="#747985" strokeWidth="1.5" strokeLinecap="round" />
      {/* Bookmark ribbon */}
      <path d="M92 56 L92 75 L98 69 L104 75 L104 55" fill="#2684FF" stroke="#252B39" strokeWidth="1.8" strokeLinejoin="round" />
    </g>

    {/* ==================== 3. LABORATORY FLASK (center hero piece) ==================== */}
    <g transform="translate(182, 86)">
      {/* Rising bubbles above flask */}
      <circle cx="52" cy="14" r="5" stroke="#2684FF" strokeWidth="2" fill="#EDF5FF" />
      <circle cx="66" cy="2" r="3.2" stroke="#2684FF" strokeWidth="1.8" />
      <circle cx="42" cy="28" r="2.8" fill="#2684FF" />

      {/* Flask body white base */}
      <path
        d="M36 46 L36 92 L6 174 C1 188 8 214 26 215 L92 215 C110 214 117 188 112 174 L82 92 L82 46"
        fill="#FFFFFF"
      />

      {/* Bright blue liquid fill inside lower flask (slightly imperfect offset) */}
      <path
        d="M21 146 C38 140 56 154 74 148 C84 145 92 146 98 148 L108 175 C113 188 106 210 90 211 L28 211 C12 210 5 188 10 175 Z"
        fill="#2684FF"
        opacity="0.88"
      />
      {/* Liquid surface wavy highlight */}
      <path
        d="M20 146 C38 140 56 154 74 148 C84 145 92 146 98 148"
        stroke="#252B39"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Bubbles inside liquid */}
      <circle cx="44" cy="176" r="5" stroke="#FFFFFF" strokeWidth="1.8" fill="none" />
      <circle cx="68" cy="190" r="3.5" stroke="#FFFFFF" strokeWidth="1.6" fill="none" />
      <circle cx="58" cy="166" r="2.2" fill="#FFFFFF" />

      {/* Hand-drawn charcoal flask outline */}
      <path
        d="M35 45 L35 92 L5 174 C0 189 8 215 26 216 L92 216 C110 215 118 189 112 174 L82 92 L82 45"
        stroke="#252B39"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Flask rim */}
      <path
        d="M28 44 C44 41 72 41 89 44 C91 46 89 51 84 51 C68 50 48 50 32 51 C27 51 26 46 28 44 Z"
        fill="#FFFFFF"
        stroke="#252B39"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Measurement tick marks on side */}
      <path
        d="M78 122 L88 122 M84 136 L92 136 M88 150 L96 150"
        stroke="#252B39"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </g>

    {/* ==================== 4. COFFEE MUG WITH STEAM (right) ==================== */}
    <g transform="translate(322, 206)">
      {/* Steam wisps */}
      <path
        d="M24 -8 C18 -18 28 -26 22 -36"
        stroke="#747985"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M42 -12 C37 -22 47 -30 41 -42"
        stroke="#2684FF"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M58 -6 C54 -15 62 -22 57 -30"
        stroke="#747985"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Handle */}
      <path
        d="M78 24 C96 22 102 36 98 52 C95 66 86 72 75 70"
        stroke="#252B39"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M78 32 C89 31 92 40 90 50 C88 58 83 62 76 61"
        stroke="#252B39"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Mug body */}
      <path
        d="M8 14 L78 12 C80 42 79 74 75 94 C73 98 14 99 10 94 C6 72 6 42 8 14 Z"
        fill="#FFFFFF"
        stroke="#252B39"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Mug top ellipse */}
      <ellipse
        cx="43"
        cy="13"
        rx="35"
        ry="6.5"
        fill="#EDF5FF"
        stroke="#252B39"
        strokeWidth="2.2"
      />
      {/* Small spiral doodle on mug */}
      <path
        d="M42 54 C42 51 46 50 47 53 C48 56 44 59 40 58 C36 57 35 51 38 48 C42 45 48 46 50 51"
        stroke="#2684FF"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>

    {/* ==================== 5. SMALL DIE / DICE (foreground left-center) ==================== */}
    <g transform="translate(140, 266)">
      {/* Front face */}
      <path
        d="M4 14 L30 17 L29 42 L3 39 Z"
        fill="#FFFFFF"
        stroke="#252B39"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Top face */}
      <path
        d="M4 14 L18 4 L43 7 L30 17 Z"
        fill="#EDF5FF"
        stroke="#252B39"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Right face */}
      <path
        d="M30 17 L43 7 L42 32 L29 42 Z"
        fill="#FFFFFF"
        stroke="#252B39"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Pips */}
      <circle cx="12" cy="23" r="1.9" fill="#252B39" />
      <circle cx="21" cy="33" r="1.9" fill="#252B39" />
      <circle cx="16.5" cy="28" r="1.9" fill="#2684FF" />
      <circle cx="23" cy="10.5" r="1.8" fill="#252B39" />
      <circle cx="36.5" cy="18" r="1.7" fill="#252B39" />
      <circle cx="36" cy="29" r="1.7" fill="#252B39" />
    </g>
  </svg>
);

/* About Hero Illustration: Simple hand-drawn laboratory flask */
const AboutFlaskSketch = () => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full max-w-[230px] h-auto mx-auto"
    role="img"
    aria-label="Hand-drawn laboratory flask with bubbling blue liquid"
  >
    {/* Background soft sketchy circle */}
    <path
      d="M122 28 C174 26 212 68 210 122 C208 176 168 214 116 212 C64 210 28 170 30 118 C32 68 72 30 122 28 Z"
      fill="#EDF5FF"
      opacity="0.7"
    />
    {/* Bubbles rising */}
    <circle cx="114" cy="36" r="5.5" stroke="#2684FF" strokeWidth="2.2" fill="#FFFFFF" />
    <circle cx="131" cy="21" r="3.5" stroke="#2684FF" strokeWidth="2" />
    <circle cx="122" cy="52" r="2.8" fill="#2684FF" />

    {/* Flask base */}
    <path
      d="M100 66 L100 106 L66 176 C60 189 68 206 84 207 L154 207 C170 206 178 189 172 176 L138 106 L138 66"
      fill="#FFFFFF"
    />
    {/* Blue liquid */}
    <path
      d="M79 152 C96 146 116 158 134 152 C144 149 152 150 159 153 L169 176 C174 188 167 203 152 204 L86 204 C71 203 64 188 69 176 Z"
      fill="#2684FF"
      opacity="0.88"
    />
    <path
      d="M79 152 C96 146 116 158 134 152 C144 149 152 150 159 153"
      stroke="#252B39"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    {/* Bubbles inside liquid */}
    <circle cx="104" cy="178" r="4.8" stroke="#FFFFFF" strokeWidth="1.8" />
    <circle cx="130" cy="186" r="3.2" stroke="#FFFFFF" strokeWidth="1.6" />
    <circle cx="118" cy="166" r="2.2" fill="#FFFFFF" />

    {/* Flask outline */}
    <path
      d="M100 66 L100 106 L66 176 C60 189 68 206 84 207 L154 207 C170 206 178 189 172 176 L138 106 L138 66"
      stroke="#252B39"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Rim */}
    <path
      d="M92 64 C108 61 132 61 146 64 C148 66 146 71 141 71 C126 70 110 70 96 71 C91 71 90 66 92 64 Z"
      fill="#FFFFFF"
      stroke="#252B39"
      strokeWidth="2.3"
    />
    {/* Tick marks */}
    <path d="M140 132 L149 132 M146 144 L154 144" stroke="#252B39" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/* Empty State Open Notebook Sketch */
const OpenNotebookSketch = () => (
  <svg
    viewBox="0 0 88 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-16 h-12 mx-auto"
    aria-hidden="true"
  >
    {/* Left page */}
    <path
      d="M44 16 C32 11 16 11 6 15 L6 52 C17 48 33 49 44 54"
      fill="#FFFFFF"
      stroke="#252B39"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Right page */}
    <path
      d="M44 16 C56 11 72 11 82 15 L82 52 C71 48 55 49 44 54 L44 16"
      fill="#FFFFFF"
      stroke="#252B39"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Sketch lines on left page */}
    <path d="M14 24 L34 25 M14 32 L32 33 M14 40 L28 41" stroke="#747985" strokeWidth="1.7" strokeLinecap="round" />
    {/* Small blue diagram on right page */}
    <circle cx="62" cy="30" r="6" stroke="#2684FF" strokeWidth="1.8" />
    <path d="M54 42 L72 41" stroke="#2684FF" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/* ============================================================================
   HAND-DRAWN ACTIVITY & PROCESS ICONS
   Charcoal outlines (#252B39) + selective bright blue (#2684FF) accents
   ============================================================================ */
const IconResearch = () => (
  <svg viewBox="0 0 44 44" fill="none" className="w-10 h-10 sketch-icon-hover" aria-hidden="true">
    <circle cx="19.5" cy="18.5" r="11" fill="#EDF5FF" />
    <path
      d="M19.5 7.5 C26 7.2 31 12.2 30.8 18.6 C30.6 25 25.4 29.8 19.2 29.6 C13 29.4 8.2 24.4 8.4 18.2 C8.6 12.2 13.6 7.8 19.5 7.5 Z"
      stroke="#252B39"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path d="M14 15.5 C15.2 13.2 17.5 12 20 12.2" stroke="#2684FF" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M27.6 27.2 L36.8 36.6" stroke="#252B39" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

const IconExperiment = () => (
  <svg viewBox="0 0 44 44" fill="none" className="w-10 h-10 sketch-icon-hover" aria-hidden="true">
    <path d="M14 26 L30 26 L34 34 C35 36.5 33 38.5 30 38.5 L14 38.5 C11 38.5 9 36.5 10 34 Z" fill="#2684FF" opacity="0.28" />
    <path
      d="M17.5 8 L17.5 17 L9.5 33.5 C8.5 36 10.2 38.5 13 38.5 L31 38.5 C33.8 38.5 35.5 36 34.5 33.5 L26.5 17 L26.5 8"
      stroke="#252B39"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M15 8 L29 8" stroke="#252B39" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M13.5 27 C17.5 25.5 23.5 28.5 30.5 26.8" stroke="#2684FF" strokeWidth="2.1" strokeLinecap="round" />
    <circle cx="20" cy="33" r="1.5" fill="#2684FF" />
    <circle cx="25.5" cy="31.5" r="1.2" fill="#2684FF" />
  </svg>
);

const IconBodge = () => (
  <svg viewBox="0 0 44 44" fill="none" className="w-10 h-10 sketch-icon-hover" aria-hidden="true">
    <path
      d="M27.5 9.5 C24 10.2 21.6 13.5 22.2 17.2 L10.5 29 C9 30.5 9.2 33 10.8 34.5 C12.4 36 14.8 36 16.2 34.4 L27.8 22.6 C31.5 23.2 34.8 20.8 35.4 17.2 C35.8 15.2 35.2 13.4 34.2 12 L29.8 16.4 L26.6 13.4 L31.2 9 C29.8 8.6 28.6 9.2 27.5 9.5 Z"
      fill="#EDF5FF"
      stroke="#252B39"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="13.5" cy="31.5" r="1.8" fill="#2684FF" />
    <path d="M8 14 L12 16 M11 9 L13 12" stroke="#2684FF" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const IconBuild = () => (
  <svg viewBox="0 0 44 44" fill="none" className="w-10 h-10 sketch-icon-hover" aria-hidden="true">
    {/* Top layer */}
    <path
      d="M22 8 L36 15 L22 22 L8 15 Z"
      fill="#EDF5FF"
      stroke="#252B39"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    {/* Middle layer */}
    <path
      d="M8 22 L22 29 L36 22"
      stroke="#2684FF"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Bottom layer */}
    <path
      d="M8 29 L22 36 L36 29"
      stroke="#252B39"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* Process Step Icons (About Page) */
const IconQuestion = () => (
  <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9 sketch-icon-hover" aria-hidden="true">
    <circle cx="20" cy="20" r="15" fill="#EDF5FF" stroke="#252B39" strokeWidth="2" strokeDasharray="78 6 12 4" />
    <path
      d="M16.2 15.5 C16.4 12.6 18.6 11 21 11.2 C23.6 11.4 25 13.2 24.6 15.6 C24.2 17.8 20.6 18.8 20.4 22"
      stroke="#252B39"
      strokeWidth="2.3"
      strokeLinecap="round"
    />
    <circle cx="20.4" cy="27.2" r="1.8" fill="#2684FF" />
  </svg>
);

const IconExplore = () => (
  <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9 sketch-icon-hover" aria-hidden="true">
    <circle cx="20" cy="20" r="14.5" fill="#FFFFFF" stroke="#252B39" strokeWidth="2.1" />
    <path d="M25.5 14.5 L21.8 21.8 L14.5 25.5 L18.2 18.2 Z" fill="#EDF5FF" stroke="#252B39" strokeWidth="1.9" strokeLinejoin="round" />
    <path d="M25.5 14.5 L21.8 21.8 L18.2 18.2 Z" fill="#2684FF" />
  </svg>
);

const IconLearn = () => (
  <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9 sketch-icon-hover" aria-hidden="true">
    <path
      d="M20 8 C14.5 8 11 12 11.2 16.8 C11.4 20.4 14 22.5 15.2 25.5 L24.8 25.5 C26 22.5 28.6 20.4 28.8 16.8 C29 12 25.5 8 20 8 Z"
      fill="#EDF5FF"
      stroke="#252B39"
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <path d="M16 29.5 L24 29.5 M17.5 33 L22.5 33" stroke="#252B39" strokeWidth="2.1" strokeLinecap="round" />
    <path d="M20 13.5 L20 20 M17.2 17 L22.8 17" stroke="#2684FF" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const IconIterate = () => (
  <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9 sketch-icon-hover" aria-hidden="true">
    <path
      d="M29.5 16 C27.8 11.4 23.4 8.5 18.4 9.2 C13 10 9.2 14.8 9.6 20.4 C10 26 14.8 30.6 20.4 30.4 C25.2 30.2 29.2 27 30.2 22.5"
      stroke="#252B39"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M25.2 16.2 L30.2 16.8 L30.8 11.6"
      stroke="#2684FF"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* Hand-drawn Connecting Arrow for Process Flow */
const SketchArrowRight = () => (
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

const SketchArrowDown = () => (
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

/* Approach Minimal Hand-Drawn Icons (About Page) */
const IconIndependent = () => (
  <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8 sketch-icon-hover" aria-hidden="true">
    <path d="M18 5 L21.5 14.5 L31 18 L21.5 21.5 L18 31 L14.5 21.5 L5 18 L14.5 14.5 Z" fill="#EDF5FF" stroke="#252B39" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="18" cy="18" r="2.5" fill="#2684FF" />
  </svg>
);

const IconSmallScale = () => (
  <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8 sketch-icon-hover" aria-hidden="true">
    <rect x="6" y="16" width="12" height="12" rx="2" fill="#EDF5FF" stroke="#252B39" strokeWidth="2" />
    <rect x="20" y="8" width="10" height="10" rx="2" fill="#FFFFFF" stroke="#2684FF" strokeWidth="2" />
    <path d="M22 25 L29 25" stroke="#252B39" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const IconOpenEnded = () => (
  <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8 sketch-icon-hover" aria-hidden="true">
    <path
      d="M8 23 C8 14 14 11 19 15 C24 19 29 14 29 9"
      stroke="#252B39"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path d="M24.5 9.2 L29.2 8.8 L29.6 13.8" stroke="#2684FF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="8" cy="23" r="2.4" fill="#2684FF" />
  </svg>
);

/* ============================================================================
   HEADER & NAVIGATION COMPONENT
   ============================================================================ */
const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Experiments', path: '/experiments', soon: true },
  { label: 'Research', path: '/research', soon: true },
  { label: 'Builds', path: '/builds', soon: true },
  { label: 'About', path: '/about' },
];

const Header = ({ currentRoute, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (path) => {
    onNavigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E4E7EB]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Left: Primary Hand-Drawn Logo */}
        <button
          type="button"
          onClick={() => handleNavClick('/')}
          className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] focus-visible:ring-offset-2 rounded-md py-1"
          aria-label="elseodd.com Home"
        >
          <ElseoddLogo className="h-8 sm:h-10 w-auto" />
        </button>

        {/* Right: Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNavClick(item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative py-1.5 text-[15px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] focus-visible:ring-offset-4 rounded ${
                  isActive
                    ? 'text-[#252B39]'
                    : 'text-[#747985] hover:text-[#252B39]'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  {item.label}
                </span>
                {isActive ? (
                  <span className="block absolute left-0 right-0 -bottom-1">
                    <NavActiveUnderline />
                  </span>
                ) : (
                  <span
                    className="nav-hover-line block absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#2684FF]/60 rounded-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden p-2.5 -mr-2 text-[#252B39] hover:text-[#2684FF] rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF]"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? (
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" aria-hidden="true">
              <path d="M6 6 L18 18 M18 6 L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" aria-hidden="true">
              <path d="M4 7 C9 6.5 15 7.2 20 6.8 M4 12.2 C10 11.8 15 12.4 20 12 M4 17.5 C9 17.2 15 17.8 20 17.2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden bg-white border-t border-[#E4E7EB] px-5 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNavClick(item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-left text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[#EDF5FF] text-[#2684FF]'
                    : 'text-[#252B39] hover:bg-[#F8FAFC]'
                }`}
              >
                <span>{item.label}</span>
                {item.soon && (
                  <span className="text-xs font-normal text-[#747985] px-2 py-0.5 rounded-full border border-[#E4E7EB] bg-white">
                    Soon
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};

/* ============================================================================
   HOME PAGE ('/')
   ============================================================================ */
const HomePage = ({ onNavigate }) => {
  const coreActivities = [
    {
      title: 'Research',
      description: 'Explore interesting ideas.',
      icon: <IconResearch />,
    },
    {
      title: 'Experiment',
      description: 'Test possibilities with simple setups.',
      icon: <IconExperiment />,
    },
    {
      title: 'Bodge',
      description: 'Improvise, adapt and make it work.',
      icon: <IconBodge />,
    },
    {
      title: 'Build',
      description: 'Create small tools, prototypes and workflows.',
      icon: <IconBuild />,
    },
  ];

  return (
    <div>
      {/* ---------------- SECTION 1: HERO ---------------- */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 pb-16 sm:pt-20 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left: Copy & Actions */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#747985]">
              INDEPENDENT EXPERIMENTAL LAB
            </p>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#252B39] leading-[1.16]">
              Curiosity-Driven Research, Experiments and Creative{' '}
              <span className="relative inline-block text-[#2684FF] font-sketch font-bold text-[1.22em] leading-none tracking-normal px-0.5">
                Bodging.
                <span className="block absolute left-0 right-0 -bottom-2">
                  <HandDrawnUnderline className="w-full h-3" />
                </span>
              </span>
            </h1>

            <p className="text-lg sm:text-[19px] text-[#747985] leading-relaxed max-w-xl pt-1">
              Exploring random ideas, running small-scale experiments, improvising workflows, and building practical solutions.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/experiments')}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#2684FF] text-white font-medium text-[15px] hover:bg-[#1A73E8] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] focus-visible:ring-offset-2"
              >
                <span>Explore Experiments</span>
                <span className="arrow-slide inline-block" aria-hidden="true">→</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center px-6 py-3 rounded-lg bg-white text-[#252B39] font-medium text-[15px] border-[1.5px] border-[#252B39] hover:bg-[#EDF5FF] hover:border-[#2684FF] hover:text-[#2684FF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] focus-visible:ring-offset-2"
              >
                About the Lab
              </button>
            </div>
          </div>

          {/* Right: Hand-Drawn Desk Sketch */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <HeroLabSketch />
            <span className="font-sketch text-base text-[#747985] mt-1 tracking-wide select-none">
              fig. 01 — workbench notes
            </span>
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 2: CORE ACTIVITIES ---------------- */}
      <RevealSection>
        <section
          aria-label="Core Lab Activities"
          className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 border-t border-[#E4E7EB]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#E4E7EB]">
            {coreActivities.map((activity, idx) => (
              <div
                key={activity.title}
                className={`group py-6 sm:py-5 lg:py-2 ${
                  idx === 0
                    ? 'lg:pr-7'
                    : idx === coreActivities.length - 1
                    ? 'lg:pl-7'
                    : 'lg:px-7'
                } ${idx % 2 === 1 ? 'sm:pl-6 lg:pl-7' : 'sm:pr-6 lg:pr-7'}`}
              >
                <div className="mb-4">{activity.icon}</div>
                <h2 className="text-lg font-semibold text-[#252B39] mb-1.5">
                  {activity.title}
                </h2>
                <p className="text-[15px] text-[#747985] leading-relaxed">
                  {activity.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </RevealSection>

      {/* ---------------- SECTION 3: FROM THE LAB ---------------- */}
      <RevealSection>
        <section className="bg-[#F8FAFC] border-t border-b border-[#E4E7EB] py-16 sm:py-20">
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5">
                  <VerticalBlueAccent />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#252B39] tracking-tight">
                    From the Lab
                  </h2>
                  <p className="text-[#747985] text-[15px] sm:text-base mt-1.5">
                    Notes, experiments and small builds from our ongoing explorations.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('/experiments')}
                className="group self-start sm:self-auto inline-flex items-center gap-1.5 text-[15px] font-medium text-[#2684FF] hover:text-[#1A73E8] py-1.5 px-2 -ml-2 sm:ml-0 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF]"
              >
                <span>View All</span>
                <span className="arrow-slide inline-block" aria-hidden="true">→</span>
              </button>
            </div>

            {/* Honest Empty State — No fabricated experiments */}
            <div className="bg-white rounded-xl border-[1.5px] border-dashed border-[#CBD5E1] p-8 sm:p-12 text-center notebook-dots">
              <div className="max-w-md mx-auto bg-white/95 rounded-lg py-4 px-5">
                <OpenNotebookSketch />
                <h3 className="text-base font-semibold text-[#252B39] mt-4">
                  Lab notebook in progress
                </h3>
                <p className="text-sm sm:text-[15px] text-[#747985] mt-2 leading-relaxed">
                  Early experiments, research notes, and small builds are currently being documented on the workbench and will be published here soon.
                </p>
              </div>
            </div>
          </div>
        </section>
      </RevealSection>
    </div>
  );
};

/* ============================================================================
   ABOUT PAGE ('/about')
   ============================================================================ */
const AboutPage = () => {
  const whatWeDo = [
    {
      title: 'Research',
      description: 'Ask, explore, and understand interesting problems.',
      icon: <IconResearch />,
    },
    {
      title: 'Experiment',
      description: 'Try out ideas, run small tests, and learn from the results.',
      icon: <IconExperiment />,
    },
    {
      title: 'Build',
      description: 'Turn working ideas into simple workflows and prototypes.',
      icon: <IconBuild />,
    },
  ];

  const processSteps = [
    {
      title: 'Question',
      description: 'A curiosity, problem, or odd idea.',
      icon: <IconQuestion />,
    },
    {
      title: 'Explore',
      description: 'Research, tinker and test possibilities.',
      icon: <IconExplore />,
    },
    {
      title: 'Build',
      description: 'Turn concepts into small prototypes.',
      icon: <IconBuild />,
    },
    {
      title: 'Learn',
      description: "See what works, what doesn't, and why.",
      icon: <IconLearn />,
    },
    {
      title: 'Iterate',
      description: 'Refine, reuse, or move on.',
      icon: <IconIterate />,
    },
  ];

  const approachItems = [
    {
      title: 'Independent',
      description: 'A self-driven lab, free to explore ideas that interest us.',
      icon: <IconIndependent />,
    },
    {
      title: 'Small-scale',
      description: 'Focused, lean experiments and practical prototypes.',
      icon: <IconSmallScale />,
    },
    {
      title: 'Open-ended',
      description: 'Not limited by fixed deliverables — we explore, learn and share what we find.',
      icon: <IconOpenEnded />,
    },
  ];

  return (
    <div>
      {/* ---------------- SECTION 1: ABOUT HERO ---------------- */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 pb-14 sm:pt-20 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-8 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#747985]">
              ABOUT THE LAB
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#252B39] leading-[1.16]">
              A curiosity-driven research &amp;{' '}
              <span className="text-[#2684FF] font-sketch font-bold text-[1.22em] leading-none tracking-normal">
                experiment
              </span>{' '}
              lab.
            </h1>
            <p className="text-lg sm:text-[19px] text-[#747985] leading-relaxed max-w-xl">
              Exploring odd ideas, testing possibilities, and building small things that work.
            </p>
          </div>

          <div className="md:col-span-4 flex justify-center md:justify-end">
            <AboutFlaskSketch />
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 2: OUR PHILOSOPHY ---------------- */}
      <RevealSection>
        <section className="border-t border-[#E4E7EB] bg-[#F8FAFC]/60 py-14 sm:py-20">
          <div className="max-w-3xl mx-auto px-5 sm:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#252B39] leading-snug tracking-tight">
              Not everything needs a business case. Sometimes,{' '}
              <span className="relative inline-block text-[#2684FF] font-sketch font-bold text-[1.25em] leading-none tracking-normal">
                curiosity is enough.
                <span className="block absolute left-0 right-0 -bottom-1.5">
                  <HandDrawnUnderline className="w-full h-2.5" />
                </span>
              </span>
            </h2>

            <div className="mt-8 space-y-5 text-[16px] sm:text-[17px] text-[#252B39]/90 leading-relaxed">
              <p>
                elseodd.com is an independent lab for curious research, creative bodging, and small-scale experiments — turning odd ideas into working workflows and prototypes.
              </p>
              <p className="text-[#747985]">
                We explore ideas because they are interesting, challenging, unusual, or simply worth trying. Some experiments become useful tools, some lead to new questions, and others teach us what doesn&apos;t work.
              </p>
              <p className="font-medium text-[#252B39]">
                The objective is to explore, experiment, build, and learn.
              </p>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* ---------------- SECTION 3: WHAT WE DO ---------------- */}
      <RevealSection>
        <section className="max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-20 border-t border-[#E4E7EB]">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#747985] mb-2">
              WHAT WE DO
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#252B39] tracking-tight">
              Practical exploration, step by step.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E4E7EB]">
            {whatWeDo.map((item, idx) => (
              <div
                key={item.title}
                className={`group py-6 md:py-2 ${
                  idx === 0
                    ? 'md:pr-8'
                    : idx === whatWeDo.length - 1
                    ? 'md:pl-8'
                    : 'md:px-8'
                }`}
              >
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-lg font-semibold text-[#252B39] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-[15px] text-[#747985] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </RevealSection>

      {/* ---------------- SECTION 4: HOW WE EXPLORE IDEAS ---------------- */}
      <RevealSection>
        <section className="bg-[#F8FAFC] border-t border-b border-[#E4E7EB] py-16 sm:py-20">
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#747985] mb-2">
                HOW WE EXPLORE IDEAS
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#252B39] tracking-tight">
                From a question to a working experiment.
              </h2>
              <p className="text-[#747985] text-[15px] sm:text-base mt-3 leading-relaxed">
                We keep the process simple and hands-on — explore, test, build, and learn in small, focused cycles.
              </p>
            </div>

            {/* 5-step process flow: Horizontal on lg+, stacked cleanly on mobile */}
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-2 lg:gap-1">
              {processSteps.map((step, index) => (
                <React.Fragment key={step.title}>
                  <div className="group flex-1 bg-white lg:bg-transparent border border-[#E4E7EB] lg:border-0 rounded-xl p-5 lg:p-2 flex lg:flex-col items-start gap-4 lg:gap-3">
                    <div className="shrink-0">{step.icon}</div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-sketch text-sm text-[#2684FF] font-bold">
                          0{index + 1}
                        </span>
                        <h3 className="text-base font-semibold text-[#252B39]">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-sm text-[#747985] mt-1 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Hand-drawn connecting arrow between steps */}
                  {index < processSteps.length - 1 && (
                    <>
                      <div className="hidden lg:flex items-center pt-5 px-1">
                        <SketchArrowRight />
                      </div>
                      <div className="lg:hidden py-0.5">
                        <SketchArrowDown />
                      </div>
                    </>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
      </RevealSection>

      {/* ---------------- SECTION 5: OUR APPROACH ---------------- */}
      <RevealSection>
        <section className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#747985] mb-2">
              OUR APPROACH
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#252B39] tracking-tight">
              Independent, small-scale, and open-ended.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {approachItems.map((item) => (
              <div key={item.title} className="group space-y-3">
                <div>{item.icon}</div>
                <h3 className="text-lg font-semibold text-[#252B39]">
                  {item.title}
                </h3>
                <p className="text-[15px] text-[#747985] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </RevealSection>
    </div>
  );
};

/* ============================================================================
   COMING SOON PLACEHOLDER PAGE ('/experiments', '/research', '/builds')
   Honest lab-notebook placeholder — no fictional projects.
   ============================================================================ */
const ComingSoonPage = ({ section, onNavigate }) => {
  const sectionConfig = {
    '/experiments': {
      label: 'EXPERIMENTS',
      title: 'Small-scale experiments, coming soon.',
      description:
        'This section will hold hands-on tests, quick trials, and odd ideas we have tried on the workbench — including what worked and what did not.',
      icon: <IconExperiment />,
    },
    '/research': {
      label: 'RESEARCH',
      title: 'Curiosity-driven research notes, coming soon.',
      description:
        'Deep dives, open questions, and structured notes from exploring unusual problems will be published here once ready.',
      icon: <IconResearch />,
    },
    '/builds': {
      label: 'BUILDS',
      title: 'Practical prototypes and workflows, coming soon.',
      description:
        'Small tools, improvised workflows, and working prototypes that emerge from our experiments will live here.',
      icon: <IconBuild />,
    },
  };

  const info = sectionConfig[section] || sectionConfig['/experiments'];

  return (
    <section className="max-w-3xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
      <div className="border-[1.5px] border-dashed border-[#CBD5E1] rounded-2xl p-8 sm:p-14 bg-[#F8FAFC]/50 notebook-dots">
        <div className="bg-white/95 rounded-xl p-6 sm:p-8 border border-[#E4E7EB]/80">
          <div className="flex items-center gap-3 mb-5">
            {info.icon}
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2684FF] bg-[#EDF5FF] px-3 py-1 rounded-full">
              {info.label} · Coming Soon
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-[#252B39] tracking-tight">
            {info.title}
          </h1>

          <p className="text-[#747985] text-[15px] sm:text-base mt-3 leading-relaxed">
            {info.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-8 pt-6 border-t border-[#E4E7EB]">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2684FF] hover:text-[#1A73E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] rounded px-1 py-0.5"
            >
              <span aria-hidden="true">←</span>
              <span>Back to Home</span>
            </button>
            <span className="text-[#E4E7EB]" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="text-sm font-medium text-[#252B39] hover:text-[#2684FF] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] rounded px-1 py-0.5"
            >
              Read About the Lab
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
   MINIMAL FOOTER
   Thin horizontal divider, smaller ElseoddLogo, supporting line, Home & About.
   No invented contact details, emails, or social accounts.
   ============================================================================ */
const Footer = ({ currentRoute, onNavigate }) => (
  <footer className="border-t border-[#E4E7EB] bg-white">
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-10 sm:py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] rounded"
          aria-label="elseodd.com Home"
        >
          <ElseoddLogo className="h-7 w-auto" />
        </button>
        <p className="text-sm text-[#747985]">
          Independent research, experiments and creative bodging.
        </p>
      </div>

      <nav aria-label="Footer Navigation" className="flex items-center gap-6">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className={`text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] rounded px-1 py-0.5 ${
            currentRoute === '/'
              ? 'text-[#2684FF]'
              : 'text-[#747985] hover:text-[#252B39]'
          }`}
        >
          Home
        </button>
        <button
          type="button"
          onClick={() => onNavigate('/about')}
          className={`text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2684FF] rounded px-1 py-0.5 ${
            currentRoute === '/about'
              ? 'text-[#2684FF]'
              : 'text-[#747985] hover:text-[#252B39]'
          }`}
        >
          About
        </button>
      </nav>
    </div>
  </footer>
);

/* ============================================================================
   MAIN APPLICATION COMPONENT
   Manages client-side routing with switch/case and smooth top-scroll.
   ============================================================================ */
export default function App() {
  const [route, setRoute] = useState('/');

  const handleNavigate = (nextRoute) => {
    setRoute(nextRoute);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderPage = () => {
    switch (route) {
      case '/':
        return <HomePage onNavigate={handleNavigate} />;
      case '/about':
        return <AboutPage />;
      case '/experiments':
      case '/research':
      case '/builds':
        return <ComingSoonPage section={route} onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#252B39] selection:bg-[#EDF5FF] selection:text-[#2684FF]">
      <GlobalStyles />
      <Header currentRoute={route} onNavigate={handleNavigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer currentRoute={route} onNavigate={handleNavigate} />
    </div>
  );
}