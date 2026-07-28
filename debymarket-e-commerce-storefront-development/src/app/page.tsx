import Link from "next/link";
import Image from "next/image";
import { fetchFeatured, fetchByCategory } from "@/backend/lib/products";
import { CATEGORIES } from "@/backend/lib/categories";
import ProductCard from "@/frontend/components/product/ProductCard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [featured, elec, elem, mode] = await Promise.all([
    fetchFeatured(8),
    fetchByCategory("electronique", 4),
    fetchByCategory("electromenager", 4),
    fetchByCategory("mode", 4),
  ]);

  const noProducts = featured.length === 0;

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-emerald-50 via-cyan-50 to-blue-50" />
        <div className="absolute -top-24 -right-24 w-[500px] h-[500px] bg-emerald-200/40 rounded-full blur-3xl -z-10" />
        <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] bg-blue-200/40 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 lg:pt-20 lg:pb-28 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur border border-black/5 px-3 py-1 text-xs text-ink-800 mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Livraison partout en Côte d&apos;Ivoire
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-ink-950 leading-[1.05]">
              Le marché en ligne
              <br />
              <span className="brand-text">
                pensé pour vous.
              </span>
            </h1>
            <p className="mt-5 text-lg text-ink-800/80 max-w-xl leading-relaxed">
              Découvrez le meilleur de l&apos;électronique, de l&apos;électroménager
              et de la mode — sélectionnés pour la vie ivoirienne, livrés à
              votre porte à Abidjan et dans tout le pays.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full bg-ink-950 text-white px-6 py-3 text-sm font-semibold hover:bg-ink-800 transition"
              >
                Explorer la boutique
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/products?filter=promo"
                className="inline-flex items-center gap-2 rounded-full bg-white/80 backdrop-blur border border-black/10 px-6 py-3 text-sm font-semibold text-ink-950 hover:bg-white transition"
              >
                Voir les promotions
              </Link>
            </div>

          </div>

          <div className="relative animate-fade-up" style={{ animationDelay: "0.15s" }}>
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80"
                alt="Shopping mode et lifestyle"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/50 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-xs uppercase tracking-widest opacity-80">Édition exclusive</p>
                <p className="font-display text-2xl font-semibold mt-1">
                  Collection Rentrée 2026
                </p>
              </div>
            </div>
            <div className="hidden md:block absolute -top-8 -left-10 rounded-2xl bg-white/90 backdrop-blur shadow-xl p-4 w-56 animate-fade-up" style={{ animationDelay: "0.4s" }}>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">✓</div>
                <div>
                  <p className="text-xs text-ink-700">Commande confirmée</p>
                  <p className="text-sm font-semibold">Livraison ce soir</p>
                </div>
              </div>
            </div>
            <div className="hidden md:block absolute -bottom-6 -right-6 rounded-2xl bg-white/90 backdrop-blur shadow-xl p-4 w-56 animate-fade-up" style={{ animationDelay: "0.55s" }}>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">%</div>
                <div>
                  <p className="text-xs text-ink-700">Offre exclusive</p>
                  <p className="text-sm font-semibold">-15% dès 50 000 F</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEED CTA if empty */}
      {noProducts && (
        <div className="max-w-3xl mx-auto px-4 py-6">
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
            La boutique est vide. Cliquez pour insérer les produits de démonstration :{" "}
            <a href="/api/seed" className="underline font-semibold">
              /api/seed
            </a>
          </div>
        </div>
      )}

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-brand-600 font-semibold mb-2">
              Nos univers
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold">
              Trouvez ce que vous cherchez.
            </h2>
          </div>
          <Link href="/products" className="hidden sm:inline text-sm text-ink-700 hover:text-brand-600 transition">
            Tout voir →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {CATEGORIES.map((c, i) => (
            <Link
              key={c.slug}
              href={`/products?category=${c.slug}`}
              className="group relative overflow-hidden rounded-3xl aspect-[4/5] md:aspect-[3/4] bg-black animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <Image
                src={c.image}
                alt={c.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover opacity-90 img-zoom"
              />
              <div className={`absolute inset-0 bg-gradient-to-tr ${c.accent} opacity-30 mix-blend-multiply`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <p className="text-xs uppercase tracking-widest opacity-90">Collection</p>
                <h3 className="font-display text-3xl font-semibold mt-1">{c.name}</h3>
                <p className="text-sm opacity-90 mt-2 max-w-xs">{c.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
                  Découvrir <span className="transition group-hover:translate-x-1">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      {featured.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs uppercase tracking-widest text-brand-600 font-semibold mb-2">
                Sélection Debymarket
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold">
                Nos coups de cœur.
              </h2>
            </div>
            <Link href="/products" className="hidden sm:inline text-sm text-ink-700 hover:text-brand-600 transition">
              Voir tout →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* CATEGORY SECTIONS */}
      {[
        { title: "Électronique", slug: "electronique", items: elec },
        { title: "Électroménager", slug: "electromenager", items: elem },
        { title: "Mode", slug: "mode", items: mode },
      ].map(
        (s) =>
          s.items.length > 0 && (
            <section key={s.slug} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
              <div className="flex items-end justify-between mb-6">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold">{s.title}</h2>
                <Link
                  href={`/products?category=${s.slug}`}
                  className="text-sm text-ink-700 hover:text-brand-600 transition"
                >
                  Voir plus →
                </Link>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
                {s.items.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          ),
      )}

      {/* VALUE PROPS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { icon: "🚚", title: "Livraison rapide", body: "Abidjan sous 48h, national sous 5 jours." },
            { icon: "💳", title: "Paiement flexible", body: "Wave, Orange Money, MTN MoMo, cash à la livraison." },
            { icon: "🛡️", title: "Garantie officielle", body: "Produits neufs, garantie constructeur." },
            { icon: "🎧", title: "Service client 7j/7", body: "Une équipe à Abidjan pour vous accompagner." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl bg-white border border-black/5 p-6">
              <div className="text-3xl">{f.icon}</div>
              <p className="font-display font-semibold text-lg mt-3">{f.title}</p>
              <p className="text-sm text-ink-700 mt-1 leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl bg-ink-950 text-white p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
          <div className="relative grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-xs uppercase tracking-widest text-brand-300 font-semibold mb-3">
                Rejoignez la communauté
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
                Recevez nos offres avant tout le monde.
              </h2>
              <p className="mt-3 text-white/70 max-w-lg">
                Inscrivez-vous à notre newsletter et profitez de{" "}
                <span className="text-emerald-200 font-semibold">-15% sur votre première commande</span>.
              </p>
            </div>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                placeholder="votre@email.com"
                className="flex-1 rounded-full bg-white/10 border border-white/20 px-5 py-3 text-sm placeholder-white/50 focus:outline-none focus:border-emerald-300"
              />
              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-600 hover:to-blue-700 px-6 py-3 text-sm font-semibold transition"
              >
                S&apos;inscrire
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
