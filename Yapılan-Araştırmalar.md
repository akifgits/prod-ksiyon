# Yapılan Araştırmalar

## Berber uygulamaları ve yönetim programları

- **Tarih:** 22 Kasım 2026
- **Kategori:** Pazar araştırması
- **Yöntem:** Web araştırması. `websearch` aracı HTTP 402 (kotasyon) hatası verdiği için aramalar DuckDuckGo HTML üzerinden yapıldı.
- **Amaç:** Berber salonu için hazır yönetim yazılımı, müşteri tarafı randevu uygulaması ve açık kaynak/self-hosted seçeneklerini tespit etmek.

### Sonuç özeti

Evet, birçok berber uygulaması ve programı mevcut. Kullanım amacına göre üç gruba ayrılıyor: işletmenin kullandığı yönetim yazılımları, müşterilerin berber bulup randevu aldığı uygulamalar ve kendin kurabileceğin açık kaynak çözümler.

### 1. Türkiye — hazır yönetim yazılımları (berber / salon işletmecisi için)

| Program | Öne çıkan özellikler | Adres |
| --- | --- | --- |
| SalonAppy | Randevu, sıra/walk-in müşteri, müşteri notu, boş saat paylaşımı; Instagram ve WhatsApp'tan online randevu | https://tr.salonappy.com/berber-programi |
| SalonJet | Online randevu, kasa yönetimi, adisyon, stok takibi | https://salonjet.com.tr/berber-programi |
| Salon Randevu | 7/24 online randevu, mobil uygulama, personel raporları | https://salonrandevu.com/berber-programi |
| Clinyo | Randevu takvimi, müşteri kayıtları, günlük hizmet planlaması | https://www.clinyo.com/randevu-programi/berber-programi |
| HızlıAppy | Tüm randevu sürecini tek panelden yönetme | https://www.hizliappy.com/berber-randevu-programi |
| Berber Yönetim | Randevu, müşteri sadakati, personel takibi | https://www.berberyonetim.com |
| SalonGO | Randevu, personel, stok, sadakat, raporlama | https://salon-go.com.tr |
| DİJİTALSALON | Randevu, adisyon, kasa, müşteri ve personel takibi | https://dijitalsalon.com/cozumler/berberler |

### 2. Türkiye — müşteri tarafı berber bulma / randevu uygulamaları

- **birberber** — canlı takvimden randevu: https://birberber.app
- **BerberBul** — ücretsiz üyeliksiz randevu (App Store / Google Play): https://berberbul.net
- **Jilet App** — yakındaki berberleri bulup anında rezervasyon: https://www.jiletapp.tr
- **Berbery** — berber keşif, online randevu, müşteri değerlendirmeleri: https://www.berbery.com.tr
- **Müsaitim** — haritadan işletme bulma, hizmet ve saat seçme (App Store)
- **Planla** — randevu sayfanı paylaşma, mobil uygulama: https://planla.co/berber-randevu-programi/mobil-uygulama
- Google Play / App Store'da ayrıca "Berber Randevu Takip" gibi doğrudan takip uygulamaları mevcut.

### 3. Global SaaS çözümleri

**Booksy, Fresha, Vagaro, Square Appointments, Acuity Scheduling, Mindbody, GlossGenius, Mangomint, Treatwell, StyleSeat, Kitomba, Booker.**

2026 karşılaştırmalarında genellikle **Booksy** ilk sırada; **Fresha** ücretsiz katmanıyla öne çıkıyor. Karşılaştırma kaynakları: Booksy blog (10 best barber booking apps), Fresha barbershop software guide, SchedulingKit Booksy vs Fresha, worldmetrics.org.

### 4. Açık kaynak / self-hosted seçenekleri

