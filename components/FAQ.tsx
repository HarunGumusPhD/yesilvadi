'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'Yeşil Vadi Evleri nerede yer alıyor?',
    a: "Proje, Turgutlu/Manisa'da şehir merkezinin hemen yanında, doğayla iç içe bir konumda yer almaktadır. Turgutlu'ya 2 dakika, İzmir ve Manisa'ya 30 dakika mesafededir."
  },
  {
    q: 'Hangi daire tipleri bulunuyor?',
    a: 'Projede üç farklı kat planı mevcuttur: Tip 3 (Net 91 m² / Brüt 117 m²), Tip 4 (Net 50 m² / Brüt 72 m²) ve Tip 5 (Net 86 m² / Brüt 112 m²). Her tip farklı aile yapılarına uygun olarak tasarlanmıştır.'
  },
  {
    q: 'Mimari nasıl bir yapıda?',
    a: '3 katlı modern bloklardan oluşan butik bir yerleşke. Yemyeşil peyzaj ve aile yaşamına uygun tasarımla, doğayla iç içe yaşam sunar.'
  },
  {
    q: 'Site içinde hangi sosyal olanaklar var?',
    a: 'Yüzme havuzu ve sosyal tesis, kapalı otopark, 7/24 güvenlik, spor alanları ve yürüyüş yolları, peyzajlı yeşil alanlar ve çocuk oyun alanları bulunmaktadır.'
  },
  {
    q: 'Dairelerde hangi ısıtma sistemi kullanılıyor?',
    a: 'Tüm dairelerde yerden ısıtma sistemi mevcuttur. Konforlu ve verimli ısıtma için tüm yaşam alanlarında standart olarak uygulanmaktadır.'
  },
  {
    q: 'Güvenlik nasıl sağlanıyor?',
    a: 'Site, 7/24 kesintisiz güvenlik hizmeti ile korunmaktadır. Kapalı yerleşke, kontrollü giriş ve sürekli personel ile aileniz için güvenli bir yaşam alanı sunuyoruz.'
  },
  {
    q: 'Fiyat ve ödeme planı bilgisini nasıl alabilirim?',
    a: "Güncel fiyat listesi ve ödeme planları için lütfen satış ofisimizle iletişime geçiniz. Formu doldurduğunuzda satış danışmanlarımız 24 saat içinde sizi arayacaktır. Dilerseniz WhatsApp'tan da ulaşabilirsiniz."
  },
  {
    q: 'Proje alanını ziyaret edebilir miyim?',
    a: 'Elbette. Satış ofisimizden randevu alarak proje alanını gezebilir, inşaat ilerlemesini yerinde görebilir ve ekibimizle tüm sorularınızı birebir görüşebilirsiniz. Ziyaret randevunuzu formdan alabilirsiniz.'
  },
  {
    q: 'Yurt dışından (gurbetçi) alım için özel çözümünüz var mı?',
    a: 'Evet. Yurt dışından proje incelemesi için online görüşme, detaylı video turu ve özel danışmanlık hizmeti sunuyoruz. WhatsApp üzerinden doğrudan iletişim kurabilirsiniz.'
  },
  {
    q: 'Projeyi kim geliştiriyor?',
    a: "Yeşil Vadi Evleri, Manisa ve çevresinde konut projeleri geliştiren Grand Step İnşaat tarafından; mühendislik disiplini, teslim güvencesi ve uzun vadeli müşteri ilişkisi anlayışıyla geliştirilmektedir."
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
