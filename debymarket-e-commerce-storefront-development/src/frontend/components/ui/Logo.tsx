export default function Logo({ size = 36, withText = true }: { size?: number; withText?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-sm"
      >
        {/* Bulles décoratives */}
        <circle cx="50" cy="8" r="3" fill="#10b981" />
        <circle cx="80" cy="18" r="4" fill="#0ea5e9" />
        <circle cx="20" cy="30" r="3.5" fill="#10b981" />
        <circle cx="85" cy="55" r="3" fill="#f97316" />
        <circle cx="15" cy="75" r="4" fill="#0ea5e9" />
        <circle cx="75" cy="82" r="3.5" fill="#10b981" />
        <circle cx="30" cy="88" r="3" fill="#f97316" />
        <circle cx="88" cy="72" r="2" fill="#1a1a1a" />
        <circle cx="68" cy="90" r="2" fill="#1a1a1a" />
        <circle cx="12" cy="55" r="2" fill="#1a1a1a" />

        {/* Lignes de vitesse */}
        <line x1="5" y1="25" x2="15" y2="25" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
        <line x1="3" y1="35" x2="18" y2="35" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
        <line x1="5" y1="45" x2="15" y2="45" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
        <line x1="78" y1="30" x2="90" y2="30" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
        <line x1="82" y1="40" x2="92" y2="40" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
        <line x1="80" y1="50" x2="90" y2="50" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />

        {/* Lettre D - partie gauche */}
        {/* Contour extérieur D */}
        <path
          d="M 25 20 L 55 20 Q 75 20 75 40 L 75 45 Q 75 50 70 52 L 70 60 L 55 60 L 55 52 L 40 52 L 40 80 L 25 80 Z"
          fill="#10b981"
          stroke="#1a1a1a"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Ombre 3D D */}
        <path
          d="M 28 23 L 52 23 Q 70 23 70 40 L 70 45 Q 70 48 67 50 L 67 58 L 55 58 L 55 50 L 42 50 L 42 77 L 28 77 Z"
          fill="#0ea5e9"
          opacity="0.8"
        />
        {/* Intérieur blanc D */}
        <path
          d="M 32 28 L 50 28 Q 65 28 65 42 L 65 45 Q 65 47 62 48 L 62 55 L 50 55 L 50 48 L 45 48 L 45 72 L 32 72 Z"
          fill="white"
        />
        {/* Contour intérieur D */}
        <path
          d="M 32 28 L 50 28 Q 65 28 65 42 L 65 45 Q 65 47 62 48 L 62 55 L 50 55 L 50 48 L 45 48 L 45 72 L 32 72 Z"
          fill="none"
          stroke="#1a1a1a"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Barre verticale orange dans D */}
        <rect x="48" y="30" width="6" height="40" fill="#f97316" />

        {/* Lettre M - partie droite/basse */}
        {/* Contour extérieur M */}
        <path
          d="M 40 45 L 55 65 L 70 45 L 75 45 L 75 80 L 65 80 L 65 60 L 55 72 L 45 60 L 45 80 L 35 80 L 35 45 Z"
          fill="#0ea5e9"
          stroke="#1a1a1a"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Ombre 3D M */}
        <path
          d="M 43 48 L 55 62 L 67 48 L 70 48 L 70 77 L 62 77 L 62 62 L 55 70 L 48 62 L 48 77 L 40 77 L 40 48 Z"
          fill="#10b981"
          opacity="0.7"
        />
        {/* Intérieur blanc M */}
        <path
          d="M 46 50 L 55 62 L 64 50 L 67 50 L 67 75 L 60 75 L 60 62 L 55 68 L 50 62 L 50 75 L 43 75 L 43 50 Z"
          fill="white"
        />
        {/* Contour intérieur M */}
        <path
          d="M 46 50 L 55 62 L 64 50 L 67 50 L 67 75 L 60 75 L 60 62 L 55 68 L 50 62 L 50 75 L 43 75 L 43 50 Z"
          fill="none"
          stroke="#1a1a1a"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Barres verticales dans M */}
        <rect x="48" y="52" width="5" height="23" fill="#f97316" />
        <rect x="58" y="52" width="5" height="23" fill="#10b981" />
      </svg>
      {withText && (
        <span className="font-display text-xl font-semibold tracking-tight">Debymarket</span>
      )}
    </span>
  );
}
