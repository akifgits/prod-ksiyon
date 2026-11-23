export const tools = [
  {
    id: 'ecc',
    name: 'ECC',
    tagline: 'Agent harness işletim sistemi',
    version: '2.2.3',
    license: 'MIT',
    status: 'Global kurulu · 80 skill · hook’lar açık',
    accent: 'teal',
    icon: 'sparkles',
    description:
      'affaan-m/ECC; kodlama ajanlarına plan → test → uygula → gözden geçir → doğrula → hatırla döngüsü kazandıran bir skill, ajan, komut, hook ve rule paketi. Claude Code, Codex ve OpenCode ile çalışır.',
    facts: [
      'Kurulum yeri: C:\\Users\\Tayfur\\.config\\opencode — yani tüm projelerde geçerli',
      '80 skill, 100+ komut, ajan tanımları, hook’lar ve dil kuralları yüklü',
      'Yeni bir OpenCode oturumu açtığınızda otomatik devreye girer; proje başına kurulum yok',
      'Hook’lar açık. Konuşma dökümünün modele gönderilmemesi için ECC_SKIP_LLM_SUMMARY=1 ayarlı',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/affaan-m/ECC' },
      { label: 'npm: ecc-universal', url: 'https://www.npmjs.com/package/ecc-universal' },
      { label: 'Web sitesi', url: 'https://ecc.tools' },
    ],
  },
  {
    id: 'anydoc',
    name: 'anydoc',
    tagline: 'Doküman → Markdown dönüştürücü',
    version: '0.2.5',
    license: 'MIT',
    status: 'Global CLI + AAS’te WASM dönüştürücü',
    accent: 'green',
    icon: 'file',
    description:
      'Firecrawl’ün Rust ile yazdığı kütüphane. Word, PowerPoint, Excel, OpenDocument, RTF, EPUB, CSV ve PDF dosyalarını temiz GitHub-Flavored Markdown’a çevirir.',
    facts: [
      'Global CLI: herhangi bir klasörde anydoc dosya.docx -o cikti.md çalışır',
      'AAS’teki Dönüştür sekmesi WASM ile tamamen tarayıcıda işler; dosya hiçbir yere gönderilmez',
      'Taranmış PDF için yerel OCR yoktur. --ocr hosted seçeneği belgeyi Firecrawl API’ye gönderir — kapalı tutun',
      'Node, Python, Rust ve WebAssembly sürümleri mevcuttur',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/firecrawl/anydoc' },
      { label: 'npm: @firecrawl/anydoc', url: 'https://www.npmjs.com/package/@firecrawl/anydoc' },
      { label: 'Tarayıcı demosu', url: 'https://firecrawl.github.io/anydoc/' },
    ],
  },
  {
    id: 'hyperframes',
    name: 'HyperFrames',
    tagline: 'HTML → MP4 · ajanlar için video',
    version: '0.9.86',
    license: 'Apache-2.0',
    status: 'Global 6 skill · CLI + FFmpeg 9.1 hazır',
    accent: 'amber',
    icon: 'video',
    description:
      'HeyGen’in açık kaynaklı video editörü. HTML + CSS + JavaScript ile composition yazarsın; headless Chrome her kareyi seek eder, FFmpeg MP4’e kodlar. React veya build adımı yok; ajanlar düz HTML yazabildiği için kodlama ajanlarıyla doğal çalışır.',
    facts: [
      'Kurulum: 6 core skill ~/.claude/skills altında; tüm projelerde geçerli',
      'CLI: npx hyperframes init / check / preview / render — Node 24.14.1 + FFmpeg 9.1 ile doğrulandı',
      'Aynı girdi aynı çıktı: headless Chrome kareleri + FFmpeg; 10 sn test render 26 sn',
      'Yerel render ücretsiz; Studio Pro (25 $/ay) yalnız AI video/görsel/modelleri için',
      'Test projesi: D:\\zeni\\hyperframes-test',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/heygen-com/hyperframes' },
      { label: 'Dokümantasyon', url: 'https://hyperframes.heygen.com/introduction' },
      { label: 'npm', url: 'https://www.npmjs.com/package/hyperframes' },
    ],
  },
]
