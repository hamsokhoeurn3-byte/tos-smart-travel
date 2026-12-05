// Decorative hero scene: a gold sun rising behind a stepped-tower temple silhouette.
const tower = 'M0 0H-16V-20H-13V-34H-10V-46H-7V-58H-4L-2 -72L0 -82L2 -72L4 -58H7V-46H10V-34H13V-20H16V0Z';

export default function AngkorScene() {
  return (
    <svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A2342" />
          <stop offset="0.65" stopColor="#1A4578" />
          <stop offset="1" stopColor="#E0A93B" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <rect width="1200" height="420" fill="url(#sky)" />
      <g className="motion-safe:animate-rise">
        <circle cx="780" cy="300" r="95" fill="#EDBE5C" />
      </g>
      <g fill="#071A33">
        <path d="M0 420V372Q300 350 600 372T1200 372V420Z" />
        <g transform="translate(780 372)">
          <rect x="-250" y="-26" width="500" height="26" />
          <rect x="-215" y="-44" width="430" height="18" />
          <rect x="-175" y="-60" width="350" height="16" />
          <g transform="translate(-150 -60) scale(1.05)"><path d={tower} /></g>
          <g transform="translate(150 -60) scale(1.05)"><path d={tower} /></g>
          <g transform="translate(-75 -60) scale(1.6)"><path d={tower} /></g>
          <g transform="translate(75 -60) scale(1.6)"><path d={tower} /></g>
          <g transform="translate(0 -60) scale(2.3)"><path d={tower} /></g>
        </g>
        <path d="M0 420V395Q200 380 420 396T860 392T1200 396V420Z" fill="#05122A" />
      </g>
    </svg>
  );
}
