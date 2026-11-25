# AAS — Hatırla (21 Kasım 2026 · 22 Kasım 2026'da doğrulandı · 23 Kasım 2026'da güncellendi)

Bu dosya uzun bir ara sonrası **önce okunmalı**. Kaynak: kullanıcıyla yapılan inceleme + kurulum + uygulama oturumu. "Devir notu" olarak da anılabilir.

**ÖNEMLİ — dosya adı (25 Kasım 2026):** Diskteki gerçek ad **`hatirla.md`** (ASCII `i`). Türkçe `ı` içeren `hatırla.md` biçimi bazı araçlar/platformlar tarafından ASCII `i`'ye normalize edilmiştir. Belgelerde `hatırla.md` görülse de açılacak dosya **`D:\zeni\AAS\hatirla.md`** dosyasıdır; "hatırla.md oku" talimatı bu dosyayı işaret eder.

## 1. Proje nedir?

`D:\zeni\AAS` — kullanıcının kendi kişisel kontrol paneli. Hazırladığı mobil uygulamaları, web sayfalarını ve araçları kartlar halinde listeler; her karttan canlı adresi açar.

Stack: **React 18.3 + Vite 5.3 + Tailwind yok (plain CSS + custom properties) + Supabase (opsiyonel) + Lucide ikonlar**.

## 2. Çalıştırma / doğrulama

```powershell
cd D:\zeni\AAS
npm run dev       # http://localhost:5173
npm test          # node:test, 38 test
npm run build     # vite build
npm run lint      # ESLint (flat config)
npm run coverage  # c8, src/lib için %80 eşiği (şu an %100)
npm run test:browser  # Chrome gerekli; dev sunucusu açık olmalı
npm start             # production: dist/ + /api sunucusu (port 4173)
```

Dev sunucusu daha önce 5173 portunda açılmıştı. Değişikliklerden sonra tarayıcıda Ctrl+F5 gerekir.

## 3. Dosya haritası

| Dosya | İçerik |
| --- | --- |
| `src/data/projects.js` | **Kart verisi — asıl düzenlenecek yer.** Her proje: id, title, type, status, icon, logo, accent, description, tags, url, source, updated |
| `src/components/ProjectCard.jsx` | Kart görünümü. `project.logo` varsa özel görsel, yoksa Lucide ikon. `project.source` varsa GitHub ikonlu link. Adresler kart üzerinde **açıkça yazılır** (`.card-url`) |
| `src/App.jsx` | Filtre (Tümü/Mobil/Web/Araç), arama, özet kutuları, tema, yükleme/boş/hata durumları |
| `src/components/Converter.jsx` | **Dönüştür sekmesi** — anydoc WASM ile yerel dosya→Markdown. Sürükle-bırak, kopyala, `.md` indir |
| `src/components/ToolsInfo.jsx` | **Araçlarım sekmesi** — ECC ve anydoc tanıtım sayfası (kurulum, sürüm, kullanım, bağlantılar) |
| `src/components/AgentOffice.jsx` | **Ofis sekmesi** — animasyonlu ofis, 6 tıklanabilir ajan masası ve detay paneli |
| `src/data/agents.js` | Ajanların adı, rengi, görevi ve çağırma talimatı |
| `src/data/tools.js` | Araç tanıtım içeriği (text verisi; kolay düzenlenir) |
| `src/data/researches.js` | **Yapılan araştırmaların yapılandırılmış verisi** (başlık, bölümler, kaynak linkleri) |
| `src/components/Research.jsx` | **Araştırmalar sekmesi** — başlığa tıklanınca açılan ayrıntı paneli |
| `Yapılan-Araştırmalar.md` | Araştırmanın tam kaynak metni (proje kökü, okunabilir doküman) |
| `tests/researches.test.js` | Araştırma kayıtlarının eksiksizliği ve URL doğrulaması |
| `src/lib/convertErrors.js` | Hata kodlarını Türkçe mesaja çevirir, 20 MB boyut kontrolü |
| `src/lib/filterProjects.js` | Saf filtreleme fonksiyonu (test edilebilir) |
| `src/lib/supabase.js` | Env varsa Supabase, değilse yerel liste; hata olursa yerel listeye düşer + uyarı |
| `src/styles.css` | Design token'ları (`:root` ve `[data-theme=dark]`), kart/grid/responsive stiller |
| `tests/*.test.js` | 38 test (filtre, proje verisi, dönüştürme hataları, araçlar, MCP, ajanlar, API/prompt, araştırmalar, yapılacaklar, çıktılar) |
| `tests/browser-smoke.mjs` | Gerçek Chrome'da Dönüştür + Araçlarım + Ofis + Araştırmalar ve ajan çağrısını test eder (`npm run test:browser`) |
| `tests/tools.test.js` | Araç kayıtlarının eksiksizliği ve bağlantı geçerliliği |
| `tests/agents.test.js` | 6 ajan kaydının doğrulanması |
| `server/agent-handler.js` | `/api/agent` ve `/api/agent/status` — anahtar sunucuda, modele sistem prompt'u + görev gönderir |
| `server/agent-prompts.js` | Global ajan dosyalarından prompt okur (yoksa yedek prompt) |
| `server/index.js` | Production sunucusu: `dist/` + API |
| `tests/agent-handler.test.js`, `tests/agent-prompts.test.js` | API ve prompt testleri (mock fetch, gerçek çağrı yok) |
| `DESIGN.md`, `design-tokens.json` | Tasarım kararları ve token seti |
| `public/` | `aas-ikon.jpg` (60x60), `cati-kurban-logo.png` (128x128), `bilgi-kasa-logo.png` (128x128) |
| `resim/` | Kullanıcının orijinal logoları + indirilen yüksek çözünürlüklü kaynaklar |

