# AAS — Ajans Talimatları

Bu proje üzerinde çalışmaya başlamadan önce **`HANDOFF.md` dosyasını oku**. Oturumun tamamı orada özetlendi: ne yapıldı, hangi kararlar alındı, hangi linkler bekliyor, ECC nasıl kuruldu.

Kısa kurallar:

- Kart verisi `src/data/projects.js` içindedir. Yeni proje/logo/link eklemeleri buradan yapılır; görseller `public/` altına konur.
- Değişiklikten sonra `npm test` ve `npm run build` çalıştır.
- ECC hook'ları şu an kapalı. Açmak için kullanıcıdan açık onay al.
- Sır veya API anahtarı kod içine yazma; `.env` / `.env.example` kullan.
- Kullanıcı kısa Türkçe mesajlarla ilerler; özet ve somut sonuç ver.
