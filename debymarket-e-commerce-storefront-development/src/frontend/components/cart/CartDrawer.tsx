"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { useCart } from "./CartProvider";
import { formatXOF } from "@/backend/lib/format";

export default function CartDrawer() {
  const { isOpen, close, items, subtotal, updateQuantity, removeItem } = useCart();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const shipping = subtotal >= 50000 || subtotal === 0 ? 0 : 2000;
  const total = subtotal + shipping;

  return (
    <div className="fixed inset-0 z-50" aria-modal="true" role="dialog">
      <div
        className="absolute inset-0 bg-black/40 animate-fade-in"
        onClick={close}
      />
      <aside className="absolute right-0 top-0 h-full w-full sm:w-[440px] bg-white shadow-2xl flex flex-col animate-slide-in-right">
        <div className="flex items-center justify-between px-5 py-4 border-b border-black/5">
          <div>
            <h2 className="font-display text-lg font-semibold">Votre panier</h2>
            <p className="text-xs text-ink-700">
              {items.length} article{items.length > 1 ? "s" : ""}
            </p>
          </div>
          <button
            onClick={close}
            className="h-9 w-9 inline-flex items-center justify-center rounded-full hover:bg-emerald-50 text-emerald-700"
            aria-label="Fermer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <div className="h-20 w-20 rounded-full bg-emerald-50 flex items-center justify-center mb-4">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600">
                <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/>
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
              </svg>
            </div>
            <p className="font-display text-lg font-medium">Votre panier est vide</p>
            <p className="text-sm text-ink-700 mt-1">Découvrez nos produits pour commencer.</p>
              <button
                onClick={close}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-blue-600 text-white px-5 py-2.5 text-sm font-medium hover:from-emerald-700 hover:to-blue-700 transition"
            >
              Continuer mes achats
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.variant ?? ""}`}
                  className="flex gap-3 p-3 rounded-2xl border border-black/5 bg-white hover:shadow-sm transition"
                >
                  <div className="relative h-20 w-20 rounded-xl overflow-hidden bg-black/5 flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={close}
                      className="block text-sm font-medium truncate hover:text-brand-600"
                    >
                      {item.name}
                    </Link>
                    {item.variant && (
                      <p className="text-[11px] text-ink-700 mt-0.5">{item.variant}</p>
                    )}
                    <p className="text-sm font-semibold mt-1">{formatXOF(item.price)}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="inline-flex items-center rounded-full border border-black/10">
                        <button
                          className="h-7 w-7 inline-flex items-center justify-center text-ink-700 hover:text-brand-600"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1, item.variant)
                          }
                          aria-label="Diminuer"
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm">{item.quantity}</span>
                        <button
                          className="h-7 w-7 inline-flex items-center justify-center text-ink-700 hover:text-brand-600"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1, item.variant)
                          }
                          aria-label="Augmenter"
                        >
                          +
                        </button>
                      </div>
                      <button
                        className="text-xs text-ink-700 hover:text-rose-600"
                        onClick={() => removeItem(item.productId, item.variant)}
                      >
                        Retirer
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-black/5 p-5 bg-[#fafaf7]">
              <div className="space-y-1 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-ink-700">Sous-total</span>
                  <span className="font-medium">{formatXOF(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-700">Livraison</span>
                  <span className="font-medium">
                    {shipping === 0 ? "Gratuite" : formatXOF(shipping)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-black/5 mt-2">
                  <span className="font-display text-base font-semibold">Total</span>
                  <span className="font-display text-base font-semibold">{formatXOF(total)}</span>
                </div>
              </div>
              <Link
                href="/checkout"
                onClick={close}
                className="flex items-center justify-center w-full rounded-full bg-gradient-to-r from-emerald-600 to-blue-600 text-white px-5 py-3 text-sm font-semibold hover:from-emerald-700 hover:to-blue-700 transition"
              >
                Passer la commande →
              </Link>
              <button
                onClick={close}
                className="w-full text-center text-xs text-ink-700 hover:text-ink-950 mt-3"
              >
                Continuer mes achats
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
