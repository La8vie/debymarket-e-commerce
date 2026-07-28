"use client";

import { useState } from "react";
import { useCart } from "@/frontend/components/cart/CartProvider";
import type { Product } from "@/backend/db/schema";

export default function AddToCart({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState<string | null>(
    product.colors.length ? product.colors[0] : null,
  );
  const [size, setSize] = useState<string | null>(
    product.sizes.length ? product.sizes[0] : null,
  );
  const [pulse, setPulse] = useState(false);

  const hasVariants = product.colors.length + product.sizes.length > 0;
  const variantLabel = hasVariants
    ? [color, size].filter(Boolean).join(" · ") || undefined
    : undefined;

  const handleAdd = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: Number(product.price),
      quantity: qty,
      variant: variantLabel,
    });
    setPulse(true);
    setTimeout(() => setPulse(false), 500);
  };

  const inStock = product.stock > 0;

  return (
    <div className="space-y-5">
      {product.colors.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium">Couleur</p>
            <p className="text-xs text-ink-700">{color}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={`px-3 py-1.5 rounded-full border text-xs transition ${
                  color === c
                    ? "border-ink-950 bg-ink-950 text-white"
                    : "border-black/15 hover:border-ink-950"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {product.sizes.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium">Taille</p>
            <p className="text-xs text-ink-700">{size}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`min-w-11 px-3 py-2 rounded-lg border text-sm transition ${
                  size === s
                    ? "border-ink-950 bg-ink-950 text-white"
                    : "border-black/15 hover:border-ink-950"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center gap-3">
        <div className="inline-flex items-center rounded-full border border-black/15">
          <button
            className="h-11 w-11 inline-flex items-center justify-center text-lg text-ink-700 hover:text-brand-600"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
          >
            −
          </button>
          <span className="w-10 text-center font-medium">{qty}</span>
          <button
            className="h-11 w-11 inline-flex items-center justify-center text-lg text-ink-700 hover:text-brand-600"
            onClick={() => setQty((q) => q + 1)}
          >
            +
          </button>
        </div>
              <button
            onClick={handleAdd}
            disabled={!inStock}
            className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-blue-600 text-white px-6 py-3 text-sm font-semibold hover:from-emerald-700 hover:to-blue-700 transition disabled:bg-black/30 disabled:cursor-not-allowed ${
              pulse ? "scale-[0.98]" : ""
            }`}
            style={{ transition: "transform 0.15s ease, background-color 0.2s ease" }}
          >
            {inStock ? "Ajouter au panier" : "Rupture de stock"}
          </button>
      </div>

      <div className="grid grid-cols-3 gap-3 pt-4 border-t border-black/5 text-xs text-ink-700">
        <div className="flex items-start gap-2">
          <span>🚚</span>
          <span>Livraison rapide Abidjan</span>
        </div>
        <div className="flex items-start gap-2">
          <span>💳</span>
          <span>Paiement à la livraison</span>
        </div>
        <div className="flex items-start gap-2">
          <span>✅</span>
          <span>Garantie officielle</span>
        </div>
      </div>
    </div>
  );
}
