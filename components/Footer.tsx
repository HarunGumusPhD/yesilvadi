import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const phone = process.env.NEXT_PUBLIC_PHONE_NUMBER ?? '0538 681 84 97';
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'info@yesilvadievleri.com';

  return (
    <>
      <footer className="bg-brand-forestDark text-white/80 py-16">
        <div className="container-x">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-2">
              <div className="font-serif text-2xl text-white mb-4">
                Yeşil Vadi <span className="text-brand-copper">Evleri</span>
              </div>
              <p className="text-sm leading-relaxed max-w-sm mb-6">
                Turgutlu, Manisa'da doğayla iç içe butik yerleşke. Grand Step
                İnşaat güvencesiyle; modern mimari, yemyeşil peyzaj ve aile
                yaşamına uygun tasarım.
              </p>
              <p className="text-xs text-white/50">
                © {new Date().getFullYear()} Grand Step İnşaat. Tüm hakları saklıdır.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-brand-copper mb-4">
                Hızlı Erişim
              </h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#proje" className="hover:text-white transition">Proje</a></li>
                <li><a href="#galeri" className="hover:text-white transition">Galeri</a></li>
                <li><a href="#daireler" className="hover:text-white transition">Kat Planları</a></li>
                <li><a href="#konum" className="hover:text-white transition">Konum</a></li>
                <li><a href="#sss" className="hover:text-white transition">SSS</a></li>
                <li><a href="#iletisim" className="hover:text-white transition">İletişim</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-brand-copper mb-4">
                İletişim
              </h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  Turgutlu / Manisa
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <a href={`tel:+905386818497`} className="hover:text-white">{phone}</a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <a href={`mailto:${email}`} className="hover:text-white">{email}</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/50">
            <div>
              <a href="/kvkk" className="hover:text-white mr-4">KVKK Aydınlatma</a>
              <a href="/cerez" className="hover:text-white mr-4">Çerez Politikası</a>
              <a href="/gizlilik" className="hover:text-white">Gizlilik</a>
            </div>
            <div>Grand Step İnşaat güvencesiyle.</div>
          </div>
        </div>
      </footer>

      {/* Footer strip — site style */}
      <div className="bg-brand-copper py-5 text-center text-[11px] font-bold tracking-[0.3em] uppercase text-brand-forestDark">
        Turgutlu · Manisa · Grand Step İnşaat
      </div>
    </>
  );
}