## 4. Kartlar ve linkler (son durum)

| Kart | Tür | Canlı adres | Kaynak |
| --- | --- | --- | --- |
| ÇATI Kurban — Ön Sayfa | web | `https://aas.liveblog365.com/` | `https://github.com/akifgits/cati` |
| Kurban Web | web | `https://kurban-alpha.vercel.app/` | — |
| Bilgi Kasası | mobil | `https://bilgi-kasa.ai.studio/` | — |
| Kurban Takip (Mobil) | mobil | **bekliyor** | — |
| QR Sorgulama | araç | **bekliyor** | — |
| Paket | web | **bekliyor** | — |
| Yayınlama Rehberi | web | **bekliyor** | — |
| Finans Özeti | araç | **bekliyor** (planlandı) | — |

Notlar:
- Kullanıcı verdiği `github.com/akifgits/cati-kurban-web-site` adresi **404**'tü; doğrusu `akifgits/cati` idi. Canlı site `aas.liveblog365.com` JS çerez doğrulaması kullanır (botlara kapalı, tarayıcıda açılır).
- Logolar: AAS ikonu kullanıcının `resim/aas-ikon.jpg` dosyası; ÇATI logosu canlı siteden indirilip 128px'e küçültüldü; Bilgi Kasası ikonu PWA'dan (`/pwa-512x512.png`) alındı.
- Yeni kart eklemek için `src/data/projects.js` dizisine nesne ekle; `logo` için görseli `public/` altına koy.

### Site üzerinden ajan çalıştırma (22 Kasım 2026)

- Ofis sekmesindeki **"Görev ver"** alanı gerçekten çalışır: POST `/api/agent` → sunucu ajanın sistem prompt'unu + kullanıcı görevini modele gönderir, cevabı kutuda gösterir.
- Anahtar **asla tarayıcıya gönderilmez**; `.env` içinde sunucu tarafında tutulur.
- Kurulum: `.env.example` → `.env` kopyala, `AGENT_API_KEY` doldur. Varsayılan OpenAI-compatible: `AGENT_API_URL=https://api.openai.com/v1`, `AGENT_MODEL=gpt-4o-mini`. Anthropic için `AGENT_PROVIDER=anthropic`, `AGENT_API_URL=https://api.anthropic.com/v1`, model ayarla.
- Anahtar yokken arayüz kurulum uyarısı gösterir; API 503 döner (doğrulandı).
- **Karar (22 Kasım 2026): ŞİMDİLİK SEÇENEK 1.** API anahtarı alınmayacak; ajanlar yalnızca OpenCode içinde kullanılacak (zaten tüm projelerde çalışıyor). Site'deki "Görev ver" alanı pasif ve bilgilendirme amaçlı. Altyapı hazır; ileride anahtar veya Ollama tercih edilirse `.env` doldurup sunucuyu yeniden başlatmak yeterli. Gerçek dış çağrı yapılmadı — testler mock ile geçti.
- Uyarı: görev metni dış model API'sine gider; gizli bilgi yazılmamalı. Model araç kullanamaz (dosya/shell yok), yalnızca metin üretir.

