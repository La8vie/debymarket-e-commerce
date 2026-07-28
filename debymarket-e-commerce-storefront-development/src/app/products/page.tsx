import { fetchProducts, type SortKey } from "@/backend/lib/products";
import ProductCard from "@/frontend/components/product/ProductCard";
import Filters from "@/frontend/components/product/Filters";
import { categoryLabel } from "@/backend/lib/categories";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{
  category?: string;
  q?: string;
  sort?: string;
  filter?: string;
}>;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const category = params.category;
  const q = params.q;
  const sort = (params.sort as SortKey | undefined) ?? "featured";
  const onSale = params.filter === "promo";

  const products = await fetchProducts({
    category,
    q,
    sort,
    onSale,
  });

  const heading = category
    ? categoryLabel(category)
    : onSale
    ? "Promotions"
    : "Tous les produits";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-widest text-brand-600 font-semibold mb-2">
          Boutique
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold">{heading}</h1>
        <p className="text-sm text-ink-700 mt-2 max-w-2xl">
          Livraison rapide à Abidjan et partout en Côte d&apos;Ivoire. Paiement à la
          livraison ou par mobile money.
        </p>
      </div>

      <div className="mb-8">
        <Filters resultsCount={products.length} />
      </div>

      {products.length === 0 ? (
        <div className="rounded-3xl border border-black/5 bg-white p-14 text-center">
          <p className="font-display text-xl font-semibold">Aucun produit trouvé</p>
          <p className="text-sm text-ink-700 mt-2">
            Essayez avec d&apos;autres filtres ou{" "}
            <a href="/api/seed" className="underline">insérez les produits démo</a>.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
