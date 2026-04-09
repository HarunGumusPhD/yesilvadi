import { ShieldCheck, Wrench, Handshake } from 'lucide-react';

export default function About() {
  return (
    <section className="py-24 bg-white">
      <div className="container-x">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="section-kicker">Geliştirici</div>
            <h2 className="section-title">Grand Step İnşaat</h2>
            <p className="text-lg text-brand-ink/70 max-w-2xl mx-auto">
              Yeşil Vadi Evleri, Grand Step İnşaat'ın mühendislik disiplini ve
              teslim sözüne bağlı yaklaşımıyla geliştirilen butik bir
              yerleşkedir.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-8 bg-brand-sandLight ring-1 ring-brand-sand/60">
              <div className="w-12 h-12 bg-brand-forest flex items-center justify-center mb-5">
                <Wrench className="w-6 h-6 text-brand-copper" />
              </div>
              <h3 className="font-serif text-xl text-brand-forest mb-2">
                Mühendislik Disiplini
              </h3>
              <p className="text-sm text-brand-ink/70 leading-relaxed">
                Yerel tedarik, saha denetimi ve deneyimli ekip ile her detay
                mühendislik standardında uygulanır.
              </p>
            </div>

            <div className="p-8 bg-brand-sandLight ring-1 ring-brand-sand/60">
              <div className="w-12 h-12 bg-brand-forest flex items-center justify-center mb-5">
                <ShieldCheck className="w-6 h-6 text-brand-copper" />
              </div>
              <h3 className="font-serif text-xl text-brand-forest mb-2">
                Teslim Güvencesi
              </h3>
              <p className="text-sm text-brand-ink/70 leading-relaxed">
                Söz verilen tarihte, söz verilen kalitede teslim. Grand Step'in
                en temel taahhüdüdür.
              </p>
            </div>

            <div className="p-8 bg-brand-sandLight ring-1 ring-brand-sand/60">
              <div className="w-12 h-12 bg-brand-forest flex items-center justify-center mb-5">
                <Handshake className="w-6 h-6 text-brand-copper" />
              </div>
              <h3 className="font-serif text-xl text-brand-forest mb-2">
                Uzun Vadeli İlişki
              </h3>
              <p className="text-sm text-brand-ink/70 leading-relaxed">
                Teslimden sonra da süren destek ve iletişim. Ev sahiplerimizle
                kurduğumuz bağ, projeyle sınırlı değil.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
