import { Shield, Car, Waves, Flame, Home, Dumbbell } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: '7/24 Kesintisiz Güvenlik',
    desc: 'Kameralı ve profesyonel güvenlik hizmeti ile ailenizin huzuru garanti altında.'
  },
  {
    icon: Car,
    title: 'Kapalı Otopark Alanı',
    desc: 'Her daireye özel kapalı otopark — aracınız mevsim koşullarından korunur.'
  },
  {
    icon: Waves,
    title: 'Yüzme Havuzu ve Sosyal Tesis',
    desc: 'Yaz aylarında ailecek keyif alabileceğiniz havuz ve modern sosyal alanlar.'
  },
  {
    icon: Flame,
    title: 'Yerden Isıtma Sistemi',
    desc: 'Enerji verimli yerden ısıtma ile her odada dengeli konfor, düşük fatura.'
  },
  {
    icon: Home,
    title: 'Aile Yaşamına Uygun Tasarım',
    desc: 'Ferah mekanlar, doğal ışık, çocuk dostu planlar — aile yaşamı için tasarlandı.'
  },
  {
    icon: Dumbbell,
    title: 'Spor Alanları ve Yürüyüş Yolları',
    desc: 'Yemyeşil peyzaj içinde yürüyüş yolları ve açık hava spor alanları.'
  }
];

export default function ValueProps() {
  return (
    <section id="proje" className="py-24 bg-white">
      <div className="container-x">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-16 items-start mb-20">
          <div>
            <div className="section-kicker">Proje Hakkında</div>
            <h2 className="section-title leading-tight">
              Doğayla İç İçe,<br />Huzurun Tam Merkezinde
            </h2>
          </div>
          <div className="text-lg text-brand-ink/75 leading-[1.85] space-y-5 pt-2">
            <p>
              Doğayla iç içe, huzurun tam merkezinde yepyeni bir yaşam sizi
              bekliyor! Modern mimarisi, ferah daireleri ve yemyeşil peyzaj
              alanlarıyla Yeşil Vadi Evleri, şehir yaşamının stresinden uzak,
              konforlu bir hayat sunuyor.
            </p>
            <p>
              3 katlı modern bloklar, geniş peyzaj alanı ve yürüyüş yolları,
              açık hava oturma alanları, havuz, sosyal tesis, spor alanları,
              güvenlikli ve kapalı site yapısı, geniş otopark alanı — ormanın
              hemen yanı başında, aile yaşamına uygun tasarım.
            </p>
          </div>
        </div>

        <h3 className="font-serif text-2xl text-brand-forest mb-10">
          Proje Özellikleri
        </h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex gap-5 p-6 rounded-2xl bg-brand-sandLight hover:bg-brand-sand/50 transition-colors"
            >
              <div className="flex-shrink-0 w-12 h-12 bg-brand-forest flex items-center justify-center">
                <Icon className="w-6 h-6 text-brand-copper" strokeWidth={1.8} />
              </div>
              <div>
                <h4 className="font-serif text-lg text-brand-forest mb-1">
                  {title}
                </h4>
                <p className="text-sm text-brand-ink/70 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