| Proje | Açıklama | Adres |
| --- | --- | --- |
| OpenBarber | Flask + SQLite + Bootstrap 5 ile modern berber randevu yönetim sistemi | https://github.com/raritysoftware/OpenBarber |
| Easy!Appointments | Self-hosted randevu sistemi; web arayüzünden online rezervasyon, personel/hizmet/müşteri yönetimi | https://sourceforge.net/projects/easyappointments.mirror/ |
| Barber-Salon | Salonist/Fresha alternatifi; salon, spa, berber, dövme stüdyosu için açık kaynak booking | https://github.com/AbdullahBakir97/Barber-Salon |
| SoloSalon | Bireysel berber ve ev salonları için ücretsiz açık kaynak booking | https://solosalon.vercel.app |
| Gnome Salon | PHP-Gtk tabanlı POS + CRM, berber/kuaför için, MySQL | https://sourceforge.net/directory/?q=salon%20management |
| barbershop | HTML/PHP booking + admin sistemi, PayPal ödeme desteği | https://mjoycemilburn.github.io/barbershop/ |

### Değerlendirme / öneri

- **Hızlı çözüm:** Hazır SaaS — Türkiye'de SalonAppy / SalonJet, globalde Booksy / Fresha.
- **Müşteri keşfi:** birberber, BerberBul, Jilet App, Berbery.
- **Kendi sunucunda çalıştırma:** OpenBarber veya Easy!Appointments iyi başlangıç noktaları.
- Bu araştırma AAS panelindeki **Araştırmalar** sekmesinden de okunabilir; başlığa tıklayınca ayrıntılar açılır.

---

## Agent Reach — ajana internet erişimi CLI aracı

- **Tarih:** 28 Kasım 2026
- **Kategori:** Araç incelemesi
- **Kaynak:** https://github.com/Panniantong/agent-reach (README, docs/install.md, docs/README_en.md)
- **Yöntem:** Yalnız veri olarak okundu (webfetch). Hiçbir şey indirilmedi, kurulmadı, çalıştırılmadı.
- **Amaç:** "AI ajanına internet gözü" vadeden aracın ne yaptığı ve bu sisteme faydası/riski.

### Sonuç özeti

Agent Reach, CLI ajanlarının erişemediği platformları (X, Reddit, YouTube altyazı, Bilibili, Xiaohongshu,
V2EX, Xueqiu, LinkedIn, Boss) tek komutla okunabilir kılan Python/CLI aracıdır. Her platform için
"önce birincil, olmazsa yedek" araç listesi kullanır (bili-cli, yt-dlp, Jina Reader, Exa gibi); API ücreti
yoktur, her şey `~/.agent-reach/` altında toplanır.

### Kanallar

- **Varsayılan (oturumsuz):** GitHub, YouTube (altyazı/çeviri için Groq/OpenAI anahtarı), web arama+okuma, V2EX, Bilibili
- **İsteğe bağlı (oturumlu):** Reddit, LinkedIn, Xiaohongshu, Xueqiu, Boss
- **Deneysel:** X/Twitter, Facebook, Instagram — platform engellemesiyle aniden bozulabilir

### Riskler

1. **Chrome oturum çerezleri kopyalanıyor:** Girişli platformlarda sitenin oturumu arka plan tarayıcısına
   aktarılıyor. Parola okunmuyor ama gerçek hesap bot trafiğine açılıyor; ToS ihlali ve hesap kısıtlama
   riski var. Proje kendini "yedek hesapla kullan" diye uyarıyor.
2. **Hazır paket + denetlenmemiş araçlar:** Kurulum GitHub release zip'i + uv ile yapılıyor; `setup` sırasında
   opencli, bili-cli, boss-agent-cli, cloakbrowser gibi denetlenmemiş 3. parti araçlar otomatik kuruluyor ve
   genel beceri klasörlerine yazılıyor. Bizim "kurulum yalnız Ajanlarim içine, önce Kurucu ve Güvenlik"
   kuralıyla doğrudan çakışıyor.
3. **Güven sinyalleri tutarsız:** 115k yıldıza karşılık 360 izleyici / 538 commit — şişirilmiş olabilir.
   PyPI'daki `agent-reach` paketi proje değil (ad gaspı); repo "tokenımız yok" demek zorunda kalmış.
4. **Kurulum modeli prompt-injection'a açık:** "install.md linkini ajanına yapıştır, gerisini ajan halleder"
   yaklaşımı; kurulum adımlarının tek tek onaylanmasını gerektirir.

