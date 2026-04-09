import { MapPin, Clock, School, Hospital, ShoppingBag, Plane } from 'lucide-react';

const distances = [
  { icon: MapPin, label: 'Turgutlu Merkez', value: '5 dk' },
  { icon: School, label: 'Okullar', value: '3-8 dk' },
  { icon: Hospital, label: 'Devlet Hastanesi', value: '7 dk' },
  { icon: ShoppingBag, label: 'Alışveriş Merkezleri', value: '10 dk' },
  { icon: Clock, label: 'Manisa Merkez', value: '30 dk' },
  { icon: Plane, label: 'İzmir ADB Havalimanı', value: '45 dk' }
];

export default function Location() {
  return (
    <section id="konum" className="py-24 bg-brand-sandLight">
      <div className="container-x">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="section-kicker">Konum & Ulaşım</div>
            <h2 className="section-title">Doğanın içinde, şehrin yanında.</h2>
            <p className="text-lg text-brand-ink/70 leading-relaxed mb-10">
              Yeşil Vadi Evleri, Turgutlu'nun doğal dokusuyla bilinen İrlamaz
              mevkii yakınında konumlanmıştır. Şehrin gürültüsünden uzak, ama
              ihtiyaç duyduğunuz her yere birkaç dakika mesafede.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {distances.map((d) => (
                <div
                  key={d.label}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white ring-1 ring-black/5"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-forest/10 flex items-center justify-center flex-shrink-0">
                    <d.icon className="w-5 h-5 text-brand-forest" />
                  </div>
                  <div>
                    <div className="text-xs text-brand-ink/50 uppercase tracking-wider">
                      {d.label}
                    </div>
                    <div className="font-serif text-lg text-brand-forest">
                      {d.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map placeholder */}
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-brand-forest to-brand-forestDark shadow-2xl">
            <div className="absolute inset-0 flex items-center justify-center text-white/60 text-sm">
              <div className="text-center p-8">
                <MapPin className="w-16 h-16 mx-auto mb-4 text-brand-sand" />
                <div className="font-serif text-2xl text-white mb-2">Turgutlu</div>
                <div className="text-white/70">İrlamaz mevkii yakını</div>
                <div className="mt-6 text-xs text-white/50">
                  İnteraktif harita yakında
                </div>
              </div>
            </div>
            {/* Decorative grid */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cg fill='none' stroke='%23E8DFC8' stroke-width='0.5'%3E%3Cpath d='M20 0v40M0 20h40'/%3E%3C/g%3E%3C/svg%3E\")"
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
