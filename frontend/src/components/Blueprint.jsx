// Blueprint — self-hosted, brand-owned technical background used as the
// WebGL / reduced-motion / no-canvas fallback. Replaces external stock photos
// with line-art that matches the "planos técnicos" art direction and carries
// no licensing or third-party-CDN dependency. Pure SVG, no runtime cost.

const MOTIFS = {
  // Logistic route: origin -> nodes -> destination.
  route: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
      <path d="M120 470 L300 360 L470 410 L640 250" strokeDasharray="6 7" opacity="0.6" />
      {[
        [120, 470],
        [300, 360],
        [470, 410],
        [640, 250],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="9" fill="var(--bg)" />
          <circle cx={x} cy={y} r="9" />
          <circle cx={x} cy={y} r="2.5" fill="currentColor" stroke="none" />
        </g>
      ))}
      <text x="120" y="500" fontFamily="'JetBrains Mono',monospace" fontSize="11" fill="currentColor" stroke="none" opacity="0.7">ORIGEN</text>
      <text x="600" y="230" fontFamily="'JetBrains Mono',monospace" fontSize="11" fill="currentColor" stroke="none" opacity="0.7">DESTINO</text>
    </g>
  ),
  // Isometric module / unit outline.
  unit: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
      <path d="M400 210 L520 280 L520 410 L400 480 L280 410 L280 280 Z" />
      <path d="M400 210 L400 340 L520 410 M400 340 L280 410" opacity="0.7" />
      <path d="M340 315 L400 350 L460 315" opacity="0.5" strokeDasharray="4 5" />
      <circle cx="400" cy="345" r="3" fill="currentColor" stroke="none" />
    </g>
  ),
  // Concentric coordinate rings / control node.
  node: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
      <circle cx="400" cy="330" r="60" />
      <circle cx="400" cy="330" r="110" opacity="0.55" strokeDasharray="3 8" />
      <circle cx="400" cy="330" r="160" opacity="0.3" />
      <path d="M400 120 V540 M190 330 H610" opacity="0.35" strokeDasharray="6 8" />
      <circle cx="400" cy="330" r="4" fill="currentColor" stroke="none" />
    </g>
  ),
};

export const Blueprint = ({ variant = "node", label, accent = "var(--brand)", className = "" }) => {
  return (
    <div className={`absolute inset-0 overflow-hidden bg-ink ${className}`} aria-hidden="true">
      <div className="absolute inset-0 tech-grid-bg opacity-40" />
      <svg
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
        style={{ color: accent }}
      >
        {/* Corner registration marks */}
        <g stroke="currentColor" strokeWidth="1" opacity="0.35" vectorEffect="non-scaling-stroke">
          <path d="M40 40 h26 M40 40 v26" fill="none" />
          <path d="M760 40 h-26 M760 40 v26" fill="none" />
          <path d="M40 560 h26 M40 560 v-26" fill="none" />
          <path d="M760 560 h-26 M760 560 v-26" fill="none" />
        </g>
        <g opacity="0.85">{MOTIFS[variant] || MOTIFS.node}</g>
      </svg>
      {/* Depth gradient + optional mono label */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
      {label && (
        <div className="absolute bottom-4 left-4 font-mono text-[10px] tracking-[0.25em] uppercase text-neutral-500">
          {label}
        </div>
      )}
    </div>
  );
};