### Fayda / örtüşme

Elimizdeki `websearch` + `webfetch` + Playwright MCP + GitHub MCP + context7, varsayılan kanalların
~%80'ini zaten karşılıyor. Tek aykırı katkı: oturum isteyen platformlar ve Çin platformları + YouTube
transkript okuma. Bu ihtiyaç doğmazsa kurulumun gerekçesi yok.

### Karar

**KURULMADI.** 26 Kasım 2026 sahip kararı "vazgeçtim"; 28 Kasım incelemesi aynı sonucu doğruladı.
İleride yalnız oturum isteyen platform ihtiyacı doğarsa: yalıtılmış klasör, yan hesaplar, her araç tek tek
denetlenerek, genel ayarlara yazmadan — koşullarıyla denenebilir.

Bu araştırma AAS panelindeki **Araştırmalar** sekmesinde "Agent Reach" başlığıyla da okunabilir.

---

## FreeLLMAPI — 87 sağlayıcının ücretsiz LLM katmanı tek API'de

- **Tarih:** 28 Kasım 2026
- **Kategori:** Araç incelemesi
- **Kaynak:** https://github.com/tashfeenahmed/freellmapi (blog tanıtımı: isanurdogdu.com/kaynaklar/freellmapi)
- **Yöntem:** README, install.sh (satır satır), .env.example, SECURITY.md, GitHub API yalnız veri olarak
  okundu. İndirme/kurulum/çalıştırma yok; SkillSpector taraması yapılmadı.
- **Amaç:** "Ücretsiz LLM katmanlarını tek uçta toplar" iddiasının doğrulanması ve sisteme uyumu.

### Sonuç özeti

FreeLLMAPI (TypeScript, MIT) 87 sağlayıcının (Groq, Google, OpenRouter, Cloudflare, Mistral,
Cerebras...) ücretsiz katmanlarını ~10,1 milyar token/ay kapasiteyle tek OpenAI-uyumlu YEREL uçta
(`localhost:3001/v1`) toplar; akıllı yönlendirme, kota takibi, otomatik geçiş ve Anthropic/Gemini/
Ollama arayüzleri sunar. Claude Code, Codex, Cursor, OpenCode tek anahtarla beslenir.

### Karar: DİKKAT — kurulmadı

**Güçlü yanlar:** savunmacı mühendislik (AES-256-GCM anahtar kasası, 127.0.0.1 varsayılanı,
SSRF/metadata engeli, imzalı katalog), dürüst belgeleme ("kişisel deneme, üretim değil", ToS
gözden geçirmesi yayımlı), gerçek ve eski hesaplı geliştirici (Microsoft'lu, 2014'ten beri;
mağazalarda resmî uygulamaları var). install.sh satır satır temiz çıktı.

**Riskler:**
1. Tüm sağlayıcı anahtarları tek kasada; `ENCRYPTION_KEY` sızıntısı = hepsi çözülür. Masaüstü
   sürümü parola sormadan kendi kendine oturum açar — o makinedeki herkes yerel panoya erişir.
2. `curl | bash` + digest'siz `:latest` imaj + günde iki uzaktan katalog çekişi = denetlenmemiş
   kodun düzenli girdiği açık kanal (imzalı ama davranış uzaktan değişiyor).
3. `setup-claude` vb. komutlar global ajan config'lerine yazar — "kurulum yalnız Ajanlarim içine"
   kuralımıza aykırı.
4. Ücretsiz katmanların ToS yükü hesap sahibinde; uç model yok, akşam kota dolunca kalite düşer.

**Kurulacaksa altı koşul** (raporda ayrıntılı): yalnız Docker + digest sabitlemeli imaj,
127.0.0.1'de kal, setup komutu kullanmadan elle config, az sayıda anahtar,
`FREELLMAPI_UPDATE_CHECK=off`, ilk hafta yalnız deneme işleri.

