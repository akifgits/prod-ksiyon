export const todos = [
  {
    id: 'cloudflare-pages',
    title: 'Cloudflare Pages hesap adımı sahipte',
    category: 'Projeler',
    status: 'bekliyor',
    detail:
      'servet-tesbih deposu yayına hazır; servet-tesbih.pages.dev adresi 404 (Pages projesi yok). Hesap açma kural gereği sahipte.',
    next: 'dash.cloudflare.com ücretsiz hesap → Workers & Pages → Pages → Connect to Git → akifgits/servet-tesbih (preset None, build boş, output "/"). Deploy olunca ajan doğrular.',
  },
  {
    id: 'kurban-cloudflare-pages',
    title: "kurban projesi Cloudflare Pages'de yayında",
    category: 'Projeler',
    status: 'bekliyor',
    detail:
      "akifgits/cati-kurban-web-site depo Cloudflare Pages'e dağıtıldı: https://cati-kurban-web-site.ahmetakifselen.workers.dev (sürüm 309d9a22-8a54-41c1-9311-dcf48fb29b5d). Özel alan https://aas.liveblog365.com/ için DNS CNAME kaydı liveblog365.com panelinde bekleniyor.",
    next: "Cloudflare Pages → Custom domains → aas.liveblog365.com ekle; liveblog365.com cPanel'de CNAME (aas → Cloudflare hedef) oluştur; siteyi doğrula. Eski ezyro hosting kaldırma kararı sahipte.",
  },
  {
    id: 'servet-pages-tasima',
    title: 'servet reposu görünürlük + Pages taşıma',
    category: 'Projeler',
    status: 'onay bekliyor',
    detail:
      'Karar (hatirla 33): Pages kaynağı akifgits/servet olacak, servet-tesbih silinecek. Görünürlük/Pages/silme adımları sahipte; akifgits.github.io/servet henüz 404.',
    next: 'Sahip repoyu public yapıp Pages (master/root) açar ve eski repoyu siler; ajan yeni adresi ve eski adresin kapandığını doğrular.',
  },
  {
    id: 'yasal-metin-onayi',
    title: 'Mesafeli satış ve iade metinlerine hukuki onay',
    category: 'Servet Tesbih',
    status: 'onay bekliyor',
    detail:
      'KVKK metni tam olarak yayında; mesafeli-satis.html ve iade.html hâlâ TASLAK. Köşeli parantez alanları sahip onayı bekliyor.',
    next: 'Metinler onaylanınca TASLAK etiketleri kaldırılır, iki repoya (servet + servet-tesbih) push edilir.',
  },
  {
    id: 'kart-linkleri',
    title: '5 kartın canlı adresi bekleniyor',
    category: 'Projeler',
    status: 'bekliyor',
    detail:
      'Kurban Takip (Mobil), QR Sorgulama, Paket, Yayınlama Rehberi ve Finans Özeti kartlarının canlı adresi listede boş duruyor.',
    next: 'Adresleri verdiğinde src/data/projects.js içine yazılır.',
  },
  {
    id: 'ajan-anahtari',
    title: 'Site içi ajan anahtarı kararı',
    category: 'Ajan Ofisi',
    status: 'bekliyor',
    detail:
      'Ofis sekmesindeki “Görev ver” alanı pasif. API anahtarı alınmadı; ajanlar şimdilik yalnız OpenCode içinde çalışıyor.',
    next: 'İstenirse .env içine AGENT_API_KEY yazılıp sunucu yeniden başlatılır; aksi halde mevcut karar geçerli kalır.',
  },
  {
    id: 'tanitim-eksikleri',
    title: 'Tanıtım paketinde doldurulacak alanlar',
    category: 'REKLAM',
    status: 'sırada',
    detail:
      'İletişim bilgisi 17 yerde, logo 2 yerde, hedef kitle ve bütçe reklam testleri için eksik. Yer tutucular [doldur: ...] biçiminde duruyor.',
    next: 'Bilgiler gelirse ciktilar/2026-11-23_reklam_aas-liveblog365-tanitim.md dosyasına yazılır.',
  },
  {
    id: 'video-iletisim',
    title: 'Kurban videosunda iletişim ve logo',
    category: 'HyperFrames',
    status: 'sırada',
    detail:
      'Sesli tanıtım videosunda contact değişkeni [doldur: iletişim bilgisi] olarak duruyor. Logo da yok, tipografiyle geçildi.',
    next: 'Bilgi gelirse index.html güncellenip check ve render yeniden çalıştırılır.',
  },
  {
    id: 'tarama-bolgeleri',
    title: 'SkillSpector taramasının görmedikleri',
    category: 'Güvenlik',
    status: 'sırada',
    detail:
      'ad-creative skillinde bazı referans dosyaları kısmi tarandı. Görünmez karakterler ve linklerin ardındaki içerik kontrol edilmedi.',
    next: 'Gerekirse ilgili dosyalar tek tek okunur; tarama tek başına karar değildir.',
  },
  {
    id: 'mail-gonderimi',
    title: 'E-posta gönderimi bekliyor',
    category: 'Posta',
    status: 'bekliyor',
    detail:
      'Ekran görüntüleri ve md dosyaları ahmetakifselen@gmail.com adresine gönderilemedi. Ortamda mail komutu, SMTP ayarı veya e-posta aracı yok; AAS-postalama-taslagi.eml hazır.',
    next: 'Taslağı e-posta istemcisinde açıp gönder ya da Gmail uygulama şifresini .env içine SMTP_APP_PASSWORD olarak yaz; şifre sohbete yazılmaz.',
  },
]