### Ajan sistemi (22 Kasım 2026)

- **Global ajanlar** (tüm projelerde geçerli): `C:\Users\Tayfur\.config\opencode\agents\`
  - `mudur.md` (mode: all), `guvenlik.md`, `tasarimci.md`, `reklam.md`, `arastirmaci.md` (subagent), `kod.md` (subagent — **KOD**, uzman kodlamacı; 23 Kasım'da eklendi)
  - KOD ajanı planlar, yazar, hata ayıklar, test eder ve gözden geçirir; proje talimatlarını önce okur, test/build/lint geçmeden bitmez, riskli adımda onay ister. AAS Ofis kartı `src/data/agents.js` içinde 6. sıradadır; yedek prompt `server/agent-prompts.js` içindedir.
  - Açılışta OpenCode sistem yeni ajanları tanıdı. Kullanım: "MÜDÜR ajanını kullan" vb.
  - Bu dosyalar ECC kurulumunun dışında; ECC yeniden kurulsa da silinmez.
  - **REKLAM ajanı 22 Kasım'da kullanıcının kendi `D:\zeni\Ajanlarim\sosyal-medya-ajani` klasöründen uyarlandı:** 5 beceri (hesap/ses analizi, aylık plan, paylaşım yazımı, ürün-mağaza metni, yorum-mesaj cevapları) + "asla" kuralları tek sistem prompt'una sığdırıldı. AAS'teki Ofis kartı (`src/data/agents.js`) ve yedek prompt (`server/agent-prompts.js`) de güncellendi.
- **AAS Ofis sekmesi**: CSS ile çizilmiş animasyonlu ofis (pencere, tahta, bitki, masalar, monitörler). 6 masadan birine tıklayınca rol, açıklama, **Yapabildikleri** (5 maddeli yetenek listesi), **Nasıl kullanılır?** (hazır örnek cümleler), çağırma talimatı ve tanım dosyası yolu gösterilir. Veri `src/data/agents.js` içinde; üstteki sayaç `agents.length` ile dinamiktir.
- Hareket azaltma (`prefers-reduced-motion`) destekli.
- **22 Kasım:** kullanıcının `D:\zeni\Ajanlarim` klasörü Ofis rolleriyle uyumlandı (eşleştirme + not ekleme; silme/yeni klasör yok). `AGENTS.md` içinde "Ofis ile uyum" tablosu; GÜVENLİK↔kurucu-ve-guvenlik, TASARIMCI↔site-ajani, REKLAM↔sosyal-medya-ajani, ARAŞTIRMACI↔rakip-ve-pazar-arastirma-ajani. MÜDÜR'ün yerel karşılığı yok, global Ofis ajanı kullanılır.

### Araçlarım sayfası (22 Kasım 2026)

- Üstte yedi sekme var: **Projeler / Dönüştür / Araçlarım / Ofis / Araştırmalar / Yapılacaklar / Çıktılar**.
- Araçlarım sayfası ECC, anydoc, HyperFrames ve Marketing Skills kartlarını gösterir: ne olduğu, sürüm, global kurulum yeri, kullanım örnekleri, gizlilik notu ve resmi bağlantılar.
- İçerik `src/data/tools.js` içinde; güncelleme oradan yapılır.
- **25 Kasım 2026:** Araçlarım sekmesine **MCP sunucuları** alt bölümü eklendi. Veri `src/data/mcps.js` (5 kayıt: context7, playwright, memory, sequential-thinking, github), görünüm `src/components/ToolsInfo.jsx` içinde `.mcp-grid` / `.mcp-card`, stiller `src/styles.css` içinde. GitHub kartı "Pasif · PAT bekliyor" olarak işaretli; token girilip `disabled=false` yapılınca açılır.
- Testler: `tests/mcps.test.js` eklendi ve `package.json` test listesine girdi; `tests/browser-smoke.mjs` artık 5 `.mcp-card` bekliyor. `npm test` 38/38, `npm run build`, `npm run lint`, `npm run test:browser` geçti.

### Yapılacaklar ve Çıktılar sekmeleri (23 Kasım 2026)

- Araştırmalar sekmesinin yanına **Yapılacaklar** ve **Çıktılar** eklendi. Veri: `src/data/todos.js` (7 kayıt) ve `src/data/outputs.js` (4 kayıt); bileşenler: `src/components/Todos.jsx`, `src/components/Outputs.jsx`. Stiller `src/styles.css` içinde `.task-*` / `.output-*` sınıflarıyla eklendi.
- Yapılacaklar: 5 kartın canlı adresi, site içi ajan anahtarı kararı, tanıtım paketindeki `[doldur: ...]` alanları, Kurban videosunda iletişim/logo, merkez güncellemesi onayı ve SkillSpector'ın görmediği dosyalar.
- Çıktılar: sesli/sessiz Kurban tanıtım videoları (1080x1920, 16.4 sn), AAS tanıtım paketi (14.4 KB MD) ve `origin/master`'a push edilen 3 commit.
- Testler: `tests/todos.test.js`, `tests/outputs.test.js` eklendi; `package.json` test listesine girdi. `tests/browser-smoke.mjs` artık 4 araç kartı, 7 yapılacak ve 4 çıktı bekliyor (önceden 2 araç kartı bekliyordu — güncellendi).
- 23 Kasım ek: tanıtım paketinin HTML görünümü `public/reklam-tanitim-paketi.html` olarak servis ediliyor; Çıktılar kaydında `htmlPath` (orijinal yol) ve `htmlUrl` (tıklanabilir "HTML görünümü aç" bağlantısı) var. Kaynak MD `D:\zeni\Ajanlarim\ciktilar\` altında duruyor.

### Marketing Skills (23 Kasım 2026)

- `coreyhaines31/marketingskills` (MIT, 62.2k yıldız) kaynaklı **5 skill** kuruldu: `social` 2.6.0, `copywriting` 2.3.6, `content-strategy` 2.1.8, `ad-creative` 2.13.5, `cro` 2.0.6. Yer: `~/.claude/skills`, `~/.agents/skills`, `~/.config/opencode/skills` — global.
- **Güvenlik süreci:** Kurucu ve Güvenlik Ajanı becerileriyle metin kontrolü + SkillSpector v2.13.3 `--no-llm` taraması yapıldı. SkillSpector için Python 3.12 ve uv kuruldu (Python 3.14'te `yara-python` derlenemiyordu). **Hatırla:** internetten skill kurarken önce kontrol, sonra kurulum; kurulum yalnız `D:\zeni\Ajanlarim` klasörünün içine yapılır, genel beceri klasörlerine dokunulmaz.
- Tarama: `social`/`copywriting`/`cro` CAUTION (düşük), `content-strategy` CAUTION (HIGH: CMS preview token dokümantasyonu — gürültü), `ad-creative` DO NOT INSTALL/CRITICAL (örnek reklam metnindeki sağlık iddiaları + "Ignoring" kelimesinin anti-refusal sanılması — gürültü olarak sınıflandırıldı). Kullanıcı **5 skill'in tamamını** onayladı.
- Kural: dış servis tarifleri (`ElevenLabs`, `Remotion`, `npx`, `curl`) izinsiz çalıştırılmaz; `ad-creative` içindeki sağlık iddiası örnekleri kopyalanmaz.
- REKLAM ajanına **7. beceri** eklendi (`~/.config/opencode/agents/reklam.md`); AAS yansıması `src/data/agents.js`, `server/agent-prompts.js`, `tests/agents.test.js`, Araçlarım kartı `src/data/tools.js` + `ToolsInfo.jsx`, `tests/tools.test.js`.

### HyperFrames — video üretimi (23 Kasım 2026)

- HeyGen’in Apache-2.0 video editörü kuruldu: **FFmpeg 9.1** (winget, sistem PATH’i) + **CLI v0.9.86** + **6 core skill** (`~/.claude/skills/`: `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`, `reverse-any-video`, `style-sampling`). Skill’ler global; proje başına kurulum yok.
- Uçtan uca doğrulama: `D:\zeni\hyperframes-test` projesinde `npm run check` geçti (0 hata), `npm run render` 10 sn / 1920x1080 H.264 MP4 üretti (26 sn). Chrome donanım GPU’su (Intel HD 4600) kullanıldı.
- AAS’e ekleme: `src/data/tools.js` üçüncü kart olarak **HyperFrames**; `ToolsInfo.jsx` giriş metni + `Video` ikonu; `tests/tools.test.js` üç kartı doğruluyor.
- REKLAM ajanına **6. beceri** eklendi: `/hyperframes` → HTML composition → `check` → `preview` → `render`. Hazır blok için `/hyperframes-registry`, medya için `/media-use`, seri bölümü için `/style-sampling`, mevcut videoyu birebir yeniden yapmak için `/reverse-any-video`. Kaynak: `~/.config/opencode/agents/reklam.md`; AAS yansıması `src/data/agents.js`, `server/agent-prompts.js`, `tests/agents.test.js`.
- Yerel render ücretsiz ve API anahtarı istemez; bulut render / Studio Pro / ücretli servis için kullanıcı onayı gerekir (reklam.md “Asla” maddesi). Paylaşımı yine kullanıcı yapar.
- Not: bu oturumun PATH’i FFmpeg kurulumundan önce alındığı için render komutlarında PATH yenilendi; yeni terminalde ek işlem gerekmez.

### Yapılan araştırmalar sayfası (22 Kasım 2026)

- Üstteki **Araştırmalar** sekmesi `Research.jsx` bileşenini açar; sekme erişilebilir adı "Yapılan araştırmalar".
- Araştırma başlığına tıklayınca `<details>` açılır, ayrıntılar ve kaynak bağlantıları görünür. Ok işareti döner, ipucu metni "Ayrıntıları gizle"ye değişir. Hareket azaltma desteği var.
- İlk kayıt: **berber uygulamaları ve yönetim programları** (TR yönetim yazılımları, TR müşteri uygulamaları, global SaaS, açık kaynak/self-hosted).
- Ayrıntılı kaynak metin proje kökündeki **`Yapılan-Araştırmalar.md`** dosyasında; uygulamanın okuduğu yapılandırılmış veri `src/data/researches.js` içinde. İkisini birlikte güncelle.
- Yeni araştırma eklemek için `researches` dizisine nesne ekle; `tests/researches.test.js` alanları ve URL'leri doğrular. `npm run test:browser` sekmeyi ve açılır ayrıntıyı da kontrol eder.

### Doküman dönüştürücü (22 Kasım 2026)

- Dönüştür sekmesi `@firecrawl/anydoc-wasm` kullanır (üstte 5 sekme: Projeler / Dönüştür / Araçlarım / Ofis / Araştırmalar).
- Kaynak: `firecrawl/anydoc` (MIT, Rust). WASM sürümü dosyaları **yalnızca tarayıcıda** işler; hiçbir veri gönderilmez. Hosted OCR yok — taranmış PDF için anlamlı hata gösterilir.
- İlk açılışta 6,7 MB WASM indirilir; dynamic import ile ayrı chunk olarak gelir, ana paket küçük kalır.
- Desteklenenler: doc, docx, odt, rtf, epub, pdf, ppt, pptx, xls, xlsx, ods, csv. 20 MB sınırı.
- Çıktı: ham Markdown (`<pre>`), kopyala ve `.md` indir butonları.
- **anydoc CLI global kuruldu:** `npm install -g @firecrawl/anydoc` → `anydoc --version` = 0.2.5. Her klasörde `anydoc dosya.docx -o cikti.md` çalışır (kurban2 klasöründen CSV ile doğrulandı).

## 5. ECC kurulumu (önemli)

- **Kuruldu:** `npx -y ecc-universal@2.2.3 install --target opencode --modules rules-core,agents-core,commands-core,platform-configs,workflow-quality,framework-language,database,security,hooks-runtime --enable-hooks`
- Kurulum yeri: `C:\Users\Tayfur\.config\opencode` (576 dosya, 0 çakışma), durum dosyası `ecc-install-state.json`.
- **Hook'lar AÇIK** (22 Kasım 2026, kullanıcı "4" seçerek onayladı). `hookConsent: enabled`, `hooks-runtime` modülü seçili, `hooks/hooks.json` mevcut. Kapatmak için `--no-hooks` ile yeniden kurulum gerekir.
- Gizlilik: oturum özeti hook'u bağlam düşükken/50 mesajda konuşma dökümünü `claude -p` ile modele gönderebilir. `ECC_SKIP_LLM_SUMMARY=1` kullanıcı ortam değişkeni olarak **tanımlı ve doğrulandı** → gönderim kapalı.
- **80 skill global** yüklü. İlk kurulumda 74'tü; OpenCode adaptörü capability-limited olduğu için atlanan 6 web skill (`frontend-patterns`, `vite-patterns`, `api-design`, `frontend-design-direction`, `design-system`, `accessibility`) 22 Kasım'da AAS'ten global dizine kopyalandı. Sistem tarafından tanındı.
- Not: ECC yeniden kurulursa bu 6 skill silinebilir (install-state onları bilmiyor); gerekiirse tekrar kopyala.
- Bu yüzden AAS içinde yerel skill'ler var:
  - `.opencode/skills/` (6): `accessibility`, `api-design`, `design-system`, `frontend-design-direction`, `frontend-patterns`, `vite-pattern`
  - `.claude/skills/` (11): bunlar + `tdd-workflow`, `verification-loop`, `database-migrations`, `postgres-patterns`, `security-review`
- Kaynak repo incelemesi için geçici klasör: `C:\Users\Tayfur\AppData\Local\Temp\opencode\ECC-review\ECC-main` (silinebilir; skill'ler kopyalandı).

### OpenCode v2 plugin uyumu (25 Kasım 2026)

- OpenCode bu makinede **v2.3.2**; ECC 2.2.3'ün plugin'i ise **v1 API** (`export default function`) ile yazılmıştı. "3 plugins failed" hatasının iki nedeni: (1) `@opencode-ai/plugin` eksikti, (2) v2 artık `Plugin.define({ id, setup(ctx) })` istiyor.
- Çözüm: `C:\Users\Tayfur\.config\opencode` altına `@opencode-ai/plugin@1.19.6` **ve** `@opencode/plugin@2.3.2` kuruldu. Eski V1 dosyası `ecc/v1-hooks.ts` adına taşındı (keşfedilmiyor, yedek).
- `plugins/index.ts` V2'ye portlandı: id `ecc.hooks`; tool execute before/after, shell env, permission evaluate, compaction context, session event aboneliği ve `changed-files` + `dependency-analyzer` araçları V2 API ile yeniden yazıldı. Profil mantığı (`ECC_HOOK_PROFILE`, `ECC_DISABLED_HOOKS`) korundu.
- `opencode.json` içindeki eski `"plugin": ["./plugins"]` girdisi kaldırıldı; global keşif `plugins/index.ts` dosyasını zaten yüklüyor (çift yükleme olmasın diye).
- Doğrulama: `opencode plugin list` → tek `ecc.hooks`, hata yok; `changed-files` ve `dependency-analyzer` araçları Code Mode'da görünüyor ve çalışıyor.
- Not: ECC yeniden kurulursa bu port ezilebilir; kurulum sonrası `plugins/index.ts` ve `opencode.json` durumunu kontrol et.

### MCP sunucuları (25 Kasım 2026)

- Global config `C:\Users\Tayfur\.config\opencode\opencode.json` içinde `mcp.servers` altına 5 sunucu eklendi: **context7, playwright, memory, sequential-thinking, github**.
- `opencode mcp list` durumu: context7 ✓, playwright ✓ (25 tool), memory ✓ (9 tool), sequential-thinking ✓ (1 tool), github ○ disabled.
- **GitHub** için PAT ortamda yok; sunucu `disabled: false` olarak açıldı ve `opencode mcp list` ile **connected** (26 araç) görünüyor. `mcp.servers.github.environment.GITHUB_PERSONAL_ACCESS_TOKEN` alanı hâlâ boş; kullanıcı token'ı **sohbete yazmadan** doğrudan config dosyasına yazmalı ve `opencode reload` çalıştırmalı. Token girilene kadar GitHub araç çağrıları 401 döner. AAS kartı "Bağlı · PAT bekliyor" olarak güncellendi.
- Context7 ilk denemede `MCP server process exited` verdi; sebep npx önbelleğindeki bozuk `hono` paketiydi (`C:\Users\Tayfur\AppData\Local\npm-cache\_npx\c35ab75beed40a3c` silinip yeniden çalıştırınca düzeldi). Benzer hata tekrarlarsa npx cache temizle.
- Not: eski `mcp-configs/mcp-servers.json` yalnızca şablondur; OpenCode onu otomatik yüklemiyor, gerçek config `opencode.json`.

## 6. Verilen kararlar

1. ECC önce **skill-only** olarak kullanıldı, hook'suz global kurulum yapıldı; 22 Kasım'da kullanıcı onayıyla hook'lar açıldı.
2. Sırada gizli anahtar yok; Supabase anahtarları `.env` üzerinden (`VITE_SUPABASE_*`), `.env` repoda yok.
3. Mor gradyan/cam efekti kullanılmadı; dört+1 renkli token paleti (teal, amber, indigo, rose, green).
4. Testler bağımlılık gerektirmeyen `node:test` ile yazıldı.
5. **22 Kasım 2026:** Git kuruldu (Git 2.56.1, winget), proje git altına alındı. ESLint + c8 eklendi. ECC hook'ları kullanıcı onayıyla açıldı.
6. Site üzerinden model çağrısı için **şimdilik API anahtarı alınmayacak**; ajanlar OpenCode içinde kullanılacak. Site'deki görev alanı pasif tutuluyor.
7. Kullanıcının iş yerinde **farklı bir bilgisayarda** OpenCode kullanması nedeniyle bu makinedeki global kurulum (ECC/ajanlar/hook'lar/env) iş ortamını etkilemez. Aynı makinede kullanılsaydı `OPENCODE_CONFIG_DIR` ile izolasyon gerekirdi.

## 7. Bekleyen işler

- **25 Kasım 2026 — son durum:** Tüm kod değişiklikleri commit edilip `origin/master`'a push edildi; son commit `a8ecdc8` (MCP sunucuları paneli + OpenCode v2 uyum notları). Arada remote'a başka bir cihazdan `02df5f5` (README'ye selamlama) gelmişti; yerel commit rebase edilerek push yapıldı, çakışma olmadı. Çalışma ağacında yalnızca gönderim çıktıları duruyor: `AAS-postalama-taslagi.eml` ve `ekran-goruntuleri/` — bunlar commit edilmedi. (Önceki son commit: `515152e`, Ofis KOD ajanı.)
- 23 Kasım 2026 doğrulaması: `npm test` 31/31 geçti, `npm run build` başarılı, `npm run lint` temiz, `npm run test:browser` PASS (Araştırmalar sekmesi ve açılır ayrıntı dahil). Dev sunucusu `:5173` açıktı.
- 25 Kasım 2026 doğrulaması (MCP kartları sonrası): `npm test` 38/38, `npm run build`, `npm run lint`, `npm run test:browser` PASS. Dev sunucusu `:5173` yeniden başlatıldı ve HTTP 200 dönüyor.
- 5 kartın canlı adresi kullanıcıdan bekleniyor (yukarıdaki tablo).
- Site içi ajan çağrısı **şimdilik kapalı** (seçenek 1). `AGENT_API_KEY` girilmedi; istenirse sonradan açılır.
- **E-posta gönderilemedi (23 Kasım 2026):** Kullanıcı AAS ekran görüntülerini ve md dosyalarını `ahmetakifselen@gmail.com` adresine göndermek istedi. Ortamda mail komutu, SMTP ayarı veya e-posta MCP aracı olmadığı için **gönderim yapılmadı**. Hazır olanlar: `AAS-postalama-taslagi.eml` (1.89 MB, 10 ek) ve `ekran-goruntuleri/` (8 PNG: 7 sekme + tanıtım paketi HTML). Ekler: `hatırla.md` ve `2026-11-23_reklam_aas-liveblog365-tanitim.md`. Kullanıcı taslağı kendi istemcisinde açıp gönderebilir; ya da Gmail uygulama şifresini **`.env` içine** `SMTP_APP_PASSWORD` olarak yazarsa SMTP ile gönderilebilir. **Şifre sohbete yazılmaz, koda girilmez.**
- Git commit'leri: `aa6bc7f` (iskelet), `4e93a5a` (lint/coverage), `f04106f` (coverage ignore), `4fd809c` (devirnotu), `af083c2` (dönüştürücü), `7600b75` (WASM URL fix), `89cb51b` (init fix + browser test), `1f316c0` (global durum), `b832c46` (araçlarım), `b28b17f` (ajan sistemi), `c374396` (MÜDÜR düzeltmeleri), `a25e3fe` (site ajan API), `cd8e1f8` (seçenek 1), `ae86df5` (iş bilgisayarı notu), `1e2056a` (Ofis uyum notu), `3e163f6` (Ofis yetenekleri), `309f22d` (REKLAM uyarlama), `3d10313` (HyperFrames + Araştırmalar). 23 Kasım'da `origin` eklendi: `https://github.com/akifgits/selena.git`, `master` branch'i push edildi. Son işlevsel commit: `3d10313` (HyperFrames + Araştırmalar); ardından remote bilgisi için docs commit'i atıldı.
- `supabase.js` test kapsamı dışında (ortam değişkenine bağımlı); coverage yalnızca `src/lib/**` için ölçülüyor (%100 statements, %96 branch).
- İki WASM hatası düzeltildi ve tarayıcı smoke testiyle doğrulandı: (1) Vite dev'de wasm URL'si HTML'e düşüyordu → `?url` import'u; (2) `init()` dönüşü (ham exports) modül sanılmıştı → modül namespace'i tutuluyor.

