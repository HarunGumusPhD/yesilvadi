import { Check, Banknote, CalendarClock } from 'lucide-react';

const plans = [
  {
    id: 'cash',
    icon: Banknote,
    name: 'Nakit Avantajı',
    tagline: 'Peşin ödemeye özel',
    highlight: '%10',
    highlightLabel: 'iskonto',
    features: [
      'Liste fiyatı üzerinden %10 iskonto',
      'Hemen sözleşme ve tapu süreci',
      'Ek masraf yok',
      'Özel hediye paket'
    ],
    cta: 'Nakit Teklifi Al',
    featured: false
  },
  {
    id: 'installment',
    icon: CalendarClock,
    name: 'Taksit Kolaylığı',
    tagline: 'Faizsiz esnek plan',
    highlight: '24 ay',
    highlightLabel: 'vade',
    features: [
      '%35 peşinat ile başlangıç',
      '24 ay faizsiz taksit',
      '%50 peşinat seçeneğinde ek avantaj',
      'Gurbetçi dostu plan'
    ],
    cta: 'Taksit Planını Gör',
    featured: true
  }
];

export default function Pricing() {
  return (
    <section id="fiyat" className="py-24 bg-brand-sandLight">
      <div className="container-x">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="section-kicker">Fiyat & Ödeme Planı</div>
          <h2 className="section-title">İki plan, tek hedef: evinize kavuşmak.</h2>
          <p className="text-lg text-brand-ink/70">
            Şeffaf fiyatlandırma, gizli masraf yok. İki basit ödeme planından
            size uygun olanı seçin, yaşamınıza bugünden başlayın.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-10 transition-all ${
                plan.featured
                  ? 'bg-gradient-to-br from-brand-forest to-brand-forestDark text-white shadow-2xl scale-105'
                  : 'bg-white ring-1 ring-black/5'
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-copper text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full">
                  En Popüler
                </div>
              )}

              <plan.icon
                className={`w-12 h-12 mb-6 ${
                  plan.featured ? 'text-brand-sand' : 'text-brand-forest'
                }`}
              />

              <div
                className={`text-sm uppercase tracking-widest mb-2 ${
                  plan.featured ? 'text-brand-sand' : 'text-brand-copper'
                }`}
              >
                {plan.tagline}
              </div>
              <h3
                className={`font-serif text-3xl mb-6 ${
                  plan.featured ? 'text-white' : 'text-brand-forest'
                }`}
              >
                {plan.name}
              </h3>

              <div className="flex items-baseline gap-2 mb-8">
                <span
                  className={`font-serif text-6xl ${
                    plan.featured ? 'text-white' : 'text-brand-forest'
                  }`}
                >
                  {plan.highlight}
                </span>
                <span
                  className={`text-lg ${
                    plan.featured ? 'text-white/70' : 'text-brand-ink/60'
                  }`}
                >
                  {plan.highlightLabel}
                </span>
              </div>

              <ul className="space-y-3 mb-10">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        plan.featured ? 'text-brand-sand' : 'text-brand-copper'
                      }`}
                    />
                    <span
                      className={
                        plan.featured ? 'text-white/90' : 'text-brand-ink/80'
                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#iletisim"
                className={
                  plan.featured
                    ? 'btn-primary w-full'
                    : 'btn-secondary w-full'
                }
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-brand-ink/50 mt-10 max-w-2xl mx-auto">
          Fiyatlar ve ödeme planları, resmi fiyat listesi çerçevesinde
          belirlenmiştir. Kampanya ve kesin rakamlar için lütfen satış ofisimizle
          iletişime geçiniz.
        </p>
      </div>
    </section>
  );
}
