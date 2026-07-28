import CheckoutForm from "./CheckoutForm";

export const metadata = {
  title: "Commander — Debymarket",
};

export default function CheckoutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-widest text-brand-600 font-semibold mb-2">
          Finaliser ma commande
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold">
          Encore quelques étapes.
        </h1>
      </div>
      <CheckoutForm />
    </div>
  );
}
