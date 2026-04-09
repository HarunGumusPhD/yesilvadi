'use client';

import { useState } from 'react';
import { Bed, Ruler, Eye, Waves, Mountain, Building2 } from 'lucide-react';

const units = [
  {
    id: '1+1',
    title: '1+1',
    count: 58,
    desc: 'Genç çiftler ve ilk ev sahipleri için kompakt ve konforlu',
    size: '55-70 m²',
    priceFrom: '2.25M TL'
  },
  {
    id: '2+1',
    title: '2+1',
    count: 50,
    desc: 'Büyüyen aileler için ferah ve pratik',
    size: '80-105 m²',
    priceFrom: '3.5M TL'
  },
  {
    id: '3+1',
    title: '3+1',
    count: 8,
    desc: 'Geniş aileler ve premium yaşam için sınırlı sayıda',
    size: '115-140 m²',
    priceFrom: '5.2M TL'
  }
];

const facades = [
  {
    id: 'sehir',
    icon: Building2,
    title: 'Şehir Cephesi',
    desc: 'Turgutlu manzarası, ekonomik giriş seviyesi',
    price: '42.489 TL/m²',
    count: 24
  },
  {
    id: 'havuz',
    icon: Waves,
    title: 'Havuz Cephesi',
    desc: 'Site havuzuna bakan sakin yaşam',
    price: '46.253 TL/m²',
    count: 43
  },
  {
    id: 'manzara',
    icon: Mountain,
    title: 'Manzara Cephesi',
    desc: "İrlamaz'ın yeşiline ve dağlarına bakış",
    price: '46.768 TL/m²',
    count: 34
  },
  {
    id: 'premium',
    icon: Eye,
    title: 'Havuz + Manzara',
    desc: 'Hem havuz hem manzara — premium koleksiyon',
    price: '52.202 TL/m²',
    count: 15,
    premium: true
  }
];

export default function UnitTypes() {
  const [active, setActive] = useState(units[0].id);
  const current = units.find((u) => u.id === active)!;

  return (
    <section id="daireler" className="py-24 bg-white">
      <div className="container-x">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="section-kicker">Daire Tipleri</div>
          <h2 className="section-title">Her yaşama bir seçenek</h2>
          <p className="text-lg text-brand-ink/70">
            1+1'den 3+1'e, şehir manzarasından havuz + doğa premium koleksiyonuna
            kadar — yaşam tarzınıza uygun seçenek Yeşil Vadi'de sizi bekliyor.
          </p>
        </div>

        {/* Unit type selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {units.map((unit) => (
            <button
              key={unit.id}
              onClick={() => setActive(unit.id)}
              className={`px-8 py-4 rounded-full font-semibold transition-all ${
                active === unit.id
                  ? 'bg-brand-forest text-white shadow-lg'
                  : 'bg-brand-sandLight text-brand-forest hover:bg-brand-sand'
              }`}
            >
              {unit.title}
              <span className="ml-2 text-xs opacity-70">({unit.count})</span>
            </button>
          ))}
        </div>

        {/* Selected unit detail */}
        <div className="max-w-4xl mx-auto mb-16 rounded-3xl bg-gradient-to-br from-brand-forest to-brand-forestDark text-white p-10 lg:p-14">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <div className="text-sm uppercase tracking-widest text-brand-sand mb-2">
                Daire tipi
              </div>
              <h3 className="font-serif text-5xl mb-4">{current.title}</h3>
              <p className="text-white/80 max-w-md mb-6">{current.desc}</p>
              <div className="flex gap-8">
                <div>
                  <div className="flex items-center gap-2 text-brand-sand text-sm mb-1">
                    <Ruler className="w-4 h-4" /> Metrekare
                  </div>
                  <div className="font-serif text-xl">{current.size}</div>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-brand-sand text-sm mb-1">
                    <Bed className="w-4 h-4" /> Başlayan fiyat
                  </div>
                  <div className="font-serif text-xl">{current.priceFrom}</div>
                </div>
              </div>
            </div>
            <a href="#iletisim" className="btn-primary whitespace-nowrap">
              Detaylı Bilgi Al
            </a>
          </div>
        </div>

        {/* Facades grid */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-center font-serif text-3xl text-brand-forest mb-10">
            Dört Cephe, Dört Yaşam
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facades.map((facade) => (
              <div
                key={facade.id}
                className={`card ${
                  facade.premium
                    ? 'ring-2 ring-brand-copper bg-gradient-to-br from-white to-brand-sandLight'
                    : ''
                }`}
              >
                {facade.premium && (
                  <div className="inline-block text-[10px] uppercase tracking-widest font-bold text-brand-copper mb-3">
                    ★ Premium
                  </div>
                )}
                <facade.icon className="w-10 h-10 text-brand-forest mb-4" />
                <h4 className="font-serif text-xl text-brand-forest mb-2">
                  {facade.title}
                </h4>
                <p className="text-sm text-brand-ink/70 mb-4 leading-relaxed">
                  {facade.desc}
                </p>
                <div className="pt-4 border-t border-black/5">
                  <div className="text-xs text-brand-ink/50 uppercase tracking-wider mb-1">
                    Ortalama fiyat
                  </div>
                  <div className="font-serif text-lg text-brand-copper">
                    {facade.price}
                  </div>
                  <div className="text-xs text-brand-ink/50 mt-1">
                    {facade.count} daire
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
