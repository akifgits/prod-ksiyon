# Sağlık pingi kurulumu (bilgisayar kapalıyken de çalışsın)

Amaç: Yayın adreslerine düzenli hafif erişim isteği göndermek. İki yol var; biri yeterli.

## İzlenen adresler

- https://aas.liveblog365.com/
- https://tesbih.liveblog365.com/
- https://ckurban.liveblog365.com/
- https://kurban-alpha.vercel.app/
- https://bilgi-kasa.ai.studio/
- https://studyo.liveblog365.com/

Not: Statik sayfalar (Cloudflare Pages, GitHub Pages, liveblog365) zaten uyumaz. Ping asıl
ücretsiz uygulama sunucularını uyanık tutar; burada hepsi erişim denetimi olarak da izlenir.

## Yol A (önerilen): Cloudflare Worker

Hesap ve yayın adımı sende olur; kod repoda hazırdır (`saglik-ping/worker.js`).

1. Cloudflare panelinde **Workers & Pages → Create → Worker** seç, adını `aas-saglik-pingi` yap.
2. Editördeki hazır kodu sil, `saglik-ping/worker.js` dosyasının tamamını yapıştır, **Deploy** de.
3. Worker sayfasında **Settings → Triggers → Cron Triggers** altına şunu ekle: `*/10 * * * *`
   (her 10 dakikada bir). İstersen `*/5 * * * *` yap.
4. Yeni adres eklenecekse dosyadaki `URLS` listesine ekleyip kodu yeniden yapıştır ve Deploy de.

Doğrulama: Worker adresini tarayıcıda aç; her adres için durum ve süre JSON olarak görünür.
Zamanlanmış çalışmalar **Logs** sekmesinde satır satır görünür.

5. Panelde sonucu görmek için Worker adresini (ör. `https://aas-saglik-pingi.xxxx.workers.dev`)
   `src/data/health.js` içindeki `EXTERNAL_PING_URL` satırına yaz, paneli yeniden derle.
   Sağlık sekmesindeki "Dış Ping Sonucu" başlığı aktif adresleri yeşil, pasifleri kırmızı gösterir.

Bu yolda gizli anahtar yoktur; betik yalnız adres listesini bilir, sayfa içeriği okunmaz.

## Yol B (alternatif): Ücretsiz uptime servisi

1. UptimeRobot ya da cron-job.org üzerinde hesabı kendin aç.
2. Her adres için HTTP(s) izlemesi ekle: UptimeRobot ücretsizde 5 dakikada bir, cron-job.org
   ücretsizde 1 dakikada bir sorabilir. 10 dakika yeterliyse 5 ya da 10 dakikayı seç.
3. E-posta uyarısı açarsan adres kapanınca haber gelir.

## Hangisi?

- Cloudflare hesabın zaten varsa Yol A: tek yerden, kodsuz panelden yönetilir.
- Hesap açmak istemezsen Yol B: iki dakikalık kayıt, sonra her adrese izleme ekleme.

İkisinde de ortak sınır: Ping, ücretsiz servisin uyku süresinden kısa aralıkla gitmelidir.
Paneldeki Sağlık sekmesi yalnız panel açıkken çalışır; bu kurulum ondan bağımsızdır.
