export default function AnnouncementBar() {
  const messages = [
    "🚚 Livraison gratuite à Abidjan dès 50 000 FCFA",
    "📞 Service client 7j/7 : +225 07 00 00 00 00",
    "💳 Paiement à la livraison, Wave, Orange Money & MTN MoMo",
    "🎁 -15% sur votre première commande avec le code BIENVENUE",
  ];
  const loop = [...messages, ...messages];
  return (
    <div className="bg-ink-950 text-white text-[12px] sm:text-[13px] overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee py-2">
        {loop.map((m, i) => (
          <span key={i} className="mx-8 opacity-90">
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}
