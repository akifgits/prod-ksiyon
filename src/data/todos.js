export const todos = [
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
    id: 'merkez-guncellemesi',
    title: 'Merkez güncellemesi onayı',
    category: 'Ajanlarım',
    status: 'onay bekliyor',
    detail:
      'REKLAM ajanı, tanıtım paketi satırının merkez.md güncelleme günlüğüne eklenmesini önerdi. Onay olmadan dosyaya yazılmadı.',
    next: 'Onay verirsen merkez.md dosyasına tek satır olarak eklenir.',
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
