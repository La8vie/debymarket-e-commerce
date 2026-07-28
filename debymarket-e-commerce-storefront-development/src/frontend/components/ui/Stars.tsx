export default function Stars({
  rating,
  size = 14,
  showEmpty = true,
}: {
  rating: number;
  size?: number;
  showEmpty?: boolean;
}) {
  const rounded = Math.round(rating * 2) / 2;
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`Note ${rating} sur 5`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const filled = rounded >= i;
        const half = !filled && rounded >= i - 0.5;
        return (
          <svg
            key={i}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            className={filled || half ? "text-emerald-500" : showEmpty ? "text-black/20" : "text-transparent"}
            fill="currentColor"
          >
            {half ? (
              <>
                <defs>
                  <linearGradient id={`half-${i}`}>
                    <stop offset="50%" stopColor="currentColor" />
                    <stop offset="50%" stopColor="rgba(0,0,0,0.15)" />
                  </linearGradient>
                </defs>
                <path
                  fill={`url(#half-${i})`}
                  d="m12 17.27 6.18 3.73-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                />
              </>
            ) : (
              <path d="m12 17.27 6.18 3.73-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            )}
          </svg>
        );
      })}
    </div>
  );
}
