import { Quote } from 'lucide-react';

export default function Heritage() {
  return (
    <section className="py-24 bg-brand-forest text-white relative overflow-hidden">
      {/* Decorative */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cg fill='none' stroke='%23E8DFC8' stroke-width='0.5'%3E%3Ccircle cx='50' cy='50' r='40'/%3E%3Ccircle cx='50' cy='50' r='25'/%3E%3C/g%3E%3C/svg%3E\")"
        }}
      />

      <div className="container-x relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="section-kicker !text-brand-sand">Yöresel Gelenek</div>
          <h2 className="font-serif text-4xl sm:text-5xl mb-10 text-balance">
            Güzelyurt geleneğinin butik devamı.
          </h2>

          <Quote className="w-16 h-16 mx-auto mb-6 text-brand-sand/40" />

          <blockquote className="font-serif text-2xl sm:text-3xl italic leading-relaxed text-white/95 mb-8 text-balance">
            "Bölge halkı için &lsquo;Güzelyurt&rsquo; adı güvenin ve huzurun
            simgesidir. Yeşil Vadi, bu geleneği bugünün butik kalite standartlarıyla
            sürdürüyor."
          </blockquote>

          <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            Yeşil Vadi Evleri, yeni bir söz değil — verilmiş sözlerin tekrar
            sahiplenilmesidir. Bölgenin güven geleneğini yaşayan, inşa ederken
            konuşmayan; teslim ederken kendini kanıtlayan bir yaklaşım.
          </p>
        </div>
      </div>
    </section>
  );
}