### Oturum sonu — ara verildi (25 Kasım 2026)

- Kullanıcı **ara verdiğini** söyledi; oturum burada sonlandı. Yapılacak yeni iş yok, kaldığımız yer aşağıda.
- Bu oturumda bitenler: OpenCode v2 plugin portu (`ecc.hooks` hatasız), 5 MCP sunucusu kurulumu (GitHub hariç token bekliyor), AAS Araçlarım sekmesine MCP kartları, tüm test/build/lint/browser doğrulamaları, değişikliklerin `origin/master`'a push'u (son commit `ae31cb5`).
- Kullanıcı GitHub PAT / OAuth kurulumunu **şimdilik yapmayacağını** belirtti. GitHub MCP sunucusu açık ve bağlı (26 araç) ama token boş; araç çağrıları 401 döner. `git push` Credential Manager ile çalışmaya devam eder.
- AAS dev sunucusu `:5173` bu oturumda başlatıldı (HTTP 200). Oturum kapanınca düşebilir; gerekirse `npm run dev` yeniden başlat.
- Bekleyenler (değişmedi): GitHub token isteğe bağlı, 5 kartın canlı adresi, e-posta gönderimi (`AAS-postalama-taslagi.eml` hazır, şifre sohbete yazılmaz), site içi ajan anahtarı kararı (kapalı).

## 8. Geri dönüş

Yeni oturumda şunu söyleyin: **"D:\zeni\AAS\hatirla.md dosyasını oku, kaldığımız yerden devam et."** (Diskteki gerçek ad `hatirla.md`; `hatırla.md` yazsanız da bu dosyayı açın.)

23 Kasım 2026'da dosya adı **`HANDOFF.md` → `hatırla.md`** olarak değiştirildi (`git mv` ile, geçmiş korundu). `AGENTS.md` ve tanıtım paketindeki kaynak satırı da güncellendi. Eski adı gören yer kalırsa yeni adı kullan.

23 Kasım 2026 son durumu: Araştırmalar sekmesi ve HyperFrames eklemesi commit edilip `origin/master`'a push edildi. Bekleyenler: 5 kartın canlı adresi ve site içi ajan anahtarı kararı.

Kullanıcının tarzı: kısa Türkçe mesajlarla ilerler, somut çıktı ister, risk konusunda temkinli ama "kuralım" derse uygulanmasını bekler. Onay gerektiren işlerde (hook açma, üretim dağıtımı, dışa veri gönderme) tekrar sor.
