import Link from "next/link";
import { CATEGORIES } from "@/backend/lib/categories";
import Logo from "@/frontend/components/ui/Logo";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-black/5 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="mb-4">
              <Logo size={40} />
            </div>
            <p className="text-sm text-ink-700 leading-relaxed">
              Le marché en ligne de la Côte d&apos;Ivoire. Électronique,
              électroménager et mode livrés partout au pays.
            </p>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-ink-800 mb-4">
              Catégories
            </h4>
            <ul className="space-y-2 text-sm text-ink-700">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/products?category=${c.slug}`}
                    className="hover:text-brand-600 transition"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/products?filter=promo" className="hover:text-brand-600 transition">
                  Promotions
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-ink-800 mb-4">
              Assistance
            </h4>
            <ul className="space-y-2 text-sm text-ink-700">
              <li>Livraison &amp; retours</li>
              <li>Garantie constructeur</li>
              <li>FAQ &amp; aide</li>
              <li>Nous contacter</li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-ink-800 mb-4">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-ink-700">
              <li>📍 Boulevard VGE, Marcory, Abidjan</li>
              <li>📞 +225 07 00 00 00 00</li>
              <li>✉️ contact@debymarket.ci</li>
              <li className="pt-2 flex gap-2">
                <span className="px-2 py-1 rounded bg-black/5 text-xs">Wave</span>
                <span className="px-2 py-1 rounded bg-black/5 text-xs">Orange Money</span>
                <span className="px-2 py-1 rounded bg-black/5 text-xs">MTN MoMo</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-black/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-700">
          <p>© {new Date().getFullYear()} Debymarket. Tous droits réservés — Abidjan, Côte d&apos;Ivoire.</p>
          <p>Fait avec ❤️ à Abidjan</p>
        </div>
      </div>
    </footer>
  );
}
