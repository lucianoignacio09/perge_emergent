// PERGE mark — blue disc with white forward arrow (rebuilt as crisp SVG).
export const Logo = ({ size = 34, showText = true, className = "" }) => {
  return (
    <div className={`flex items-center gap-2.5 ${className}`} aria-label="PERGE Comercializadora">
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="50" cy="50" r="48" fill="#005CE6" />
        <path
          d="M30 41 H56 V31 L74 50 L56 69 V59 H30 Z"
          fill="#fff"
          stroke="#fff"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
      {showText && (
        <div className="leading-none">
          <span className="font-display text-[19px] font-bold tracking-tight text-white">
            PERGE
          </span>
          <span className="block font-mono text-[8px] tracking-[0.22em] text-neutral-500 uppercase mt-0.5">
            Comercializadora
          </span>
        </div>
      )}
    </div>
  );
};
