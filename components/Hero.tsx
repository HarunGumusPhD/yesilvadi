import Image from 'next/image';
import { ArrowRight, MapPin, TreePine, Building2 } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-end overflow-hidden"
    >
      {/* Real hero image from grandstep.com.tr */}
      <Image
        src="https://grandstep.com.tr/wp-content/uploads/2026/04/0.jpg"
        alt="Yeşil Vadi Evleri — Turgutlu / Manisa"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Gradient overlay (deep teal) */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-forestDark via-brand-forestDark/40 to-transparent" />

      <div className="container-x relative z-10 pb-20 pt-40">
        <div className="max-w-4xl animate-fade-up">
          <div className="flex items-center gap-2 mb-6 text-brand-copper text-xs uppercase tracking-[0.25em] font-semibold">
            <MapPin className="w-4 h-4" />
            Manisa · Turgutlu · Grand Step İnşaat
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.05] text-balance mb-6">
            Doğayla iç içe, <br />
            <span className="italic text-brand-copper">huzurun</span> tam
            merkezinde.
          </h1>

          <p className="text-lg sm:text-xl text-white/85 max-w-2xl leading-relaxed mb-10">
            Modern mimarisi, ferah daireleri ve yemyeşil peyzaj alanlarıyla
            Yeşil Vadi Evleri — şehir yaşamının stresinden uzak, ormanın hemen
            yanı başında yeni bir yaşam.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <a href="#iletisim" className="btn-primary group">
              Fiyat Listesi İste
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#galeri"
              className="btn-secondary !border-white/60 !text-white hover:!bg-white hover:!text-brand-forest"
            >
              Projeyi İncele
            </a>
          </div>

          {/* Distance badges — from real site data */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
            <div className="flex items-center gap-3 px-5 py-4 bg-white/10 backdrop-blur-sm border border-brand-copper/30 text-white">
              <TreePine className="w-7 h-7 text-brand-copper flex-shrink-0" />
              <div>
                <div className="font-serif text-2xl leading-none">2 km</div>
                <div className="text-[11px] tracking-widest uppercase text-white/60 mt-1">
                  Turgutlu
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 px-5 py-4 bg-white/10 backdrop-blur-sm border border-brand-copper/30 text-white">
              <Building2 className="w-7 h-7 text-brand-copper flex-shrink-0" />
              <div>
                <div className="font-serif text-2xl leading-none">30 km</div>
                <div className="text-[11px] tracking-widest uppercase text-white/60 mt-1">
                  İzmir
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 px-5 py-4 bg-white/10 backdrop-blur-sm border border-brand-copper/30 text-white">
              <MapPin className="w-7 h-7 text-brand-copper flex-shrink-0" />
              <div>
                <div className="font-serif text-2xl leading-none">30 km</div>
                <div className="text-[11px] tracking-widest uppercase text-white/60 mt-1">
                  Manisa
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-xs tracking-widest uppercase animate-pulse">
        Aşağı kaydırın ↓
      </div>
    </section>
  );
}
