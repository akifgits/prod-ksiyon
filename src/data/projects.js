// AI Production Studio — prodüksiyon projeleri listesi.
// V1.0 kapsamında hisse ve fiyat alanları kullanılmaz; herhangi bir hisse veya fiyat değeri gösterilmez.

export const projects = [
  {
    id: 'studyoliveblog365',
    title: 'Stüdyo Ön Sayfası',
    type: 'web',
    status: 'aktif',
    icon: 'globe',
    accent: 'turuncu',
    description:
      'AI Production Studio canlı ön sayfası. Dijital prodüksiyon planları, senaryo, storyboard, görsel yönetim ve kurgu akışları hakkında bilgi.',
    tags: ['Web', 'Canlı', 'Tanıtım'],
    url: 'https://studyo.liveblog365.com/',
    brief: 'AI Production Studio canlı ön sayfası. Dijital prodüksiyon planları, senaryo, storyboard, görsel yönetim ve kurgu akışları hakkında bilgi.',
    targetDuration: '-',
    format: 'Web',
    updated: '2026-12',
  },
  {
    id: 'cati-kurban-tanitim',
    title: 'ÇATI Kurban Tanıtım Videosu',
    type: 'video',
    status: 'aktif',
    icon: 'film',
    accent: 'turuncu',
    description:
      'Eskişehir ÇATI Kurban Organizasyonu için 60 saniyelik profesyonel tanıtım videosu. Güven, hijyen, yerli besi ve yıllara dayanan tecrübe vurgulanır. Türkçe erkek anlatıcı.',
    tags: ['Tanıtım', '60 saniye', 'Türkçe'],
    brief: 'ÇATI Kurban Organizasyonu için 60 saniyelik profesyonel bir tanıtım videosu hazırla. Hedef kitle aileler ve kurban organizasyonu hizmeti arayan kişiler. Güven, hijyen, yerli besi ve yıllara dayanan tecrübe vurgulansın. Video yatay formatta olsun; ayrıca 9:16 dikey sosyal medya uyarlaması için öneriler de ver. Türkçe erkek anlatıcı metni ve sahne sahne storyboard hazırla.',
    targetDuration: '60s',
    format: '16:9',
    updated: '2026-12',
  },
  {
    id: 'social-reels-dizisi',
    title: 'Sosyal Medya Reels Dizisi',
    type: 'video',
    status: 'planlandı',
    icon: 'phone',
    accent: 'yeşil',
    description:
      'Instagram ve TikTok için 3 adet 9:16 formatta kısa video serisi. Marka bilinirliği ve hizmet duyurusu odaklı.',
    tags: ['Reels', '9:16', 'Sosyal Medya'],
    brief: 'İnstagram ve TikTok için 3 adet kısa video serisi hazırla. Marka bilinirliği ve hizmet duyurusu odaklı. 9:16 dikey format.',
    targetDuration: '30s',
    format: '9:16',
    updated: '2026-12',
  },
  {
    id: '2d-karakter-animasyonu',
    title: '2D Karakter Animasyonu',
    type: 'animasyon',
    status: 'geliştiriliyor',
    icon: 'layout',
    accent: 'turuncu',
    description:
      'Maskot karakteriyle 2D animasyonlu tanıtım filmsi. Karakter devamlılığı ve hareket tasarımı içerir.',
    tags: ['2D', 'Animasyon', 'Karakter'],
    brief: 'Maskot karakteriyle 2D animasyonlu tanıtım filmsi hazırla. Karakter devamlılığı ve hareket tasarımı planı çıkartılacak.',
    targetDuration: '45s',
    format: '16:9',
    updated: '2026-12',
  },
  {
    id: 'kurumsal-storyboard',
    title: 'Kurumsal Storyboard',
    type: 'dokuman',
    status: 'aktif',
    icon: 'file',
    accent: 'yeşil',
    description:
      'Yeni bir dijital prodüksiyon projesinin sahne sırası, kamera açları ve görsel akışını içeren storyboard belgesi.',
    tags: ['Storyboard', 'Doküman', 'Plan'],
    brief: 'Kurumsal dijital prodüksiyon için sahne sırası, kamera açları ve görsel akış storyboard belgesi hazırla.',
    targetDuration: '-',
    format: 'PDF',
    updated: '2026-11',
  },
]

export const typeLabels = {
  web: 'Web',
  video: 'Video',
  animasyon: 'Animasyon',
  dokuman: 'Doküman',
}

export const statusLabels = {
  aktif: 'Aktif',
  geliştiriliyor: 'Geliştiriliyor',
  planlandı: 'Planlandı',
}
