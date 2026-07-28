import Link from "next/link";

export const metadata = {
  title: "Commande confirmée — Debymarket",
};

type SearchParams = Promise<{ ref?: string }>;

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { ref } = await searchParams;
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="rounded-3xl bg-white border border-black/5 p-10 text-center shadow-sm animate-fade-up">
            <div className="mx-auto h-20 w-20 rounded-full bg-gradient-to-br from-emerald-500 to-blue-600 flex items-center justify-center text-white text-4xl shadow-lg">
          ✓
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold mt-6">
          Merci pour votre commande !
        </h1>
        <p className="text-ink-700 mt-3 max-w-md mx-auto leading-relaxed">
          Nous avons bien reçu votre commande. Notre équipe vous appelle sous peu
          pour confirmer les détails et organiser la livraison.
        </p>
        {ref && (
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink-950/[0.04] px-4 py-2 text-sm">
            <span className="text-ink-700">Référence :</span>
            <span className="font-mono font-semibold">{ref}</span>
          </div>
        )}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/products"
            className="rounded-full bg-gradient-to-r from-emerald-600 to-blue-600 text-white px-6 py-3 text-sm font-semibold hover:from-emerald-700 hover:to-blue-700 transition"
          >
            Continuer mes achats
          </Link>
          <Link
            href="/"
            className="rounded-full border border-black/10 px-6 py-3 text-sm font-semibold hover:border-ink-950 transition"
          >
            Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </div>
  );
}