**Örtüşme:** OpenCode zaten ücretsiz modelleri doğrudan destekliyor; bu aracın farkı tek uç
 isteyen Claude Code/Codex senaryosu. İhtiyaç doğarsa deneme planı yazılır.

- Detaylı rapor: `Ajanlarim/ciktilar/2026-11-28_kurucu-guvenlik_freellmapi-kontrol.md`
- Bu araştırma AAS panelindeki **Araştırmalar** sekmesinde "FreeLLMAPI" başlığıyla da okunabilir.

---

## Çöp Adam Video Kiti — çöp adam anlatımlı merak videosu üretim paketi

- **Tarih:** 28 Kasım 2026
- **Kategori:** Araç incelemesi
- **Kaynak:** Yerel klasör `C:\Users\Tayfur\Desktop\Cop-Adam-Kiti-EN-BASIT-HALIYLE` (3 txt dosyası)
- **Yöntem:** Üç dosya (30 + 112 + 47 satır) baştan sona okundu; yalnız **veri** sayıldı.
  İçindeki "Claude'a yapıştır" talimatları bu oturumda uygulanmadı; komut/kod çalıştırılmadı.
- **Amaç:** Nedir, güvenilir mi, bizim video hattımıza (HyperFrames/Remotion) nasıl oturur?

### Sonuç özeti

Elle çizilmiş çöp adam karakteriyle anlatılan 9-12 dakikalık Türkçe "merak" videolarını
ücretsiz araçlarla üretmek için yazılmış disiplinli bir yapım kiti. Kurulacak bir şey yok;
tamamı düz metin. Karar: **ŞİMDİLİK TEMİZ GÖRÜNÜYOR.**

### Dosyalar

1. **00-BASLA-BURADAN** — giriş + üç altın kural: doğruluk ([KONTROL]), ticari izinli ses,
   her videoya kendi farkını kat. En kritik uyarı: üretim sırası **metin → ses → zaman
   damgalı döküm → görsel → kurgu**; görsel önce üretilirse ritim bozulur.
