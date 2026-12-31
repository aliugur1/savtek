# SAVTEK

**Türkçe** | [English](README.en.md)

Konya Teknik Üniversitesi Savunma Teknolojileri Topluluğu için geliştirdiğim web sitesi ve yönetim paneli.

[![SAVTEK tanıtım videosu](docs/tanitim.gif)](docs/savtek-tanitim.mp4)

Tam videoyu izlemek için görsele tıkla: [savtek-tanitim.mp4](docs/savtek-tanitim.mp4) (48 saniye).

## Proje hakkında

Savunma Teknolojileri Topluluğu'ndayken böyle bir siteye ihtiyaç vardı: takımları, etkinlikleri ve projeleri tek adreste anlatan, yeni üyelerin de başvurabildiği bir yer. Ben de bu siteyi geliştirdim.

Topluluk sitelerinde içerik sürekli değişir. Bu yüzden siteyi bir yönetim paneliyle birlikte kurdum. Takım, etkinlik, duyuru ya da sponsor eklemek için koda dokunmak gerekmiyor; panelden kaydedilen içerik sitede yerini alıyor.

## Neler var?

- **Takımlar ve etkinlikler:** Her birinin kendi detay sayfası var; üyeler, projeler, program ve konuşmacılar burada yer alıyor.
- **Başvuru formu:** Gönderilen başvurular yönetim paneline düşüyor, durumları oradan takip ediliyor.
- **Yönetim paneli:** Takım, etkinlik, ekip, sponsor, galeri, proje, duyuru, başvuru ve doküman yönetimi. Yapılan işlemler kayıt altına alınıyor.
- **Üye paneli:** Topluluk dokümanlarına giriş yaparak ulaşılıyor.
- **Koyu tema ve telefon görünümü.** Yönetim paneli yalnızca bilgisayardan kullanılıyor.

## Ekran görüntüleri

Görüntülerdeki takım, kişi, etkinlik ve başvuru kayıtları örnektir.

| | |
| --- | --- |
| **Ana sayfa**<br>![Ana sayfa](docs/ekran/anasayfa.webp) | **Öne çıkan takımlar**<br>![Öne çıkan takımlar](docs/ekran/one-cikan-takimlar.webp) |
| **Takımlar**<br>![Takımlar](docs/ekran/takimlar.webp) | **Takım detayı**<br>![Takım detayı](docs/ekran/takim-detay.webp) |
| **Etkinlikler**<br>![Etkinlikler](docs/ekran/etkinlikler.webp) | **Başvuru formu**<br>![Başvuru formu](docs/ekran/basvuru.webp) |
| **Yönetim paneli**<br>![Yönetim paneli](docs/ekran/admin-panel.webp) | **Takım yönetimi**<br>![Takım yönetimi](docs/ekran/admin-takimlar.webp) |
| **Gelen başvurular**<br>![Gelen başvurular](docs/ekran/admin-basvurular.webp) | **Koyu tema**<br>![Koyu tema](docs/ekran/koyu-tema.webp) |

<details>
<summary>Diğer ekranlar</summary>

| | |
| --- | --- |
| **Tanıtım bölümü**<br>![Tanıtım bölümü](docs/ekran/tanitim.webp) | **Hakkımızda**<br>![Hakkımızda](docs/ekran/hakkimizda.webp) |
| **Etkinlik detayı**<br>![Etkinlik detayı](docs/ekran/etkinlik-detay.webp) | **Projeler**<br>![Projeler](docs/ekran/projeler.webp) |
| **Galeri**<br>![Galeri](docs/ekran/galeri.webp) | **Ekip**<br>![Ekip](docs/ekran/ekip.webp) |
| **Duyurular**<br>![Duyurular](docs/ekran/duyurular.webp) | **Yönetici girişi**<br>![Yönetici girişi](docs/ekran/admin-giris.webp) |
| **Yeni takım formu**<br>![Yeni takım formu](docs/ekran/admin-yeni-takim.webp) | **Etkinlik yönetimi**<br>![Etkinlik yönetimi](docs/ekran/admin-etkinlikler.webp) |
| **İşlem kayıtları**<br>![İşlem kayıtları](docs/ekran/admin-loglar.webp) | |

<img src="docs/ekran/mobil-anasayfa.webp" width="280" alt="Telefonda ana sayfa"> <img src="docs/ekran/mobil-takimlar.webp" width="280" alt="Telefonda takımlar">

</details>

## Kullanılan teknolojiler

React 19, Vite 7, React Router 7, Framer Motion, Supabase (veritabanı, giriş ve dosya saklama) ve EmailJS (iletişim formu).

## Kurulum

Node.js 20.19 veya üzeri gerekir.

```bash
git clone https://github.com/aliugur1/savtek.git
cd savtek
npm ci
npm run dev
```

Site `http://localhost:5173` adresinde açılır.

### Demo modu

Supabase bağlı değilse site demo modunda çalışır ve her şeyi tarayıcının yerel deposunda tutar. İçerik boş başlar, panelden eklenir.

| Panel | Adres | Giriş |
| --- | --- | --- |
| Yönetim paneli | `/admin/login` | Herhangi bir e-posta ve `admin123` |
| Üye paneli | `/giris` | `kaptan` ve `kaptan123` |

Supabase bağlandığında bu girişler kapanır.

### Supabase ile kullanım

1. Supabase'de bir proje aç ve [`supabase/schema.sql`](supabase/schema.sql) dosyasını SQL Editor'de çalıştır. Dosya tekrar çalıştırılabilir.
2. `.env.example` dosyasını `.env` olarak kopyala, `VITE_SUPABASE_URL` ve `VITE_SUPABASE_ANON_KEY` değerlerini yaz.
3. Authentication bölümünden bir kullanıcı oluştur ve onu yönetici yap:

```sql
insert into public.profiles (user_id, role)
select id, 'admin' from auth.users where email = 'yonetici@ornek.com'
on conflict (user_id) do update set role = 'admin';
```

## Ortam değişkenleri

Hepsi isteğe bağlıdır.

| Değişken | Açıklama |
| --- | --- |
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` | Supabase bağlantısı (boşsa demo modu) |
| `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` | İletişim formu |
| `VITE_GA_TRACKING_ID` | Google Analytics; yalnızca ziyaretçi çerezleri kabul ederse yüklenir |
| `VITE_ADMIN_PASSWORD` | Demo modundaki yönetici şifresi (varsayılan `admin123`) |

`VITE_` ile başlayan değerler derlenen dosyalara gömülür ve herkes tarafından okunabilir. Buraya gizli bir anahtar ya da gerçek bir şifre yazma. `.env` dosyası commit edilmez.

## Yayına alma

`npm run build` komutu siteyi `dist/` klasörüne derler. Vercel için `vercel.json`, Netlify için `public/_headers` ve `public/_redirects` hazırdır. Kendi alan adını kullanacaksan `index.html`, `public/sitemap.xml` ve `public/robots.txt` içindeki adresleri değiştir.

Ayrıntılı adımlar için: [SETUP.md](SETUP.md)

## Proje yapısı

| Klasör | İçerik |
| --- | --- |
| `src/pages/` | Site, üye paneli ve yönetim paneli sayfaları |
| `src/components/` | Ortak bileşenler |
| `src/lib/` | Veri katmanı (Supabase ya da yerel depo) ve tema |
| `src/styles/` | Sayfa stilleri ve tema değişkenleri |
| `supabase/` | Veritabanı şeması ve erişim kuralları |
| `docs/` | Tanıtım videosu ve ekran görüntüleri |
