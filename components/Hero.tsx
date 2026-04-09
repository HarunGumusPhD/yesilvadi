import { ArrowRight, ShieldCheck, TreePine, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center bg-hero-gradient overflow-hidden"
    >
      {/* Background pattern / overlay */}
      <div
        className="absolute inset-0 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Cg fill='none' stroke='%23ffffff' stroke-opacity='0.1'%3E%3Cpath d='M30 0v60M0 30h60'/%3E%3C/g%3E%3C/svg%3E\")"
        }}
      />

      <div className="container-x relative z-10 pt-28 pb-16">
        <div className="max-w-4xl animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white/90 text-xs uppercase tracking-widest mb-6">
            <ShieldCheck className="w-4 h-4" />
            Grand Step × Spilkent Güvencesi
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.05] text-balance mb-6">
            Doğanın kalbinde,{' '}
            <span className="italic text-brand-sand">Turgutlu'nun</span> yeni
            butik vahası.
          </h1>

          <p className="text-lg sm:text-xl text-white/85 max-w-2xl leading-relaxed mb-10">
            116 dairelik butik yerleşke. 84 daireye özel fırsat.{' '}
            <span className="text-brand-sand">Huzurun adresi, güvenin imzası.</span>{' '}
            Sessiz bir özgüvenle, doğanın kalbinde bir yaşam.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <a href="#iletisim" className="btn-primary group">
              Proje Turuna Kayıt Ol
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#fiyat"
              className="btn-secondary !border-white/60 !text-white hover:!bg-white hover:!text-brand-forest"
            >
              Fiyat Listesini Gör
            </a>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl">
            <div className="flex items-center gap-3 text-white">
              <TreePine className="w-8 h-8 text-brand-sand flex-shrink-0" />
              <div>
                <div className="font-serif text-2xl">116</div>
                <div className="text-sm text-white/70">dairelik butik yerleşke</div>
              </div>
            </div>
            <div className="flex items-center gap-3 text-white">
              <MapPin className="w-8 h-8 text-brand-sand flex-shrink-0" />
              <div>
                <div className="font-serif text-2xl">Turgutlu</div>
                <div className="text-sm text-white/70">İrlamaz doğa yakını</div>
              </div>
            </div>
            <div className="flex items-center gap-3 text-white">
              <ShieldCheck className="w-8 h-8 text-brand-sand flex-shrink-0" />
              <div>
                <div className="font-serif text-2xl">Spilkent</div>
                <div className="text-sm text-white/70">güven endorsu</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 text-xs tracking-widest uppercase animate-pulse">
        Aşağı kaydırın ↓
      </div>
    </section>
  );
}
