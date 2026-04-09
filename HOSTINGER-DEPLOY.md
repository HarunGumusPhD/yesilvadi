# Hostinger Deploy — Yeşil Vadi Evleri

Tek sayfa, sırayla uygulanacak. Hedef: Hostinger Business / Cloud plan, Node.js Application + MySQL.

## 0) Önkoşul

- Hostinger hesabı (Business / Cloud Startup ve üzeri — Node.js desteği zorunlu)
- Alan adı: `yesilvadievleri.com` (Hostinger'a bağlı ya da DNS yönlendirilmiş)
- (Opsiyonel) GitHub reposu — Git integration ile deploy için

## 1) MySQL veritabanı oluştur

1. hPanel → **Veritabanları → MySQL Veritabanları**
2. **Yeni MySQL Veritabanı Oluştur**:
   - Ad: `yesilvadi` (Hostinger otomatik `u123456_yesilvadi` olarak yapacak)
   - Kullanıcı adı: `yesilvadi_user`
   - Şifre: güçlü bir şifre seç (saklamayı unutma)
   - Kullanıcıya tüm yetkileri ver
3. **phpMyAdmin** düğmesine bas → sol panelden veritabanını seç
4. **Import** sekmesi → `db/import.sql` dosyasını seç → **Go**
5. Sol panelde `leads`, `rate_limit`, `page_views` tablolarının oluştuğunu doğrula

## 2) Node.js uygulaması oluştur

1. hPanel → **Gelişmiş → Node.js**
2. **Uygulama Oluştur**:
   - Node.js sürümü: **20.x**
   - Uygulama modu: **Production**
   - Uygulama URL'si: `yesilvadievleri.com` (veya test için subdomain)
   - Uygulama kök klasörü: `/home/USER/domains/yesilvadievleri.com/public_html` veya `/yesilvadi-app`
   - Başlangıç dosyası: `node_modules/next/dist/bin/next` → argüman: `start`
   - (Alternatif olarak `npm run start` ile `package.json`'daki script kullanılabilir)

## 3) Kaynak kodu yükle (iki seçenek)

### Seçenek A — Git (önerilen)

1. hPanel → **Gelişmiş → Git**
2. Depoyu bağla (örn. `https://github.com/KULLANICI/yesil-vadi-landing.git`)
3. Branch: `main`
4. Hedef: Node.js uygulamanın kök klasörü
5. **Deploy**

### Seçenek B — Dosya Yöneticisi (zip)

1. Yerel: `tar czf yesil-vadi.tar.gz --exclude node_modules --exclude .next .` (zaten workspace'te hazır)
2. hPanel → **Dosyalar → File Manager** → uygulama kök klasörüne yükle
3. **Archive → Extract**

## 4) Ortam değişkenlerini gir

1. hPanel → **Node.js → Uygulamanız → Ortam Değişkenleri (Environment Variables)**
2. `.env.production.template` dosyasındaki tüm anahtarları tek tek ekle:

   ```
   MYSQL_HOST=localhost
   MYSQL_PORT=3306
   MYSQL_USER=u123456_yesilvadi_user
   MYSQL_PASSWORD=<adım 1'de seçtiğin şifre>
   MYSQL_DATABASE=u123456_yesilvadi
   NEXT_PUBLIC_SITE_URL=https://yesilvadievleri.com
   NEXT_PUBLIC_WHATSAPP_NUMBER=905386818497
   NEXT_PUBLIC_PHONE_NUMBER=0538 681 84 97
   NEXT_PUBLIC_CONTACT_EMAIL=info@yesilvadievleri.com
   FORM_SECRET=<openssl rand -base64 48 çıktısı>
   RATE_LIMIT_MAX=10
   RATE_LIMIT_WINDOW_MS=60000
   NODE_ENV=production
   ```

3. **Save**

## 5) Bağımlılıkları kur ve derle

Hostinger Node.js paneli üzerinden **NPM Install** butonunu kullan, veya SSH:

```bash
cd ~/domains/yesilvadievleri.com/public_html
npm ci --omit=dev
npm run build
```

## 6) Uygulamayı başlat

1. hPanel → **Node.js → Uygulamanız → Restart**
2. Site açılışını tarayıcıda test et: `https://yesilvadievleri.com`

## 7) Formu test et

1. Landing sayfasını aç → forma sahte bir lead gir
2. phpMyAdmin → `leads` tablosu → **Browse** → kaydın geldiğini doğrula

## 8) SSL & alan adı

1. hPanel → **SSL → Let's Encrypt → Install**
2. hPanel → **Alan Adları → yesilvadievleri.com → Force HTTPS** açık
3. DNS A kaydı hostinger IP'sine yönlensin — yoksa hPanel → DNS Zone Editor

## 9) İsteğe bağlı — Analitik & SEO

- Google Analytics 4: `NEXT_PUBLIC_GA_ID` değişkenine `G-XXXXXXXX` gir, uygulamayı yeniden başlat
- Google Search Console: `https://yesilvadievleri.com/sitemap.xml` gönder
- Meta Pixel: `NEXT_PUBLIC_META_PIXEL_ID`

## 10) Bakım komutları

```bash
# Güncelleme (Git seçeneğinde)
git pull
npm ci --omit=dev
npm run build
# Panel: Restart App

# Lead export (phpMyAdmin → Export → CSV)
# Veya SSH:
mysqldump -u USER -p DB leads > leads-backup.sql
```

## Sorun giderme

| Sorun | Çözüm |
|---|---|
| `500 — Database connection failed` | `MYSQL_*` değişkenlerini kontrol et; Hostinger'da host çoğu zaman `localhost` |
| Form gönderiliyor ama DB'de yok | Tablolar oluştu mu? `db/import.sql`'i tekrar içe aktar |
| Resimler yüklenmiyor | `next.config.mjs` içindeki `images.remotePatterns` izin veriyor mu? (grandstep.com.tr otomatik) |
| Türkçe karakter bozuk | DB collation `utf8mb4_unicode_ci` olmalı |
| `429 — Çok fazla istek` | `RATE_LIMIT_MAX` değerini artır veya `TRUNCATE rate_limit;` |

---

**Teslim sonrası iletişim:** Satış hattı **0538 681 84 97** · WhatsApp **+90 538 681 84 97**
