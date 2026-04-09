import type { Metadata, Viewport } from 'next';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://yesilvadievleri.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Yeşil Vadi Evleri — Turgutlu Butik Yerleşke | Grand Step × Spilkent',
    template: '%s | Yeşil Vadi Evleri'
  },
  description:
    "Turgutlu'da doğanın kalbinde 116 dairelik butik yerleşke. 1+1, 2+1, 3+1 seçenekleri. Spilkent güvencesi, Grand Step İnşaat imzası. Proje turuna kayıt olun.",
  keywords: [
    'Turgutlu konut',
    'Manisa ev',
    'Yeşil Vadi Evleri',
    'Grand Step İnşaat',
    'Spilkent',
    'Turgutlu site',
    'bahçeli daire Turgutlu',
    '1+1 2+1 Turgutlu'
  ],
  authors: [{ name: 'Grand Step İnşaat' }],
  creator: 'Grand Step İnşaat',
  publisher: 'Grand Step İnşaat',
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: siteUrl,
    siteName: 'Yeşil Vadi Evleri',
    title: "Doğanın kalbinde, Turgutlu'nun yeni butik vahası",
    description:
      '116 dairelik butik yerleşke. Spilkent güvencesi, Grand Step imzası. 84 daireye özel fırsat.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Yeşil Vadi Evleri' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yeşil Vadi Evleri — Turgutlu Butik Yerleşke',
    description: '116 dairelik butik yerleşke. Spilkent güvencesi.',
    images: ['/og-image.jpg']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' }
  },
  alternates: { canonical: siteUrl }
};

export const viewport: Viewport = {
  themeColor: '#1F4D2B',
  width: 'device-width',
  initialScale: 1
};

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'RealEstateListing',
              name: 'Yeşil Vadi Evleri',
              description:
                "Turgutlu'da 116 dairelik butik yerleşke. Grand Step İnşaat imzası, Spilkent güvencesi.",
              url: siteUrl,
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Turgutlu',
                addressRegion: 'Manisa',
                addressCountry: 'TR'
              },
              numberOfRooms: '1-3',
              numberOfUnits: 116
            })
          }}
        />
      </head>
      <body>
        {children}
        {gaId && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${gaId}');
                `
              }}
            />
          </>
        )}
      </body>
    </html>
  );
}
