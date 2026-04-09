'use client';

import { useState, FormEvent } from 'react';
import { Send, CheckCircle2, AlertCircle, Phone, Mail } from 'lucide-react';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

export default function LeadForm() {
  const [state, setState] = useState<FormState>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [form, setForm] = useState({
    full_name: '',
    phone: '',
    email: '',
    unit_type: 'Belirsiz',
    budget_range: 'Belirsiz',
    buyer_type: 'Diger',
    message: '',
    kvkk_consent: false,
    website: '' // honeypot
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setState('submitting');
    setErrorMsg('');

    try {
      const params = new URLSearchParams(window.location.search);
      const payload = {
        ...form,
        source: 'landing',
        utm_source: params.get('utm_source') ?? undefined,
        utm_medium: params.get('utm_medium') ?? undefined,
        utm_campaign: params.get('utm_campaign') ?? undefined
      };

      // Static export deploys to Hostinger shared hosting: the backend is
      // a PHP file (public/api/leads.php) that ships alongside the HTML.
      const endpoint =
        process.env.NEXT_PUBLIC_LEADS_ENDPOINT ?? '/api/leads.php';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        setState('error');
        setErrorMsg(data.error ?? 'Bir hata oluştu. Lütfen tekrar deneyiniz.');
        return;
      }

      setState('success');
      setForm({
        full_name: '',
        phone: '',
        email: '',
        unit_type: 'Belirsiz',
        budget_range: 'Belirsiz',
        buyer_type: 'Diger',
        message: '',
        kvkk_consent: false,
        website: ''
      });
    } catch {
      setState('error');
      setErrorMsg('Ağ hatası. İnternet bağlantınızı kontrol edip tekrar deneyiniz.');
    }
  };

  const whatsappNum = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '905386818497';
  const phoneNum = process.env.NEXT_PUBLIC_PHONE_NUMBER ?? '0538 681 84 97';

  return (
    <section id="iletisim" className="py-24 bg-gradient-to-br from-brand-forest to-brand-forestDark text-white">
      <div className="container-x">
        <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          <div>
            <div className="section-kicker !text-brand-copper">İletişim</div>
            <h2 className="font-serif text-4xl sm:text-5xl mb-6 text-balance">
              Fırsatları <em className="text-brand-copper not-italic">Kaçırmayın</em>.
            </h2>
            <p className="text-lg text-white/80 leading-relaxed mb-10">
              Fiyat listesi ve detaylı bilgi için formu doldurun, satış
              danışmanlarımız en kısa sürede sizinle iletişime geçsin. Dilerseniz
              hemen arayabilir veya WhatsApp'tan yazabilirsiniz.
            </p>

            <div className="space-y-4 mb-10">
              <a
                href={`tel:${phoneNum}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Phone className="w-6 h-6 text-brand-copper" />
                <div>
                  <div className="text-xs uppercase tracking-widest text-brand-copper">
                    Telefon
                  </div>
                  <div className="font-serif text-lg">{phoneNum}</div>
                </div>
              </a>
              <a
                href={`https://wa.me/${whatsappNum}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/10 hover:bg-white/20 transition-colors"
              >
                <svg className="w-6 h-6 text-brand-copper" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
                <div>
                  <div className="text-xs uppercase tracking-widest text-brand-copper">
                    WhatsApp
                  </div>
                  <div className="font-serif text-lg">Hızlı mesaj gönder</div>
                </div>
              </a>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/10">
                <Mail className="w-6 h-6 text-brand-copper" />
                <div>
                  <div className="text-xs uppercase tracking-widest text-brand-copper">
                    E-posta
                  </div>
                  <div className="font-serif text-lg">
                    {process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'info@yesilvadievleri.com'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-8 lg:p-10 text-brand-ink shadow-2xl"
          >
            {state === 'success' ? (
              <div className="text-center py-8">
                <CheckCircle2 className="w-16 h-16 mx-auto text-green-600 mb-4" />
                <h3 className="font-serif text-2xl text-brand-forest mb-2">
                  Mesajınız alındı.
                </h3>
                <p className="text-brand-ink/70 mb-6">
                  Ekibimiz 24 saat içinde size dönüş yapacaktır. Teşekkür ederiz!
                </p>
                <button
                  type="button"
                  onClick={() => setState('idle')}
                  className="btn-secondary"
                >
                  Yeni Mesaj Gönder
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-serif text-2xl text-brand-forest mb-6">
                  Ücretsiz Proje Turu Formu
                </h3>

                {/* Honeypot */}
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-brand-ink/60 mb-1">
                      Ad Soyad *
                    </label>
                    <input
                      type="text"
                      name="full_name"
                      required
                      value={form.full_name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-brand-ink/15 focus:border-brand-copper focus:ring-2 focus:ring-brand-copper/20 outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-brand-ink/60 mb-1">
                      Telefon *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="05XX XXX XX XX"
                      value={form.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-brand-ink/15 focus:border-brand-copper focus:ring-2 focus:ring-brand-copper/20 outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-brand-ink/60 mb-1">
                      E-posta (opsiyonel)
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-brand-ink/15 focus:border-brand-copper focus:ring-2 focus:ring-brand-copper/20 outline-none transition"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-brand-ink/60 mb-1">
                        İlgilendiğiniz Kat Planı
                      </label>
                      <select
                        name="unit_type"
                        value={form.unit_type}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-brand-ink/15 focus:border-brand-copper focus:ring-2 focus:ring-brand-copper/20 outline-none transition bg-white"
                      >
                        <option value="Belirsiz">Belirsiz</option>
                        <option value="Tip3">Tip 3 — Net 91 m²</option>
                        <option value="Tip4">Tip 4 — Net 50 m²</option>
                        <option value="Tip5">Tip 5 — Net 86 m²</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-brand-ink/60 mb-1">
                        Ödeme Tercihi
                      </label>
                      <select
                        name="budget_range"
                        value={form.budget_range}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-brand-ink/15 focus:border-brand-copper focus:ring-2 focus:ring-brand-copper/20 outline-none transition bg-white"
                      >
                        <option value="Belirsiz">Belirtmek istemiyorum</option>
                        <option value="Nakit">Nakit</option>
                        <option value="Taksit">Taksit / Peşinat</option>
                        <option value="Kredi">Konut kredisi</option>
                        <option value="Goruseyim">Önce görüşelim</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-brand-ink/60 mb-1">
                      Kim İçin Alıyorsunuz?
                    </label>
                    <select
                      name="buyer_type"
                      value={form.buyer_type}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-brand-ink/15 focus:border-brand-copper focus:ring-2 focus:ring-brand-copper/20 outline-none transition bg-white"
                    >
                      <option value="Diger">Belirtmek istemiyorum</option>
                      <option value="Genc_Cift">Genç çift / ilk ev</option>
                      <option value="Buyuyen_Aile">Büyüyen aile</option>
                      <option value="Genis_Aile">Geniş aile / premium</option>
                      <option value="Yatirimci">Yatırım amaçlı</option>
                      <option value="Gurbetci">Yurt dışından (gurbetçi)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-brand-ink/60 mb-1">
                      Mesajınız (opsiyonel)
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-brand-ink/15 focus:border-brand-copper focus:ring-2 focus:ring-brand-copper/20 outline-none transition resize-none"
                    />
                  </div>

                  <label className="flex items-start gap-3 text-sm text-brand-ink/70">
                    <input
                      type="checkbox"
                      name="kvkk_consent"
                      required
                      checked={form.kvkk_consent}
                      onChange={handleChange}
                      className="mt-1 w-4 h-4 accent-brand-copper"
                    />
                    <span>
                      KVKK aydınlatma metnini okudum, kişisel verilerimin işlenmesine
                      ve benimle iletişime geçilmesine onay veriyorum. *
                    </span>
                  </label>

                  {state === 'error' && (
                    <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 text-red-700 text-sm">
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={state === 'submitting'}
                    className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {state === 'submitting' ? (
                      'Gönderiliyor...'
                    ) : (
                      <>
                        Proje Turuna Kaydol <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
