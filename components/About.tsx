export default function About() {
  return (
    <section className="py-24 bg-white">
      <div className="container-x">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="section-kicker">Marka Ailesi</div>
            <h2 className="section-title">Grand Step × Spilkent</h2>
            <p className="text-lg text-brand-ink/70 max-w-2xl mx-auto">
              Yeşil Vadi Evleri; Grand Step İnşaat'ın mühendislik disiplini ve
              Spilkent'in güven geleneğinin buluştuğu butik bir projedir.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="p-10 rounded-3xl bg-brand-sandLight">
              <div className="text-xs uppercase tracking-widest text-brand-copper mb-3 font-bold">
                Proje Geliştirici
              </div>
              <h3 className="font-serif text-3xl text-brand-forest mb-4">
                Grand Step İnşaat
              </h3>
              <p className="text-brand-ink/75 leading-relaxed mb-6">
                Manisa ve çevresinde konut ve yerleşke projeleri geliştiren,
                teslim sözüne bağlı, mühendislik disiplinini ön planda tutan bir
                inşaat firması. Yeşil Vadi Evleri, Grand Step'in butik yerleşke
                anlayışının en yeni örneğidir.
              </p>
              <ul className="space-y-2 text-sm text-brand-ink/70">
                <li>✓ Yerel mühendislik ve tedarik disiplini</li>
                <li>✓ Teslim tarihi taahhüdü</li>
                <li>✓ Uzun vadeli müşteri ilişkisi</li>
              </ul>
            </div>

            <div className="p-10 rounded-3xl bg-brand-forest text-white">
              <div className="text-xs uppercase tracking-widest text-brand-sand mb-3 font-bold">
                Güven Endorseri
              </div>
              <h3 className="font-serif text-3xl mb-4">Spilkent</h3>
              <p className="text-white/85 leading-relaxed mb-6">
                Spilkent, bölgenin tanınmış ve güven duyulan yapı markasıdır.
                Yeşil Vadi Evleri, Spilkent güvencesi ile geliştirilmektedir —
                ortak bir vaat, ortak bir sorumluluk.
              </p>
              <ul className="space-y-2 text-sm text-white/75">
                <li>✓ Bölgesel güven ve referans</li>
                <li>✓ Kalite standartları denetimi</li>
                <li>✓ Marka endorsman sorumluluğu</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
