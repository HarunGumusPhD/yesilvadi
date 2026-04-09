'use client';

import Image from 'next/image';
import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const exterior = [
  'https://grandstep.com.tr/wp-content/uploads/2026/04/0.jpg',
  'https://grandstep.com.tr/wp-content/uploads/2026/04/1.jpg',
  'https://grandstep.com.tr/wp-content/uploads/2026/04/2.jpg',
  'https://grandstep.com.tr/wp-content/uploads/2026/04/3.jpg',
  'https://grandstep.com.tr/wp-content/uploads/2026/04/4.jpg',
  'https://grandstep.com.tr/wp-content/uploads/2026/04/5.jpg',
  'https://grandstep.com.tr/wp-content/uploads/2026/04/6.jpg',
  'https://grandstep.com.tr/wp-content/uploads/2026/04/7.jpg',
  'https://grandstep.com.tr/wp-content/uploads/2026/04/8.jpg',
  'https://grandstep.com.tr/wp-content/uploads/2026/04/9.jpg',
  'https://grandstep.com.tr/wp-content/uploads/2026/04/10.jpg',
  'https://grandstep.com.tr/wp-content/uploads/2026/04/13.jpg',
  'https://grandstep.com.tr/wp-content/uploads/2026/04/14.jpg',
  'https://grandstep.com.tr/wp-content/uploads/2026/04/15.jpg',
  'https://grandstep.com.tr/wp-content/uploads/2026/04/16.jpg',
  'https://grandstep.com.tr/wp-content/uploads/2026/04/17.jpg',
  'https://grandstep.com.tr/wp-content/uploads/2026/04/18.jpg',
  'https://grandstep.com.tr/wp-content/uploads/2026/04/20.jpg',
  'https://grandstep.com.tr/wp-content/uploads/2026/04/21.jpg',
  'https://grandstep.com.tr/wp-content/uploads/2026/04/22.jpg'
];

const interior = [
  { src: 'https://grandstep.com.tr/wp-content/uploads/2026/04/Daire-2_Salon-1.png', alt: 'Salon görünüşü 1' },
  { src: 'https://grandstep.com.tr/wp-content/uploads/2026/04/Daire-2_Salon-2.png', alt: 'Salon görünüşü 2' },
  { src: 'https://grandstep.com.tr/wp-content/uploads/2026/04/Daire-2_Yatak-Odasi.png', alt: 'Yatak odası' },
  { src: 'https://grandstep.com.tr/wp-content/uploads/2026/04/Daire-2_mutfak.png', alt: 'Mutfak' },
  { src: 'https://grandstep.com.tr/wp-content/uploads/2026/04/Daire-2_Cocuk-Odasi.png', alt: 'Çocuk odası' },
  { src: 'https://grandstep.com.tr/wp-content/uploads/2026/04/Daire-2_banyo.png', alt: 'Banyo' },
  { src: 'https://grandstep.com.tr/wp-content/uploads/2026/04/Daire-2_Portmanto.png', alt: 'Portmanto / giriş' }
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<{ list: string[]; index: number } | null>(null);

  const openExt = (i: number) => setLightbox({ list: exterior, index: i });
  const openInt = (i: number) =>
    setLightbox({ list: interior.map((it) => it.src), index: i });
  const close = () => setLightbox(null);
  const prev = () =>
    setLightbox((lb) =>
      lb ? { ...lb, index: (lb.index - 1 + lb.list.length) % lb.list.length } : lb
    );
  const next = () =>
    setLightbox((lb) =>
      lb ? { ...lb, index: (lb.index + 1) % lb.list.length } : lb
    );

  return (
    <section id="galeri" className="py-24 bg-brand-sandLight">
      <div className="container-x">
        {/* Exterior */}
        <div className="flex items-center gap-5 mb-10">
          <div>
            <div className="section-kicker">Galeri</div>
            <h2 className="section-title !mb-0">Dış Görünüş</h2>
          </div>
          <div className="flex-1 h-px bg-brand-sand" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-24">
          {exterior.map((src, i) => (
            <button
              key={src}
              onClick={() => openExt(i)}
              className="relative aspect-[4/3] overflow-hidden group"
              aria-label={`Dış görünüş ${i + 1}`}
            >
              <Image
                src={src}
                alt={`Dış görünüş ${i + 1}`}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-brand-forest/0 group-hover:bg-brand-forest/30 transition-colors" />
            </button>
          ))}
        </div>

        {/* Interior */}
        <div className="flex items-center gap-5 mb-10">
          <div>
            <div className="section-kicker">Galeri</div>
            <h2 className="section-title !mb-0">İç Görünüş</h2>
          </div>
          <div className="flex-1 h-px bg-brand-sand" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
          {interior.slice(0, 3).map((item, i) => (
            <button
              key={item.src}
              onClick={() => openInt(i)}
              className="relative aspect-[4/3] overflow-hidden group"
              aria-label={item.alt}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-brand-forest/0 group-hover:bg-brand-forest/25 transition-colors" />
              <div className="absolute bottom-3 left-3 text-white text-sm font-serif drop-shadow-lg">
                {item.alt}
              </div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {interior.slice(3).map((item, i) => (
            <button
              key={item.src}
              onClick={() => openInt(i + 3)}
              className="relative aspect-[4/3] overflow-hidden group"
              aria-label={item.alt}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-brand-forest/0 group-hover:bg-brand-forest/25 transition-colors" />
              <div className="absolute bottom-2 left-2 text-white text-xs font-serif drop-shadow-lg">
                {item.alt}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[9999] bg-brand-forestDark/95 flex items-center justify-center"
          onClick={close}
        >
          <button
            onClick={close}
            className="absolute top-6 right-6 text-brand-copper hover:text-white transition"
            aria-label="Kapat"
          >
            <X className="w-8 h-8" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-copper hover:text-white p-3"
            aria-label="Önceki"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-copper hover:text-white p-3"
            aria-label="Sonraki"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
          <div
            className="relative max-w-[90vw] max-h-[88vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightbox.list[lightbox.index]}
              alt=""
              className="max-w-[90vw] max-h-[88vh] object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
