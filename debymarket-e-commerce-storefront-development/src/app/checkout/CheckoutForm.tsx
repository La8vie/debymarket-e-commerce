"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/frontend/components/cart/CartProvider";
import { formatXOF } from "@/backend/lib/format";
import { WaveLogo, OrangeMoneyLogo, MTNLogo, CashLogo } from "@/frontend/components/payment/PaymentLogos";

const CITIES = [
  "Abidjan",
  "Bouaké",
  "Yamoussoukro",
  "San-Pédro",
  "Korhogo",
  "Man",
  "Daloa",
  "Grand-Bassam",
  "Anyama",
  "Divo",
];

const COMMUNES_ABIDJAN = [
  "Cocody",
  "Plateau",
  "Marcory",
  "Yopougon",
  "Abobo",
  "Adjamé",
  "Treichville",
  "Koumassi",
  "Port-Bouët",
  "Attécoubé",
  "Bingerville",
];

const PAYMENT_METHODS = [
  { id: "cod" as const, label: "Paiement à la livraison", desc: "Réglez en espèces lors de la réception.", icon: "💵", Logo: CashLogo },
  { id: "wave" as const, label: "Wave", desc: "Paiement instantané via Wave.", icon: "", Logo: WaveLogo },
  { id: "orange_money" as const, label: "Orange Money", desc: "Payez avec votre compte Orange Money.", icon: "", Logo: OrangeMoneyLogo },
  { id: "mtn" as const, label: "MTN MoMo", desc: "Paiement via MTN Mobile Money.", icon: "🟨", Logo: MTNLogo },
];

