export const HeroLabSketch = () => (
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

export const AboutFlaskSketch = () => (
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

export const OpenNotebookSketch = () => (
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
