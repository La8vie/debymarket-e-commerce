export const CATEGORIES = [
  {
    slug: "electronique",
    name: "Électronique",
    tagline: "Smartphones, TV, audio & accessoires high-tech.",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1600&q=80",
    accent: "from-emerald-600 via-teal-500 to-cyan-500",
  },
  {
    slug: "electromenager",
    name: "Électroménager",
    tagline: "Cuisine, lavage & confort pour toute la maison.",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1600&q=80",
    accent: "from-cyan-500 via-blue-500 to-indigo-600",
  },
  {
    slug: "mode",
    name: "Mode",
    tagline: "Prêt-à-porter, sacs et accessoires tendance.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80",
    accent: "from-emerald-500 via-green-600 to-blue-600",
  },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export function categoryLabel(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}
