// Kişisel kontrol panelinin verisi.
// Supabase bağlarsan bu liste yedek (fallback) olarak kalır; bağlamazsan doğrudan bu kullanılır.
// url boş bırakılırsa kart "Link bekleniyor" durumunu gösterir.
// url dolu her proje AAS panelindeki Sağlık sekmesine otomatik eklenir.

export const projects = [
  {
    id: 'cati-kurban-landing',
    title: 'ÇATI Kurban — Ön Sayfa',
    type: 'web',
    status: 'aktif',
    icon: 'globe',
    logo: '/cati-kurban-logo.png',
    accent: 'green',
    description:
      "Eskişehir ÇATI Kurban Organizasyonu'nun tanıtım sayfası. İslami usullere uygun hijyenik kesim, yerli besi, bayramın 1. günü teslim ve 2027 hisse ön talebi bilgileri.",
    tags: ['HTML', 'Tailwind', 'Tanıtım'],
    url: 'https://aas.liveblog365.com/',
    source: 'https://github.com/akifgits/cati-kurban-web-site',
    updated: '2026-11',
  },
  {
    id: 'servet-tesbih',
    title: 'Servet Tesbih',
    type: 'web',
    status: 'aktif',
    icon: 'globe',
    logo: '/servet-tesbih-logo.jpeg',
    accent: 'amber',
    description:
      'Premium tesbih ve takı koleksiyonları vitrini. El işçiliği, kişiye özel tasarım ve WhatsApp üzerinden sipariş. Canlı adres tesbih.liveblog365.com; kaynak yedek olarak GitHub’da duruyor.',
    tags: ['HTML', 'Statik', 'Yedek GitHub'],
    url: 'https://tesbih.liveblog365.com/',
    source: 'https://github.com/akifgits/servet-tesbih',
    updated: '2026-11',
  },
  {
    id: 'kurban-web',
    title: 'Kurban Web',
    type: 'web',
    status: 'aktif',
    icon: 'globe',
    logo: '/aas-ikon.jpg',
    accent: 'teal',
    description:
      'Kurban süreçlerini yönetmek için React ve Supabase tabanlı web uygulaması. Hissedar kayıtları, ödeme takibi ve QR sorgulama ekranları.',
    tags: ['React', 'Vite', 'Supabase'],
    url: 'https://kurban-alpha.vercel.app/',
    updated: '2026-11',
  },
  {
    id: 'kurban-mobil',
    title: 'Kurban Takip (Mobil)',
    type: 'mobil',
    status: 'geliştiriliyor',
    icon: 'phone',
    logo: '/kurban-mobil-logo.png',
    accent: 'amber',
    description:
      'Saha ekipleri için mobil takip uygulaması. QR ile kayıt okuma, ödeme durumunu anında görme ve çevrimdışı veri girişi.',
    tags: ['Mobil', 'QR', 'Çevrimdışı'],
    url: 'https://ckurban.liveblog365.com/mobil.html',
    updated: '2026-12',
  },
  {
    id: 'bilgi-kasa',
    title: 'Bilgi Kasası',
    type: 'mobil',
    status: 'aktif',
    icon: 'phone',
    logo: '/bilgi-kasa-logo.png',
    accent: 'indigo',
    description:
      'Android uyumlu, yerel öncelikli PWA. YouTube ve web içeriklerini kaydetme, kategorize etme ve yapay zeka destekli özetleme kasası.',
    tags: ['PWA', 'Android', 'Yapay Zeka'],
    url: 'https://bilgi-kasa.ai.studio/',
    updated: '2026-11',
  },
  {
    id: 'qr-sorgulama',
    title: 'QR Sorgulama',
    type: 'araç',
    status: 'aktif',
    icon: 'qr',
    accent: 'indigo',
    description:
      'Kurban kayıtlarına hızlı erişim için QR çözümleyici. Tek seferlik sorgulama bağlantıları ve sonuç ekranı.',
    tags: ['Araç', 'QR'],
    url: '',
    updated: '2026-09',
  },
  {
    id: 'paket',
    title: 'Paket',
    type: 'web',
    status: 'geliştiriliyor',
    icon: 'package',
    accent: 'rose',
    description:
      'Paket ve stok takibi için yardımcı web arayüzü. Mevcut veri tabanı migrationlarıyla uyumlu çalışır.',
    tags: ['React', 'PostgreSQL'],
    url: '',
    updated: '2026-08',
  },
  {
    id: 'yayinlama-rehberi',
    title: 'Yayınlama Rehberi',
    type: 'web',
    status: 'aktif',
    icon: 'book',
    accent: 'teal',
    description:
      'Uygulamaları yayınlama adımlarını ve kontrol listelerini tek yerde toplayan doküman sayfası.',
    tags: ['Doküman', 'Rehber'],
    url: '',
    updated: '2026-07',
  },
  {
    id: 'finans-araci',
    title: 'Finans Özeti',
    type: 'araç',
    status: 'planlandı',
    icon: 'chart',
    accent: 'amber',
    description:
      'Ödeme ve hisse verilerinden aylık özet çıkaran küçük araç. Grafikler ve CSV dışa aktarma planlanıyor.',
    tags: ['Planlandı', 'Rapor'],
    url: '',
    updated: '2026-11',
  },
]

export const typeLabels = {
  mobil: 'Mobil',
  web: 'Web',
  araç: 'Araç',
}

export const statusLabels = {
  aktif: 'Aktif',
  geliştiriliyor: 'Geliştiriliyor',
  planlandı: 'Planlandı',
}
