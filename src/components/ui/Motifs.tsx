/**
 * Motifs graphiques tirés du logo de la Commune de la Ville de N'Djamena :
 * la vague (le fleuve entre le sceau bleu et la terre verte), l'étoile à quatre branches
 * et l'anneau du sceau.
 */

/** Vague de séparation : la ligne d'eau du logo. `color` = couleur de la section suivante. */
export function Wave({ className = "", color = "#F5F8FC", accent = "#21A039" }: { className?: string; color?: string; accent?: string }) {
  return (
    <svg aria-hidden className={className} viewBox="0 0 1440 64" preserveAspectRatio="none" width="100%" height="64">
      <path d="M0 40C180 18 340 14 520 28s360 34 560 22 280-30 360-34v48H0Z" fill={color} />
      <path d="M0 34C180 12 340 8 520 22s360 34 560 22 280-30 360-34" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" opacity=".9" />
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

/** Anneau du sceau communal : deux cercles concentriques et les deux étoiles latérales. Décoratif. */
export function SealRings({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 400 400" className={className} fill="none">
      <circle cx="200" cy="200" r="196" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="200" cy="200" r="104" stroke="currentColor" strokeWidth="1" strokeDasharray="2 7" />
      {[[26, 200], [374, 200]].map(([x, y]) => (
        <path key={x} transform={`translate(${x - 12} ${y - 12}) scale(1.2)`} d="M10 0c.7 5.6 3.9 9 10 10-6.1 1-9.3 4.4-10 10-.7-5.6-3.9-9-10-10 6.1-1 9.3-4.4 10-10Z" fill="currentColor" />
      ))}
      <path transform="translate(188 38) scale(1.2)" d="M10 0c.7 5.6 3.9 9 10 10-6.1 1-9.3 4.4-10 10-.7-5.6-3.9-9-10-10 6.1-1 9.3-4.4 10-10Z" fill="currentColor" />
    </svg>
  );
}
