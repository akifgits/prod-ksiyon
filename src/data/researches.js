// Yapılan araştırmaların okunabilir özeti.
// Ayrıntılı kaynak metin: Yapılan-Araştırmalar.md (proje kökü).

export const researches = [
  {
    id: 'berber-uygulamalari',
    title: 'Berber uygulamaları ve yönetim programları',
    category: 'Pazar araştırması',
    date: '2026-11-22',
    dateLabel: '22 Kasım 2026',
    summary:
      'Berber salonu için hazır yönetim yazılımları, müşteri tarafı randevu uygulamaları ve açık kaynak çözümler araştırıldı. Sonuç: her üç grupta da kullanılabilir seçenek mevcut.',
    method:
      'Web araştırması · websearch aracı HTTP 402 kotasyon hatası verdiği için aramalar DuckDuckGo HTML üzerinden yapıldı.',
    sections: [
      {
        id: 'turkiye-yonetim',
        heading: 'Türkiye — hazır yönetim yazılımları',
        rows: [
          {
            name: 'SalonAppy',
            info: 'Randevu, sıra/walk-in müşteri, müşteri notu, boş saat paylaşımı; Instagram ve WhatsApp\'tan online randevu.',
            url: 'https://tr.salonappy.com/berber-programi',
            label: 'salonappy.com',
          },
          {
            name: 'SalonJet',
            info: 'Online randevu, kasa yönetimi, adisyon ve stok takibi.',
            url: 'https://salonjet.com.tr/berber-programi',
            label: 'salonjet.com.tr',
          },
          {
            name: 'Salon Randevu',
            info: '7/24 online randevu, mobil uygulama ve personel raporları.',
            url: 'https://salonrandevu.com/berber-programi',
            label: 'salonrandevu.com',
          },
          {
            name: 'Clinyo',
            info: 'Randevu takvimi, müşteri kayıtları ve günlük hizmet planlaması.',
            url: 'https://www.clinyo.com/randevu-programi/berber-programi',
            label: 'clinyo.com',
          },
          {
            name: 'HızlıAppy',
            info: 'Tüm randevu sürecini tek panelden yönetme.',
            url: 'https://www.hizliappy.com/berber-randevu-programi',
            label: 'hizliappy.com',
          },
          {
            name: 'Berber Yönetim',
            info: 'Randevu, müşteri sadakati ve personel takibi tek panelde.',
            url: 'https://www.berberyonetim.com',
            label: 'berberyonetim.com',
          },
          {
            name: 'SalonGO',
            info: 'Randevu, personel, stok, sadakat ve raporlama modülleri.',
            url: 'https://salon-go.com.tr',
            label: 'salon-go.com.tr',
          },
          {
            name: 'DİJİTALSALON',
            info: 'Randevu, adisyon, kasa, müşteri ve personel takibi.',
            url: 'https://dijitalsalon.com/cozumler/berberler',
            label: 'dijitalsalon.com',
          },
        ],
      },
      {
        id: 'turkiye-musteri',
        heading: 'Türkiye — müşteri tarafı randevu uygulamaları',
        rows: [
          {
            name: 'birberber',
            info: 'Canlı takvimden 30 saniyede online randevu.',
            url: 'https://birberber.app',
            label: 'birberber.app',
          },
          {
            name: 'BerberBul',
            info: 'Ücretsiz, üyeliksiz randevu; App Store ve Google Play.',
            url: 'https://berberbul.net',
            label: 'berberbul.net',
          },
          {
            name: 'Jilet App',
            info: 'Yakındaki berberleri bulma, çalışan seçme, anında rezervasyon.',
            url: 'https://www.jiletapp.tr',
            label: 'jiletapp.tr',
          },
          {
            name: 'Berbery',
            info: 'Berber keşif, online randevu ve gerçek müşteri değerlendirmeleri.',
            url: 'https://www.berbery.com.tr',
            label: 'berbery.com.tr',
          },
          {
            name: 'Müsaitim',
            info: 'Haritadan işletme bulma, hizmet ve saat seçme (App Store).',
          },
          {
            name: 'Planla',
            info: 'Randevu sayfanı paylaşma, mobil uygulama desteği.',
            url: 'https://planla.co/berber-randevu-programi/mobil-uygulama',
            label: 'planla.co',
          },
          {
            name: 'Mağaza uygulamaları',
            info: 'Google Play / App Store üzerinde "Berber Randevu Takip" gibi doğrudan takip uygulamaları da var.',
          },
        ],
      },
      {
        id: 'global-saas',
        heading: 'Global SaaS çözümleri',
        text: 'Booksy, Fresha, Vagaro, Square Appointments, Acuity Scheduling, Mindbody, GlossGenius, Mangomint, Treatwell, StyleSeat, Kitomba, Booker. 2026 karşılaştırmalarında genellikle Booksy ilk sırada; Fresha ücretsiz katmanıyla öne çıkıyor.',
      },
      {
        id: 'acik-kaynak',
        heading: 'Açık kaynak / self-hosted seçenekleri',
        rows: [
          {
            name: 'OpenBarber',
            info: 'Flask + SQLite + Bootstrap 5 ile modern berber randevu yönetim sistemi.',
            url: 'https://github.com/raritysoftware/OpenBarber',
            label: 'GitHub',
          },
          {
            name: 'Easy!Appointments',
            info: 'Self-hosted randevu sistemi; online rezervasyon, personel/hizmet/müşteri yönetimi.',
            url: 'https://sourceforge.net/projects/easyappointments.mirror/',
            label: 'SourceForge',
          },
          {
            name: 'Barber-Salon',
            info: 'Salonist/Fresha alternatifi; salon, spa, berber ve dövme stüdyosu için açık kaynak booking.',
            url: 'https://github.com/AbdullahBakir97/Barber-Salon',
            label: 'GitHub',
          },
          {
            name: 'SoloSalon',
            info: 'Bireysel berber ve ev salonları için ücretsiz açık kaynak booking.',
            url: 'https://solosalon.vercel.app',
            label: 'solosalon.vercel.app',
          },
          {
            name: 'Gnome Salon',
            info: 'PHP-Gtk tabanlı POS + CRM, berber/kuaför için; MySQL kullanır.',
            url: 'https://sourceforge.net/directory/?q=salon%20management',
            label: 'SourceForge',
          },
          {
            name: 'barbershop',
            info: 'HTML/PHP booking + admin sistemi, PayPal ödeme desteği.',
            url: 'https://mjoycemilburn.github.io/barbershop/',
            label: 'GitHub Pages',
          },
        ],
      },
    ],
    conclusion:
      'Hızlı çözüm için SalonAppy / SalonJet veya globalde Booksy / Fresha; müşteri keşfi için birberber, BerberBul, Jilet App, Berbery; kendi sunucunda çalıştırmak için OpenBarber veya Easy!Appointments önerilir.',
  },
]
