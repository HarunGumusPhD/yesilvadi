import { Waves, Trees, Dumbbell, Car, Shield, Coffee } from 'lucide-react';

const amenities = [
  { icon: Waves, title: 'Site Havuzu', desc: 'Yaz aylarında çocuklar ve aileler için güvenli yüzme alanı' },
  { icon: Trees, title: 'Yeşil Alanlar', desc: 'Peyzajlı bahçeler, yürüyüş yolları, oturma köşeleri' },
  { icon: Dumbbell, title: 'Fitness & Sosyal', desc: 'Site içi spor alanları ve sosyal tesisler' },
  { icon: Car, title: 'Otopark', desc: 'Her daireye özel açık/kapalı otopark çözümü' },
  { icon: Shield, title: '7/24 Güvenlik', desc: 'Kamera sistemi, giriş kontrolü, profesyonel güvenlik' },
  { icon: Coffee, title: 'Ortak Alanlar', desc: 'Misafir ağırlama ve sosyal etkinlikler için ortak alanlar' }
];

export default function Lifestyle() {
  return (
    <section className="py-24 bg-white">
      <div className="container-x">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="section-kicker">Yaşam Alanları</div>
          <h2 className="section-title">Site içinde her şey elinizin altında.</h2>
          <p className="text-lg text-brand-ink/70">
            Yeşil Vadi Evleri sadece bir daire değil, bir yaşam biçimidir. Her
            gününüzü kolaylaştıran, her anınızı güzelleştiren sosyal ve fiziksel
            olanaklar.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {amenities.map((a) => (
            <div key={a.title} className="flex gap-5 p-6 rounded-2xl hover:bg-brand-sandLight transition-colors">
              <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-brand-forest/5 flex items-center justify-center">
                <a.icon className="w-7 h-7 text-brand-forest" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-brand-forest mb-1">{a.title}</h3>
                <p className="text-sm text-brand-ink/70 leading-relaxed">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
