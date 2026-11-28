// Small elevation drawings that mark each schedule entry. One stroke weight, navy ink,
// redline only where a change is marked.
const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, vectorEffect: "non-scaling-stroke" };

const GLYPHS = {
  "website-development": (
    <>
      <rect x="2" y="2" width="68" height="50" {...common} strokeWidth="2" />
      <path d="M2 11h68M8 19h16M44 19h20" {...common} />
      <path d="M8 28h30M8 34h22" {...common} strokeWidth="4" />
      <rect x="44" y="26" width="20" height="18" {...common} />
      <path d="M44 26l20 18M64 26L44 44" {...common} stroke="var(--hair)" />
      <rect x="8" y="40" width="14" height="6" {...common} />
    </>
  ),
  "ecommerce-development": (
    <>
      <rect x="2" y="2" width="68" height="50" {...common} strokeWidth="2" />
      <path d="M2 11h68" {...common} />
      <path d="M52 4.5h2l1.6 4h6l1.4-3h-7.6" {...common} />
      {[8, 26, 44].map((x) => (
        <g key={x}>
          <rect x={x} y="16" width="14" height="12" {...common} />
          <path d={`M${x} 16l14 12M${x + 14} 16L${x} 28`} {...common} stroke="var(--hair)" />
          <path d={`M${x} 32h9`} {...common} strokeWidth="2.5" />
        </g>
      ))}
      <rect x="44" y="40" width="20" height="7" {...common} />
    </>
  ),
  "custom-software-development": (
    <>
      <rect x="2" y="2" width="68" height="50" {...common} strokeWidth="2" />
      <path d="M18 2v50M2 11h16" {...common} />
      <path d="M6 18h8M6 24h8M6 30h8" {...common} />
      <path d="M24 10h40M24 16h40M24 22h40M44 6v20" {...common} />
      <path d="M24 46h40M27 46v-8h5v8M35 46v-14h5v14M43 46v-6h5v6M51 46v-11h5v11" {...common} />
    </>
  ),
  "website-redesign": (
    <>
      <rect x="2" y="2" width="68" height="50" {...common} strokeWidth="2" />
      <path d="M2 11h68M8 34h50M8 40h40" {...common} />
      <path d="M10 22h34" {...common} strokeWidth="4" />
      <path d="M6 16a3 3 0 0 1 6 0a3 3 0 0 1 6 0a3 3 0 0 1 6 0a3 3 0 0 1 6 0a3 3 0 0 1 6 0a3 3 0 0 1 6 0a3 3 0 0 1 3 3a3 3 0 0 1 0 6a3 3 0 0 1 -3 3a3 3 0 0 1 -6 0a3 3 0 0 1 -6 0a3 3 0 0 1 -6 0a3 3 0 0 1 -6 0a3 3 0 0 1 -6 0a3 3 0 0 1 -6 0a3 3 0 0 1 -3 -3a3 3 0 0 1 0 -6a3 3 0 0 1 3 -3z" fill="none" stroke="var(--red)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </>
  ),
  student: (
    <>
      <rect x="2" y="2" width="68" height="50" {...common} strokeWidth="2" />
      <rect x="5" y="5" width="62" height="44" {...common} />
      <path d="M40 37h27M40 43h27M52 37v12" {...common} />
      <circle cx="22" cy="24" r="10" {...common} />
      <path d="M12 24h20M22 14v20" {...common} stroke="var(--hair)" />
    </>
  ),
};

export default function ServiceGlyph({ name, className }) {
  return (
    <svg className={className} viewBox="0 0 72 54" width="72" height="54" aria-hidden="true" focusable="false">
      {GLYPHS[name] || GLYPHS["website-development"]}
    </svg>
  );
}
