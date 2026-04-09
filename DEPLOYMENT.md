# Deployment Rehberi — GitHub → Hostinger + MySQL

Bu rehber, Yeşil Vadi Evleri landing page'ini **GitHub üzerinden Hostinger'a** dağıtmak ve **MySQL veritabanına bağlamak** için adım adım talimat verir.

---

## 1. GitHub Repository Oluşturma

### 1.1 GitHub'da yeni repo aç
1. [github.com/new](https://github.com/new) adresine git
2. **Repository name:** `yesil-vadi-landing`
3. **Description:** "Yeşil Vadi Evleri — Turgutlu butik yerleşke landing page"
4. **Private** seç (tercihen)
5. README, .gitignore, license **boş bırak** (zaten var)
6. **Create repository**

### 1.2 Lokal repo'yu GitHub'a bağla

```bash
cd yesil-vadi-landing

# Zaten initialize edilmemişse:
git init
git add .
git commit -m "feat: initial landing page with Next.js 14 + MySQL"

# GitHub remote ekle (KENDI KULLANICI ADIN ILE DEGISTIR)
git remote add origin https://github.com/KULLANICI_ADIN/yesil-vadi-landing.git
git branch -M main
git push -u origin main
```

### 1.3 Branch koruma (opsiyonel ama önerilen)
1. GitHub → Settings → Branches → Add rule
2. Branch name pattern: `main`
3. **Require pull request reviews before merging** aktif
4. **Require status checks to pass** aktif → CI workflow'unu seç

---

## 2. MySQL Veritabanı Kurulumu (Hostinger hPanel)

### 2.1 Veritabanı oluştur
1. Hostinger hPanel'e giriş yap
2. **Websites → [siteniz] → Databases → MySQL Databases**
3. **Create a new MySQL database** tıkla
4. Şu bilgileri gir:
   - **Database name:** `u123456_yesilvadi` (otomatik prefix)
   - **Database user:** `u123456_yvadi_app`
   - **Password:** güçlü bir şifre üret (kaydet!)
5. **Create** tıkla

### 2.2 Şemayı yükle
1. **Databases → phpMyAdmin** → az önce oluşturduğun veritabanını seç
2. **Import** sekmesi
3. `db/schema.sql` dosyasını seç
4. **Go** tıkla

Veya SSH/terminal üzerinden:
```bash
mysql -h localhost -u u123456_yvadi_app -p u123456_yesilvadi < db/schema.sql
```

### 2.3 Remote erişim (opsiyonel)
Eğer dev makineden uzaktan bağlanmak istersen:
1. **Databases → Remote MySQL**
2. IP adresini ekle (kendi IP'ni)

---

## 3. Hostinger Node.js Uygulaması Kurulumu

> **NOT:** Hostinger'ın Business planı veya VPS'i Node.js uygulama çalıştırabilir. Paylaşımlı (Premium) planda Node.js desteklenmez — bu durumda **Vercel + PlanetScale** alternatifi tercih edilebilir (bkz. Bölüm 5).

### 3.1 Node.js uygulaması oluştur
1. hPanel → **Websites → [siteniz] → Advanced → Node.js**
2. **Create Application** tıkla
3. Şu bilgileri gir:
   - **Node.js version:** 18.x veya 20.x
   - **Application mode:** Production
   - **Application root:** `/home/u123456/domains/yesilvadievleri.com/public_nodejs`
   - **Application URL:** `yesilvadievleri.com`
   - **Application startup file:** `node_modules/.bin/next start -p 3000` (veya özel bir `server.js`)

### 3.2 GitHub ile bağla
1. **Git** sekmesi → **Create new repository** veya **Clone**
2. **Repository URL:** `https://github.com/KULLANICI_ADIN/yesil-vadi-landing.git`
3. **Branch:** `main`
4. **Deploy path:** application root (yukarıdaki)
5. **Clone** tıkla

### 3.3 Environment variables gir
hPanel → Node.js App → **Environment variables**

```
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=u123456_yvadi_app
MYSQL_PASSWORD=YOUR_STRONG_PASSWORD
MYSQL_DATABASE=u123456_yesilvadi
NEXT_PUBLIC_SITE_URL=https://yesilvadievleri.com
NEXT_PUBLIC_SITE_NAME=Yeşil Vadi Evleri
NEXT_PUBLIC_WHATSAPP_NUMBER=905551112233
NEXT_PUBLIC_PHONE_NUMBER=+902362223344
NEXT_PUBLIC_CONTACT_EMAIL=info@yesilvadievleri.com
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
FORM_SECRET=GENERATE_RANDOM_32_CHAR_STRING
RATE_LIMIT_MAX=10
RATE_LIMIT_WINDOW_MS=60000
NODE_ENV=production
```

### 3.4 Install + Build
hPanel Node.js sayfasında:
1. **Run NPM Install** tıkla (bağımlılıklar yüklenir)
2. **Run NPM Build** — veya SSH üzerinden:
   ```bash
   cd ~/domains/yesilvadievleri.com/public_nodejs
   npm install
   npm run build
   ```

### 3.5 Başlat
1. **Restart Application** tıkla
2. Log'ları kontrol et

---

## 4. Domain & SSL

### 4.1 Domain bağla
1. hPanel → **Domains → [yesilvadievleri.com]**
2. Document root'u Node.js app ile eşleştir
3. Nginx reverse proxy otomatik ayarlanır (port 3000 → 80/443)

### 4.2 SSL (Let's Encrypt)
1. hPanel → **SSL → Install Free SSL**
2. Domain seç → **Install**
3. Force HTTPS: **aktif**

---

## 5. Alternatif: Vercel + PlanetScale

Eğer Hostinger'da Node.js desteklenmiyorsa:

### 5.1 Vercel
1. [vercel.com](https://vercel.com) → **New Project**
2. GitHub repository'yi import et
3. Next.js otomatik algılanır
4. Environment variables'ı gir
5. **Deploy**

### 5.2 PlanetScale (MySQL uyumlu)
1. [planetscale.com](https://planetscale.com) → yeni database aç
2. `db/schema.sql`'i yükle (Web console veya CLI)
3. Connection string'i Vercel env'e ekle:
   ```
   MYSQL_HOST=aws.connect.psdb.cloud
   MYSQL_USER=xxxxx
   MYSQL_PASSWORD=xxxxx
   MYSQL_DATABASE=yesilvadi
   ```

---

## 6. Auto-Deploy Hook (Opsiyonel)

Her `git push` sonrası Hostinger'ın otomatik pull yapması için:

### 6.1 Hostinger deploy hook URL'i al
hPanel → Node.js App → **Git → Deploy Hook** → URL'i kopyala

### 6.2 GitHub webhook olarak ekle
1. GitHub repo → Settings → Webhooks → Add webhook
2. **Payload URL:** Hostinger deploy hook URL'i
3. **Content type:** application/json
4. **Which events:** Just the push event
5. **Active:** ✅
6. **Add webhook**

Artık her `main` push'u canlıya çıkar.

---

## 7. Monitoring & Maintenance

### Log kontrol
```bash
# SSH ile
cd ~/domains/yesilvadievleri.com/public_nodejs/logs
tail -f app.log
```

### MySQL yedekleme
hPanel → Databases → phpMyAdmin → **Export** (haftada 1)

### Lead'leri export etme
```sql
SELECT
  created_at,
  full_name,
  phone,
  email,
  unit_type,
  budget_range,
  buyer_type,
  status,
  notes
FROM leads
WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
ORDER BY created_at DESC;
```

phpMyAdmin üzerinden CSV olarak export edebilirsin.

---

## 8. Sorun Giderme

### "MySQL connection refused"
- Hostinger shared hostlarda `MYSQL_HOST=localhost` kullan
- VPS kullanıyorsan `127.0.0.1` veya public IP dene
- Firewall / port 3306 açık mı kontrol et

### "Module not found: mysql2"
```bash
npm install mysql2 --save
```

### Build sırasında "Error: MySQL env missing"
- Build environment'a da env variables tanımlaman gerekir
- hPanel → Node.js App → Environment variables → **Apply**

### Form submit ederken 500 hatası
- MySQL tabloları yüklendi mi? (`schema.sql`)
- App log'larında `[leads API]` hata mesajını ara

---

## 9. Gönderim Öncesi Kontrol Listesi

- [ ] `.env.local` `.gitignore`'da (asla commit edilmemeli)
- [ ] Telefon numarası `.env` içinde gerçek numara
- [ ] WhatsApp numarası test edildi
- [ ] MySQL bağlantısı çalışıyor (`/api/leads` GET yanıt veriyor)
- [ ] Form gönderimi test edildi (test lead DB'de görünüyor)
- [ ] SSL aktif (https)
- [ ] Google Analytics / Meta Pixel ID girildi
- [ ] SEO meta tag'ler doğru (Open Graph, Twitter Card)
- [ ] Sitemap erişilebilir (`/sitemap.xml`)
- [ ] robots.txt doğru (`/robots.txt`)
- [ ] KVKK metni ve privacy sayfaları hazır
- [ ] Rate limit çalışıyor (kötüye kullanım testi)
- [ ] Mobil responsive test (gerçek cihaz)
- [ ] Page speed >80 (mobil)

---

**Soru olursa:** design.uzman@gmail.com
