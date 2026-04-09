'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'Yeşil Vadi Evleri kaç daireden oluşuyor?',
    a: 'Proje 7 blokta toplam 116 daireden oluşmaktadır. Bu dairelerin 84 tanesi satışa sunulmuştur; geri kalan 32 daire arsa sahipleri ve proje tedarikçilerine tahsis edilmiştir.'
  },
  {
    q: 'Hangi daire tipleri var?',
    a: '1+1 (58 daire), 2+1 (50 daire) ve 3+1 (8 daire) olmak üzere üç farklı tip bulunmaktadır. Her tipte Şehir, Havuz, Manzara ve Havuz+Manzara olmak üzere dört farklı cephe seçeneği mevcuttur.'
  },
  {
    q: 'Fiyat aralığı nedir?',
    a: 'Fiyatlar 2.250.000 TL (1+1 Şehir cephesi) ile 6.200.000 TL (3+1 Havuz+Manzara premium) arasında değişmektedir. Ortalama m² fiyatı yaklaşık 46.518 TL\'dir.'
  },
  {
    q: 'Hangi ödeme planları sunuluyor?',
    a: 'İki basit plan: (1) Nakit Avantajı — liste fiyatı üzerinden %10 iskonto, (2) Taksit Kolaylığı — %35 peşinat + 24 ay faizsiz taksit. %50 peşinat seçeneğinde ek avantajlar mevcuttur.'
  },
  {
    q: 'Proje nerede bulunuyor?',
    a: "Proje, Turgutlu/Manisa'da, doğal güzellikleriyle bilinen İrlamaz mevkii yakınında yer almaktadır. Turgutlu merkeze 5 dakika, Manisa'ya 30 dakika, İzmir havalimanına 45 dakika mesafededir."
  },
  {
    q: 'Teslim tarihi ne zaman?',
    a: 'Teslim tarihi ve inşaat aşaması hakkında güncel bilgi almak için lütfen satış ofisimizle iletişime geçiniz. Drone arşivi üzerinden aylık ilerleme raporlarına erişim sağlanmaktadır.'
  },
  {
    q: 'Banka kredisi kullanabilir miyim?',
    a: 'Evet. Anlaşmalı bankalarımız aracılığıyla konut kredisi kullanımı mümkündür. Detaylı bilgi ve güncel banka listesi için satış ofisimizle görüşebilirsiniz.'
  },
  {
    q: 'Site içinde hangi sosyal olanaklar var?',
    a: 'Site havuzu, peyzajlı yeşil alanlar, yürüyüş yolları, çocuk oyun alanları, fitness ve sosyal tesisler, açık/kapalı otopark ve 7/24 güvenlik hizmeti bulunmaktadır.'
  },
  {
    q: 'Gurbetçiler için özel bir çözüm var mı?',
    a: 'Evet. Yurt dışından proje incelemesi ve sözleşme süreci için online görüşme, detaylı video turu ve özel gurbetçi danışmanlığı hizmeti sunulmaktadır. WhatsApp üzerinden doğrudan iletişim kurabilirsiniz.'
  },
  {
    q: 'Aidat ne kadar olacak?',
    a: 'Site aidatı, teslim sonrası ortak alan bakım-onarım bütçesine göre belirlenecektir. Butik ölçekli bir yerleşke olduğumuzdan aidatlar makul seviyede tutulmak üzere planlanmaktadır.'
  },
  {
    q: 'Grand Step ve Spilkent ilişkisi nedir?',
    a: 'Yeşil Vadi Evleri, Grand Step İnşaat tarafından geliştirilen; Spilkent güven endorseri ile sunulan bir projedir. Spilkent, bölgede tanınan ve güven duyulan yapı markası olarak projeye referans ve kalite denetimi sağlamaktadır.'
  },
  {
    q: 'Proje alanını ziyaret edebilir miyim?',
    a: 'Kesinlikle. Satış ofisimizden randevu alarak proje alanını gezebilir, inşaat ilerlemesini yerinde görebilir ve ekibimizle tüm sorularınızı birebir görüşebilirsiniz. Ziyaret randevunuzu formdan alabilirsiniz.'
  }
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="sss" className="py-24 bg-brand-sandLight">
      <div className="container-x">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="section-kicker">Sık Sorulan Sorular</div>
          <h2 className="section-title">Aklınıza takılanlar</h2>
          <p className="text-lg text-brand-ink/70">
            En çok merak edilen soruları sizin için topladık. Sorunuzun cevabını
            bulamazsanız, aşağıdaki formdan bize ulaşın.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-2xl bg-white ring-1 ring-black/5 overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-6 text-left"
              >
                <span className="font-serif text-lg text-brand-forest">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-brand-copper flex-shrink-0 transition-transform ${
                    open === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {open === i && (
                <div className="px-6 pb-6 text-brand-ink/75 leading-relaxed animate-fade-in">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
