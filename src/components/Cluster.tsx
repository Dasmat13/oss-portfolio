// Isometric plates and network traces share a 2:1 projection.
export function Cluster() {
  return (
    <svg
      className="cluster"
      aria-hidden="true"
      viewBox="-300 -225 600 450"
      fill="none"
      strokeLinejoin="round"
    >
      <defs>
        <pattern id="lattice" width="64" height="32" patternUnits="userSpaceOnUse">
          <path d="M0 16 32 0 64 16 32 32Z" stroke="currentColor" opacity=".16" />
          <circle cx="32" r="1.8" fill="currentColor" />
        </pattern>
        <linearGradient id="edge">
          <stop stopColor="#14353d" />
          <stop offset=".5" stopColor="#276665" />
          <stop offset=".501" stopColor="#0c232c" />
          <stop offset="1" stopColor="#0b3c43" />
        </linearGradient>
        <linearGradient id="lid" x2=".85" y2="1">
          <stop stopColor="#185657" />
          <stop offset=".6" stopColor="#0a302f" />
          <stop offset="1" stopColor="#137270" />
        </linearGradient>
        <radialGradient id="aura">
          <stop stopColor="#22ffcb" stopOpacity=".25" />
          <stop offset="1" stopColor="#00bfaa" stopOpacity="0" />
        </radialGradient>
        <filter id="bloom" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <g id="plate" stroke="#64f9d6">
          <path d="M-142 0v22q0 5 8 9L-8 94q8 4 16 0l126-63q8-4 8-9V0" fill="url(#edge)" />
          <path
            d="M-134 -8 -8 -71q8-4 16 0L134-8q16 8 0 16L8 71q-8 4-16 0L-134 8q-16-8 0-16Z"
            fill="url(#lid)"
            strokeWidth="1.6"
          />
          <path d="M-122 0 0-61 122 0 0 61Z" strokeDasharray="2 4" opacity=".65" />
          {[-118, -110, -102, -94, -86, -78, -70, -62].map((x) => (
            <path key={x} d={`M${x} ${84 + x / 2}v7`} stroke="#061d23" strokeWidth="3" />
          ))}
          <path d="M25 73l40-20m6-3 6-3m6-3 6-3" strokeWidth="3" strokeLinecap="round" />
        </g>
        <g id="node" stroke="#78efd5">
          <path d="M-19 0v21L0 31l19-10V0" fill="url(#edge)" />
          <path d="M-19 0 0-10 19 0 0 10Z" fill="#25887d" />
          <path d="M0 10v21M-13 0 0-6 13 0 0 6Z" />
        </g>
        <g id="wheel" stroke="#abffec" strokeWidth="6">
          <circle r="42" />
          <circle r="10" />
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} transform={`rotate(${(i * 360) / 7})`} d="M0-10V-57" strokeLinecap="round" />
          ))}
        </g>
      </defs>
      <rect x="-300" y="-225" width="600" height="450" fill="url(#lattice)" opacity=".66" />
      <ellipse rx="280" ry="215" fill="url(#aura)" />
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <g stroke="currentColor">
            <path d="M52 87 182 152l86-43M115 63l109 54 80-40M108 31l132-66v-38M32-52l124-62v-36" />
            <path
              d="M25 100 180 178M125 45l136-68v-76M152 13v-109M116 1l166-83"
              strokeDasharray="4 5"
              opacity=".55"
            />
          </g>
          <g fill="currentColor">
            <circle cx="182" cy="152" r="4" />
            <circle cx="240" cy="-35" r="4" />
            <circle cx="156" cy="-114" r="3" />
            <circle cx="224" cy="117" r="3" />
          </g>
          <use href="#node" x="240" y="-103" />
          <use href="#node" x="182" y="99" />
          <use href="#node" transform="translate(156 -171) scale(.7)" />
        </g>
      ))}
      {[62, -5, -72].map((y) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path d="M-126 44 0 107 126 44" stroke="#2affdb" strokeWidth="8" filter="url(#bloom)" />
          <use href="#plate" />
        </g>
      ))}
      <g transform="translate(0 -72) scale(1.25 .78)">
        <use href="#wheel" filter="url(#bloom)" />
        <use href="#wheel" />
      </g>
    </svg>
  );
}
