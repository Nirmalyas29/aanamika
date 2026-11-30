// Jamdani-inspired band: a diamond buti repeated along a warp line. Colour comes from `text-*` classes.
export default function WovenBorder({ className = '', height = 18, animate = false }) {
  return (
    <svg
      aria-hidden="true"
      className={`block w-full ${animate ? 'animate-weave' : ''} ${className}`}
      height={height}
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id="buti" width="28" height={height} patternUnits="userSpaceOnUse">
          <path d={`M14 2 L22 ${height / 2} L14 ${height - 2} L6 ${height / 2} Z`} fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d={`M14 ${height / 2 - 3} L17 ${height / 2} L14 ${height / 2 + 3} L11 ${height / 2} Z`} fill="currentColor" />
          <path d={`M0 ${height / 2} H5 M23 ${height / 2} H28`} stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#buti)" />
    </svg>
  );
}
