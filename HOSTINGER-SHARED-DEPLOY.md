# Hostinger Shared-Hosting Deploy — Yeşil Vadi Evleri

Bu runbook Hostinger'ın **shared / Cloud Hosting** planları için yazıldı
(Node.js desteği yok, ama PHP + MySQL var). Tek sayfa, sırayla uygulanabilir.

Hedef: `gold-pheasant-242707.hostingersite.com` veya kendi alanınız.

> **Neden statik + PHP?**
> Orijinal plan Next.js'i Node.js runtime ile çalıştırmaktı. Ancak Hostinger'ın
> Business/Cloud paylaşımlı planlarında Node.js Application bölümü olmayabilir.
> Bu nedenle Next.js'i **static HTML export**'a çevirdik ve form backend'ini
> tek dosyalık bir **PHP** endpoint'i yaptık. Hostinger PHP 8.x + MySQL'i
> varsayılan olarak destekler, ekstra kurulum gerekmez.

---

## 0) Önkoşul

- Hostinger Premium / Business / Cloud planı (PHP 8.1+ ve MySQL ile)
- Alan adı veya ücretsiz test subdomain'i (örn. `*.hostingersite.com`)
- `deploy/` klasörünüz hazır (`npm run build:deploy` çalıştırıldı)

## 1) MySQL veritabanı oluştur

1. hPanel → **Databases → MySQL Databases**
2. **Create a new MySQL database**:
   - Veritabanı adı: `yesilvadi` → Hostinger `uXXXXXX_yesilvadi` olarak kaydeder
   - Kullanıcı adı: `yesilvadi` → Hostinger `uXXXXXX_yesilvadi`
   - Şifre: güçlü bir şifre oluştur, **kaydet** (leads-config.php'ye girilecek)
   - Kullanıcıya **ALL PRIVILEGES**
3. Tabloyu aç: veritabanı listesinde **phpMyAdmin** → sol panelden DB'yi seç
4. Üst menü → **Import** → **Choose File** → `deploy/import.sql` → **Go**
5. Sol panelde 3 tablo doğrula: `leads`, `rate_limit`, `page_views`

## 2) PHP config dosyasını yükle (public_html DIŞINA)

1. `deploy/leads-config.php.template` dosyasını aç
2. Şu alanları doldur:
   ```php
   'db_name' => 'uXXXXXX_yesilvadi',
   'db_user' => 'uXXXXXX_yesilvadi',
   'db_pass' => 'YUKARIDA_OLUSTURDUGUN_SIFRE',
   ```
3. Dosyayı `leads-config.php` olarak **yeniden adlandır**
4. hPanel → **Files → File Manager** aç
5. Alan adı klasörüne gir (örn. `domains/gold-pheasant-242707.hostingersite.com/`)
6. `public_html`'in **bir üstüne** yükle — yani:
   ```
   domains/.../gold-pheasant-242707.hostingersite.com/
       ├── public_html/          ← site dosyaları buraya
       └── leads-config.php      ← BURAYA (public_html DIŞINDA)
   ```
7. Bu sayede `leads-config.php` hiçbir zaman tarayıcıdan erişilebilir olmaz.

> Alternatif: config dosyasını `public_html/` içine koyarsan, içine
> `<FilesMatch "leads-config\.php">Require all denied</FilesMatch>`
> ekli bir .htaccess gerekir. Yukarı koymak daha temiz.

## 3) Site dosyalarını yükle (public_html İÇİNE)

İki seçenek:

### Seçenek A — Zip upload (en hızlı)

1. File Manager → `public_html` klasörünü aç
2. İçindeki varsayılan dosyaları seç ve sil (örn. `default.php`, `index.html`)
3. Üst menü → **Upload** → `deploy/public_html.zip` yükle
4. Yüklenen zip'e sağ tık → **Extract** → hedef: mevcut klasör
5. Zip'i sil

### Seçenek B — Git deploy

1. hPanel → **Advanced → GIT**
2. **Create Repository**
3. Repository URL: `https://github.com/HarunGumusPhD/yesilvadi.git`
4. Branch: `main`
5. Install path: `public_html`
6. **Create**

> Git seçeneği çalışır ama yine de **önce `npm run build:deploy` çalıştırıp**
> sadece `deploy/public_html/` içeriğini ayrı bir "deploy" branch'ine
> pushlaman gerekir, çünkü Hostinger GIT sadece pull yapar — `npm build`
> çalıştırmaz.

## 4) Doğrulama

Tarayıcıda:

1. `https://gold-pheasant-242707.hostingersite.com` → landing yüklenmeli
2. `https://gold-pheasant-242707.hostingersite.com/api/leads.php` →
   `{"ok":true,"service":"yesil-vadi-leads","version":"1.0.0-php"}` dönmeli
3. Formu doldur → gönder → "Mesajınız alındı" mesajı
4. phpMyAdmin → `leads` → **Browse** → kaydın geldiğini doğrula

## 5) SSL ve alan adı

1. hPanel → **Websites → gold-pheasant-242707 → SSL** → Install Let's Encrypt
2. Force HTTPS açık olmalı (`.htaccess` zaten yönlendiriyor)
3. Kendi alanın varsa: **Domains → Add Domain** → DNS A kaydını Hostinger IP'sine yönlendir

## 6) Güncelleme akışı

Landing'i güncelleyince:

```bash
# Yerel
git pull
npm ci
npm run build:deploy

# Yüklenecek: deploy/public_html.zip → File Manager → public_html → Upload + Extract
# Hassas değişiklik yoksa leads-config.php'ye dokunma.
```

## 7) Sorun giderme

| Sorun | Çözüm |
|---|---|
| `500 — Sunucu yapılandırması eksik` | `leads-config.php` yüklenmedi veya yanlış yerde. `public_html`'in **bir üstünde** olmalı |
| `500 — Veritabanına bağlanılamadı` | `db_user`, `db_name`, `db_pass` yanlış. Hostinger'da kullanıcı adı = veritabanı adı = `uXXXXXX_yesilvadi` formatında olur |
| Form gönderiyor ama DB'de kayıt yok | `import.sql` çalıştı mı? phpMyAdmin → `leads` tablosu var mı? |
| `404 /api/leads.php` | Dosya yüklenmedi veya `.htaccess` engelliyor. `deploy/public_html.zip` içinde `api/leads.php` var mı kontrol et |
| Türkçe karakter bozuk | DB collation `utf8mb4_unicode_ci` olmalı (import.sql zaten böyle yapıyor) |
| `429 — Çok fazla istek` | Test sırasında çok deneme. phpMyAdmin → `rate_limit` tablosu → Empty (TRUNCATE) |
| Form gönderilmiyor, console'da CORS | Endpoint aynı origin'de (`/api/leads.php`), CORS problemi olmamalı. Farklı domain kullanıyorsan PHP'ye `Access-Control-Allow-Origin` header'ı eklemek gerekir |
| `PHP Parse error` | PHP sürümünü kontrol et: hPanel → Advanced → PHP Configuration → **PHP 8.0+** olmalı |

## 8) Güvenlik notları

- `leads-config.php` hiçbir zaman git'e commit edilmez (`.gitignore`'da)
- Rate limit aktif: dakikada 10 istek/IP
- Honeypot aktif: `website` alanı boş değilse sessizce 200 döner
- KVKK onayı backend'de tekrar doğrulanır
- phpMyAdmin → Export → CSV ile lead'leri indirebilirsin

---

**İletişim:** Satış hattı **0538 681 84 97** · WhatsApp **+90 538 681 84 97**
