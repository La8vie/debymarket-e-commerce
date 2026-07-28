"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { CATEGORIES } from "@/backend/lib/categories";

export default function Filters({ resultsCount }: { resultsCount: number }) {
  const router = useRouter();
  const params = useSearchParams();

  const category = params.get("category") ?? "";
  const filter = params.get("filter") ?? "";
  const sort = params.get("sort") ?? "featured";
  const q = params.get("q") ?? "";

  const setParam = useCallback(
    (key: string, value: string | null) => {
      const next = new URLSearchParams(params.toString());
      if (value === null || value === "") next.delete(key);
      else next.set(key, value);
      router.push(`/products?${next.toString()}`, { scroll: false });
    },
    [params, router],
  );

  const clearAll = () => {
    router.push("/products", { scroll: false });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setParam("category", null)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
              !category ? "bg-ink-950 text-white" : "bg-white border border-black/10 hover:border-ink-950"
            }`}
          >
            Toutes catégories
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.slug}
              onClick={() => setParam("category", c.slug)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                category === c.slug
                  ? "bg-ink-950 text-white"
                  : "bg-white border border-black/10 hover:border-ink-950"
              }`}
            >
              {c.name}
            </button>
          ))}
          <button
            onClick={() => setParam("filter", filter === "promo" ? null : "promo")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
              filter === "promo"
                ? "bg-gradient-to-r from-emerald-600 to-blue-600 text-white"
                : "bg-white border border-black/10 hover:border-emerald-600 hover:text-emerald-700"
            }`}
          >
            % Promotions
          </button>
        </div>

        <div className="flex items-center gap-2">
          <label className="relative flex-1 sm:w-64">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-700"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="search"
              defaultValue={q}
              onKeyDown={(e) => {
                if (e.key === "Enter") setParam("q", (e.target as HTMLInputElement).value);
              }}
              placeholder="Rechercher…"
              className="w-full rounded-full border border-black/10 bg-white pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-ink-950"
            />
          </label>
          <select
            value={sort}
            onChange={(e) => setParam("sort", e.target.value)}
            className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm focus:outline-none focus:border-ink-950"
          >
            <option value="featured">Recommandés</option>
            <option value="newest">Nouveautés</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
            <option value="rating">Meilleures notes</option>
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-ink-700">
        <p>
          <span className="font-semibold text-ink-950">{resultsCount}</span>{" "}
          produit{resultsCount > 1 ? "s" : ""} trouvé{resultsCount > 1 ? "s" : ""}
        </p>
        {(category || filter || q) && (
          <button onClick={clearAll} className="hover:text-brand-600 underline">
            Réinitialiser les filtres
          </button>
        )}
      </div>
    </div>
  );
}
