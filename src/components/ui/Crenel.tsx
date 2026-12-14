/** Frise crénelée inspirée des tours de l'emblème municipal — motif signature du portail. */
export function Crenel({ className = "", color = "#D6A642" }: { className?: string; color?: string }) {
  return (
    <svg aria-hidden className={className} height="10" width="100%" preserveAspectRatio="none">
      <defs>
        <pattern id={`crenel-${color.slice(1)}`} width="28" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 10V4h7V0h7v4h7V0h7v10Z" fill={color} />
        </pattern>
      </defs>
      <rect width="100%" height="10" fill={`url(#crenel-${color.slice(1)})`} />
    </svg>
  );
}

/** Étoile à quatre branches reprise du logo. */
export function Star({ className = "", size = 14 }: { className?: string; size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 20 20" className={className}>
      <path d="M10 0c.7 5.6 3.9 9 10 10-6.1 1-9.3 4.4-10 10-.7-5.6-3.9-9-10-10 6.1-1 9.3-4.4 10-10Z" fill="currentColor" />
    </svg>
  );
}
