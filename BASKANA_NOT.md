# SAVTEK Başkanına Bilgilendirme Notu

Sayın Başkan,

Web sitemizin genel altyapısı ve paneli hazır durumdadır. Sistemi kullanmaya başlamadan önce aşağıdaki adımları ve bilgileri dikkate almanız gerekmektedir:

## 🔐 Yönetim Paneli Giriş Bilgileri

- **Admin Paneli:** Sitenin yönetim paneline girmek için sağ üstteki veya menüdeki "Admin Girişi" ya da "Panel" bağlantısını kullanabilirsiniz.
- **Şifre:** Canlı sitede giriş, Supabase'de oluşturulan yönetici hesabıyla yapılır. Supabase bağlı değilken site demo modundadır ve herhangi bir e-posta ile **`admin123`** kullanılır.
- **Önemli Not:** Yönetim paneli **sadece bilgisayar (masaüstü) üzerinden** erişime açıktır. Telefondan panele giriş yapılması sistem tarafından engellenmiştir.

## 🛠️ Panelde Neler Yapabilirsiniz?

Panel üzerinden sitenin tüm dinamik içeriklerini yönetebilirsiniz:
1. **Takımlar:** SAVTEK bünyesindeki takımları (Örn: İHA, Roket vb.) ekleyebilir, silebilir veya güncelleyebilirsiniz.
2. **Etkinlikler:** Topluluğun geçmiş veya gelecek etkinliklerini siteye ekleyebilirsiniz.
3. **Ekip Üyeleri:** Yönetim kurulu ve aktif üyeleri departmanlarına göre siteye ekleyebilirsiniz.
4. **Sponsorlar:** Topluluğunuzu destekleyen sponsorların logolarını ekleyebilirsiniz.
5. **Log Kayıtları:** Panelde kimin ne değişiklik yaptığını log sisteminden takip edebilirsiniz.

## 📝 Eksik Olan ve Tamamlanması Gerekenler

Yayına almadan önce tamamlanması gerekenler:
- **Veritabanı (Supabase):** Proje açılmalı, `supabase/schema.sql` çalıştırılmalı ve ilk yönetici hesabı tanımlanmalı. Adımlar `SETUP.md` dosyasında.
- **İletişim Formu (EmailJS):** Sitedeki iletişim formunun çalışması için bir e-posta hesabı bağlanması gerekiyor. Bu işlem için EmailJS servisi kullanılacak olup, sizin veya ekibinizin ücretsiz bir hesap açıp bilgileri sisteme girmesi gerekmektedir.
- **Mail Order / Ödeme Altyapısı:** Şimdilik talimatınız doğrultusunda atlanmıştır. İleride sponsorluk veya aidat ödemeleri için entegre edilebilir.

## 🎨 Tasarım ve SEO (Arama Motoru Optimizasyonu)

- **Renk Paleti:** Siteniz SAVTEK'in dinamik ruhuna uygun olarak turuncu (`#d45500`), açık turuncu (`#ff9a3c`) ve göz yormayan açık krem (`#faf7f2`) renkleriyle tasarlanmıştır. Modern ve şık bir görünüme sahiptir.
- **SEO (Arama Motoru Optimizasyonu):** Sitenizin Google'da bulunabilir olması için gerekli tüm altyapı (Meta etiketleri, Open Graph, Twitter kartları, Site Haritası vb.) eksiksiz olarak eklenmiştir.

Bilginize sunarım. İyi çalışmalar!
