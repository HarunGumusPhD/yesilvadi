import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-brand-sandLight px-6">
      <div className="text-center max-w-md">
        <div className="font-serif text-8xl text-brand-forest mb-4">404</div>
        <h1 className="font-serif text-2xl text-brand-forest mb-4">
          Sayfa bulunamadı
        </h1>
        <p className="text-brand-ink/70 mb-8">
          Aradığınız sayfa mevcut değil veya taşınmış olabilir.
        </p>
        <Link href="/" className="btn-primary">
          Ana Sayfaya Dön
        </Link>
      </div>
    </main>
  );
}
