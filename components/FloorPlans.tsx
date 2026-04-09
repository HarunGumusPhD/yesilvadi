'use client';

import Image from 'next/image';
import { useState } from 'react';
import { X, Maximize2, Ruler } from 'lucide-react';

const plans = [
  {
    id: 'tip3',
    label: 'Tip 3',
    net: 91,
    brut: 117,
    desc: 'Geniş aileler için konforlu seçenek',
    image: 'https://grandstep.com.tr/wp-content/uploads/2026/02/23.jpg'
  },
  {
    id: 'tip4',
    label: 'Tip 4',
    net: 50,
    brut: 72,
    desc: 'Genç çiftler ve ilk ev sahipleri için kompakt',
    image: 'https://grandstep.com.tr/wp-content/uploads/2026/02/23.jpg'
  },
  {
    id: 'tip5',
    label: 'Tip 5',
    net: 86,
    brut: 112,
    desc: 'Büyüyen aileler için dengeli ferahlık',
    image: 'https://grandstep.com.tr/wp-content/uploads/2026/02/23.jpg'
  }
];

export default function FloorPlans() {
  const [zoom, setZoom] = useState<string | null>(null);

  return (
    <section id="daireler" className="py-24 bg-white">
      <div className="container-x">
        <div className="flex items-center gap-5 mb-14">
          <div>
            <div className="section-kicker">Mimari</div>
            <h2 className="section-title !mb-0">Kat Planları</h2>
          </div>
          <div className="flex-1 h-px bg-brand-sand" />
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="bg-brand-sandLight ring-1 ring-brand-sand/60 overflow-hidden group flex flex-col"
            >
              <button
                onClick={() => setZoom(plan.image)}
                className="relative aspect-[4/3] bg-white overflow-hidden"
                aria-label={`${plan.label} planını büyüt`}
              >
                <Image
                  src={plan.image}
                  alt={`${plan.label} kat planı`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-contain p-6 transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-brand-forest/0 group-hover:bg-brand-forest/10 transition-colors flex items-end justify-end p-4 opacity-0 group-hover:opacity-100">
                  <div className="inline-flex items-center gap-2 bg-brand-forest text-brand-copper text-[11px] uppercase tracking-wider px-4 py-2 font-semibold">
                    <Maximize2 className="w-3.5 h-3.5" />
                    Büyütmek için tıklayın
                  </div>
                </div>
              </button>
              <div className="p-6 border-t border-brand-sand/60">
                <div className="text-[10px] uppercase tracking-widest text-brand-copper font-semibold mb-1">
                  {plan.id.toUpperCase()}
                </div>
                <h3 className="font-serif text-2xl text-brand-forest mb-2">
                  {plan.label}
                </h3>
                <p className="text-sm text-brand-ink/60 mb-4">{plan.desc}</p>
                <div className="flex items-center gap-5 pt-4 border-t border-brand-sand/60">
                  <div className="flex items-center gap-2">
                    <Ruler className="w-4 h-4 text-brand-copper" />
                    <span className="text-xs text-brand-ink/60">Net</span>
                    <span className="font-serif text-lg text-brand-forest">
                      {plan.net} m²
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-brand-ink/60">Brüt</span>
                    <span className="font-serif text-lg text-brand-forest">
                      {plan.brut} m²
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Zoom modal */}
      {zoom && (
        <div
          className="fixed inset-0 z-[9999] bg-brand-forestDark/95 flex items-center justify-center p-6"
          onClick={() => setZoom(null)}
        >
          <button
            onClick={() => setZoom(null)}
            className="absolute top-6 right-6 text-brand-copper hover:text-white"
            aria-label="Kapat"
          >
            <X className="w-8 h-8" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={zoom}
            alt="Kat planı"
            className="max-w-[95vw] max-h-[92vh] object-contain bg-white p-4"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
