export function WaveLogo({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <rect width="100" height="100" rx="12" fill="#1DA1F2" />
      {/* Pingouin stylisé */}
      <ellipse cx="50" cy="60" rx="18" ry="22" fill="#1a1a1a" />
      <ellipse cx="50" cy="65" rx="10" ry="13" fill="white" />
      <circle cx="50" cy="40" r="12" fill="#1a1a1a" />
      <circle cx="46" cy="38" r="2" fill="white" />
      <circle cx="54" cy="38" r="2" fill="white" />
      <path d="M 48 43 Q 50 45 52 43" stroke="#FF8C00" strokeWidth="2" fill="none" />
      <ellipse cx="50" cy="44" rx="3" ry="2" fill="#FF8C00" />
      <ellipse cx="42" cy="82" rx="4" ry="3" fill="#FF8C00" />
      <ellipse cx="58" cy="82" rx="4" ry="3" fill="#FF8C00" />
      <text x="50" y="95" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" fontFamily="Arial">
        wave
      </text>
    </svg>
  );
}

export function OrangeMoneyLogo({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <rect width="100" height="100" rx="12" fill="#FF7900" />
      {/* Logo Orange officiel : "orange" en blanc en bas */}
      <text x="50" y="75" textAnchor="middle" fill="white" fontSize="28" fontWeight="bold" fontFamily="Arial, sans-serif">
        orange
      </text>
    </svg>
  );
}

export function MTNLogo({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <rect width="100" height="100" rx="12" fill="#FFCC00" />
      {/* Ovale noir officiel MTN */}
      <ellipse cx="50" cy="50" rx="35" ry="22" fill="none" stroke="#1a1a1a" strokeWidth="5" />
      <text x="50" y="58" textAnchor="middle" fill="#1a1a1a" fontSize="22" fontWeight="900" fontFamily="Arial, sans-serif">
        MTN
      </text>
    </svg>
  );
}

export function CashLogo({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <rect width="100" height="100" rx="12" fill="#10B981" />
      <rect x="20" y="35" width="60" height="35" rx="4" fill="#059669" stroke="#047857" strokeWidth="2" />
      <circle cx="50" cy="52" r="12" fill="none" stroke="#10B981" strokeWidth="2" />
      <text x="50" y="57" textAnchor="middle" fill="#10B981" fontSize="14" fontWeight="bold">
        FCFA
      </text>
      <text x="50" y="90" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold" fontFamily="Arial">
        Cash
      </text>
    </svg>
  );
}
