import { TreePine, ShieldCheck, Home } from 'lucide-react';

const values = [
  {
    icon: TreePine,
    title: 'Doğa & Huzur',
    desc: "İrlamaz'ın yeşil dokusunda, ses kirliliğinden uzak, doğanın kalbinde bir yaşam. Bahçe, havuz ve manzara her gün kapınızda."
  },
  {
    icon: ShieldCheck,
    title: 'Güven & Kalite',
    desc: 'Grand Step İnşaat mühendislik disiplini, Spilkent güvencesi. Teslim sözü veren değil, teslim eden bir gelenek.'
  },
  {
    icon: Home,
    title: 'Yaşam Kolaylığı',
    desc: "Turgutlu merkeze, Manisa'ya ve İzmir'e kolay erişim. Site içi sosyal tesisler, bahçeli butik yerleşke konforu."
  }
];

export default function ValueProps() {
  return (
    <section id="proje" className="py-24 bg-white">
      <div className="container-x">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="section-kicker">Değer Önerisi</div>
          <h2 className="section-title">Üç ilke. Tek yaşam.</h2>
          <p className="text-lg text-brand-ink/70 leading-relaxed">
            Yeşil Vadi Evleri; doğa, güven ve yaşam kolaylığını aynı çatı altında
            buluşturan butik bir yerleşkedir. Üçünün kesiştiği yerde, sizin için
            hazırlanmış bir vaha sizi bekliyor.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-forest/5 mb-6 group-hover:bg-brand-forest group-hover:text-white transition-all">
                <Icon className="w-8 h-8 text-brand-forest group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-serif text-2xl text-brand-forest mb-4">{title}</h3>
              <p className="text-brand-ink/70 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
