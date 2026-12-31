# SAVTEK Site Kurulum Rehberi

Bu dosya, SAVTEK web sitesinin kurulumu ve yapılandırması için gerekli adımları içerir.

## 🔧 Gerekli Ortam Değişkenleri

Proje kök dizininde `.env` dosyası oluşturun ve aşağıdaki değişkenleri ekleyin:

```env
# EmailJS (Opsiyonel - İletişim formu için)
# https://www.emailjs.com/ adresinden ücretsiz hesap oluşturun
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key

# Supabase (Canlı site için gerekli; boşsa site demo modunda çalışır)
VITE_SUPABASE_URL=https://proje-adresin.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key

# Demo modundaki yönetici şifresi (Opsiyonel, varsayılan admin123)
# VITE_ADMIN_PASSWORD=

# Google Analytics (Opsiyonel - Ziyaretçi takibi için)
# https://analytics.google.com/ adresinden tracking ID alın
VITE_GA_TRACKING_ID=G-XXXXXXXXXX
```

## 📧 EmailJS Kurulumu

1. [EmailJS](https://www.emailjs.com/) adresine gidin ve ücretsiz hesap oluşturun
2. Dashboard'dan bir Email Service ekleyin (Gmail, Outlook, vb.)
3. Bir Email Template oluşturun
4. Integration > API Keys bölümünden Public Key'inizi alın
5. `.env` dosyasına Service ID, Template ID ve Public Key'i ekleyin

**Email Template Örnek Formatı:**

```
Konu: Yeni İletişim Formu Mesajı

İsim: {{from_name}}
E-posta: {{from_email}}
Mesaj: {{message}}
```

## 🗄️ Supabase Kurulumu

1. [Supabase](https://supabase.com/) üzerinde bir proje oluşturun.
2. SQL Editor'de `supabase/schema.sql` dosyasının tamamını çalıştırın. Tabloları, erişim kurallarını ve dokümanlar için `site-documents` deposunu oluşturur. Daha önce çalıştırdıysanız güncel halini yeniden çalıştırabilirsiniz.
3. Project Settings > API bölümündeki adresi ve `anon` anahtarını `.env` dosyasına ekleyin. `service_role` anahtarını asla eklemeyin.
4. Authentication > Users bölümünden yönetici hesabını oluşturun ve SQL Editor'de yetki verin:

   ```sql
   insert into public.profiles (user_id, role)
   select id, 'admin' from auth.users where email = 'yonetici@ornek.com'
   on conflict (user_id) do update set role = 'admin';
   ```

`profiles` tablosunda `admin` rolü olmayan hesaplar yönetim paneline giremez, üye paneline yönlendirilir.

## 🔐 Yönetici Girişi

- **Supabase bağlıysa:** Giriş yalnızca Supabase hesabıyla yapılır. Demo girişleri kapalıdır.
- **Supabase bağlı değilse:** Site demo modundadır. Herhangi bir e-posta ve `admin123` (ya da `VITE_ADMIN_PASSWORD`) ile girilir; veriler yalnızca o tarayıcıda durur.

> ⚠️ **`VITE_` ile başlayan her değişken derlenen JavaScript'e gömülür ve tarayıcıda herkes tarafından okunabilir.**
> `VITE_ADMIN_PASSWORD` gerçek bir sır değildir; canlıda giriş için Supabase kullanın.

## 📊 Google Analytics Kurulumu

1. [Google Analytics](https://analytics.google.com/) hesabı oluşturun
2. Yeni bir Property oluşturun
3. Measurement ID'yi kopyalayın (G-XXXXXXXXXX formatında)
4. `.env` dosyasına `VITE_GA_TRACKING_ID` olarak ekleyin

**Not:** Google Analytics opsiyoneldir. Tracking ID eklenmezse, analytics çalışmaz ancak site normal şekilde çalışmaya devam eder.

## 🚀 Kurulum Adımları

1. **Bağımlılıkları yükleyin:**

   ```bash
   npm install
   ```

2. **`.env` dosyasını oluşturun:**

   ```bash
   cp .env.example .env
   ```

3. **`.env` dosyasını düzenleyin:**

   - Supabase bilgilerinizi ekleyin
   - EmailJS bilgilerinizi ekleyin
   - (Opsiyonel) Google Analytics ID'sini ekleyin

4. **Development server'ı başlatın:**

   ```bash
   npm run dev
   ```

5. **Production build:**
   ```bash
   npm run build
   ```

## 📝 Önemli Notlar

- `.env` dosyasını **ASLA** Git'e commit etmeyin (`.gitignore`'da olmalı)
- Supabase'de yönetici hesabı için güçlü bir şifre kullanın
- EmailJS ücretsiz planında aylık 200 email limiti vardır
- Google Analytics KVKK uyumluluğu için KVKK Consent banner'ı kullanılmaktadır

## 🔒 Güvenlik

- Yönetici yetkisi veritabanındaki erişim kurallarıyla denetlenir
- Demo girişleri Supabase bağlıyken çalışmaz
- Google Analytics yalnızca çerez onayından sonra yüklenir
- KVKK uyumlu cookie consent banner mevcuttur
- Tüm form gönderimleri EmailJS üzerinden güvenli şekilde yapılır

## 📞 Destek

Sorularınız için: savtek@ktun.edu.tr
