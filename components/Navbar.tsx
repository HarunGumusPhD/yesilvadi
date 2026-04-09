'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '#proje', label: 'Proje' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#daireler', label: 'Kat Planları' },
  { href: '#konum', label: 'Konum' },
  { href: '#sss', label: 'SSS' },
  { href: '#iletisim', label: 'İletişim' }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="container-x flex items-center justify-between">
        <a
          href="#top"
          className={`font-serif text-xl sm:text-2xl font-semibold tracking-tight ${
            scrolled ? 'text-brand-forest' : 'text-white'
          }`}
        >
          Yeşil Vadi <span className="text-brand-copper">Evleri</span>
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  scrolled
                    ? 'text-brand-ink hover:text-brand-copper'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#iletisim" className="btn-primary !py-2.5 !px-5 !text-sm">
              Proje Turu
            </a>
          </li>
        </ul>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 rounded-lg"
          aria-label="Menü"
        >
          {open ? (
            <X className={scrolled ? 'text-brand-forest' : 'text-white'} />
          ) : (
            <Menu className={scrolled ? 'text-brand-forest' : 'text-white'} />
          )}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-white border-t border-black/5 mt-3">
          <ul className="container-x py-4 space-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-brand-ink hover:text-brand-copper"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#iletisim"
                onClick={() => setOpen(false)}
                className="btn-primary w-full !py-3"
              >
                Proje Turu
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