2. **01-YAPIM-ASISTANI-KOMUTU** — Claude'a yapıştırılan 6 aşamalı ana komut: kanal ayarı →
   konu seçimi (5 öneri, en az 2'si yerel) → 1.400-1.700 kelimelik anlatım metni
   (kanca/soru/derinlik/dönüş/ayna/kapanış) → karakter kartı → zaman damgalı sahne komutları
   (20şer parti) → başlık/açıklama/etiket/kapak. Görsel stil sabit: aynı çöp adam + zengin
   mekân, 8 hex kodlu renk paleti, 3D/fotogerçekçilik yasağı, ekran yazısı en çok 3 kelime.
3. **02-YAYIN-ONCESI-KONTROL** — yayın öncesi işaret listesi; her iddia kaynaklı
   (ElevenLabs yayın politikası, YouTube para kazanma politikaları answer/1311392,
   Flow kota sayfası answer/16729550 — 23 Kasım 2026 tarihli).

### Güçlü yanları

- Sıra disiplini (ritmi üreten şey), [KONTROL] doğrulama mekaniği, karakter kartıyla marka
  tutarlılığı, lisans/ToS uyarılarının kaynakla verilmesi.
- Kit kendi sayı iddialarını bile "kendi sayfandan teyit et" diyerek veriyor — dürüst yapı.

### Dikkat edilecekler

- **FoziScribe buluta ses gönderir** — bizim "onaysız dışa veri yok" kuralı; aynı iş yerel
  Whisper ile ücretsiz ve gönderimsiz yapılır.
- **Flow kotaları (günlük 20/400 görsel) tarihli iddia** — kullanırken resmî sayfadan teyit.
- **ElevenLabs ücretsiz plan ticari kullanıma kapalı** — kazanacak kanalda kendi sesi veya
  ticari izinli araç şart (kit bunu kendisi de söylüyor).
- Klasörde **yazar/üretim bilgisi yok** — kimin hazırladığı not edilmeli; içerik temiz olduğu
  için pratik risk taşımıyor.

### Bizim sistemle uyum

HyperFrames (birincil) ve Remotion'ın (kurulu) yanına oturur; onların üretemediği "elle çizilmiş
karakter" kimliğini getirir. Dosya adlandırma (01-40.png) + zaman damgalı döküm düzeni,
Remotion'da programatik dizilime doğrudan çevrilebilir. REKLAM ajanının tanıtım işlerinden ayrı
bir "kanal içeriği" iş koludur.

### Karar / sonraki adım

Kullanmak için: kanal konusu kararı (sahipte) → FoziScribe yerine yerel Whisper → Flow
kotalarını teyit → istenirse kit 6 aşamalı REKLAM/İçerik becerisine dönüştürülür; ilk video
denemesi ÇATI Kurban konusuyla yapılabilir.

Bu araştırma AAS panelindeki **Araştırmalar** sekmesinde "Çöp Adam Video Kiti" başlığıyla da okunabilir.

---

## Three.js/WebGL video araçları listesi — 10 repo taraması

- **Tarih:** 28 Kasım 2026
- **Kategori:** Araç incelemesi
- **Kaynak:** Sahibin paylaştığı trending liste (HyperFrames, Blender-MCP, threejs-devtools-mcp,
  CloudAI-X/threejs-skills, iart webgl-animation-skills, threejs-game-skills, Mint threejs-skills,
  motion-director, Asbeel24/cinematic3d, cumalibilgic/cinematic-3d-video)
- **Yöntem:** GitHub API + README/SKILL.md salt okundu; indirilen/kurulan/çalıştırılan yok.
- **Amaç:** Hangileri ücretsiz, hangileri bizim sistemimize gerçekten faydalı?

### Sonuç özeti

Sekiz paket MIT/Apache ile tamamen ücretsiz; Mint becerileri bulut hesabına bağlı,
motion-director'un lisans dosyası yok ve Magnific/ElevenLabs üzerinden para harcıyor.
Hiçbiri kurulmadı — kurulum yolları global skill klasörlerine yazıyor (kuralımız ihlali);
içerikler gerektiğinde yerel sade Türkçe beceriye çevrilir.

### Kararlar

| Repo | Ücretsiz? | Karar | Bizdeki karşılığı |
|------|-----------|-------|-------------------|
| HyperFrames (heygen-com) | Apache-2.0 (Studio Pro opsiyonel) | ZATEN VAR | Ana video hattımız |
| cinematic-3d-video (cumalibilgic) | Evet, bağımsız motor | ŞİMDİLİK TEMİZ | Kod-yazılı 3D ürün videosu eksiğini kapatır |
| cinematic3d (Asbeel24) | Skill evet; motor Remotion lisansı | ŞİMDİLİK TEMİZ | Yalnız CC0 ses paketi ayrıca alınabilir |
| threejs-game-skills (majidmanzarpour) | MIT; üretici anahtarları opsiyonel | ŞİMDİLİK TEMİZ | Metinlerden yerel oyun/video becerisi |
| threejs-skills r186 (CloudAI-X) | MIT | ŞİMDİLİK TEMİZ | Web 3D yaparsak bayat API hatasını önler |
| webgl-animation-skills (iart-ai) | MIT | ŞİMDİLİK TEMİZ | Shader/partikül katmanı — en hafif fayda |
| mint-threejs-skills + MCP | Hayır (bulut oturumu) | DİKKAT | Gerekmez; aynı iş yerelden |
| blender-mcp (ahujasid) | Çekirdek evet; premium paralı | KOŞULLU | Fotoreal sipariş gelirse SAFE_MODE+telemetri kapalı |
| threejs-devtools-mcp | MIT | ŞİMDİLİK TEMİZ | Debug kolaylığı; öncelik değil |
| motion-director | LİSANS YOK | KURMA | Para harcayan zincir + ticari kullanım riski |

### Ortak kalıp

Paketlerin çoğu `npx skills add` ile `~/.claude/skills` gibi genel klasörlere kuruyor —
bizim kurala aykırı. Doğru yol: metni veri olarak oku, yerel sade Türkçe beceriye çevir
(Graphify/DESIGN.md örneği). Cinematic-3d-video ilk renderda CDN'den Three.js çeker
(sonrası önbellekte), Windows'ta Chrome+ffmpeg ister.

### Detaylı rapor

`Ajanlarim/ciktilar/2026-11-28_kurucu-guvenlik_threejs-mcp-listesi-kontrol.md`

Bu araştırma AAS panelindeki **Araştırmalar** sekmesinde "Three.js/WebGL video araçları"
başlığıyla da okunabilir.

---

## Ücretsiz yayın hizmetleri — Vercel dışı, sistemimize uygun

- **Tarih:** 28 Kasım 2026 · **Kategori:** Kaynak araştırması
- **Yöntem:** Resmî doküman/fiyat sayfaları salt okundu; hesap açılmadı, hiçbir şey yayınlanmadı.
  Rakamlar inceleme günü itibarıyla — yayından önce ilgili sayfa tekrar teyit edilmeli.
- **Detaylı rapor:** `Ajanlarim/ciktilar/2026-11-28_arastirmaci_ucretsiz-yayin-hizmetleri.md`

### Sıralı liste

| # | Servis | Ücretsiz limit (28 Kasım) | Bizim işe uyumu |
|---|--------|---------------------------|-----------------|
| 1 | **GitHub Pages** | 100 GB/ay bant, 1 GB depo, özel alan adı + HTTPS | En hızlısı: repolar zaten akifgits'te; build yok, önden derlenmiş çıktı konur |
| 2 | **Cloudflare Pages** | sınırsız bant, 500 build/ay, 20.000 dosya/site, 25 MB/dosya, özel alan adı ücretsiz | Statik + Vite ikisi de kusursuz; Workers (100k istek/gün) ve R2 (10 GB) bonus; yeni projelerde Workers static assets öneriliyor |
| 3 | **Netlify** | ⚠️ Eylül 2025'ten beri kredi sistemi: 300 kredi/ay sert limit (1 üretim deploy = 15, 1 GB bant = 20, 10k istek = 2 kredi) ≈ 15 deploy + ~10 GB | Sürükle-bırak pratik; cömertlik bitmiş, yedek olarak durur |
| 4 | **Render (Hobby)** | statik ücretsiz, 500 build dk/ay, 5 GB bant (sonra $0,15/GB), 2 özel alan adı | Vite'ı tanır; Supabase'e geçerse Node servisi için de ücretsiz plan var (uyku modu) |
| — | Firebase / Surge vb. | kota/kalıcılık/TLS belirsizliği | Listeye alınmadı; Vercel Hobby soru gereği hariç (ticari site ToS baskısı) |

### Alan adı notu

liveblog365.com DNS'i hâlâ ezyro/cPanel tarafında; alt alanı bu servislere bağlamak CNAME ile
mümkün ama kayıt ekleme o panelden **senin onayınla/elille** yapılır. Ücretsiz alt alanlar hemen
açılabilir: `servet-tesbih.pages.dev`, `servettesbih.github.io`.

### Öneri

Önce **GitHub Pages** ile tesbih vitrini sıfır-risk açılsın (repo hazır), kalıcı adres
**Cloudflare Pages** olsun (bant derdi + video için R2 altyapısı); Netlify/Render yedek.
Yayına almak içeriği herkese açmak demek — kuralımız gereği her adımı sana göstererek,
onaysız hiçbir hesaba dokunmadan yaparım.

Bu araştırma AAS panelindeki **Araştırmalar** sekmesinde "Ücretsiz yayın hizmetleri" başlığıyla da okunabilir.

## claude-animated-shorts — animasyonlu short becerisi incelemesi

- **Tarih:** 28 Kasım 2026
- **Kategori:** Araç incelemesi
- **Yöntem:** Kurucu ve Güvenlik Ajanı, altı başlık. Uzak metin yalnızca veri olarak okundu; kurulum/çalıştırma yok, `merkez.md` okunmadı.
- **Kaynak:** https://github.com/mromidev/claude-animated-shorts · MIT (kod) · ~17,9 MB / ~90 dosya · 5.335 yıldız · oluşturulma 2026-11-01.

### Sonuç özeti

YouTube videosundan ("How to Make Viral Animated Shorts Using Claude") çıkan ücretsiz Claude becerisi: 55–70 sn dikey animasyonlu hikâye short'u — 3D dünyada 2D karakterler, three.js + Remotion ile yerel render, Python ile sentezlenmiş ses, yapay zekâ video üretimi yok. Kanıtlanmış örnek: "The Bridge That Fell for a Song" (67 sn, 1831 Broughton köprüsü).

**Karar: DİKKAT — kurulmadı. Sahip kararı: "kurma".**

### Temiz bulgular

- 30 kod dosyası / 430.724 bayt desen taraması: ağ çağrısı 0, URL 0, veri sızdırma 0, gizli talimat 0, telemetri 0, base64/eval 0.
- `subprocess` yalnız `mix.py` ve `short_qa.py` içinde: yerel ffmpeg/ffprobe ile ses ölçümü (ebur128) ve kare QA.
- Referans malzeme kuralı açık: "never upload, publish or send" — dışarı gönderimi kendisi yasaklıyor; temp temizliğinde kullanıcı onayı istiyor.

### DİKKAT gerekçeleri

1. Kurulum `~/.claude/skills/` → genel ayar klasörü kuralımıza aykırı.
2. Depo, adı gizli bir kanalın 20 short'undan çıkarılmış 38 kare + 20 temas sayfası (1.200 kare) içeriyor; kod MIT ama kareler değil ("style study only") → ticari işte hukuki gri alan.
3. "English only" + "Opus max / SendMessage / SendUserFile" → Claude Code'a özgü; OpenCode'da birebir çalışmaz. "Just do it once the script is approved" onay gevşetmesi.
4. Remotion temp şişmesi: her bundle `public/` (~1,3 GB) kopyalıyor; belgede 60–110 GB doluluk itirafı. `REMOTION_TMP` büyük diske alınmalı.
5. SkillSpector taraması yapılmadı (bu makinede kurulu değil); JPG kareler ve 7 büyük ölçüm raporu tam okunmadı.

### Sistemimize fayda

**~%90 örtüşme:** işyerinde **cizgi-short** (Burak Özer, Türkçe, aynı mimari) kurulu ve doğrulanmış (hatirla ana 33); evde Remotion (ek 30) + HyperFrames var. Bu depo büyük olasılıkla cizgi-short'un İngilizce aslı. Farkı: 20 short'tan ölçülmüş stil sayıları ve çok ajanlı görünüm-eşleme döngüsü. İstenirse ölçüm yöntemi veri olarak okunup yerel sade Türkçe beceriye dönüştürülebilir (DESIGN.md emsali); kareler ve uzak komutlar alınmadan.

### Kayıtlar

- Rapor: `D:\zeni\Ajanlarim\ciktilar\2026-11-28_kurucu-guvenlik_claude-animated-shorts-kontrol.md`
- hatirla.md ek 36 · AAS Araştırmalar sekmesi (`claude-animated-shorts` kaydı).

## kurban web sitesi Cloudflare Pages'de yayında (2026-11-29)

- **Kaynak:** https://github.com/akifgits/cati-kurban-web-site
- **Dağıtım:** Cloudflare Pages (Wrangler CLI) · sürüm kimliği `309d9a22-8a54-41c1-9311-dcf48fb29b5d`
- **Yayın adresi:** https://cati-kurban-web-site.ahmetakifselen.workers.dev/
- **Özel alan:** https://aas.liveblog365.com/ — Cloudflare Pages Custom domains'e eklenmemiş; DNS CNAME kaydı (`aas` → Cloudflare hedef) liveblog365.com cPanel'de eklenmemiş. Adım sahipte.
- **Durum:** Dağıtım tamamlandı, özel alan bekleniyor. Eski ezyro hosting kaldırma kararı sahipte.
- **Not:** 867 MB'lık repo için yalnız build çıktısı alınmalı (`node_modules` hariç); Cloudflare Free sınırı 20.000 dosya/site, 25 MB/dosya.
