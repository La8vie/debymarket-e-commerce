import { notFound } from "next/navigation";
import Link from "next/link";
import { fetchProductBySlug, fetchReviews, fetchRelated } from "@/backend/lib/products";
import { formatXOF } from "@/backend/lib/format";
import { categoryLabel } from "@/backend/lib/categories";
import Stars from "@/frontend/components/ui/Stars";
import Gallery from "@/frontend/components/product/Gallery";
import AddToCart from "@/frontend/components/product/AddToCart";
import ProductCard from "@/frontend/components/product/ProductCard";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);
  if (!product) notFound();

  const [reviews, related] = await Promise.all([
    fetchReviews(product.id),
    fetchRelated(product, 4),
  ]);

  const price = Number(product.price);
  const compare = product.compareAtPrice ? Number(product.compareAtPrice) : null;
  const discount = compare ? Math.round((1 - price / compare) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      {/* Breadcrumb */}
      <nav className="text-xs text-ink-700 mb-6 flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-brand-600">Accueil</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-brand-600">Boutique</Link>
        <span>/</span>
        <Link href={`/products?category=${product.category}`} className="hover:text-brand-600">
          {categoryLabel(product.category)}
        </Link>
        <span>/</span>
        <span className="text-ink-950 truncate">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
        <Gallery images={product.images} alt={product.name} />

        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-widest text-brand-600 font-semibold">
            {product.brand} · {product.subcategory}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold mt-2 leading-tight">
            {product.name}
          </h1>

          <div className="mt-4 flex items-center gap-3">
            <Stars rating={Number(product.rating)} size={16} />
            <span className="text-sm text-ink-700">
              {Number(product.rating).toFixed(1)} · {product.reviewCount} avis
            </span>
          </div>

          <div className="mt-6 flex items-baseline gap-3 flex-wrap">
            <span className="font-display text-3xl font-semibold">{formatXOF(price)}</span>
            {compare && (
              <>
                <span className="text-lg text-ink-700 line-through">{formatXOF(compare)}</span>
            <span className="inline-flex rounded-full bg-gradient-to-r from-emerald-500 to-blue-600 text-white text-xs font-semibold px-2.5 py-1">
              -{discount}%
            </span>
              </>
            )}
          </div>

          <p className="mt-5 text-ink-800/90 leading-relaxed">{product.description}</p>

          {product.highlights.length > 0 && (
            <ul className="mt-5 grid gap-2 text-sm">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 text-emerald-600 flex-shrink-0"><path d="M20 6 9 17l-5-5"/></svg>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-4 flex items-center gap-2 text-xs">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 ${product.stock > 0 ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${product.stock > 0 ? "bg-emerald-500" : "bg-rose-500"}`} />
              {product.stock > 0 ? `En stock (${product.stock})` : "Rupture"}
            </span>
          </div>

          <div className="mt-6">
            <AddToCart product={product} />
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-16 lg:mt-20 border-t border-black/5 pt-12">
        <div className="grid lg:grid-cols-3 gap-10">
          <div>
            <h2 className="font-display text-2xl font-semibold">Avis clients</h2>
            <div className="mt-3 flex items-center gap-3">
              <Stars rating={Number(product.rating)} size={18} />
              <span className="text-sm font-medium">
                {Number(product.rating).toFixed(1)} sur 5
              </span>
            </div>
            <p className="text-sm text-ink-700 mt-1">
              Basé sur {product.reviewCount} avis vérifiés
            </p>
            <div className="mt-6 space-y-1.5">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = reviews.filter((r) => r.rating === star).length;
                const pct = reviews.length ? (count / reviews.length) * 100 : 0;
                return (
                  <div key={star} className="flex items-center gap-3 text-xs">
                    <span className="w-4 text-ink-700">{star}★</span>
                    <div className="flex-1 h-1.5 bg-black/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-500 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-6 text-right text-ink-700">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="lg:col-span-2 space-y-5">
            {reviews.length === 0 ? (
              <p className="text-sm text-ink-700">
                Aucun avis pour le moment. Soyez le premier à donner votre opinion !
              </p>
            ) : (
              reviews.map((r) => (
                <div key={r.id} className="rounded-2xl border border-black/5 bg-white p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-medium">{r.author}</p>
                      <p className="text-xs text-ink-700">{r.city}</p>
                    </div>
                    <Stars rating={r.rating} size={14} />
                  </div>
                  <p className="mt-3 font-display text-lg font-semibold">{r.title}</p>
                  <p className="mt-1.5 text-sm text-ink-800/90 leading-relaxed">{r.body}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-black/5 pt-12">
          <h2 className="font-display text-2xl font-semibold mb-6">Vous aimerez aussi</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
