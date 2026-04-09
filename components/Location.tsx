import { MapPin } from 'lucide-react';

const distances = [
  { value: '2', unit: 'km', label: 'Turgutlu' },
  { value: '30', unit: 'km', label: 'İzmir' },
  { value: '30', unit: 'km', label: 'Manisa' }
];

export default function Location() {
  return (
    <section id="konum" className="bg-white">
      {/* Dark distance strip */}
      <div className="bg-brand-forest py-16 px-6">
        <div className="container-x">
          <div className="flex flex-wrap items-center justify-center gap-0 max-w-5xl mx-auto divide-x divide-brand-copper/20">
            {distances.map((d) => (
              <div
                key={d.label}
                className="flex-1 min-w-[200px] px-10 py-8 text-center"
              >
                <div className="font-serif text-5xl font-bold text-brand-copper leading-none mb-2">
                  {d.value}
                </div>
                <div className="text-xs text-white/50 mb-1">{d.unit}</div>
                <div className="text-xs font-semibold tracking-[0.2em] uppercase text-white">
                  {d.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Map section */}
      <div className="py-24">
        <div className="container-x max-w-6xl">
          <div className="flex items-center gap-5 mb-10">
            <div>
              <div className="section-kicker">Konum</div>
              <h2 className="section-title !mb-0">Harita</h2>
            </div>
            <div className="flex-1 h-px bg-brand-sand" />
          </div>

          <div className="grid lg:grid-cols-[2fr_1fr] gap-8 items-stretch">
            <div className="relative w-full h-[420px] overflow-hidden ring-1 ring-brand-sand">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3123.1!2d27.72!3d38.5!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDMwJzAwLjAiTiAyN8KwNDMnMTIuMCJF!5e0!3m2!1str!2str!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Yeşil Vadi Evleri konum haritası"
              />
            </div>

            <div className="bg-brand-sandLight p-8 flex flex-col justify-center">
              <div className="w-12 h-12 bg-brand-forest flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6 text-brand-copper" />
              </div>
              <div className="text-xs uppercase tracking-widest text-brand-copper font-semibold mb-2">
                Proje Adresi
              </div>
              <h3 className="font-serif text-2xl text-brand-forest mb-4 leading-tight">
                Turgutlu, Manisa
              </h3>
              <p className="text-sm text-brand-ink/70 leading-relaxed mb-6">
                Şehir merkezinin hemen yanı başında, ormanın içinde. Turgutlu'ya
                2 dakika, İzmir ve Manisa'ya 30 dakika.
              </p>
              <a
                href="https://maps.google.com/?q=Turgutlu+Manisa"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-brand-copper hover:text-brand-copperDark uppercase tracking-wider"
              >
                Yol Tarifi Al →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
