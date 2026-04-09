# Yeşil Vadi Evleri — Pazarlama Landing Page

Turgutlu/Manisa'daki **Yeşil Vadi Evleri** (Grand Step İnşaat × Spilkent) projesi için yüksek dönüşüm odaklı, SEO hazır, çok bölümlü tek sayfalık (long-form) pazarlama landing page'i.

## Teknoloji Yığını

- **Framework:** Next.js 14 (App Router, Server Components)
- **Dil:** TypeScript (strict mode)
- **Stil:** Tailwind CSS 3 + özel marka tema
- **İkonlar:** lucide-react
- **Veritabanı:** MySQL 5.7+ / MariaDB 10.3+ (Hostinger uyumlu)
- **Doğrulama:** Zod (runtime schema validation)
- **API:** Next.js Route Handlers (Node.js runtime)
- **Hosting hedefleri:** Hostinger (Node.js + MySQL), Vercel + PlanetScale, VPS

## Özellikler

- 13 bölümlü uzun form landing page (Hero, Değer Önerisi, Proje Künyesi, Daire Tipleri, Konum, Yaşam Alanları, Tarihsel Analoji, Fiyat, Marka, SSS, İletişim formu, Footer, WhatsApp button)
- MySQL destekli lead capture API (`/api/leads`)
- Zod ile form doğrulama + honeypot + rate limiting
- KVKK onay kutusu ve normalize edilmiş Türkçe telefon
- UTM parametre takibi
- Open Graph, Twitter Card, JSON-LD (RealEstateListing) SEO
- Mobil öncelikli, animasyonlu, erişilebilir tasarım
- GitHub Actions CI (lint + build + type check)

## Proje Yapısı

```
yesil-vadi-landing/
├── app/
│   ├── api/leads/route.ts     # Lead capture API endpoint
│   ├── layout.tsx              # Root layout + SEO metadata
│   ├── page.tsx                # Ana landing page
│   ├── not-found.tsx           # 404
│   ├── sitemap.ts              # Otomatik sitemap
│   └── globals.css             # Tailwind + custom CSS
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── ValueProps.tsx
│   ├── ProjectFacts.tsx
│   ├── UnitTypes.tsx
│   ├── Location.tsx
│   ├── Lifestyle.tsx
│   ├── Heritage.tsx
│   ├── Pricing.tsx
│   ├── About.tsx
│   ├── FAQ.tsx
│   ├── LeadForm.tsx
│   ├── Footer.tsx
│   └── WhatsAppButton.tsx
├── lib/
│   ├── db.ts                   # MySQL connection pool
│   ├── validation.ts           # Zod schemas
│   └── rate-limit.ts           # IP rate limiter
├── db/
│   └── schema.sql              # MySQL tablo şeması
├── public/
│   └── robots.txt
├── .github/workflows/ci.yml    # GitHub Actions CI
├── .env.example
├── .gitignore
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
├── package.json
├── README.md                   # Bu dosya
└── DEPLOYMENT.md               # Hostinger + GitHub entegrasyonu
```

## Hızlı Başlangıç (Local Dev)

### 1. Bağımlılıkları kur
```bash
npm install
```

### 2. Environment variables
```bash
cp .env.example .env.local
# .env.local dosyasını düzenle, MySQL bilgilerini gir
```

### 3. Veritabanı şemasını yükle
```bash
mysql -u root -p < db/schema.sql
```

### 4. Dev server'ı başlat
```bash
npm run dev
# → http://localhost:3000
```

### 5. Production build test
```bash
npm run build
npm run start
```

## Scripts

| Komut | Açıklama |
|---|---|
| `npm run dev` | Development server (port 3000) |
| `npm run build` | Production build |
| `npm run start` | Production server |
| `npm run lint` | ESLint kontrolü |
| `npm run typecheck` | TypeScript tip kontrolü |

## Environment Variables

Tüm değişkenlerin açıklaması için `.env.example` dosyasına bakınız. Kritik olanlar:

| Değişken | Açıklama | Zorunlu |
|---|---|---|
| `MYSQL_HOST` | MySQL sunucu adresi | ✅ |
| `MYSQL_USER` | MySQL kullanıcı adı | ✅ |
| `MYSQL_PASSWORD` | MySQL şifresi | ✅ |
| `MYSQL_DATABASE` | Veritabanı adı | ✅ |
| `NEXT_PUBLIC_SITE_URL` | Canlı site URL'i | ✅ |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp numarası | ✅ |
| `NEXT_PUBLIC_PHONE_NUMBER` | Sabit telefon | ✅ |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 ID | ❌ |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel ID | ❌ |

## Lead Capture API

### Endpoint
```
POST /api/leads
Content-Type: application/json
```

### Request Body
```json
{
  "full_name": "Ali Yılmaz",
  "phone": "05551234567",
  "email": "ali@example.com",
  "unit_type": "2+1",
  "budget_range": "3M-4M",
  "buyer_type": "Buyuyen_Aile",
  "message": "Proje turu almak istiyorum.",
  "kvkk_consent": true
}
```

### Responses
- `201` — Başarılı kayıt
- `422` — Doğrulama hatası (Zod)
- `429` — Rate limit aşıldı (dakikada 10 istek)
- `500` — DB hatası

## Deployment

Detaylı dağıtım rehberi için **[DEPLOYMENT.md](./DEPLOYMENT.md)** dosyasına bakınız.

Kısa özet:
1. GitHub'a push et
2. Hostinger hPanel → Node.js Uygulaması → Git ile bağla
3. MySQL veritabanı oluştur → `schema.sql` yükle
4. Environment variables'ı hPanel'e gir
5. Build & start komutlarını tanımla
6. Domain bağla

## Güvenlik Notları

- Honeypot ile bot filtreleme
- Rate limiting (MySQL backed)
- KVKK uyumlu onay akışı
- Environment variables asla commit edilmez (`.gitignore`)
- HTTPS zorunlu (production)
- CSP ve güvenlik header'ları `next.config.mjs` içinde

## Pazarlama Bağlantıları

- **Strateji:** Yeşil Vadi Evleri Stratejik Master Dokümanı
- **Fiyat envanteri:** Hemşal Özel Listesi (116 daire / 84 satılabilir)
- **Toplantı özeti:** Grand Step Strategic toplantı özeti (12 slayt)

## Lisans

© 2026 Grand Step İnşaat. Tüm hakları saklıdır. Dahili proje.
