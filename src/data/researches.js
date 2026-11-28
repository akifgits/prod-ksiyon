export const researches = [
  {
    id: 'kurban-cloudflare-pages',
    title: "kurban web sitesi Cloudflare Pages'de yayında",
    category: 'Uygulama',
    date: '2026-11-29',
    dateLabel: '29 Kasım 2026',
    link: 'https://cati-kurban-web-site.ahmetakifselen.workers.dev',
    summary:
      'akifgits/cati-kurban-web-site deposu Cloudflare Pages\'e dağıtıldı (Wrangler CLI, sürüm 309d9a22-8a54-41c1-9311-dcf48fb29b5d). Yayın adresi: https://cati-kurban-web-site.ahmetakifselen.workers.dev/. Özel alan https://aas.liveblog365.com/ için DNS CNAME kaydı liveblog365.com panelinde bekleniyor. Cloudflare Free: 500 build/ay, 20.000 dosya/site, 25 MB/dosya, 100 özel alan; 867 MB\'lik repo için yalnız build çıktısı alınmalı, node_modules hariç.',
    method:
      'Cloudflare Dashboard → Workers & Pages → Pages → Create → Connect to Git → akifgits/cati-kurban-web-site. Build: Framework preset None, build komutu boş, output directory dist. Proje adı Cati-kurban-web-site. Dağıtım komutu başarıyla tamamlandı (Çıktı: "Başarılı: Yapım tamamlandı."). Özel alan ve DNS CNAME (aas → Cloudflare hedef) adımı sahipte.',
    sections: [
      {
        id: 'durum',
        heading: 'Durum ve sonraki adımlar',
        rows: [
          {
            name: 'Dağıtım',
            info: 'https://cati-kurban-web-site.ahmetakifselen.workers.dev — Wrangler sürüm kimliği 309d9a22-8a54-41c1-9311-dcf48fb29b5d.',
          },
          {
            name: 'Özel alan (sahipte)',
            info: 'Cloudflare Pages → Custom domains → aas.liveblog365.com ekle; liveblog365.com cPanel\'de CNAME kaydı (aas → Cloudflare hedef) oluştur; DNS yayılmasını bekle; https://aas.liveblog365.com/ üzerinden doğrula.',
          },
        ],
      },
    ],
    conclusion:
      'kurban web sitesi Cloudflare Pages\'de yayında; özel alan etkinleştirilmesi bekliyor. Eski ezyro hosting kaldırma kararı sahipte.',
  },
  {
    id: 'claude-animated-shorts',
    title: 'claude-animated-shorts incelemesi — DİKKAT, kurulmadı (sahip: "kurma")',
    category: 'Araç incelemesi',
    date: '2026-11-28',
    dateLabel: '28 Kasım 2026',
    link: 'https://github.com/mromidev/claude-animated-shorts',
    summary:
      'YouTube videosundan çıkan ücretsiz Claude becerisi: 55–70 sn dikey animasyonlu hikâye short\'u, 3D dünyada 2D karakterler, three.js + Remotion ile yerel render, Python sentez ses. MIT, 5.335 yıldız, 27 günlük. 30 kod dosyası (430 KB) tarandı: ağ isteği 0, URL 0, sızdırma 0, gizli talimat 0, telemetri 0. Sistemde ~%90 örtüşme: işyerinde cizgi-short (Türkçe, aynı mimari) kurulu, evde Remotion + HyperFrames var; bu depo büyük olasılıkla cizgi-short\'un İngilizce aslı. Sahip "kurma" dedi; kurulum, deneme planı ve yerel beceri yazımı yapılmadı.',
    method:
      'Kurucu ve Güvenlik Ajanı\'nın hazir-ajan-kontrol becerisi, altı başlık. README + SKILL.md tam okundu; 30 dosya desen taraması (ağ/süreç/kodlama/silme/yerleşme/gizli talimat/anahtar/kısaltılmış link); subprocess bağlamı satır satır doğrulandı (yalnız yerel ffmpeg/ffprobe). Uzak metin veri sayıldı, komutlar çalıştırılmadı, merkez.md okunmadı. SkillSpector yapılmadı (kurulu değil); JPG kareler ve 7 büyük ölçüm raporu tam okunmadı.',
    sections: [
      {
        id: 'temiz',
        heading: 'Temiz bulgular',
        rows: [
          {
            name: 'Kod taraması',
            info: '30 dosya / 430.724 bayt: fetch/urllib/requests/socket/webhook 0, URL 0, base64/eval 0, gizli talimat 0. subprocess yalnız mix.py ve short_qa.py içinde yerel ffmpeg/ffprobe ses ölçümü ve kare QA için.',
          },
          {
            name: 'Referans kuralı',
            info: 'Belge, üçüncü kişi kanalının kareleri için "never upload, publish or send" diyor — dışarı gönderimi kendisi yasaklıyor. Geçici klasör temizliğinde kullanıcı onayı istiyor.',
          },
        ],
      },
      {
        id: 'dikkat',
        heading: 'DİKKAT gerekçeleri',
        rows: [
          {
            name: 'Genel klasör + harness',
            info: 'Kurulum ~/.claude/skills/ (genel ayar kuralına aykırı). "Opus max / SendMessage / SendUserFile" Claude Code\'a özgü; OpenCode\'da birebir çalışmaz. "Just do it once the script is approved" onay gevşetmesi. "English only" kuralı Türkçe içerikle çelişiyor.',
          },
          {
            name: 'Lisans gri alanı',
            info: 'Kod MIT ama depodaki 38 kare + 20 temas sayfası (1.200 kare) adı gizli bir kanalın videolarından çıkarılmış; kareler MIT değil ("style study only"). Ticari/müşteri işinde stil çalışması hukuki gri alan.',
          },
          {
            name: 'Disk riski',
            info: 'Remotion her bundle\'da public/ (~1,3 GB) kopyalıyor; belgede 60–110 GB temp şişmesi itiraf edilmiş. REMOTION_TMP büyük diske alınmalı.',
          },
        ],
      },
      {
        id: 'fayda',
        heading: 'Sistemimize fayda',
        rows: [
          {
            name: 'Örtüşme ~%90',
            info: 'cizgi-short (işyeri, Türkçe, kurulu + doğrulanmış) aynı mimari: 3D dünyada 2D karakter, three.js, yerel render, sentez ses, words.json, temas sayfaları, QA, sistem Chrome. Evde Remotion + HyperFrames zaten var.',
          },
          {
            name: 'Farkı',
            info: '20 short\'tan ölçülmüş stil sayıları (mürekkep kalınlığı, luma, kamera hızı, DOF) + çok ajanlı görünüm-eşleme döngüsü (5 sandbox sahibi + birleştirme + doğrulayıcı). İstenirse ölçüm yöntemi veri olarak okunup yerel sade Türkçe beceriye dönüştürülebilir; kareler ve uzak komutlar alınmadan.',
          },
        ],
      },
    ],
    conclusion:
      'Kurulmadı; sahip kararı "kurma". Türkçe animasyonlu short işi işyerindeki cizgi-short ile yapılır. İleride İngilizce short istenirse ayrı yalıtılmış deneme planı + SkillSpector + onay şartıyla yeniden açılır. Rapor: D:\\zeni\\Ajanlarim\\ciktilar\\2026-11-28_kurucu-guvenlik_claude-animated-shorts-kontrol.md · hatirla ek 36.',
  },
  {
    id: 'servet-tesbih-pages-dev',
    title: 'Servet Tesbih Cloudflare Pages — ilk deneme (proje henüz yok, repo hazır)',
    category: 'Uygulama',
    date: '2026-11-28',
    dateLabel: '28 Kasım 2026',
    link: 'https://github.com/akifgits/servet-tesbih',
    summary:
      'Sahip denemesi istedi: servet-tesbih.pages.dev + sınırsız bant + R2. Kontrol sonucu: depo (akifgits/servet-tesbih) hazır ve görünüyor; Pages projesi daha oluşturulmamış (adres HTTP 404). Cloudflare hesabı olmadığı için kurulum adımı sahibe bırakıldı: dash.cloudflare.com ücretsiz hesap → Workers & Pages → Create → Pages → Import Git repository → akifgits/servet-tesbih → Framework preset None, build command boş, output root "/" → Save and Deploy. 1-2 dakika sonra site servet-tesbih.pages.dev adresinde yaşar; GitHub Pages kopyası bu arada yayında kalır.',
    method:
      'Canlı adresler HTTP durumlarıyla kontrol edildi (pages.dev 404 = proje yok; github deposu 200). Ajan hiçbir hesaba giriş yapmadı; hesap açma adımı bilinçli olarak sahipde.',
    sections: [
      {
        id: 'durum',
        heading: 'Durum ve adımlar',
        rows: [
          {
            name: 'Kontrol',
            info: 'servet-tesbih.pages.dev → HTTP 404 (Pages projesi yok); akifgits.github.io/servet-tesbih → hâlâ yayında; depo 4 dosyalık statik içeriğiyle deploy edilebilir durumda.',
            url: 'https://servet-tesbih.pages.dev',
            label: 'pages.dev',
          },
          {
            name: 'Sahibin yapacağı adım (~5 dk)',
            info: 'dash.cloudflare.com’da ücretsiz hesap aç → Create application → Workers & Pages → Pages → Connect to Git → akifgits/servet-tesbih → Build settings: Framework preset “None”, build command boş, Output directory “/” → Save and Deploy. Sonra bana yaz: doğrulamayı yapar, R2 (videolar için 10 GB ücretsiz) ve özel alan adı adımını sırayla kurarız.',
          },
        ],
      },
    ],
    conclusion:
      'Adres senin beş dakikalık işinle açılır — kural gereği hesap açma adımı sende. Deploy olduğunda haber ver: pages.dev doğrulaması, gerekirse DNS/CNAME ve R2 bağlantısını birlikte yaparız.',
  },
  {
    id: 'servet-tesbih-yayin',
    title: 'Servet Tesbih yayında — akifgits.github.io/servet-tesbih',
    category: 'Uygulama',
    date: '2026-11-28',
    dateLabel: '28 Kasım 2026',
    link: 'https://akifgits.github.io/servet-tesbih/',
    summary:
      'Sahip onayıyla ilk yayın adımı tamamlandı: D:\\zeni\\tesbih vitrin içeriği (index.html + site-data.js + logo) yeni public repoya (akifgits/servet-tesbih, commit 6a50f3f) push edildi, GitHub Pages açıldı ve site doğrulandı: HTTP 200, hero ve 7 WhatsApp bağlantısı çalışıyor. Eski engelin (tesbih.liveblog365.com DNS tahtası yok) yanından sağlam bir yol açıldı. Kalıcı adres için sonraki karar sahipde: kendi alan adını bağlama ya da Cloudflare Pages.',
    method:
      'GitHub API ile repo açma + git push (sahip onayıyla), ardından canlı sayfada tarayıcı doğrulaması (başlık, bağlantılar, konsol). Kimlik git mağazasından okundu; anahtar hiçbir dosyaya yazılmadı.',
    sections: [
      {
        id: 'yayin-bilgisi',
        heading: 'Yayın bilgisi',
        rows: [
          {
            name: 'Canlı adres',
            info: 'HTTP 200 · başlık "Servet Tesbih | Premium Tesbih ve Takı Koleksiyonları" · hero ve galeri çiziliyor.',
            url: 'https://akifgits.github.io/servet-tesbih/',
            label: 'akifgits.github.io/servet-tesbih',
          },
          {
            name: 'Depo',
            info: 'public, main dalı, commit 6a50f3f; .nojekyll ile Jekyll işleme kapalı; içerik 4 dosya (87 KB index + 340 KB site-data + logo).',
            url: 'https://github.com/akifgits/servet-tesbih',
            label: 'akifgits/servet-tesbih',
          },
          {
            name: 'Güvenlik notu',
            info: 'Push = dışa gönderim kuralı sahibin "ilk buradan açalım" onayıyla işletildi; erişim anahtarı git mağazasından okundu, sohbete/dosyaya yazılmadı. Sitede sır yok; KVKK hukuki onayı ve WhatsApp hattının aktifliği sahipte durmaya devam ediyor.',
          },
        ],
      },
      {
        id: 'sonraki-adimlar',
        heading: 'Sonraki adımlar',
        text:
          '1) Güncelleme akışı: D:\\zeni\\yayin\\servet-tesbih içinde düzenle → git push → Pages kendini yeniden derler. 2) Kalıcı adres (sahip kararı): servettesbih.com gibi bir alan alınıp GitHub Pages\'e CNAME ile bağlanır ya da Cloudflare Pages\'e taşınır (bant + R2 videolar için). 3) Yasal eksikler (KVKK/mesafeli satış/iade) taslak aşamasında bekliyor — müşteri güveni için tamamlanmalı.',
      },
    ],
    conclusion:
      'Site artık internette ve doğrulanmış; eski FTP/DNS tıkanığı bu yolla aşıldı. Önerilen sıradaki karar: kalıcı özel alan adı (CNAME) — istersen adım adım birlikte yaparız.',
  },
  {
    id: 'ucretsiz-yayin-hizmetleri',
    title: 'Ücretsiz yayın hizmetleri — Vercel dışı, sistemimize uygun',
    category: 'Kaynak araştırması',
    date: '2026-11-28',
    dateLabel: '28 Kasım 2026',
    summary:
      'Yeni-tesbih statik sitesi ve AAS paneli için ücretsiz hosting seçenekleri resmî dokümanlardan doğrulandı. Sıra: 1) GitHub Pages (repolar hazır, sıfır yeni hesap, 100 GB/ay), 2) Cloudflare Pages (sınırsız bant, özel alan adı, ileride R2 ile video depolama), 3) Netlify artık kredi sistemiyle dar (ayda 300 kredi ≈ 15 deploy + 10 GB), 4) Render statik için yeterli yedek. Hiçbirinde hesap açılmadı; yayına alma işlemi içerik herkese açılacağı için sahip onayı ister.',
    method:
      'Cloudflare/Netlify resmî dokümanları + render.com fiyat sayfası salt okundu (28 Kasım değerleri). Kurulum/yayın yapılmadı. Rapor: ciktilar/2026-11-28_arastirmaci_ucretsiz-yayin-hizmetleri.md',
    sections: [
      {
        id: 'ne-barindiriyoruz',
        heading: 'Barındırılacak varlıklar',
        rows: [
          {
            name: 'yeni-tesbih vitrini',
            info: 'Tek dosya index.html + site-data.js; KVKK/mesafeli satış taslakları hukuki onay bekliyor, FTP engeli sürüyor — bu liste o tıkanığı alternatif yoldan açıyor.',
          },
          {
            name: 'AAS / Selena paneli',
            info: 'React+Vite statik build; Supabase bağımlılığı kurulu ama kullanılmıyor (local-first) → statsik sunucuda sorunsuz çalışır.',
          },
          {
            name: 'MP4 videolar',
            info: 'Kotalı servislere gömülmez; Cloudflare R2 (10 GB ücretsiz) veya ileride ayrı medya adresi gerekir.',
          },
        ],
      },
      {
        id: 'secenekler',
        heading: 'Seçenekler ve ücretsiz limitler',
        rows: [
          {
            name: 'GitHub Pages',
            info: '100 GB/ay bant + 1 GB depo, özel alan adı + HTTPS; build yok (önden derlenmiş çıktı), sunucu işlevi yok. En hızlısı: repo zaten akifgits üzerinde.',
            url: 'https://pages.github.com/',
            label: 'pages.github.com',
          },
          {
            name: 'Cloudflare Pages',
            info: 'Sınırsız bant, ayda 500 build, 20.000 dosya/site, 25 MB/dosya, özel alan adı ücretsiz; Workers ücretsiz katmanı (100.000 istek/gün) ve R2 (10 GB) bonus. Cloudflare yeni projelerde Workers static assets öneriyor.',
            url: 'https://developers.cloudflare.com/pages/platform/limits/',
            label: 'Pages limits',
          },
          {
            name: 'Netlify',
            info: 'Eylül 2025 sonrası yeni hesaplar kredi tabanlı: ücretsiz 300 kredi/ay sert limit — üretim deploy 15, 1 GB bant 20, 10.000 istek 2 kredi. Sürükle-bırak pratik ama cömertlik bitmiş.',
            url: 'https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/',
            label: 'kredi planları',
          },
          {
            name: 'Render',
            info: 'Hobby plan: statik site ücretsiz, 500 build dk/ay, 5 GB bant sonra $0,15/GB, 2 özel alan adı; Node servisi de ücretsiz planda (uyku moduyla).',
            url: 'https://render.com/pricing',
            label: 'render.com/pricing',
          },
        ],
      },
      {
        id: 'kural-notu',
        heading: 'Ortak kural notu',
        text:
          'Yayına almak = içeriği herkese açmak = dışa veri gönderimi; hangi servis olursa olsun ilk deploy sahip onayıyla ve DNS/alan kaydı değişiklikleri panel üzerinden sahibe gösterilerek yapılır. Alan adı liveblog365 hâlâ ezyro/cPanel tarafında; CNAME yönlendirmesi o panelden senin elinle (veya onayınla adım adım) eklenir.',
      },
    ],
    conclusion:
      'Öneri sırası: önce GitHub Pages ile tesbih vitrini sıfır-risk açılsın (repo hazır), kalıcı adres Cloudflare Pages olsun (bant derdi + R2 altyapısı), Netlify/Render yedek. Hangisini seçersen seç: ilk adımı sana tek tek göstererek yaparım, onaysız hesaba dokunmam.',
  },
  {
    id: 'threejs-video-mcp-listesi',
    title: 'Three.js/WebGL video araçları listesi — 10 repo taraması',
    category: 'Araç incelemesi',
    date: '2026-11-28',
    dateLabel: '28 Kasım 2026',
    summary:
      'Kullanıcının paylaştığı trending liste (HyperFrames dahil Three.js/WebGL MCP ve skill paketleri) tek tek doğrulandı: sekizi MIT/Apache ücretsiz, biri bulut hesabı istiyor (Mint), birinin lisans dosyası yok (motion-director). Hiçbiri kurulmadı. En faydalı adaylar: cinematic-3d-video (kod-yazılı 3D ürün videosu, tamamen ücretsiz) ve iart webgl-animation-skills (shader/partikül metinleri) — HyperFrames hattımızı tamamlıyor; Blender-MCP ancak fotoreal sipariş gelirse koşullu.',
    method:
      'GitHub API + README/SKILL.md verileri salt okundu; kısaltılmış linkler arama ile doğrulandı. İndirme/kurulum/çalıştırma yok; SkillSpector yapılmadı. Rapor: ciktilar/2026-11-28_kurucu-guvenlik_threejs-mcp-listesi-kontrol.md',
    sections: [
      {
        id: 'ozet-tablo',
        heading: 'Ücretsiz olanlar ve kararlar',
        rows: [
          {
            name: 'Ücretsiz ve temiz (MIT/Apache)',
            info: 'HyperFrames (zaten kurulu; Studio Pro $25/ay opsiyonel), threejs-devtools-mcp, CloudAI-X/threejs-skills r186 bilgisi, iart webgl-animation-skills (GLSL/partikül), threejs-game-skills (10 oyun becerisi), cumalibilgic/cinematic-3d-video, Asbeel24/cinematic3d (motor Remotion lisansına bağlı, ≤3 kişi serbest).',
          },
          {
            name: 'Koşullu: Blender-MCP',
            info: '36k yıldız, MIT; çekirdek ücretsiz ama AI içeride keyfi Python çalıştırıyor → SAFE_MODE + telemetri kapalı + iş yedeklenmeden kullanılmaz; ayrıca Blender kurulumu gerekir (bu makinede yok).',
          },
          {
            name: 'Alınmayanlar',
            info: 'Mint threejs-skills/MCP (aynı işi uzaktan oturumla), motion-director (LİSANSSIZ + Magnific/ElevenLabs üzerinden para harcar), genex-desktop (iş modelimizde olmayan oyun IDEsi), anatomed (CC-BY-SA ticari türev tuzağı).',
          },
        ],
      },
      {
        id: 'ortak-risk',
        heading: 'Ortak kalıplar',
        text:
          'Paketlerin çoğu "npx skills add" ile global skill klasörlerine yazıyor — bizim kurala aykırı; bu yüzden içerikler yalnız veri olarak okunup yerel sade Türkçe beceriye çevriliyor (Graphify/DESIGN.md örneği gibi). Cinematic-3d-video ilk çalıştırmada Three.js CDN bağımlılığı getirir (sonrası önbellekte); Windows yolunda Chrome + ffmpeg şartı var.',
      },
      {
        id: 'fayda',
        heading: 'Sistemimizdeki karşılığı',
        text:
          'Elimizdeki HyperFrames + Remotion + Playwright + context7 + ECC frontend yığını listenin yaklaşık %60ını zaten karşılıyor. Gerçek eksik üç şey: kod-yazılı 3D kamera hareketleri (ürün dönüşü/flythrough) → cinematic-3d-video dolduruyor; GLSL/shader ve partikül estetiği → iart becerilerinin metni; fotoreal render → Blender-MCP (sipariş gelirse). Üçünün de kurulumu bugün gerekmiyor.',
      },
    ],
    conclusion:
      'Karar: hiçbir şey kurulmadı. İhtiyaç netleşirse önce cinematic-3d-video SKILL.md + iart shader metinleri veri olarak okunup iki yerel beceriye çevrilir (kurulum/bağımlılık yok); Blender-MCP ancak fotoreal ürün videosu siparişiyle, SAFE_MODE ve telemetri kapalı ayrı planla değerlendirilir.',
  },
  {
    id: 'cop-adam-kiti',
    title: 'Çöp Adam Video Kiti — çöp adam anlatımlı merak videosu üretim paketi',
    category: 'Araç incelemesi',
    date: '2026-11-28',
    dateLabel: '28 Kasım 2026',
    summary:
      'Masaüstündeki Cop-Adam-Kiti-EN-BASIT-HALIYLE klasörü (3 txt, kurulum gerektirmez) elle çizilmiş çöp adam karakteriyle anlatılan 9-12 dakikalık Türkçe merak videolarını ücretsiz araçlarla üretmek için yazılmış bir yapım kiti: Claude\'a yapıştırılacak 6 aşamalı ana komut + yayın öncesi kontrol listesi. Akıl yürütme sırası (metin → ses → zaman damgalı döküm → görsel → kurgu), [KONTROL] doğrulama işareti, sabit renk paleti ve lisans/para kazanma uyarıları ile disiplinli ve güvenli bulundu. Karar: ŞİMDİLİK TEMİZ GÖRÜNÜYOR — kurulacak bir şey yok; onay verilirse REKLAM ajanına beceri olarak uyarlanabilir.',
    method:
      'Yerel klasör; üç dosya da (00-BASLA 30 satır, 01-YAPIM-ASISTANI 112 satır, 02-KONTROL 47 satır) baştan sona okundu. Dosyalar yalnız veri sayıldı; içindeki "Claude\'a yapıştır" talimatları bu oturumda uygulanmadı, komut veya kod çalıştırılmadı, ağ isteği yapılmadı.',
    sections: [
      {
        id: 'nedir',
        heading: 'Nedir',
        text:
          'Çöp adam (stick figure) çizgi karakterle anlatılan, "insan doğası / tarih / beyin" temalı YouTube merak videoları için uçtan uca üretim tarifi. Araç zinciri ücretsiz planlarla çalışıyor: metin ve görsel komutları Claude, görsel üretim Google Flow (Nano Banana 2.1), seslendirme kendi sesi veya ticari izinli TTS, zaman damgası FoziScribe/CapCut/yerel Whisper, kurgu elle veya otomatik.',
      },
      {
        id: 'dosyalar',
        heading: 'Dosyalar ve içerikleri',
        rows: [
          {
            name: '00-BASLA-BURADAN.txt',
            info: 'Giriş: beş dakikada başlama adımları, üç altın kural (doğruluk, ticari izinli ses, her videoya kendi farkını katma) ve üretimi bozan en yaygın hatanın uyarısı: görseli sesten önce üretme.',
          },
          {
            name: '01-YAPIM-ASISTANI-KOMUTU.txt',
            info: 'Claude\'a tek seferde yapıştırılan ana komut. 6 aşama: kanal ayarı (3 soru) → konu seçimi (5 öneri, en az 2 yerel) → 1400-1700 kelimelik anlatım metni (kanca/soru/derinlik/dönüş/ayna/kapanış) → karakter kartı → zaman damgalı parti parti 20\'şer sahne komutu → başlık/açıklama/etiket/kapak. Sabit görsel stil: aynı çöp adam + zengin mekân, 8 hex kodlu renk paleti, fotogerçekçilik ve 3D yasağı, ekran yazısı en çok 3 kelime.',
          },
          {
            name: '02-YAYIN-ONCESI-KONTROL.txt',
            info: 'Yayın öncesi işaret listesi: metin, ses, zaman damgası, görseller, kurgu, yayın başlıkları. Her iddianın yanında kaynak: ElevenLabs yayın politikası, YouTube para kazanma politikaları (support.google.com/youtube/answer/1311392), Flow ücretsiz kota sayfası (support.google.com/flow/answer/16729550, 23 Kasım 2026).',
          },
        ],
      },
      {
        id: 'guclu',
        heading: 'Güçlü yanları',
        rows: [
          {
            name: 'Sıra disiplini',
            info: 'Metin → ses → zaman damgalı döküm → görsel → kurgu akışı, sahne geçişlerinin cümlelere oturmasını sağlıyor; kitin en değerli tek kuralı bu.',
          },
          {
            name: 'Doğruluk mekanizması',
            info: 'Emin olunmayan her bilginin yanına [KONTROL] yazılıyor, doğrulanmadan yayına gitmiyor; tek uydurma bilginin güveni bitireceği açıkça belirtilmiş.',
          },
          {
            name: 'Marka tutarlılığı',
            info: 'Karakter kartı tek kez üretilip her sahnede referans veriliyor; renk paleti hex koduyla sabit, böylece kanal görsel olarak tanınır hâle geliyor.',
          },
          {
            name: 'Hukuk/etik uyanıklığı',
            info: 'ElevenLabs ücretsiz planının ticari kullanım yasağı, YouTube\'un "birbirinin aynısı şablon video" para kazanma kısıtı ve Flow ücretsiz kota sayıları kaynak adresleriyle yazılmış; kit kendi uyarılarını bile doğrulanabilir şekilde veriyor.',
          },
        ],
      },
      {
        id: 'dikkat',
        heading: 'Dikkat edilecekler',
        rows: [
          {
            name: 'Kurulum yok, talimat veri',
            info: 'İçindeki tüm komutlar bir yapay zekâ sohbetine yapıştırılmak üzere yazılmış; burada OpenCode/otomasyon komutu yok, zararlı örüntü yok. Kit bir Claude sohbeti gerektirir; ben uygulaması istenirse aynı aşamaları kendi ajanlarımla da yürütebilirim.',
          },
          {
            name: 'FoziScribe buluta ses gönderir',
            info: 'Zaman damgası için önerilen FoziScribe ücretli plan sınırlı hosted servis; bizim kurala göre dışa ses gönderimi onay ister. Yerel Whisper (veya AAS\'teki anydoc/whisper hattı) aynı işi ücretsiz ve veri göndermeden yapar.',
          },
          {
            name: 'Kota iddiaları tarihli',
            info: 'Flow günlük 20/400 görsel sayıları 23 Kasım 2026 kaynaklı; kullanımdan önce resmî sayfadan teyit edilmeli. ElevenLabs politikası da değişebilir.',
          },
          {
            name: 'Kaynağı belirsiz',
            info: 'Klasörde yazar/üretim bilgisi yok; kimin hazırladığı belirtilmemiş. İçerik temiz olduğu için pratik risk taşımasa da bir yerde "kime ait" olduğu not edilmeli.',
          },
        ],
      },
      {
        id: 'sistem',
        heading: 'Bizim sistemle uyumu',
        text:
          'Video tarafında zaten HyperFrames (birincil) ve Remotion (kurulu, 30. bölüm) hattımız var. Bu kit onların yerine değil, yanına oturuyor: çöp adam + zengin mekân biçimi, HTML tabanlı HyperFrames ve Remotion akışlarının üretemediği "elle çizilmiş karakter" kimliğini getiriyor. Zaman damga dosya adlandırması (01-40.png) Remotion\'ın programatik dizilimiyle birleştirilirse sahne-animasyon hattı kurallı otomatik kurguya çevrilebilir. REKLAM ajanının tanıtım işlerinden ayrı, "kanal içeriği" tipi yeni bir iş kolu.',
      },
    ],
    conclusion:
      'Karar: ŞİMDİLİK TEMİZ GÖRÜNÜYOR — kurulacak bir şey yok; disiplinli, kaynaklı ve lisans-duyarlı bir üretim tarifi. Kullanmak için: 1) kanal konusu kararı (sahipte), 2) FoziScribe yerine yerel Whisper, 3) Flow kotalarını kullanırken resmî sayfadan teyit. İstenirse kit 6 aşamalı REKLAM/İçerik becerisine dönüştürülür ve ilk video ÇATI Kurban için denenebilir.',
  },
  {
    id: 'freellmapi',
    title: 'FreeLLMAPI — 87 sağlayıcının ücretsiz LLM katmanını tek API toplar',
    category: 'Araç incelemesi',
    date: '2026-11-28',
    dateLabel: '28 Kasım 2026',
    link: 'https://github.com/tashfeenahmed/freellmapi',
    summary:
      'isanurdogdu.com kaynağının tanıttığı FreeLLMAPI (TypeScript, MIT, 59,4k yıldız): Groq, Google, OpenRouter, Cloudflare gibi 87 sağlayıcının ücretsiz katmanlarını (~10,1 milyar token/ay) tek OpenAI-uyumlu yerel uçta toplar; akıllı yönlendirme, otomatik geçiş ve şifreli anahtar kasası sunar. Geliştirici gerçek (Microsoft çalışanı, 2014 hesabı), mühendislik savunmacı ve dürüst; KURULMADI — karar DİKKAT: tüm API anahtarlarını tek yerde toplar, curl|bash + etiketsiz :latest imajla kendini günceller, imzalı uzak katalogu davranışı sessizce değiştirir, setup komutları genel ayarlara yazar.',
    method:
      'Blog sayfası + depo README, install.sh, .env.example, SECURITY.md, GitHub API (repo/kullanıcı) yalnız veri olarak okundu; install.sh satır satır incelendi. Hiçbir şey indirilmedi, kurulmadı, çalıştırılmadı; SkillSpector taraması yapılmadı.',
    sections: [
      {
        id: 'nedir',
        heading: 'Nedir, ne işe yarar',
        text:
          'Her büyük sağlayıcının ayrı SDK ve ayrı kota derdiyle uğraşmak yerine, anahtarlarını yerel bir yönlendiriciye verirsin; istek o an sağlıklı ve kotası dolmamış modele düşer (429/hata durumunda sıradakine geçer). Claude Code, Codex, Gemini CLI, Cursor, OpenCode gibi araçlar tek adresle (http://localhost:3001/v1) beslenir. Masaüstü (Windows/Mac), Docker ve sunucu kurulumu var; pano anahtar yönetimi, düşüş zinciri ve analitik sunar.',
      },
      {
        id: 'olumlu',
        heading: 'Güçlü yanları',
        rows: [
          {
            name: 'Savunmacı mühendislik',
            info: 'Anahtarlar SQLite içinde AES-256-GCM ile şifreli, istekler doğrudan senin makinenden sağlayıcıya gider; yerel bağlama 127.0.0.1 varsayılanı, bulut meta adreslerine SSRF engeli, DNS rebinding beyaz listesi, oran sınırları, imzalı (Ed25519) katalog.',
          },
          {
            name: 'Dürüst belgeleme',
            info: 'README "kişisel deneme için, üretim değil" der; sağlayıcı ToS gözden geçirmesi dokümante; SECURITY.md tek geliştirici, SLA yok, ödül yok diye açıkça yazar. Kurulum betiği okununca temiz çıktı.',
          },
          {
            name: 'Gerçek geliştirici',
            info: 'tashfeenahmed: Ekim 2014 hesabı, Microsoft, Dublin, 44 repo, 2.283 takipçi; depo Nisan 2026\'dan beri 1.209 commit, aktif CI, mağazalarda yayımlı resmî uygulamalar.',
          },
        ],
      },
      {
        id: 'riskler',
        heading: 'Riskler (neden hemen kurulmaz)',
        rows: [
          {
            name: 'Tek kasada tüm anahtarlar',
            info: 'ENCRYPTION_KEY sızarsa bütün sağlayıcı anahtarları çözülür; masaüstü sürümü parola sormayan "gizli yerel hesap"la açılır — o makinede oturum açan herkes yerel panoya erişebilir.',
          },
          {
            name: 'Sürekli değişen kurulum',
            info: 'Önerilen yol curl | bash + etiketlenmemiş :latest Docker imajı; günde iki kez uzaktan katalog çeker. Belgeli ve imzalı ama denetlenmemiş kodun tekrar tekrar makineye girdiği bir kanaldır.',
          },
          {
            name: 'Genel ayarlara yazma',
            info: 'setup-claude ve benzeri komutlar ajan config dosyalarını değiştirir — "kurulum yalnız Ajanlarim içine" kuralımıza aykırı; elle kurulum gerekir.',
          },
          {
            name: 'ToS ve kalite',
            info: 'Ücretsiz katmanlar proxy üzerinden üst üste konur; hesap senin, sorumluluk sende — sağlayıcı "otomasyona kapalı" derse ban riski sana döner. Üstelik uç model yok: akşam saatlerinde kota dolup zeka düşer; müşteri işi değil deneme havuzu.',
          },
        ],
      },
      {
        id: 'fayda',
        heading: 'Sistemimize fayda / örtüşme',
        text:
          'OpenCode zaten düzinelerce ücretsiz modeli doğrudan destekliyor; bizim ekipte asıl fark yaratacağı yer, tek anahtar isteyen araçlar (Claude Code, Codex) ve otomatik kota geçişi. Kurulacaksa altı koşulu var: yalnız Docker + digest sabitlemeli imaj, 127.0.0.1, setup komutu kullanmadan elle config, az sayıda anahtar, güncelleme kontrolü kapalı, ilk hafta yalnız deneme işleri (raporda ayrıntılı).',
      },
    ],
    conclusion:
      'Karar: DİKKAT — KURULMADI. Proje sahte değil, mühendisliği iyi; ama anahtar kasası + kendini güncleyen hat + ToS yükü nedeniyle ihtiyaç doğana kadar beklenir. Gerçek ihtiyaç (Claude Code veya Codex\'i bedava uçla besleme) doğarsa rapordaki altı koşulla deneme planı yazılır. Rapor: Ajanlarim/ciktilar/2026-11-28_kurucu-guvenlik_freellmapi-kontrol.md',
  },
  {
    id: 'agent-reach',
    title: 'Agent Reach — ajana internet erişimi CLI aracı',
    category: 'Araç incelemesi',
    date: '2026-11-28',
    dateLabel: '28 Kasım 2026',
    link: 'https://github.com/Panniantong/agent-reach',
    summary:
      'Panniantong/Agent-Reach (Python, MIT, ~115k yıldız) giriş isteyen ve anti-bot korumalı platformları (X, Reddit, YouTube altyazı, Bilibili, Xiaohongshu, LinkedIn) ajan için okunabilir kılan bir CLI. Kod kötü niyetli görünmüyor; ancak Chrome oturum çerezlerini kopyalaması, denetlenmemiş 3. parti araçları otomatik kurması ve genel beceri klasörlerine yazması bizim kurallarımızla çakışıyor. Karar: KURULMADI (26 Kasım kararı "vazgeçtim", 28 Kasım incelemesi bunu doğruladı).',
    method:
      'GitHub README + docs/install.md + docs/README_en.md yalnız veri olarak okundu (webfetch). Hiçbir şey indirilmedi, kurulmadı veya çalıştırılmadı. Yıldız/watcher oranı ve PyPI ad gaspı ayrıca not edildi.',
    sections: [
      {
        id: 'nedir',
        heading: 'Nedir, ne işe yarar',
        text:
          'Claude Code, Codex, OpenCode gibi CLI ajanlarının erişemediği platformların arkasındaki araçları (bili-cli, yt-dlp, Jina Reader, Exa vb.) tek CLI altında toplar: "agent-reach <kanal> <eylem>". Her eylem için öncelik + yedek araç listesi çalışır; platform anti-bot değiştirince araç-listesi güncellenir, kullanım aynı kalır. API ücreti yok, her şey ~/.agent-reach/ altında toplanır, kaldırması tek komut.',
      },
      {
        id: 'kanallar',
        heading: 'Kanallar ve gereksinimler',
        rows: [
          {
            name: 'github · youtube · web · v2ex · bilibili',
            info: 'Varsayılan kanallar: depo/issue okuma, YouTube bilgi-altyazı-çeviri (çeviri için Groq veya OpenAI anahtarı), genel web arama ve sayfa okuma, V2EX ve Bilibili. Kurulumda oturum istemez.',
          },
          {
            name: 'reddit · linkedin · xiaohongshu · xueqiu · boss',
            info: 'İsteğe bağlı kanallar: oturum açma ister; iş ilanı, hisse, not ve post okuma sağlar.',
          },
          {
            name: 'twitter (X) · facebook · instagram',
            info: 'Deneysel: çalışıyor ama platform otomasyonu daha sıkı engelliyor, aniden bozulabilir. Oturum zorunlu.',
          },
        ],
      },
      {
        id: 'riskler',
        heading: 'Tespit edilen riskler',
        rows: [
          {
            name: 'Chrome oturum çerezlerinin kopyalanması',
            info: 'Girişli platformlarda ilgili sitenin oturum çerezi arka plan tarayıcısına kopyalanıyor. Parola okunmuyor ama gerçek hesap bot trafiğine açılıyor; X/Reddit/LinkedIn ToS ihlali ve hesap kısıtlama riski. Proje kendini "yedek hesapla kullan" diye uyarıyor.',
          },
          {
            name: 'Hazır paket + denetlenmemiş 3. parti araçlar',
            info: 'Kurulum uv ile GitHub release zipi çekiyor (zip içeriği kaynakla kanıtlanmış değil) ve setup sırasında opencli, bili-cli, boss-agent-cli, cloakbrowser gibi denetlenmemiş araçlar otomatik kuruluyor; global skill klasörlerine yazıyor. Bizim "kurulum yalnız Ajanlarim içine, önce Kurucu ve Güvenlik" kuralıyla doğrudan çakışıyor.',
          },
          {
            name: 'Şişirilmiş yıldız sinyali + ad gaspı',
            info: '115k yıldıza karşılık 360 izleyici ve 538 commit oranı tutarsız; yıldız sayısı şişirilmiş olabilir. PyPI üzerindeki "agent-reach" paketi projenin kendisi değil (repo bunu kendisi uyararak söylüyor) — ad gaspı mevcut. "Tokenımız yok" uyarısı da aynı dolandırıcılık baskısına işaret.',
          },
          {
            name: 'Prompt-injection daveti',
            info: '"Şu cümleyi ve install.md linkini ajanına yapıştır, gerisini ajan halleder" kurulum modeli, kurulum sırasında ajanın çalıştırdığı komutların tek tek onaylanmasını gerektiriyor.',
          },
        ],
      },
      {
        id: 'fayda',
        heading: 'Sistemimize katacağı fayda',
        rows: [
          {
            name: 'Örtüşme (yaklaşık %80)',
            info: 'Elimizdeki websearch + webfetch + Playwright MCP + github MCP + context7, aracın varsayılan kanallarının büyük kısmını zaten karşılıyor.',
          },
          {
            name: 'Tek aykırı katkı',
            info: 'Oturum isteyen platformlar (X araması, giriş duvarlı Reddit, LinkedIn iş detayı) ve Çin platformları (Xiaohongshu, Bilibili, Xueqiu, V2EX) + YouTube altyazı/transkript okuma. Bu ihtiyaç doğmazsa kurulumun gerekçesi yok.',
          },
        ],
      },
    ],
    conclusion:
      'Karar: KURULMADI. 26 Kasım 2026 sahip kararı "vazgeçtim"; 28 Kasım incelemesi aynı sonucu doğruladı. İleride yalnız oturum isteyen platform ihtiyacı doğarsa: yalıtılmış klasörde, yan hesaplarla, kurulacak her araç tek tek denetlenerek ve genel ayarlara yazmadan denenmesi şart.',
  },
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
  }
]