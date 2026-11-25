# AAS — Ajans Talimatları

Bu proje üzerinde çalışmaya başlamadan önce **`hatirla.md` dosyasını oku** (eski/adıyla `hatırla.md` — Türkçe `ı` ASCII `i`'ye normalize edildi; diskteki gerçek ad `hatirla.md`'dir). Oturumun tamamı orada özetlendi: ne yapıldı, hangi kararlar alındı, hangi linkler bekliyor, ECC nasıl kuruldu.

Kısa kurallar:

- Kart verisi `src/data/projects.js` içindedir. Yeni proje/logo/link eklemeleri buradan yapılır; görseller `public/` altına konur.
- Değişiklikten sonra `npm test` ve `npm run build` çalıştır.
- ECC hook'ları açık (22 Kasım 2026'da kullanıcı onayıyla). Kapatmak için kullanıcıdan açık onay al. `ECC_SKIP_LLM_SUMMARY=1` ayarlı; oturum dökümü modele gönderilmiyor.
- Site üzerinden ajan çağrısı **şimdilik kapalı** (seçenek 1): API anahtarı alınmadı, ajanlar OpenCode içinde kullanılıyor. Ofis sekmesindeki "Görev ver" alanı pasif/bilgilendirme amaçlı. Anahtar veya yerel model istenirse önce kullanıcıya sor.
- Sır veya API anahtarı kod içine yazma; `.env` / `.env.example` kullan.
- Kullanıcı kısa Türkçe mesajlarla ilerler; özet ve somut sonuç ver.
