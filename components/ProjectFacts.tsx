const facts = [
  { value: '116', label: 'toplam daire' },
  { value: '7', label: 'blok (A–G)' },
  { value: '9.896', label: 'm² net alan' },
  { value: '4', label: 'cephe tipi' },
  { value: '1+1 · 2+1 · 3+1', label: 'daire seçenekleri' },
  { value: '84', label: 'satılabilir daire' }
];

export default function ProjectFacts() {
  return (
    <section className="py-24 bg-brand-sandLight">
      <div className="container-x">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="section-kicker">Proje Künyesi</div>
          <h2 className="section-title">Rakamlarla Yeşil Vadi</h2>
          <p className="text-lg text-brand-ink/70">
            Butik bir yerleşke. Her detay özenle planlandı, hiçbir karar tesadüf
            değil.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="text-center p-6 rounded-2xl bg-white shadow-sm ring-1 ring-black/5"
            >
              <div className="font-serif text-3xl sm:text-4xl text-brand-forest mb-2">
                {fact.value}
              </div>
              <div className="text-xs uppercase tracking-wider text-brand-ink/60">
                {fact.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
