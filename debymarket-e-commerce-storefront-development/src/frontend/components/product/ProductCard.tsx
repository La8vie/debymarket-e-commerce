import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/backend/db/schema";
import { formatXOF } from "@/backend/lib/format";
import Stars from "@/frontend/components/ui/Stars";

export default function ProductCard({ product }: { product: Product }) {
  const price = Number(product.price);
  const compare = product.compareAtPrice ? Number(product.compareAtPrice) : null;
  const discount = compare ? Math.round((1 - price / compare) * 100) : 0;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-black/5 hover:shadow-lg hover:border-black/10 transition-all duration-300"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#f3f2ee]">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover img-zoom"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="inline-flex items-center rounded-full bg-ink-950 text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1">
              Nouveau
            </span>
          )}
          {discount > 0 && (
            <span className="inline-flex items-center rounded-full bg-gradient-to-r from-emerald-500 to-blue-600 text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1">
              -{discount}%
            </span>
          )}
        </div>
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <p className="text-[11px] uppercase tracking-wider text-ink-700/70 font-medium">
          {product.brand}
        </p>
        <h3 className="mt-1 text-sm font-medium text-ink-950 line-clamp-2 group-hover:text-brand-600 transition">
          {product.name}
        </h3>
        <div className="mt-2 flex items-center gap-1.5">
          <Stars rating={Number(product.rating)} size={12} />
          <span className="text-[11px] text-ink-700">({product.reviewCount})</span>
        </div>
        <div className="mt-auto pt-3 flex items-baseline gap-2">
          <span className="font-display font-semibold text-base text-ink-950">
            {formatXOF(price)}
          </span>
          {compare && (
            <span className="text-xs text-ink-700 line-through">
              {formatXOF(compare)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
