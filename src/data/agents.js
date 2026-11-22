export const agents = [
  {
    id: 'mudur',
    name: 'MÜDÜR',
    role: 'Yönetici · Orkestra',
    initial: 'M',
    color: '#0f766e',
    accent: 'teal',
    description:
      'Her şeyi yönetir. İsteği analiz eder, görevi adımlara böler, diğer ajanları koordine eder ve sonunda tek bir durum raporu verir.',
    duties: [
      'Hedef, kapsam ve başarı kriterlerini netleştirir',
      'Görevleri ajanlara dağıtır, ilerlemeyi takip eder',
      'Riskli adımlarda kullanıcı onayı ister',
    ],
    invoke: 'OpenCode’da “MÜDÜR ajanını kullan” deyin',
  },
  {
    id: 'guvenlik',
    name: 'GÜVENLİK',
    role: 'Denetim · Sertleştirme',
    initial: 'G',
    color: '#a83c53',
    accent: 'rose',
    description:
      'Kod, bağımlılık, yapılandırma ve veri akışını denetler. Sızıntı ve enjeksiyon risklerini bulup düzeltme önerir.',
    duties: [
      'Gizli anahtar ve token sızıntılarını arar',
      'Bağımlılık, hook ve MCP yapılandırmasını inceler',
      'Bulguları kritikten düşüğe sıralayıp raporlar',
    ],
    invoke: '“GÜVENLİK ajanıyla denetle” deyin',
  },
  {
    id: 'tasarimci',
    name: 'TASARIMCI',
    role: 'Arayüz · Erişilebilirlik',
    initial: 'T',
    color: '#3f4bb5',
    accent: 'indigo',
    description:
      'Görsel dili, tasarım sistemini ve etkileşimi yönetir. Arayüzün tutarlı, sade ve erişilebilir olmasını sağlar.',
    duties: [
      'Renk, tipografi ve boşluk token’larını uygular',
      'Mobil ve masaüstü yerleşimi kontrol eder',
      'WCAG 2.2 AA ve hareket azaltma desteğini denetler',
    ],
    invoke: '“TASARIMCI ajanıyla gözden geçir” deyin',
  },
  {
    id: 'reklam',
    name: 'REKLAM',
    role: 'Tanıtım · Sosyal medya',
    initial: 'R',
    color: '#a15c00',
    accent: 'amber',
    description:
      'Kullanıcının Sosyal Medya ve İçerik Ajanı’nın global sürümü. Hesap ve ses analizi, 4 haftalık içerik planı, platforma özel gönderi/video metinleri, ürün-mağaza metni ve yorum cevapları yazar. Paylaşımı kullanıcı yapar.',
    duties: [
      'Hesabı ve marka sesini analiz eder, biyografi ve ses notu çıkarır',
      '4 haftalık plan ve platforma özel gönderi/video metinleri yazar',
      'Ürün-mağaza metni ile yorum ve mesaj cevabı taslakları hazırlar',
    ],
    invoke: '“REKLAM ajanıyla paylaşım metni yaz” deyin',
  },
  {
    id: 'arastirmaci',
    name: 'ARAŞTIRMACI',
    role: 'Analiz · Rapor',
    initial: 'A',
    color: '#166534',
    accent: 'green',
    description:
      'Kaynakları tarar, iddiaları doğrular, bulguları özet → bulgular → riskler → öneri biçiminde raporlar.',
    duties: [
      'Kaynakları çeşitlendirir, tarih ve birim belirtir',
      'Emin olmadığı yerde “doğrulanamadı” der',
      'Karar verilebilecek kısa rapor üretir',
    ],
    invoke: '“ARAŞTIRMACI ajanıyla analiz et” deyin',
  },
]
