"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/frontend/components/cart/CartProvider";
import { CATEGORIES } from "@/backend/lib/categories";
import Logo from "@/frontend/components/ui/Logo";

export default function Header() {
  const { count, open } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center group">
              <Logo size={38} />
            </Link>
            <nav className="hidden lg:flex items-center gap-6 text-sm">
              <Link href="/products" className="text-ink-800 hover:text-brand-600 transition">
                Tous les produits
              </Link>
              {CATEGORIES.map((c) => (
                <Link
                  key={c.slug}
                  href={`/products?category=${c.slug}`}
                  className="text-ink-800 hover:text-brand-600 transition"
                >
                  {c.name}
                </Link>
              ))}
              <Link href="/products?filter=promo" className="text-brand-600 font-medium hover:text-brand-700 transition">
                Promotions
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              href="/products"
              className="hidden md:inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-sm text-ink-700 hover:border-brand-500 hover:text-brand-600 transition"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              Rechercher un produit…
            </Link>
            <button
              onClick={open}
              className="relative inline-flex items-center gap-2 rounded-full bg-ink-950 text-white px-4 py-2 text-sm font-medium hover:bg-ink-800 transition"
              aria-label="Ouvrir le panier"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/>
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
              </svg>
              <span className="hidden sm:inline">Panier</span>
                {count > 0 && (
                <span className="ml-1 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 to-blue-600 text-[11px] font-bold h-5 min-w-5 px-1.5">
                  {count}
                </span>
              )}
            </button>
            <button
              className="lg:hidden inline-flex items-center justify-center rounded-full border border-black/10 h-10 w-10"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menu"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {mobileOpen ? <path d="M18 6 6 18M6 6l12 12"/> : <path d="M4 6h16M4 12h16M4 18h16"/>}
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="lg:hidden py-3 border-t border-black/5 animate-fade-in">
            <ul className="flex flex-col gap-1 text-sm">
              <li>
                <Link
                  href="/products"
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-black/5"
                >
                  Tous les produits
                </Link>
              </li>
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/products?category=${c.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 rounded-lg hover:bg-black/5"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/products?filter=promo"
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2 rounded-lg text-brand-600 font-medium hover:bg-brand-50"
                >
                  Promotions
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