export default function CheckoutForm() {
  const { items, subtotal, clear } = useCart();
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [contact, setContact] = useState({
    fullName: "",
    phone: "",
    email: "",
  });
  const [delivery, setDelivery] = useState({
    city: "Abidjan",
    commune: "Cocody",
    address: "",
    notes: "",
  });
  const [payment, setPayment] = useState<(typeof PAYMENT_METHODS)[number]["id"]>("cod");

  const shipping = subtotal >= 50000 || items.length === 0 ? 0 : 2000;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="rounded-3xl bg-white border border-black/5 p-14 text-center">
        <p className="font-display text-2xl font-semibold">Votre panier est vide</p>
        <p className="text-sm text-ink-700 mt-2">Ajoutez des produits pour passer commande.</p>
        <Link
          href="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink-950 text-white px-6 py-3 text-sm font-semibold hover:bg-ink-800 transition"
        >
          Explorer la boutique →
        </Link>
      </div>
    );
  }

  const next = () => {
    setError(null);
    if (!contact.fullName.trim() || !contact.phone.trim()) {
      setError("Merci de renseigner votre nom et numéro de téléphone.");
      return;
    }
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = async () => {
    setError(null);
    if (!delivery.city || !delivery.commune || !delivery.address.trim()) {
      setError("Merci de compléter votre adresse de livraison.");
      return;
    }
    setSubmitting(true);
    try {
      // 1. Créer la commande
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: contact.fullName.trim(),
          phone: contact.phone.trim(),
          email: contact.email.trim() || undefined,
          city: delivery.city,
          commune: delivery.commune,
          address: delivery.address.trim(),
          notes: delivery.notes.trim() || undefined,
          paymentMethod: payment,
          items: items.map((i) => ({
            productId: i.productId,
            name: i.name,
            image: i.image,
            price: i.price,
            quantity: i.quantity,
            variant: i.variant,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Erreur lors du passage de la commande");
      }

      // Track checkout start
      if (typeof window !== "undefined") {
        const { trackEvent } = await import("@/frontend/components/analytics/AnalyticsTracker");
        trackEvent("checkout_start", "Checkout initiated", { orderId: data.orderId, total: data.total });
      }

      // 2. Paiement COD = succès direct, sinon redirection Wave/OM
      if (payment === "cod") {
        clear();
        router.push(`/checkout/success?ref=${encodeURIComponent(data.reference)}`);
        return;
      }

      // 3. Redirection vers Wave ou Orange Money
      const paymentEndpoint = payment === "wave" ? "/api/payment/wave" : "/api/payment/orange";
      const payRes = await fetch(paymentEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: data.orderId,
          amount: data.total,
          currency: "XOF",
          phone: contact.phone.trim(),
        }),
      });
      const payData = await payRes.json();

      if (payData.mode === "simulation" || !payData.checkoutUrl) {
        // Mode simulation ou erreur : succès direct pour démo
        clear();
        router.push(`/checkout/success?ref=${encodeURIComponent(data.reference)}&simulated=1`);
      } else {
        // Redirection vers la page de paiement
        window.location.href = payData.checkoutUrl;
      }
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-[1fr_400px] gap-8 lg:gap-12 items-start">
      <div className="min-w-0">
        {/* Steps */}
        <div className="flex items-center gap-4 mb-8 text-sm">
          {[
            { n: 1, label: "Contact & livraison" },
            { n: 2, label: "Paiement" },
          ].map((s, i) => (
            <div key={s.n} className="flex items-center gap-3">
              <div
                className={`h-8 w-8 rounded-full inline-flex items-center justify-center text-xs font-semibold ${
                  step >= s.n ? "bg-ink-950 text-white" : "bg-black/5 text-ink-700"
                }`}
              >
                {step > s.n ? "✓" : s.n}
              </div>
              <span className={step >= s.n ? "font-medium" : "text-ink-700"}>{s.label}</span>
              {i < 1 && <span className="w-8 sm:w-16 h-px bg-black/10" />}
            </div>
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div className="rounded-2xl bg-white border border-black/5 p-6">
              <h2 className="font-display text-lg font-semibold mb-4">Vos informations</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Nom complet *">
                  <input
                    type="text"
                    required
                    value={contact.fullName}
                    onChange={(e) => setContact({ ...contact, fullName: e.target.value })}
                    className="input"
                    placeholder="Ex : Konan Kouassi"
                  />
                </Field>
                <Field label="Téléphone *">
                  <input
                    type="tel"
                    required
                    value={contact.phone}
                    onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                    className="input"
                    placeholder="+225 07 00 00 00 00"
                  />
                </Field>
                <Field label="Email (facultatif)" full>
                  <input
                    type="email"
                    value={contact.email}
                    onChange={(e) => setContact({ ...contact, email: e.target.value })}
                    className="input"
                    placeholder="vous@exemple.com"
                  />
                </Field>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-black/5 p-6">
              <h2 className="font-display text-lg font-semibold mb-4">Adresse de livraison</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Ville *">
                  <select
                    value={delivery.city}
                    onChange={(e) => setDelivery({ ...delivery, city: e.target.value })}
                    className="input"
                  >
                    {CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Quartier / Commune *">
                  {delivery.city === "Abidjan" ? (
                    <select
                      value={delivery.commune}
                      onChange={(e) => setDelivery({ ...delivery, commune: e.target.value })}
                      className="input"
                    >
                      {COMMUNES_ABIDJAN.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={delivery.commune}
                      onChange={(e) => setDelivery({ ...delivery, commune: e.target.value })}
                      className="input"
                      placeholder="Ex : Quartier Résidentiel"
                    />
                  )}
                </Field>
                <Field label="Adresse détaillée *" full>
                  <input
                    type="text"
                    value={delivery.address}
                    onChange={(e) => setDelivery({ ...delivery, address: e.target.value })}
                    className="input"
                    placeholder="Rue, immeuble, repère, étage…"
                  />
                </Field>
                <Field label="Note pour le livreur (facultatif)" full>
                  <textarea
                    value={delivery.notes}
                    onChange={(e) => setDelivery({ ...delivery, notes: e.target.value })}
                    className="input min-h-[80px] resize-y"
                    placeholder="Ex : appeler avant d'arriver"
                  />
                </Field>
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-sm p-3">
                {error}
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <Link href="/products" className="text-sm text-ink-700 hover:text-brand-600">
                ← Continuer mes achats
              </Link>
              <button
                onClick={next}
                className="rounded-full bg-gradient-to-r from-emerald-600 to-blue-600 text-white px-6 py-3 text-sm font-semibold hover:from-emerald-700 hover:to-blue-700 transition"
              >
                Continuer vers le paiement →
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div className="rounded-2xl bg-white border border-black/5 p-6">
              <h2 className="font-display text-lg font-semibold mb-4">Mode de paiement</h2>
              <div className="grid gap-3">
                {PAYMENT_METHODS.map((m) => (
                  <label
                    key={m.id}
                    className={`flex items-center gap-4 rounded-xl border p-4 cursor-pointer transition ${
                      payment === m.id
                        ? "border-ink-950 bg-ink-950/[0.03]"
                        : "border-black/10 hover:border-ink-950"
                    }`}
                  >
                    <input
                      type="radio"
                      checked={payment === m.id}
                      onChange={() => setPayment(m.id)}
                      className="sr-only"
                    />
                    {m.Logo && <m.Logo size={40} />}
                    <div className="flex-1">
                      <p className="font-medium text-sm">{m.label}</p>
                      <p className="text-xs text-ink-700">{m.desc}</p>
                    </div>
                    <div
                      className={`h-5 w-5 rounded-full border-2 ${
                        payment === m.id ? "border-emerald-600 bg-emerald-600" : "border-black/20"
                      } flex items-center justify-center`}
                    >
                      {payment === m.id && <div className="h-1.5 w-1.5 rounded-full bg-white" />}
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-black/5 p-6">
              <h2 className="font-display text-lg font-semibold mb-2">Récapitulatif</h2>
              <p className="text-sm text-ink-700 mb-4">
                Livraison à{" "}
                <span className="font-medium text-ink-950">
                  {contact.fullName}, {delivery.commune}, {delivery.city}
                </span>
              </p>
              <button
                onClick={() => setStep(1)}
                className="text-xs text-brand-600 hover:underline"
              >
                Modifier
              </button>
            </div>

            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-sm p-3">
                {error}
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <button
                onClick={() => {
                  setStep(1);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-ink-950 hover:border-ink-950 transition"
              >
                ← Retour aux informations
              </button>
              <button
                onClick={submit}
                disabled={submitting}
                className="rounded-full bg-gradient-to-r from-emerald-600 to-blue-600 text-white px-6 py-3 text-sm font-semibold hover:from-emerald-700 hover:to-blue-700 transition disabled:opacity-60"
              >
                {submitting ? "Traitement…" : `Payer ${formatXOF(total)} →`}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Order summary */}
      <aside className="lg:sticky lg:top-24">
        <div className="rounded-2xl bg-white border border-black/5 p-6">
          <h2 className="font-display text-lg font-semibold mb-4">Votre commande</h2>
          <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
            {items.map((it) => (
              <div key={`${it.productId}-${it.variant ?? ""}`} className="flex gap-3">
                <div className="relative h-16 w-16 rounded-lg overflow-hidden bg-black/5 flex-shrink-0">
                  <Image src={it.image} alt={it.name} fill sizes="64px" className="object-cover" />
                  <span className="absolute -top-1 -right-1 bg-ink-950 text-white text-[10px] rounded-full h-5 w-5 flex items-center justify-center font-semibold">
                    {it.quantity}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium line-clamp-1">{it.name}</p>
                  {it.variant && <p className="text-[11px] text-ink-700">{it.variant}</p>}
                  <p className="text-sm font-semibold mt-0.5">
                    {formatXOF(it.price * it.quantity)}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 pt-5 border-t border-black/5 space-y-1.5 text-sm">
            <div className="flex justify-between">
              <span className="text-ink-700">Sous-total</span>
              <span>{formatXOF(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-700">Livraison</span>
              <span>{shipping === 0 ? "Gratuite" : formatXOF(shipping)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-black/5 mt-2">
              <span className="font-display font-semibold">Total</span>
              <span className="font-display font-semibold">{formatXOF(total)}</span>
            </div>
          </div>
          <p className="mt-4 text-xs text-ink-700">
            🚚 Livraison offerte dès 50 000 FCFA d&apos;achat.
          </p>
        </div>
      </aside>

      <style>{`
        .input {
          width: 100%;
          border-radius: 12px;
          border: 1px solid rgba(0,0,0,0.1);
          background: #fff;
          padding: 10px 14px;
          font-size: 14px;
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }
        .input:focus {
          border-color: #0b0f14;
          box-shadow: 0 0 0 3px rgba(11,15,20,0.08);
        }
      `}</style>
    </div>
  );
}

function Field({
  label,
  children,
  full,
}: {
  label: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <label className={`flex flex-col gap-1.5 ${full ? "sm:col-span-2" : ""}`}>
      <span className="text-xs font-medium text-ink-800">{label}</span>
      {children}
    </label>
  );
}
