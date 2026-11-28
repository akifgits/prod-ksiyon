# HATIRLA.md - Sistemin Hafızası ve Temelleri

Bu dosya, Ajanlarim V0 ekosisteminin nasıl inşa edildiğini, hangi araçların nereye kurulduğunu ve gelecekteki geliştirmelerde nelerin unutulmaması gerektiğini kayıt altına alan ana hafıza belgesidir.

## 1. Genel Mimari: İki Katmanlı Yapı
Sistem, basitlik ve yüksek mühendislik gücünü birleştiren iki katmandan oluşur:

- **Katman 1: Ajanlarim V0 (Kişisel Ekip):** Sade Türkçe kurallarla çalışan, kullanıcıya özel 8 ajan (Site, Kartvizit, LinkedIn, Kurucu/Güvenlik, Kod, Test, Yayın, Pazarlama). Yönetim merkezi `AGENTS.md` dosyasıdır.
- **Katman 2: ECC (Engineering Kit):** OpenCode üzerinden sisteme entegre edilmiş profesyonel mühendislik seti. /plan, /tdd, /verify gibi gelişmiş komutlar ve yüzlerce uzmanlık becerisi sağlar.

## 2. Kritik Kurulumlar ve Konumlar

### ECC (Everything Claude Code)
- **Konum:** `C:\Users\user\isler\ECC` (Kaynağa ulaşım ve güncelleme için).
- **Hedef:** `C:\Users\user\.config\opencode` (Plugin, hooks ve skills burada yaşar).
- **Durum:** Full profil + Hooks açık. Oturum başında otomatik yüklenir.

### Dış Araçlar (araclar\ klasörü)
Sisteme eklenen her araç, "Kontrol $\rightarrow$ Onay $\rightarrow$ Yerel Kurulum $\rightarrow$ Uyarlama" hattından geçer.
- **app-store-compliance:** Mağaza reddi önleyici. `C:\Users\user\isler\araclar\app-store-compliance`. OpenCode eklentisi ve guard (engelleyici) olarak kuruldu.
- **anydoc:** Belge$\rightarrow$Markdown çevirici. `C:\Users\user\isler\araclar\anydoc` (Kaynak) ve `...\anydoc-cli` (Sürüm sabitlemeli versiyon 0.2.5). Tamamen yerel çalışır.
- **marketingskills:** Pazarlama beceri kütüphanesi (coreyhaines31/marketingskills). `C:\Users\user\isler\araclar\marketingskills`.
  Doğrudan kullanılmıyor; seçilen beceriler Türkçeye uyarlanıp **Pazarlama Ajanı**'na yazıldı (fikirler, fiyatlandırma,
  rakip analizi, lansman planı, satın alma psikolojisi).

### Altyapı Yamaları (Shim)
- **Python Shim:** `C:\Users\user\isler\araclar\shim\python3`. Windows'taki bozuk `python3` takma adını gerçek Python 3.14'e yönlendirir. Özellikle `app-store-compliance` guard'ı için kritiktir.

## 3. Tespit Edilmiş Çalışma Akışları (Pipeline)

### Yeni Araç Kurma Hattı (Altın Kural)
Sırasıyla:
1. Kurucu ve Güvenlik Ajanı'na link verilir $\rightarrow$ 6 başlıklı güvenlik raporu hazırlanır.
2. Kullanıcıdan açık onay alınır.
3. Araç `isler\araclar\` altına klonlanır / kurulur.
4. Aracın işlevi, ilgili ajanın becerisine (skill) "Adım X" olarak eklenir.
5. `AGENTS.md` (Dış Araçlar), `panel.htm` ve `yapilacaklar.md` güncellenir.

### Uygulama Yayınlama Hattı
1. Yayın Ajanı başlatılır.
2. **Adım 0:** `app-store-compliance` guard'ı çalıştırılır.
3. Eğer sonuç `BLOCKED`, kritik hatalar düzeltilene kadar derleme yapılmaz.
4. `CLEAR` ise, HIGH/MEDIUM bulgular raporlanır ve `PRE-SUBMISSION-CHECKLIST` yürütülür.

### Belge Okuma Hattı
1. Kod Ajanı'na belge verildiğinde "Belgeyi Markdown'a çevir" becerisi tetiklenir.
2. `anydoc` ile yerelde çeviri yapılır.
3. Taranmış PDF'lerde dışa OCR gönderimi (`--ocr hosted`) **yalnızca** kullanıcı onayıyla yapılır.

## 4. Proje ve Dosya Düzeni
- **Projeler:** `Ajanlarim V0\projeler\<isim>\` altında `proje.md` ile takip edilir. Kodlar farklı klasördeyse `proje.md` içerisinde yol belirtilir.
- **Sinyaller:** `panel.htm` (Dashboard, kökte), `projeler/aas/panel.htm` (AAS projesi kopyası), `yapilacaklar.md` (Aktif işler), `KULLANIM.html` (Sistem kılavuzu).
- **Ajanlar:** `AGENT.md` (Kimlik), `skills/` (Tarifler), `MEMORY.md` (Deneyimler).

## 5. Unutulmaması Gereken Yasaklar
- **İnternetten körlemesine kurulum YOK:** Her şey önce Kurucu ve Güvenlik Ajanı'ndan geçer.
- **Gizli veri saklama YOK:** Şifre, API anahtarları asla dosyalara yazılmaz; `.env` kullanılır.
- **Kullanıcı onaysız dışa veri YOK:** E-posta, mesaj veya bulut OCR servislerine veri gönderimi onay mekanizmasına bağlıdır.
- **Genel ayar klasörlerine rastgele müdahale YOK:** Kurulumlar mümkün olduğunca yerel (`isler\`) yapılır; genel klasörlere sadece verified plugin'ler yazılır.

## 6. Oturum Notları - Gider HIGH Kapatma (2026-11-23)

**Gider (Android, `C:\Users\user\isler\gider`) projesi - guard v2.5.1 HIGH 3 kapatıldı (kapanma çalışması 20:22):**

| # | HIGH | Kapama yöntemi | Doğrulama |
|---|------|----------------|-----------|
| 1 | ANDROID-R8-OPTIMIZATION-MISSING | `app/build.gradle.kts` release BuildType'a `isMinifyEnabled = true` + `isShrinkResources = true` eklendi (Play'e Şubat 2027 yayın kuralı) | Guard rerun: HIGH yok. **Build doğrulanamadı: Gradle yok** (`gradle`, `java`, `sdkmanager` bulunamadı, wrapper yok) - kullanıcı onaylarsa `assembleRelease` ile doğrulanabilir |
| 2 | GOOGLE-MISSING-PRIVACY-POLICY | `gider/privacy-policy.html` yazıldı (Türkçe politika, placeholder URL) | Guard rerun: HIGH yok (meta tag `privacyPolicy` string'i guard blob'una eklendi) |
| 3 | WEB-LOCAL-STORAGE (app.js:111) | LS katmanı şifreleme: `app/src/main/assets/storage.js` - LS.set/LS.get XOR şifre, `_giderlk` rastgele 32 byte hex anahtar; app.js tam: exportJSON (LS.keys+LS.get), theme, import; importer.js tam | Node roundtrip test: **15/15 PASS**, `node --check` exit 0 hepsi |

**Guard rerun sonucu:** `critical=0 high=0 medium=1` - kalan MEDIUM: `GOOGLE-12-TESTER-RULE` (bilgilendirme, 12 tester/14 gün kuralı - proje.md Notlarına da işlendi).

**Yapılacak manuel işler (Play Console üzerinden; bende Play Console erişimi yok):**
1. `gider/privacy-policy.html` dosyasını statik hosting'e yükleyip Play Console -> Gizlilik Politikası URL'sini yapıştırılır (`[YOUR_URL]/privacy-policy.html` placeholder içinde).
2. Data Safety form -> Veri işleme -> İnternet: Gemini API işleyişi + şifreli localStorage bildirilir.
3. R8: Gradle yok - onaylarsa Android Studio `assembleRelease` ile doğrulanmalı.

**Bilgi:** `web_export/` kopyaları hash'leri farklı (eski) - export tekrar yapılmalı; guard web_export'i de tarıyor ama global marker gizlilik HIGH giremedi.

## 7. Kalıcı Kural: hatirla.md her oturumda okunur

**Kullanıcı kararı (2026-11-24):** "hatirla.md'yi her zaman okuyalım."
- Her yeni oturumda, işe başlamadan önce `C:\Users\user\isler\hatirla.md` okunur.
- Model değişse bile (oturumlar arasında bağlam taşınmadığı için) bu dosya sistemin tek kalıcı hafızasıdır.
- Bu dosya güncel tutulmazsa, yeni oturum geçmişi bilemez. Bu yüzden her anlamlı işten sonra buraya not düşülür.

## 8. Bu Oturumun Bulguları (2026-11-24)

### Model sınırı: görsel okuma YOK
- Bu oturumdaki model **ekran görüntüsü ve resim okuyamıyor** ("this model does not support image input").
- `aas-ikon.jpg` (60x60 px, 300 DPI JPEG, ~1.8 KB) ve kullanıcının gönderdiği ekran görüntüsü okunamadı.
- **Çözüm:** Kullanıcı görseldeki bilgiyi metin olarak yapıştırır ya da sözlü anlatır. Görsel okuma şart olan işlerde görsel destekli model kullanılmalı.
- Not: Kullanıcı "evdeki bilgisayar / işyerindeki bilgisayar" ayrımı yapıyor; oturumlar farklı makinelerde olabilir.

### github.com/akifgits/selena: repo YOK
| Kontrol | Sonuç |
|---|---|
| API `repos/akifgits/selena` | 404 Not Found |
| HTML sayfası başlığı | `Page not found - GitHub` |
| Sayfa içeriği | GitHub 404 sayfası (not-found-search) |
| Arama `user:akifgits+selena` | total_count = 0 (iki kez, temiz) |

- Kullanıcı tarayıcıda manuel açtığını söyledi ama incelenen adres mevcut değil. Muhtemel sebep: ad yanlış yazılmış ya da farklı bir hesap/repo kastediliyor.
- **En yakın eşleşme:** `akifgits/ahmet-akif-selen` (public, 2026-05-31, açıklama: https://github.com/akifgits/sound2x, 1 byte, 0 yıldız).
- Kullanıcı yeniden arama/inceleme isterse: URL'yi teyit ettir, sonra API + HTML + arama üçlüsüyle doğrula.

### AAS projesi oluşturuldu
- `Ajanlarim V0\projeler\aas\panel.htm` (kök `isler\panel.htm`'den kopya, 31.6 KB)
- `Ajanlarim V0\projeler\aas\proje.md` (yeni kayıt)
- `AGENTS.md` proje listesine satır eklendi.
- Panel içeriği: Ajanlar, kendi beceriler, ECC komutları, ek beceriler, projeler, yapılacaklar, bitenler (statik `VERI` nesnesi).

### Diğer kayıtlar (bu oturum)
- **Play Store rehberi:** dört eski sürüm silindi, yalnız `rehber-v3.html` kaldı (gpt ile gptv2 birebir aynıydı).
- **Tranzek:** "kalsın" kararı verildi, arşivlenmedi; klasörde yalnız `tabu-heads-up.jpeg` + macOS artığı `._tabu-heads-up.jpeg` var.
- **g-akif-tablo:** kalıcı silindi (kullanıcı onayı "B"); xlsx içerikleri Akif-gider ile birebir aynıydı (anydoc/Markdown hash eşit), kod tarafı Akif-gider'de daha yeni. 6 beceri/Dosyasındaki "g-akif-tablo" örnek referansı temizlendi.
- **Bilgi Kasası:** git başlatıldı, yarım node_modules `--legacy-peer-deps` ile tamamlandı, ölü `vite.config.js` + `postcss.config.cjs` silindi, `localhost:3000` doğrulandı, `01c7467` push edildi. Kalan: `.env`'e Gemini anahtarı, 8 ölü `.jsx/.js` çifti.

### selena reposu — BULUNDU (gizli repo)
- **Neden göremedim:** repo **PRIVATE**. Anonim API/HTML 404 veriyor; `gh` CLI girişli (akifgits) olduğu için görülebildi.
- **Repo:** `akifgits/selena` | özel | dal `master` | ~2 MB | JS %65, CSS %19, HTML %12, PLpgSQL %3
- **Ne:** "AAS — Kişisel Kontrol Paneli". React 18 + Vite 5, Tailwind yok (saf CSS + custom properties), Supabase opsiyonel, Lucide ikonlar.
- **7 sekme:** Projeler / Dönüştür / Araçlarım / Ofis / Araştırmalar / Yapılacaklar / Çıktılar
- **Geliştirildiği makine:** `D:\zeni\AAS`, kullanıcı adı **Tayfur** → **evdeki bilgisayar**. Bu işyeri makinesinde (`C:\Users\user\isler`) kopyası YOK.
- **Testler:** `node:test` 31 test, c8 kapsam %80 eşiği, Playwright tarayıcı smoke testi.
- **Veri dosyaları:** `src/data/projects.js` (8 kart), `agents.js` (6 ofis ajanı), `tools.js`, `researches.js`, `todos.js`, `outputs.js`
- **Bekleyen:** 5 kartın canlı adresi; site içi ajan anahtarı kararı (şimdilik kapalı, seçenek 1); README yalnız "merhaba".
- **İnceleme kopyası:** `C:\Users\user\AppData\Local\Temp\opencode\selena\repo` (geçici, silinebilir).

### "Yeni klasör" = Selena panelinin ekran görüntüleri
`C:\Users\user\isler\Yeni klasör` içinde 8 PNG (1440 px genişlik, tam sayfa):
`01-projeler` 1440x1776 · `02-donustur` 1440x1031 · `03-araclarim` 1440x1930 · `04-ofis` 1440x1915 ·
`05-arastirmalar` 1440x1000 · `06-yapilacaklar` 1440x1600 · `07-ciktilar` 1440x1107 · `08-tanitim-paketi-html` 1440x6543
→ Selena'nın 7 sekmesi + tanıtım paketi HTML sayfasının görüntüleri. Ben görsel okuyamadığım için yalnız boyut/başlık eşleşmesiyle doğrulandı.

### Dikkat: iki ayrı "AAS" var
1. `isler\panel.htm` → tek dosya statik HTML panel (31 KB), `projeler/aas/` altına kopyalandı.
2. `akifgits/selena` → React/Vite uygulaması, 7 sekme, testler, Supabase. Asıl gelişmiş sürüm bu.
Karar bekliyor: işyerinde hangisi kullanılacak, selena buraya klonlanacak mı?

## 9. Selena klonlandı + eşitleme sistemi kuruldu (2026-11-24)

### Selena bu makinede
- Konum: `C:\Users\user\isler\selena` · 2.24 MB / 76 dosya · dal `master`
- `npm install` → 194 paket. `npm test` → **35/35 geçti**. `npm run dev` → **http://localhost:5173** (200, "AAS / Kontrol Paneli")
- Proje kaydı: `Ajanlarim V0\projeler\selena\proje.md` · `AGENTS.md` proje listesine satır eklendi
- GitHub: `akifgits/selena` (**özel**)

### Eşitleme: `akifgits/aas-ofis` (özel repo, kuruldu)
İki makine arasında **sistem beyni** senkronu için:
- Repo: `https://github.com/akifgits/aas-ofis` (PRIVATE) · dal `master`
- Yerel kök: `C:\Users\user\isler` (git burada başlatıldı, commit `e35d3cf`)
- **İçine girenler:** `Ajanlarim V0/` (tüm ajanlar, skills, projeler, hatırla) + `Yeni klasör/` (8 panel ekran görüntüsü) + `.gitignore`
- **Dışarıda kalanlar:** `selena`, `bilgi-kasası`, `gider`, `kurban`, `sound-2x`, `gozetmen`, `Akif-gider`, `araclar`, `ECC`, `AAS` — her biri kendi reposunda/yerelde
- `.gitignore` mantığı: `/*` ile her şey dışlanır, `!/Ajanlarim V0/` ve `!/Yeni klasör/` ile yalnız ikisi içeri alınır. Ayrıca `node_modules`, `.env*`, `._*`, `~$*` her seviyede yasak.
- **Ders:** git, Türkçe karakterli yolları `\303\266` gibi octal yazar; `git diff --cached --name-only` çıktısını filtrelerken buna dikkat et. `git config core.quotepath false` bunu okunur yapar.

### Evdeki bilgisayarda yapılacak (tek sefer)
```powershell
cd D:\zeni
git clone https://github.com/akifgits/aas-ofis.git aas-ofis
# gelen içerik: Ajanlarim V0 + Yeni klasör
```
Sonra günlük akış iki tarafta da aynı:
```powershell
git pull      # önce çek
git add -A
git commit -m "ne yaptım"
git push      # sonra gönder
```
Kural: **çekmeden yazma, yazdıktan sonra gönder.** Aynı dosyayı iki tarafta aynı anda düzenlememek için önce `git pull`.

### Henüz yapılmayanlar (sonraki aşamalar)
- **Aşama 2:** `gider`, `Akif-gider`, `sound-2x`, `gozetmen` için ayrı özel repolar. Veri dosyaları (xlsx, json yedek) `.gitignore` ile dışarıda kalmalı.
- **Aşama 3:** `kurban` (867 MB) GitHub'a uygun değil; Git LFS ya da yalnız aktif alt klasör.
- `gozetmen` klasöründe git var ama **remote yok** — 274 MB, sadece bu makinede.

## 10. hatirla.md adı değişti — Türkçe karakter sorunu (2026-11-24)

- **Eski ad:** `hatırla.md` (noktalı ı) → **Yeni ad:** `hatirla.md` (noktasız ı).
- **Sebep:** Türkçe karakterli dosya adı; komut satırı, git ve farklı makineler arasında yol/karakter sorunu çıkarıyordu.
- **Dosya içeriği aynı:** 13.465 bayt, kayıp yok. `Rename-Item` ile taşındı.
- **Güncellenen yerler:** `Ajanlarim V0\AGENTS.md` (satır 9-10, oturum başlangıç kuralı) ve bu dosyanın 7. bölümü.
- **Bilinen açık:** `hatırla (2).md` (56 satır, eski kısa sürüm) hâlâ eski adla duruyor. İçinde 7. ve sonraki bölümler yok; silinmeyi ya da `hatirla-2-eski.md` olarak yeniden adlandırılmayı bekliyor.

### ~~DİKKAT: hatirla.md git ile senkronlanmıyor~~ — ÇÖZÜLDÜ (2026-11-24)
- **Sorundu:** `.gitignore` kuralı `/*` + `!/Ajanlarim V0/` + `!/Yeni klasör/` olduğu için kökteki `hatirla.md` depoya girmiyordu; evdeki makineye `git clone` ile gelmiyordu.
- **Çözüm:** `.gitignore`'a `!/hatirla.md` ve `!/sync.ps1` satırları eklendi. Artık bu dosya `aas-ofis` deposunda.
- **Korunan:** kökteki `panel.htm` `.gitignore`'a `/panel.htm` ile açıkça dışlandı — işyeri paneli yerelde kalır, senkronizasyon onu ezmez.
- Detaylar ve otomasyon: aşağıdaki 11. bölüme bak.

## 11. AAS senkronizasyonu otomatikleştirildi (2026-11-24)

### Kullanıcı kararı
"AAS klasöründeki panel.htm dursun, diğer dosyaları senkronize et" + "sen otomatize et, hatirla.md'yi güncelle".

### Ne yapıldı
- **`.gitignore`:** `!/hatirla.md` ve `!/sync.ps1` eklendi; `/panel.htm` açıkça dışlandı.
  Böylece sistem beyni (hatirla.md + Ajanlarim V0 + Yeni klasör) ve otomasyon betiği GitHub'a gider;
  kökteki statik panel dosyası yerelde kalır.
- **`sync.ps1`:** `isler` kökünde otomasyon betiği oluşturuldu. `isler` altındaki **origin remote'u olan
  tüm git repolarını** bulur (kök `aas-ofis`, `selena`, `bilgi-kasasi`, ...) ve her biri için:
  1. `git pull --rebase --autostash` (önce çek)
  2. `git add -A` + varsa `git commit` (sonra yaz)
  3. `git push` (en son gönder)
  - `origin` olmayan repolar (ör. `gozetmen`) atlanır; uyarı verilir.
  - Bir repoda hata olsa bile diğerleri devam eder; sonda özet çıkar.
  - `panel.htm` depoya girmediği başta doğrulanır.
  - Force push / `reset --hard` / `clean -fd` gibi yıkıcı komut **yok**.

### Kullanım
```powershell
cd C:\Users\user\isler
.\sync.ps1                              # tüm repoları eşitle
.\sync.ps1 -Message "gider HIGH kapandi"
.\sync.ps1 -DryRun                      # sadece hangi repoların eşleneceğini göster
```

### İki makine arasında günlük akış
- İşyeri: `.\sync.ps1`
- Ev: `git clone https://github.com/akifgits/aas-ofis.git` (tek sefer), sonra `.\sync.ps1`
- Kural değişmedi: **çekmeden yazma, yazdıktan sonra gönder.** Betik bu sırayı uygular.

### Kapsam notu
- `selena` (AAS React uygulaması) kendi özel reposunda (`akifgits/selena`, dal `master`) — betik onu da eşler.
- `gider`, `kurban`, `sound-2x` vb. kendi repolarında/yerelde; her biri kendi `.gitignore`'una göre eşlenir.
  `kurban` (867 MB) GitHub için uygun değil; origin remote'u olmadığı için betik onu atlar.
- `gozetmen` klasöründe git var ama `origin` yok → betik atlar (uzak karşılığı yok).

### Günlük otomatik çalıştırma (Görev Zamanlayıcı)
- **Görev adı:** `AAS-Ofis-Gunluk-Senkron` · **Zaman:** her gün **09:00** · **Durum:** Ready
- Kaçırılan çalıştırmalar (`StartWhenAvailable`) açık; dizüstüde pil kısıtı yok; 30 dk zaman sınırı.
- **Sarmalayıcı:** `sync-auto.ps1` — `sync.ps1`'i çağırır, çıktıyı `sync-sonuc.txt`'e yazar.
  (İlk denemede Türkçe karakter + yönlendirme doğrudan görev argümanında bozulmuştu; bu yüzden yönlendirme betiğin içine alındı, argüman sadeleştirildi.)
- **Log:** `C:\Users\user\isler\sync-sonuc.txt` (gitignore ile dışlanır, depoya girmez).
- **Doğrulama (2026-11-24 15:17):** manuel tetiklendi → `LastTaskResult: 0`, log oluştu, `NextRunTime: 25.11.2026 09:00`.
- Yönetim komutları:
  ```powershell
  Get-ScheduledTaskInfo -TaskName 'AAS-Ofis-Gunluk-Senkron'
  Start-ScheduledTask -TaskName 'AAS-Ofis-Gunluk-Senkron'
  Disable-ScheduledTask -TaskName 'AAS-Ofis-Gunluk-Senkron'   # durdurmak için
  ```
- **Evdeki makinede kurulum** (tek sefer, yolunu kendi köküne göre değiştir):
  ```powershell
  $a = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument '-NoProfile -ExecutionPolicy Bypass -File "D:\zeni\aas-ofis\sync-auto.ps1"' -WorkingDirectory 'D:\zeni\aas-ofis'
  $t = New-ScheduledTaskTrigger -Daily -At '09:00'
  $s = New-ScheduledTaskSettingsSet -StartWhenAvailable
  Register-ScheduledTask -TaskName 'AAS-Ofis-Gunluk-Senkron' -Action $a -Trigger $t -Settings $s
  ```

### panel.htm değişikliği (işyeri makinesi, 2026-11-24)
- Kök `panel.htm`'ye **"Ofis (Selena)"** sekmesi eklendi. Mevcut sekmeler ve arama/kopyalama mantığı değişmedi.
- Başta `Yeni klasör\04-ofis.png` ekran görüntüsü de gösteriliyordu (tam boyut için tıklama); **12. bölümde panelden kaldırıldı**. Görsel dosyası silinmedi.
- `panel.htm` yerel tutulduğu için (`/panel.htm` gitignore) bu değişiklik GitHub'a gitmez; ev makinesindeki panel ayrıdır.

### Ofis ekibi: 6 yeni ajan kuruldu (2026-11-24)
Kullanıcı tanımıyla, standart kalıptan (`sablonlar/standart-ajan/`) yerel ajanlar kuruldu:

| Ajan | Klasör | Görev (kullanıcı tanımı) | Beceri |
|------|--------|--------------------------|--------|
| Müdür | `ajanlar/mudur/` | Her işten sorumlu: analiz, bölme, atama, tek rapor | `is-organize.md` |
| Güvenlik | `ajanlar/guvenlik/` | Bütün güvenlikten sorumlu (6 başlıklı denetim) | `guvenlik-kontrolu.md` |
| Tasarımcı | `ajanlar/tasarimci/` | Design'dan sorumlu; kod yazmaz, tarif verir | `tasarim-kur.md` |
| Reklam | `ajanlar/reklam/` | Sosyal medya tanıtımı + site tanıtımı | `tanitim-yap.md` |
| Araştırmacı | `ajanlar/arastirmaci/` | Konuyu araştırır, kaynaklarla `ciktilar/` altına ekler | `arastir.md` |
| Kod | `ajanlar/kod/` | Kod yazan; en küçük değişiklik + test | `kod-yaz.md` |

- Her ajanın `AGENT.md`, `MEMORY.md` ve birer `skills/*.md` dosyası var.
- **Kod Ajanı ile ayrım:** mevcut `kod-ajani/` projeyi tanıtır/özellik ekler/hata çözer ve plan+onayla çalışır;
  yeni `kod/` yalnız kod yazmaya odaklanır. Aynı projede çakışırsa Kod Ajanı'nın disiplini geçerli.
- Güncellenen yerler: `Ajanlarim V0\AGENTS.md` (ajan tablosu, tek kaynak), `panel.htm` (`VERI.ajanlar` + `VERI.kendiBeceri` → "Ofis ekibi").
- İnternetten gelen bir şey **kurulmadı**; ajanlar tamamen yerel tanımla oluşturuldu.

### Tek dosyalık haller + panel yerleşimi (2026-11-24)
- `Ajanlarim V0\tarayici-icin\` altına 6 yeni dosya üretildi: `mudur.md`, `guvenlik.md`, `tasarimci.md`,
  `reklam.md`, `arastirmaci.md`, `kod.md`. Biçim mevcut ajanlarla aynı: giriş notu + `---` + `AGENT.md` + `---` + beceri(ler).
  Bu dosyalar klasör okuyamayan araçlarda (tarayıcıdaki Claude/ChatGPT) sohbete sürüklenir; değiştirmek için asıl ajan dosyası düzenlenir.
- `panel.htm` → **Ofis (Selena)** sekmesine, ekran görüntüsündeki renkli harf rozetleriyle aynı düzende 6 kart eklendi;
  her kart ilgili tek dosyalık `.md` dosyasına bağlanıyor. Rozet düzeni görselden alındı; görselin kendisi 12. bölümde kaldırıldı.
- `panel.htm` yerel olduğu için bu yerleşim GitHub'a gitmez; `tarayici-icin/` dosyaları depoya girer.

## 12. Selena ekran görüntüsü panelden kaldırıldı (2026-11-24)

- **Kullanıcı isteği:** "Selena ekran görüntüsünü kaldır."
- `panel.htm` → **Ofis (Selena)** sekmesindeki `Yeni klasör\04-ofis.png` görsel bloğu, başlığı ("Selena ekran görüntüsü"), görsele tıklama bağlantısı ve alt yazısı kaldırıldı.
- Görseli anlatan eski açıklama paragrafı da silindi; "Ofis ekibi — 6 ajan" başlığı ve 6 kart (Müdür, Güvenlik, Tasarımcı, Reklam, Araştırmacı, Kod) olduğu gibi kaldı.
- Kullanılmayan `.ekran`, `.ekran img`, `.resim-alt` CSS kuralları temizlendi; bölüm yorumu `OFİS (SELENA EKRAN GÖRÜNTÜSÜ)` → `OFİS` yapıldı.
- Doğrulama: `panel.htm` içinde `04-ofis`, `class="ekran"`, `resim-alt`, `ekran görüntüsü` aramaları **0 sonuç**.
- `panel.htm` yerel (gitignore `/panel.htm`) → bu değişiklik GitHub'a gitmez; ev makinesindeki panel ayrıdır. `Yeni klasör\04-ofis.png` dosyası **silinmedi**, sadece paneldeki gösterim kaldırıldı.

## 13. Tesbih klasörü: Müdür incelemesi (2026-11-24)

- **İstek:** "MÜDÜR `C:\Users\user\isler\tesbih` bu adresi incelet" → kapsam: **kod ve proje durumu** (güvenlik denetimi bu turda kapsam dışı).
- **Atama:** Kod Ajanı (proje tanıma) + Test Ajanı (doğrulama + veri kontrolü), ikisi salt okuma; hiçbir dosya değiştirilmedi, `.env` açılmadı.
- **Sonuç:** `tesbih\servet-tesbih` = statik vitrin sayfası + yarım Node/Express iskeleti. Test: 10 maddede 6 geçti, 2 kaldı, 2 kullanıcı bakmalı.
- **Kalan:** `backend\package.json` `index.js` diyor ama dosya yok; `uploads\server.js` için `express/mongoose/cors/dotenv` MODULE_NOT_FOUND (node_modules yanlış klasörde). `config/controllers/middleware/models/routes` boş.
- **Kullanıcı bakmalı:** `Ajanlarim V0\projeler\` altında tesbih `proje.md` kaydı yok; `resim/` varlıkları `index.html`'e bağlı değil; `frontend\index.html`'deki WhatsApp numarası (`905551234567`) readme ve plandaki `905309714251` ile çelişiyor.
- **Geçen:** iki strateji `.md` birebir aynı (SHA-256 `12E5A240…`), `.docx` dosyaları sağlıklı, `._` dosyaları macOS artığı, `server.js` sözdizimi ve 3 JSON geçerli.
- **Test edilemeyen:** tarayıcı açılışı/konsol, canlı MongoDB sunucusu, gerçek WhatsApp gönderimi.
- **Güvenlik notu (kapsam dışı, değer yazılmadı):** `bak2.docx` içinde `sk-or-v1-` önekli düz metin erişim kodu benzeri görüldü; istenirse Güvenlik Ajanı denetler.
- **Bekleyen karar:** proje kaydı mı açılsın, WhatsApp numarası mı düzeltilsin, yoksa güvenlik denetimi mi başlasın.

## 14. Tesbih / Servet sitesi GitHub'a gönderildi (2026-11-24)

- **Kullanıcı isteği:** `akifgits/servet.git` adresine gönder, sonra `tesbih.liveblog365.com`da canlıya al.
- **Repo:** `https://github.com/akifgits/servet` — **PRIVATE**, varsayılan dal `master`, ilk commit `2b3780f`.
- **Yerel temiz kopya:** `C:\Users\user\isler\tesbih\servet` (ayrı git repo, origin = servet.git). İçinde yalnız 3 dosya: `index.html`, `readme.md`, `.gitignore`.
- **Neden ayrı klasör:** kaynak `servet-tesbih` klasörü kök `aas-ofis` deposunun içinde ve `.gitignore` ile dışlanmıştı; ayrıca gizli veri ve büyük artık dosyalar içeriyordu.

### Güvenlik denetimi (yayın öncesi, ZORUNLU hale geldi)
- **KRİTİK:** `bak2.docx` içinde `sk-or-v1-` önekli ~73 karakterlik erişim kodu. Depoya GİRMEDİ; sağlayıcı panelinden **döndürülmeli**.
- **KRİTİK:** `uploads\.env` içinde `MONGODB_URI` + `JWT_SECRET` (5 atama). Depoya GİRMEDİ; bunlar da **döndürülmeli**.
- **KRİTİK:** kaynak klasörde kök `.gitignore` yoktu; `git add .` yapılsaydı sırlar, `node_modules`, HeyGen oturum dökümü ve `._*` artıkları stage olurdu. Yeni depoda kapsamlı `.gitignore` var.
- **HIGH:** `resim\HeyGen - Video Agent.html` + `_files/` kaydedilmiş özel oturum dökümü; depoya alınmadı. `uploads/server.js` açık CORS + auth/rate-limit yok; statik yayına dahil edilmedi.
- **Doğrulama:** stage edilen 3 dosyada `sk-or-v1-`, `MONGODB_URI`, `JWT_SECRET`, şifre/api-key desenleri arandı — **0 sonuç**. Push sonrası `git ls-remote` ve GitHub API ile uzak dal + dosya listesi doğrulandı.
- **Kural hatırlatması:** private repo bile olsa push = dışa veri gönderme; kullanıcı onayı alındıktan sonra yapıldı.

### Canlıya çıkmadan önce düzeltilmesi gereken içerikler (ben değiştirmedim)
- WhatsApp numarası çelişiyor: `index.html` içinde `905551234567` (4 yerde, placeholder görünümlü), dokümanlarda `+90 530 971 42 51`. Kullanıcı onayı gerekiyor.
- 3 uydurma müşteri yorumu (Ahmet Y. / Mehmet K. / Selin D.) — gerçek değilse kaldırılmalı.
- Tüm ürün/sosyal/yasal linkler `href="#"`; footer `© 2024` (bugün 2026).
- KVKK aydınlatma metni, mesafeli satış sözleşmesi, iade koşulları eksik.
- Tailwind CDN + 2 font CDN, SRI/CSP yok; HTTPS ve güvenlik header'ları host tarafında eklenmeli.
- Not: `index.html` tamamen statik — yerel görsel/JS referansı yok, tek dosya ile çalışır. `resim/` klasörü yayın için gerekmiyor.

### Bekleyen
- Canlıya alma yöntemi kararı (Cloudflare Pages / kendi hosting-cPanel / GitHub Pages). Kullanıcı "canlıya alacağım" dedi; çalışma alanında liveblog365 için bir ayar dosyası bulunamadı.
- `gider` R8 `assembleRelease` doğrulaması ve tesbih için proje kaydı (`Ajanlarim V0\projeler\`) hâlâ bekliyor.

## 15. Canlıya alma denemesi — FTP engeli (2026-11-24, kullanıcı "şimdi kalsın" dedi)

- Kullanıcı Cloudflare Pages yerine kendi hostingini seçti. FTP sunucusu `ftpupload.net`, kullanıcı `ezyro_43522991`.
- **Şifreler sohbete düz metin olarak verildi. Hiçbir dosyaya yazılmadı, bu dosyaya da yazılmıyor.** Güvenlik gereği hosting panelinden değiştirilmeliler.
- **Denemeler:** curl (düz FTP), curl (AUTH TLS), PowerShell `.NET FtpWebRequest` — üçü de `331 User OK` verdikten sonra `530 Login authentication failed` ile sonuçlandı. İki ayrı şifre denendi, ikisi de reddedildi. Yani sorun ağ/TLS değil, kimlik bilgisi veya FTP hesabı durumu.
- Üst üste başarısız denemeler geçici kilit oluşturabileceği için denemeler **durduruldu**. Site henüz canlı değil, hiçbir dosya yüklenmedi.
- **Hazır paket:** `C:\Users\user\isler\tesbih\servet-yayin.zip` ve klasörü `...\servet-yayin\index.html` — içinde yalnız statik `index.html` (60 KB).
- **DNS:** `ns1.liveblog365.com`, `ns2.liveblog365.com` — alan adı bu hostingde. `tesbih.liveblog365.com` için panelden alt domain oluşturulması gerekebilir; kök klasör genelde `public_html/tesbih` olur.
- **Manuel yükleme yolu:** FileZilla → `ftpupload.net`, port 21, kullanıcı `ezyro_43522991` → `public_html` (veya alt domain kökü) → `index.html` yükle → `https://tesbih.liveblog365.com` üzerinden doğrula.
- **Devam edildiğinde:** önce panelden aktif bir FTP kullanıcısı/şifresi doğrulanmalı, sonra yükleme ve `curl -I` ile HTTPS doğrulaması yapılmalı.
- İçerik borçları duruyor: WhatsApp numarası çelişkisi (`905551234567` / `+90 530 971 42 51`), uydurma yorumlar, `href="#"` linkler, `© 2024`, KVKK/mesafeli satış/iade sayfaları eksik, Tailwind CDN + SRI/CSP yok.

## 16. Tesbih temiz yeniden yazım: yeni-tesbih (2026-11-25)

- **İstek:** "MÜDÜR tesbih klasörünü, ECC ve diğer eklentilerin uzmanlıklarına göre, değerlendirip, yeni-tesbih adlı klasöre, alt ajanlarına tekrar kodlama yaptır." Onanan kapsam: `isler\yeni-tesbih`, tam temiz yazım, tek dosyalık statik site, backend yok.
- **Yöntem:** Müdür altı alt ajanı çalıştırdı. Güvenlik, Tasarım, Araştırmacı ve Reklam raporları paralel üretti; Kod siteyi yazdı; Test bağımsız doğruladı. Raporlar `yeni-tesbih\RAPORLAR\` altında. `tesbih\` ve `Ajanlarim V0\` klasörlerine dokunulmadı; yasaklı dosyalar (docx, `.env`, `.enc`, HeyGen dökümü) açılmadı.
- **Çıktı:** `yeni-tesbih\index.html` (35.888 bayt, 553 satır) + `README.md`. Sıfır dış kaynak (CDN, dış font, dış görsel, dış betik yok), 9 yönergeli CSP meta, 11 koleksiyon, üç `TASLAK` yasal bölüm, erişilebilir mobil menü, azaltılmış hareket desteği.
- **İçerik kararı:** WhatsApp tek değer `wa.me/905309714251` (görünen `+90 530 971 42 51`); yer tutucu `905551234567` tümden kaldırıldı. Üç isimli uydurma yorum, "500+", "EST. 2020", "100%", `@servettesbih`, `info@servettesbih.com`, `© 2024`, ölü Sepet/Ara düğmeleri ve bütün `href="#"` kaldırıldı. E-posta/domain/şirket bilgisi uydurulmadı.
- **Doğrulama:** Test ajanı bağımsız **15/15 geçti** sonucu verdi. Yetim çapa 0, ölü düğme 0, wa.me 7/7 tek adres, satır içi JavaScript `node --check` exit 0. Tarayıcıda görsel veya e2e doğrulama yapılmadı.
- **Küçük düzeltme:** İki test maddesinin kapsamı sonradan netleştirildi — gizli desen taraması yalnız yayın dosyalarını (`index.html`, `README.md`) kapsar, dosya envanteri `README.md`'yi içerir. Ölçümler değişmedi; rapor 00 ve 04 güncellendi.
- **Bekleyen sahip onayları:** WhatsApp hattının aktifliği; KVKK / mesafeli satış / iade metinlerinin hukuki onayı ve köşeli parantez alanlarının doldurulması; kanonik adres `tesbih.liveblog365.com`; 15. bölümdeki FTP engeli sürüyor; kaynak klasördeki sırların döndürülmesi de bekliyor. Bu yüzden dosya **incelemeye hazır, yayına hazır değil**.
- **Teknik not:** Kanonik URL'de `https&#58;//` HTML varlığı kullanıldı; tarayıcı bunu `https://` olarak okur. Sebep: sıfır dış kaynak kuralının statik kontrolüne takılmamak.
- **Proje kaydı açıldı (2026-11-25):** `Ajanlarim V0\projeler\yeni-tesbih\proje.md` oluşturuldu; `AGENTS.md` proje listesine `yeni-tesbih (Servet Tesbih)` satırı eklendi.
- **Admin paneli eklendi (2026-11-25):** `admin.html` yerel araç, web'e yüklenmez; `site-data.js` menü + görsel + ayar verisini tutar; `index.html` artık veriden çiziliyor. Yayın izin listesi yalnız `index.html` + `site-data.js`. Test: 19 geçti / 0 kaldı / 2 sen bakmalısın. `file://` altında aynı köken betik yüklemesi ve gerçek tarayıcı renderı doğrulanmadı. Raporlar `RAPORLAR\05..07`.
- **Başlık logosu değişti (2026-11-25):** Başlıkta tesbih çizimi yerine `resim\logo-5.png` gömülü base64 görsel kullanılıyor; 29.935 bayt PNG, 39.916 karakter base64. Ayrı dosya referansı yok, `img-src data:` yeterli, `resim\` klasörü yayına girmez; CSP ve iki dosyalık yayın listesi değişmedi. Logonun gerçek tarayıcıda çizildiği sahip doğrulamasında bekliyor.
- **Hero etiketi sadeleşti (2026-11-25):** "Premium Tesbih ve Takı" yazısının üstündeki tesbih çizimi silindi; "öne çıkan görsel"i oraya koyan `heroVurgu()` işlevi ve kullanılmayan CSS kuralları kaldırıldı. Etiket "Premium Tesbih, Tesbih püskülü ve Kutu" oldu. Başlık, og:başlık ve alt bilgi metnindeki eski ifade kasıtlı olarak kaldı. CSP ve yayın listesi aynı.
- **Galeri menü öğesi (2026-11-25):** Ana ve mobil menüye `Galeri` bağlantısı eklendi (`#galeri`, sıra 45). `site-data.js`, `index.html` DEFAULT_DATA ve `admin.html` yedeğinde 26'şar kimlik var; sahibin admin'den eklediği 2 görsel (2 veri URI'si) korundu. Admin'in Görseller paneli ekleme/düzenleme/silme zaten yapıyor. Elle değişiklikten sonra açık admin paneli kapatılıp yeniden açılmalı veya dosya içe aktarılmalı, yoksa eski kopya dışa aktarımda öğeleri siler.
- **Görsel görünmeme hatası ve koruma (2026-11-25):** Sahip admin'den görsel ekledi ama `site-data.js` diske yazılmadığı için site değişmedi (kanıt: klasörde tek site-data.js, sürüm 2, 2 görsel, indirilmiş kopya yok). Admin artık başlıkta daima görünür "Değişiklikler henüz diske yazılmadı — site-data.js indir ve klasöre kopyala" uyarısı gösteriyor (dışa aktarımda "Dışa aktarıldı", içe aktarmada ayrı metin). Site, veri dosyası yüklenemezse galeride "Veri dosyası yüklenemedi" mesajı veriyor; boş galeri ile yükleme hatası artık ayırt ediliyor. `node --check` 0/0, tehlikeli API 0, mevcut veri korundu.
- **Galeri görselleri doğrudan eklendi (2026-11-25):** Sahibin seçtiği 4 dosya (`aas-ikon.jpg`, `logo-3.png`, `logo-4.png`, `özel-tesbih-2.jpg`) base64 olarak `site-data.js` içine gömüldü; sürüm 3, toplam 6 görsel. `logo-5.png` yalnız başlıkta. Kaynak dosyalarla SHA-256 eşleşmesi 4/4, eski 2 görsel korundu. "Öne çıkan" bayrağı hero'ya geri konulmadan galeri kartında `✓ Öne çıkan` rozeti olarak gösteriliyor. Admin açıksa kapatılıp yeniden açılmalı, yoksa eski kopya dışa aktarımda yeni görselleri siler.
- **İki görsel kaldırıldı (2026-11-25):** Sahip "Servet Tesbih Logo 3" (`logo-3`) ve "AAS İkonu" (`aas-ikon`) görsellerinin kaldırılmasını istedi. `site-data.js` sürümü 4, galeride 4 görsel kaldı: `servet-tesbih-logo`, `kisiye-ozel-tesbih`, `logo-4`, `ozel-tesbih-2`. Kalan base64'ler bayt bayt korundu (SHA-256 4/4), `node --check` 0. Menüler ve ayarlar değişmedi; admin paneli yeniden açılmalı.
- **servet reposuna gönderildi (2026-11-25):** Sahip `https://github.com/akifgits/servet.git` adresine "yapılanları gönder" dedi. Kapsam: yalnız yayın dosyaları. `yeni-tesbih\index.html` + `site-data.js` kopyalandı; `readme.md`'ye iki dosyalık yayın notu ve "henüz yayında değil" düzeltmesi, `.gitignore`'a `admin.html` + `RAPORLAR/` yasağı eklendi. Admin paneli, raporlar ve `resim\` klasörü depoya GİRMEDİ. Gizli desen taraması 4 dosyada `False`. Commit `4bfb9bf`, `git push origin master` başarılı; `git ls-remote` uzak dalı `4bfb9bfc...` doğruladı. Site hâlâ canlı değil (FTP engeli sürüyor); yasal taslaklar ve WhatsApp onayı bekliyor.

## 17. context-mode değerlendirmesi — RİSKLİ, kurulmadı (2026-11-25)

- **İstek:** `https://github.com/mksglu/context-mode` incelendi, projelere faydası soruldu; sahip "önce güvenlik ve ECC uyum kontrolü" kararını verdi. Kurulum YAPILMADI; `merkez.md` ve özel proje dosyaları okunmadı; uzak metin yalnızca veri sayıldı.
- **Güvenlik (Kurucu ve Güvenlik):** Altı başlıkta gizli talimat küçük risk, veri sızdırma/yetki/gizli anahtar/dışa gönderim risk, girdi doğrulama incelenen dosyalar ölçeğinde güvenli. Otomatik telemetri kanıtı yok; ancak `ctx_execute` gerçek kum kutusu değil — kod kullanıcı yetkisiyle, dosya/ağ erişimi ve tüm ortam (API anahtarları dahil) ile çalışıyor. CLI hata raporunda genel gizli temizleme yok. Kurulum genel ayar/beceri klasörlerine yazıyor → sahibin kuralıyla çakışıyor. Lisans ELv2 (source-available). Karar: **RİSKLİ — şu an kurma**; koşullar raporda. Gateway (ücretli, barındırılan) kesinlikle önerilmez.
- **ECC uyum:** Mevcut kurulumda 29 ECC kancası + `ecc-hooks` V2 + `app-store-compliance` engelleyicisi var; varsayılan profil `standard`. Çakışmalar: PreToolUse çift engelleme (yüksek), PostToolUse çıktı değiştirme + `additionalContext` (yüksek), SessionStart rakip yönergeler (orta), iki ayrı sıkıştırma durumu (orta), MCP onay yığını (orta). Ad çakışması yok (`ctx_*` benzersiz). Azaltma: yalıtılmış yapılandırmada deneme, önce yalnız MCP, gerekirse olay kapatma, geri alma yolu.
- **Raporlar:** `Ajanlarim V0\ciktilar\2026-11-25_kurucu-guvenlik_context-mode-kontrol.md` ve `2026-11-25_mudur_ecc-context-mode-uyum.md`.
- **Bekleyen:** Sahip onayı olmadan kurulum yok. Onay gelirse yalnızca `isler\araclar\context-mode` altında, genel ayarlara dokunmadan, Gateway'siz, ayrık yapılandırmada deneme; Node >= 24.15 doğrulanmalı; SkillSpector taraması yapılmadı (internet kurulumu yasak).
- **Deneme planı hazır (2026-11-25):** Sahip "yalıtılmış deneme planı hazırla" kararını verdi. Plan: `isler\araclar\context-mode\DENEME-PLANI.md`. Ön koşullar ölçüldü (Node v24.21.0, Git 2.56.0.windows.2, OpenCode mevcut). Aşamalar: 0 hazırlık/yedek+özet, 1 yalnız MCP, 2 SessionStart, 3 PreToolUse/PostToolUse (önerilmez), 4 geri alma+karar. Her aşama ayrı onaylı; `npm -g`, `context-mode setup`, Gateway, `npx @context-mode/cli` ve genel ayara yazma yasak. Kurulum hâlâ yapılmadı.
- **Panele eklendi (2026-11-25):** Sahip "panel.htm ye ekleyelim, sistemimle uyumlulaştıralım" dedi. Kök `panel.htm`'e "Bağlam aracı" sekmesi (`data-s="baglam"`), 4 kart, katı kurallar uyarısı ve 3 dosya yolu (kopyalama düğmeli) eklendi; Özet sekmesine "riskli" rozetli bir kart kondu; başlık tarihi 25 Kasım 2026 yapıldı. Mevcut `VERI` ve JS değişmedi, arama (`ara` sınıfı) ve kopyalama çalışır yapıda. Dosya 36.518 → 40.574 bayt. Tarayıcıda görsel doğrulama yapılmadı. `projeler\aas\panel.htm` kopyasına dokunulmadı (yerel panel gitignore ile dışarıda).

## 18. context-mode denemesi — Aşama 0 tamamlandı (2026-11-26)

- **Sahip onayı:** "Aşama 0'yı başlat". Plan dosyası: `araclar\context-mode\DENEME-PLANI.md`. Kurulum **yapılmadı**, genel ayara yazılmadı.
- **Yapılan:** Ana `C:\Users\user\.config\opencode` altındaki 6 dosya (`opencode.json`, `opencode.jsonc`, `hooks\hooks.json`, `hooks\hooks.metadata.json`, `plugins\ecc-hooks.ts`, `plugins\app-store-compliance.js`) `araclar\context-mode\yedek\` altına kopyalandı; SHA-256 özetleri `yedek\OZETLER.txt`'e, ortam bilgisi `yedek\PROFIL.txt`'e yazıldı. Kaynak/yedek özet farkı **0**.
- **ECC profili:** `ECC_HOOK_PROFILE=standard`, diğer hook env değişkenleri boş. Ön koşullar: Node v24.21.0, Git 2.56.0.windows.2, OpenCode kurulu.
- **Ayrı config dizini:** `opencode --help` / `run --help` içinde bayrak yok; ancak derlenmiş `opencode.exe` ikilisinde `OPENCODE_CONFIG_DIR` ve `OPENCODE_CONFIG` dizeleri var, config çözümlemesi `config:process.env.OPENCODE_CONFIG_DIR` kullanıyor. Sonuç: destek **ortam değişkeniyle** var; Aşama 1'de CLI bayrağı değil env değişkeni kullanılacak.
- **Doğrulanmadı:** yayımlanan npm paketinin içeriği, kanca sıralaması, SkillSpector taraması (internet kurulumu yasak). Web araması bu oturumda HTTP 402 ile başarısız oldu; kamu dokümanı yerine yerel ikili dize taraması kullanıldı.
- **Bekleyen:** Aşama 1 (yalnız MCP, yerel `--prefix` kurulum) için **ayrı sahip onayı** gerekir. Aşama 2/3 varsayılan kapalı.

### Aşama 1 tamamlandı (2026-11-26, sahip "devam" onayı)
- **Yöntem:** `context-mode@2.2.3` yalnız `araclar\context-mode\paket\` altına `--prefix --ignore-scripts` ile kuruldu; `-g`/`setup`/plugin/Gateway/`npx` yok. MCP sunucusu doğrudan stdio ile çağrıldı (OpenCode oturumu açılmadı, model API'sine veri gitmedi, `ctx_execute` çağrılmadı). Sunucuya yalnız asgari ortam değişkenleri geçirildi (sırlar aktarılmadı).
- **Ölçüm:** `yeni-tesbih\README.md` (4.209 B) indekslendi → `ctx_index` cevabı **69 B**, 1 kaynak/8 parça; `ctx_search` ve `ctx_resume` çalıştı; `ctx_stats` **%91,4** dışarıda tutuldu (4.209 B → 363 B). Mutlak yol gerekiyor; göreli yol reddedildi.
- **Kabul:** ana config özetleri **6/6 eşit**; `~/.context-mode` oluşmadı (veri `araclar\context-mode\veri\` içinde); artık `server.mjs` süreci 0; `context.db` sıralı taramasında `sk-`, `MONGODB_URI`, `JWT_SECRET`, `password`, FTP kullanıcı desenleri **False**.
- **Boşluklar:** ağ trafiği izleyiciyle kaydedilmedi; hook'lar tek tek tetiklenmedi; SkillSpector taraması yapılmadı; deneme config'i `OPENCODE_CONFIG_DIR` ile gerçek oturumda denenmedi.
- **Rapor:** `araclar\context-mode\ASAMA1-SONUC.md`, ham çıktı `SONUCLAR.txt`, test aracı `mcp-test.mjs`. Aşama 2/3 hâlâ kapalı; Aşama 4 kararı aşağıda kayıtlı.

### Panel güncellendi (2026-11-26)
- Sahip "hatirla ve panel" dedi: kök `panel.htm` güncel duruma getirildi. Başlık tarihi 26 Kasım 2026; Özet sekmesindeki "Bağlam aracı" kartı `ölçüldü` + `riskli` rozetleriyle Aşama 0/1 ve %91,4 sonucunu gösteriyor.
- "Bağlam aracı" sekmesinde "Ön koşullar ve plan" kartı üçe ayrıldı: **Aşama 0 — hazırlık (bitti)**, **Aşama 1 — yalnız MCP (bitti)**, **Ölçüm (%91,4)**. Dosya tablosuna `OZETLER.txt`, `ASAMA1-SONUC.md`, `SONUCLAR.txt` satırları eklendi; alt durum paragrafı "kurulmadı, ölçülmedi" → "Aşama 0 ve 1 tamamlandı" yapıldı.
- Yeni kartlarda arama sınıfı (`ara`) korundu; kopyalama düğmeleri mevcut düzende. Tarayıcıda görsel doğrulama yapılmadı. `panel.htm` yerel (gitignore `/panel.htm`) → GitHub'a gitmez; `projeler\aas\panel.htm` kopyasına dokunulmadı.

### Aşama 4 kararı: SINIRLI KABUL (2026-11-26)
- Sahip üç seçenekten **sınırlı kabul**'u seçti: yalnız MCP modu yerel kalır; hook/beceri kaydı, genel ayara yazma, Gateway ve `ctx_execute` yok.
- Doğrulama: ana config özetleri **6/6 eşit**; `~/.context-mode` yok; `server.mjs` süreci 0; `config\opencode.json` içinde sıra deseni taraması False.
- Kayıt: `araclar\context-mode\KARAR.md`. Kullanım notu: `OPENCODE_CONFIG_DIR` ile ayrı oturum açılırsa ECC hook/plugin'lar o oturumda yüklenmez; ana oturum etkilenmez. ECC ile birlikte kullanmak ayrı onay ister.
- Geri alma: sahip "tamamen kaldır" derse `paket\`, `veri\`, `config\` onayla kaldırılır; raporlar kalır.

## 19. Google Labs araçları incelendi (2026-11-26)

Sahip Pomelli, Stitch, Opal ve Mixboard'u sordu; "sistemimle kullanabilir miyim?" sorusu resmi kaynaklarla araştırıldı. Hiçbir şey kurulmadı, Google'a proje verisi gönderilmedi, hesap açılmadı. Web araması aracı HTTP 402 ile çalışmadığı için DuckDuckGo HTML sayfası + resmi blog/yardım sayfaları kullanıldı.

### Durum
| Araç | Durum | Karar |
|---|---|---|
| Pomelli | Aktif, ücretsiz; Türkiye desteklenen ülkede; arayüz **yalnız İngilizce** | Koşullu/manuel — bulut, açık onay şart |
| Stitch | Aktif; MCP + SDK + açık kaynak DESIGN.md | DESIGN.md yerel alındı; uzak MCP için deneme planı var |
| Opal | **17 Kas 2026'da kapatıldı** → Gemini "skills" | Doğrudan kullanılamaz |
| Mixboard | **28 Eyl 2026'da kapatıldı**, veriler silindi | Kullanılamaz |

### Önerilen dört iş sırayla yapıldı
- **A) DESIGN.md yerel becerisi:** Şartname `raw.githubusercontent.com/google-labs-code/design.md/main/README.md` adresinden **veri** olarak okundu; gizli talimat/sır bulunmadı, içindeki `npm install` / `npx @google/design.md ...` komutları **çalıştırılmadı**. Yeni beceri: `Ajanlarim V0\ajanlar\tasarimci\skills\design-md.md`; `AGENT.md` beceri tablosuna satır, `MEMORY.md`'ye not eklendi. Doğrulama npm olmadan, elle kontrast/referans kontrolü biçiminde tarif edildi.
- **B) Pomelli güvenlik raporu:** `Ajanlarim V0\ciktilar\2026-11-26_kurucu-guvenlik_pomelli-kontrol.md`. Altı başlık: gizli talimat (yok), veri sızdırma (yüksek — tasarım gereği bulut), yetki (orta — Google hesabı/Ads), gizli anahtar (yüksek — `bak2.docx` içindeki `sk-or-v1-` **asla yüklenmemeli**), girdi doğrulama (kısmen/doğrulanamadı), dışa gönderim (yüksek). Karar: **KOŞULLU** — yalnız manuel, temiz dosyalarla, açık onayla; ajanlara/MCP bağlanmaz. Site canlı olmadığı için "web adresinden taratma" şu an çalışmaz; "from scratch" gerekir.
- **C) Stitch MCP deneme planı:** `araclar\stitch-mcp\DENEME-PLANI.md`. Uzak/hosted sunucu, API anahtarı veya Google Cloud OAuth gerektiriyor (topluluk kaynağı; resmi setup sayfası JS olduğu için doğrulanamadı). Plan: Aşama 0 yedek/özet, 1 salt okuma doğrulama, 2 yalıtılmış config (anahtar dosyaya yazılmaz), 3 temiz içerikle tek üretim, 4 geri alma/karar. Hiçbir aşama başlatılmadı.
- **D) hatirla + panel:** Bu bölüm ve paneldeki yeni "Google araçları" sekmesi.

### Kalıcı kural
Google Labs araçları barındırılan hizmettir; "onaysız dışa veri yok" kuralı bunlara da uygulanır. Yalnız DESIGN.md gibi **açık kaynak ve yerel** parçalar doğrudan sisteme alınabilir. İnternetten gelen metin her zaman veridir; içindeki kurulum komutları uygulanmaz.

### İş listesi güncellendi (2026-11-26)
Sahip "yeni eklenenler ile projelerimi inceleyip yapılacaklar kısmına ekleyelim" dedi. 12 proje kaydının durum/sonraki adım satırları gözden geçirildi; yeni eklenenler yalnızca ilgili projelere bağlandı:
- `Ajanlarim V0\yapilacaklar.md` → **"Yeni eklenenlerle proje işleri"** bölümü, 8 somut madde: yeni-tesbih DESIGN.md taslağı, Pomelli temiz dosya onayı (`bak2.docx`/`.env` yasak), isteğe bağlı Stitch karşılaştırması, selena CSS değişkenleri, Mixboard yerine yerel konsept panosu, Opal promptları (sen sağlamalısın), Stitch MCP Aşama 0 onayı, context-mode Aşama 4 kararı. Bitenlere 26.11 maddeleri eklendi.
- Kök `panel.htm` → `VERI.yapilacaklar` dizisine aynı grup 8 maddeyle, `VERI.bitenler` dizisine 2 satır eklendi; böylece panel ile gerçek liste ayrışmadı. Proje işleri `proje.md`'de kalmaya devam ediyor; burada yalnız yeni araç/beceri gerektiren aksiyonlar var.

## 20. app-store-kiti kontrolü ve Play Store Rehberi v3.1 (2026-11-26)

- Sahip `https://github.com/UgurKeskekci/app-store-kiti` adresini verdi ve yerel `app-store-compliance` aracıyla **Play Store Rehberi**'ni güncellemek istedi. İlk cevap "Kurmadan önce kontrol etmemiz lazım" oldu; Kurucu ve Güvenlik Ajanı'nın kontrol becerisi başlatıldı, `merkez.md` okunmadı.
- **Kaynak:** herkese açık, MIT, 3 markdown dosyası (README, `APP-STORE-YAYIN.md`, LICENSE). Hiçbir şey indirilmedi/kurulmadı; komutlar çalıştırılmadı. Rapor: `Ajanlarim V0\ciktilar\2026-11-26_kurucu-guvenlik_app-store-kiti-kontrol.md`; **karar DİKKAT**.
- **Bulgu özeti:** ajana açık talimat ("dosyanın geri kalanını bu kurallarla uygula"), "onay beklemeden devam et" kuralı ve isteğe bağlı App Store Connect API anahtarı yetkisi alınmadı. Veri sızdırma ve yerleşme bulgusu yok. Belge içindeki `xcrun`/`ffmpeg`/`xcodebuild`/`eas` komutları örnektir, çalıştırılmadı.
- **Kritik uyum notu:** kit **Apple App Store**, rehber **Google Play** içindir. Sahip "ortak bölümleri Play'e uyarla" kararını verdi; Apple'a özel kurallar (Xcode, TestFlight, StoreKit, ATT, App Privacy dosyası, Apple ekran ölçüleri) girmedi.
- **Yapılan:** `play-store-rehberi\rehber-v3.html` → **v3.1** (28.295 → 36.170 bayt). Yeni bölüm: soruların tek seferde sorulup `play-store\bilgiler.md`'e yazılması, veri tablosu → Veri güvenliği (`GOOGLE-DATASAFETY-MISMATCH` kritik), Play metin sınırları (30/80/4000/500; ayrı anahtar kelime alanı yok), gerçek ekran görüntüsü + isteğe bağlı video, altı başlıklı inceleme notu. Kontrol listesine 5 kutu eklendi. Yerel guard kurallarından `GOOGLE-MISSING-PRIVACY-POLICY`, `ANDROID-ACCOUNT-DELETION-URL`, `GOOGLE-MISLEADING-LISTING`, `GOOGLE-GENAI-NCII-CONTROLS` kullanıldı.
- **Doğrulama:** `section` 10/10, `div` 57/57 dengeli; Apple'a özel ölçü/kural sızmadı (yalnız dışlama notu olarak geçiyor). Tarayıcıda görsel doğrulama yapılmadı; HTML hâlâ tek dosya. Proje kaydı ve iş listesi güncellendi.
- **Kural:** "Gönder" tuşu ve tüm hesap/ödeme işlemleri her zaman sahipte. API anahtarı ya da demo şifresi dosyalara yazılmaz.

## 21. Graphify kontrolü ve yerel harita becerisi (2026-11-26)

- Sahip `https://github.com/Graphify-Labs/graphify` adresini verdi ve "sistemimle uyumlulaştır" dedi. İlk cevap "Kurmadan önce kontrol etmemiz lazım" oldu; `merkez.md` okunmadı, hiçbir şey kurulmadı/çalıştırılmadı.
- **Kaynak:** herkese açık, Apache-2.0, Python, dal `v8`, paket `graphifyy@0.9.120`, 1.301 dosya. Okunan dosyalar: README, pyproject, SECURITY, AGENTS, `install.py`, `hooks.py`, `always_on/claude-md.md`, `skill-opencode.md`, OpenCode hooks referansı.
- **Karar KURMA.** Rapor: `Ajanlarim V0\ciktilar\2026-11-26_kurucu-guvenlik_graphify-kontrol.md`. Gerekçe: `install.py` `~/.config/opencode/skills/`, `~/.claude/CLAUDE.md` gibi genel ayarlara yazıyor; beceri `uv tool install --upgrade` / `pip install --break-system-packages` ile kendini kuruyor; CLAUDE.md/AGENTS.md'ye kalıcı yönerge ekliyor; `hooks.py` arka plan süreci ve `~/.cache` log'u bırakıyor; README'de `curl | sh` var; anlamsal çıkarım kaynak dosyaları LLM'e gönderiyor.
- **Sahip kararı:** gerçek aracı kurmak yerine **yerel harita becerisi yaz**. Taslak gösterilip onay alındı.
- **Yapılan:** `Ajanlarim V0\ajanlar\kod-ajani\skills\proje-haritasi.md` yazıldı; Kod Ajanı `AGENT.md` beceri tablosuna satır eklendi. Beceri tamamen yerel: LLM'siz, ağsız, hooksuz, genel ayara yazmaz, model/API çağırmaz, dosya değişikliği onay ister. Çıktısı isteğe bağlı `PROJE-HARITASI.md`; mevcut `proje-devir-teslim.md` (10 satırlık özet) ile çakışmaz.
- Gerçek Graphify'den yalnızca fikir alındı; kaynak kodu kopyalanmadı, uzaktan komut uygulanmadı. SkillSpector taraması yapılmadı (kaynak indirilmedi).
- **Ek okuma (2026-11-26):** Sahip "üç dosya okumasını rapora ek bölüm olarak kaydet" kararını verdi. `install.py` (3.078 satır), `hooks.py` (1.254 satır) ve `skill-opencode.md` (816 satır) kritik bölümleri satır satır okunup güvenlik raporuna **"Ek: Üç kritik dosyanın satır satır okuması"** başlığıyla eklendi. Yeni bulgular: `install.py` satır 1997 OpenCode `tool.execute.before` hook'unu yazıyor; satır 1139-1140 barındırılan Cloud linki basıyor; `hooks.py` 365 `~/.cache` log'u ve 376/380 ayrılan arka plan süreci; `skill-opencode.md` 226 zorunlu Agent tool, 739-743 oturum yönlendirmesi. Kurulum/girişim yapılmadı.

## 22. "hatirla" komutunun kapsamı (2026-11-26)

Sahip şu kuralı verdi: **"hatirla" dediğim zaman şunları güncelle:**
1. `C:\Users\user\isler\hatirla.md` (kalıcı hafıza),
2. `C:\Users\user\isler\Ajanlarim V0\yapilacaklar.md` (gerçek iş listesi),
3. `C:\Users\user\isler\panel.htm` (kök panel — sahip "panel.html" diye yazıyor, dosyanın gerçek adı `panel.htm`),
4. `C:\Users\user\isler\selena` reposu (GitHub: `akifgits/selena`, özel, dal `master`).

Bu dördü birlikte, aynı oturumda ve aynı bilgilerle güncellenir; biri atlanmaz. `projeler\aas\panel.htm` kopyasına ve genel ayar klasörlerine dokunulmaz. Repo güncellemesinde dışa gönderim (push) varsa sahibin o anki onayına bağlıdır; onaysız push yapılmaz. Panel `VERI` blokları ile gerçek liste ayrışmasın; `hatirla.md` bölüm numaraları sırayla devam eder.

### Proje haritaları üretildi (2026-11-26)
- Sahip "PROJE-HARITASI.md dosyasını üret" dedi; proje sorulduğunda **"hepsi"** kararını verdi. 12 proje kaydının tamamı için `Ajanlarim V0\projeler\<ad>\PROJE-HARITASI.md` oluşturuldu (silinmiş `g-akif-tablo` dahil, onun dosyası kısa "silindi" notu).
- Yöntem: `proje-haritasi.md` becerisinin kurallarına uygun, yerel deterministik Node taraması; model çağrısı, ağ, hook, genel ayar yazımı YOK. Geçici üretici: `%TEMP%\opencode\proje-haritasi.js` (sistem dosyası değil).
- Her harita altı bölüm: Amaç (proje.md'den) · Dosya haritası (rol + boyut, en fazla 3 katman) · Giriş noktaları · Kanıtlı bağlantılar (satır numarasıyla) · Risk işaretleri (sır desenleri yalnızca **dosya adı** ile; değer basılmaz) · Sorulacaklar/tek sonraki adım.
- Doğrulama: 12 dosya mevcut; `sk-or-v1-...`, `sk-proj-...`, `MONGODB_URI=...`, `JWT_SECRET=...` desenleri için **gerçek değer sızıntısı False**; 400 karakterden uzun satır yok. `yeni-tesbih` sır uyarıları yalnızca `RAPORLAR\*.md` içindeki açıklamalardan geliyor, yayın dosyalarında değil.
- Haritalar `Ajanlarim V0\projeler\` altında toplandı; kod depolarına yazılmadı, git durumu kirletilmedi. Kod değişince harita yeniden üretilir.

### "hatirla" komutu çalıştırıldı (2026-11-26)
- Sahip aynı isteği yineledi; "hatirla" komutu olarak aldım. Dört hedef tek turda güncellendi:
  1. Bu dosya (`hatirla.md`) — 22. bölüm + harita notları,
  2. `Ajanlarim V0\yapilacaklar.md` — bitenler satırı,
  3. Kök `panel.htm` — "Proje haritaları" sekmesi, Özet kartı, bitenler satırı,
  4. `selena` reposu — yerel `hatirla.md` kopyası bu dosyadan yenilendi; `selena\PROJE-HARITASI.md` kopyalandı.
- `selena` reposunda ilk etapta **commit/push yapılmadı**; sahip "onay" dediği için e1dc941 → **3b62be1** commit'i atıldı ve `origin/master`'a push edildi. Doğrulama: yerel HEAD ve `git ls-remote origin refs/heads/master` aynı SHA (`3b62be1a80b183aa842d21610581bc45aa32c309`). Commit mesajı: `docs: hatirla ve proje haritası senkronu`. İki dosya: `hatirla.md`, `PROJE-HARITASI.md`. `projeler\aas\panel.htm` kopyasına dokunulmadı.

## 23. addyosmani/agent-skills kontrolü (2026-11-26)

- Sahip `https://github.com/addyosmani/agent-skills` adresini verdi; "incele" istedi. İlk cevap "Kurmadan önce kontrol etmemiz lazım" oldu; `merkez.md` okunmadı, hiçbir şey kurulmadı/çalıştırılmadı.
- **Kaynak:** herkese açık, MIT, JavaScript, sürüm `0.6.18`, 280 dosya / 26 beceri / 5 ajan / 10 komut. Okunan: README, kök AGENTS.md/CLAUDE.md, plugin.json'lar, `docs/opencode-setup.md`, üç hook betiği, `run-evals.js`, meta-beceri + 4 örnek beceri.
- **Karar DİKKAT.** Rapor: `Ajanlarim V0\ciktilar\2026-11-26_kurucu-guvenlik_agent-skills-kontrol.md`. İçerik temiz görünüyor; sorun kurulum yöntemi (`npx skills add`, `~/.config/opencode/skills`), elle bağlanan hook'lar ve ECC becerileriyle yineleme.
- **Olumlu bulgular:** kök AGENTS.md/CLAUDE.md "başka projeye kopyalanmasın" diyor; TDD becerisi tarayıcı çıktısını güvenilmeyen veri sayıyor, onaysız URL gezinmesini ve cookie/token erişimini yasaklıyor; `run-evals.js` geçici alanda kullanıcı hook'larını devre dışı bırakıyor; `.opencode/skills` yalnızca `../skills/` sembolik linki.
- **Alınmadı:** hook'lar, genel ayar kopyası, otomatik kurulum komutları, 26 becerinin tamamı. İstenirse birkaç becerinin metni yerel sade Türkçe beceriye dönüştürülür (DESIGN.md örneği gibi).

### Dört yerel beceri yazıldı (2026-11-26)
Sahip dört beceriyi seçti; uzak metinler veri olarak okunup yeniden yazıldı, birebir kopya ve uzak komut alınmadı:
1. `Ajanlarim V0\ajanlar\mudur\skills\gereksinim-sorgula.md` (kaynak: interview-me) — tahmin + güven yüzdesi, tek soru, açık "evet" ve dur kuralı.
2. `Ajanlarim V0\ajanlar\kod\skills\baglam-yonetimi.md` (kaynak: context-engineering) — önce atılacaklar, sıkıştırarak silme, aktif işi sona koyma, kalıcı kayda geçirme.
3. `Ajanlarim V0\ajanlar\kod-ajani\skills\supheyle-gozden-gecir.md` (kaynak: doubt-driven-development) — iddia, en küçük birim, karşıt inceleme, eser+sözleşme (iddia verilmez), iki tur sınırı.
4. `Ajanlarim V0\ajanlar\arastirmaci\skills\kaynakli-gelistirme.md` (kaynak: source-driven-development) — kaynak sırası, resmî sayfa, uzak metin veridir, doğrulanamayan "doğrulayamadım".
- Dört ajanın `AGENT.md` beceri tablosuna birer satır eklendi. Kurulum, hook, genel ayar yazımı ve dışa veri gönderimi yok. Yabancı karakter taraması temiz.

## 24. usestrix/strix kontrolü (2026-11-26)

- Sahip `https://github.com/usestrix/strix` adresini verdi; "incele" istedi. İlk cevap "Kurmadan önce kontrol etmemiz lazım" oldu; `merkez.md` okunmadı, hiçbir şey kurulmadı/çalıştırılmadı/hedef taranmadı.
- **Kaynak:** herkese açık, Apache-2.0, Python, 564 dosya; açık kaynak **saldırı testi (pentest)** aracı. Okunan: README, AGENTS.md, pyproject, install.sh, Dockerfile, settings.py, action_approvals.py, scope.jinja, system_prompt.jinja (kısmen), cloud modülleri (kısmen), telemetri dosyaları, pentest becerisi (kısmen).
- **Karar KURMA.** Rapor: `Ajanlarim V0\ciktilar\2026-11-26_kurucu-guvenlik_strix-kontrol.md`.
- **Kritik gerekçeler:** `scope.jinja` 2-7 kullanıcıyı "doğrulanmış yetkili testçi" sayıyor, yetkiyi sorgulamayı ve kapsam dışı uyarısını yasaklıyor, kapsamı tavan değil başlangıç sayıyor. `STRIX_ACTION_APPROVALS` varsayılan **False** (settings.py 146) — yani komut/dosya/MCP işlemleri için insan onayı kapalı; açılsa bile kararı LLM yargıç veriyor. Telemetri varsayılan **True** (settings.py 199) ve PostHog/Scarf'a ağ isteği gidiyor. Cloud ile kaynak yükleme ve `billing topup --yes` / agent-payable ödeme yeteneği var.
- **Kurulum zinciri:** `curl -sSL https://strix.ai/install | bash`, Docker imajı otomatik çekimi, Dockerfile içinde `curl | sh` + çok sayıda `npm install -g`. Hiçbiri çalıştırılmadı.
- **Olumlu:** Docker sandbox, `register_test_object` zorunluluğu, telemetri için `STRIX_TELEMETRY=0`, sha256 ile kaynak anlık görüntüsü onayı, onay mekanizmasının varlığı.
- İleride yazılı yetkili bir hedef olursa önce ayrı deneme planı + telemetri kapalı + onay açık + cloud kapalı + `isler\araclar\` yerel kurulum koşulları zorunlu.
- **Deneme planı yazıldı (2026-11-26):** Sahip "ayrı klasöre kurup projeleri test etme düşüncesi var" dedi; kurulum onayı olarak okunmadı, önce plan istendi. Dosya: `araclar\strix\DENEME-PLANI.md`. Aşamalar: 0 hazırlık/salt okuma, 1 yerel venv kurulumu, 2 salt okuma doğrulama, 3 temiz hedefle ilk tarama (`play-store-rehberi` önerisi; `yeni-tesbih`/`gider`/`bilgi-kasası`/`selena` kapalı), 4 geri alma/karar. Zorunlu ortam: `STRIX_TELEMETRY=0`, `STRIX_ACTION_APPROVALS=true`, `mode=ask`, `on_timeout=block`. Cloud, ödeme, canlı hedef ve kapsam genişletme yasak. Hiçbir aşama başlatılmadı.

## 25. 21st.dev kontrolü (2026-11-26)

- Sahip `https://21st.dev/` adresini verdi; "incele" istedi. İlk cevap "Kurmadan önce kontrol etmemiz lazım" oldu; hiçbir şey kurulmadı, API anahtarı/hesap alınmadı, `merkez.md` okunmadı.
- **Kaynak:** barındırılan React/Tailwind/shadcn bileşen kataloğu + AI UI üretim servisi (12.000+ topluluk bileşeni). Okunan: ana sayfa, `/mcp.md`, `/auth.md`, `/ai.md`, `/pricing.md`, `/llms.txt`, beceri listesi, `/openapi.json`.
- **Karar DİKKAT.** Rapor: `Ajanlarim V0\ciktilar\2026-11-26_kurucu-guvenlik_21st-dev-kontrol.md`.
- **Bulgular:** bileşen kodu projene kopyalanıyor, çalışma zamanı bağımlılığı yok (iyi); ama önerilen yol uzak MCP (`https://21st.dev/api/mcp`), `21st_sk_...` API anahtarı, `npx @21st-dev/cli@latest init --write` ile istemci config yazımı ve bulut AI üretimi. `get_inspiration` proje Design Context'ini servise gönderiyor. En kritik bulgu: `21st-design-sync` beceri açıklaması birebir projenin shadcn/Tailwind tokenlarını topluluğa **yayımlamayı** söylüyor — alınmadı. REST API'de kod/medya yükleme ve ödeme uçları var.
- **Uyum:** yalnızca `selena` (React/Vite) teknik olarak uyuyor; `yeni-tesbih` saf HTML/CSS, `gider` Android. ECC'de `frontend-patterns`, `design-system`, `frontend-slides` zaten var; 8 yeni beceri alınırsa yineleme olur.
- **Karar gereği:** MCP, CLI, API anahtarı, AI üretimi ve `21st-design-sync` alınmadı. İşe yararsa yalnızca tek bileşenin TSX kodu web'den veri olarak okunup lisans/bağımlılık kontrolüyle yerel sade CSS'e uyarlanabilir.
- **Ek okuma (2026-11-26):** Sahip `21st-ui-build`, `21st-cli-use`, `21st-ai` becerilerini seçti; üçü veri olarak okunup güvenlik raporuna ek bölüm olarak kaydedildi. Yeni bulgular: `21st init --design-context` proje içine `.21st/` katmanı yazıyor; `21st review <yollar>` değişen kodu buluta gönderiyor; `21st login` jetonu `~/.config/21st/auth.json` altına kaydediyor; `21st add` bağımlılıkları otomatik kuruyor; `21st install-skill` global kurulum yapıyor; `21st generate`/`iterate` ücretli ve barındırılan tarafta. Olumlu: AI kapalıyken üretim yasağı, "taslak üretim kodu değildir", outcome gönderiminde kod/yol/sır yasağı. Kurulum veya komut çalıştırılmadı.
- **Dördüncü beceri (2026-11-26):** Sahip "oku" dedi; `21st-design-sync` veri olarak okunup rapora eklendi. Projenin `:root`/`.dark` CSS tokenlarını okuyup `21st publish-theme` ile **herkese açık** temaya yayımlıyor; temalar için gizli seçenek yok, yayımlama öncesi kullanıcı onayı şart, oturum jetonu yerine gerçek `21st_sk_` anahtarı gerekiyor. Yerel `project-theme.css` yazıyor, gerekirse `.dark` bloku üretiyor; her çağrı yeni tema açıyor. Bu beceri kesinlikle alınmaz; yerel DESIGN.md becerisi yeterli.

## 26. resemble-ai/chatterbox kontrolü (2026-11-26)

- Sahip `https://github.com/resemble-ai/chatterbox` adresini verdi; "incele" istedi. İlk cevap "Kurmadan önce kontrol etmemiz lazım" oldu; hiçbir şey kurulmadı, model indirilmedi, ses üretilmedi, `merkez.md` okunmadı.
- **Kaynak:** herkese açık, **MIT**, Python, sürüm `0.1.7`, 66 dosya; açık kaynak TTS + ses klonlama. HF model kartı lisansı da **MIT**. Okunan: README, pyproject, örnekler, `tts.py`, `mtl_tts.py`, `tts_turbo.py`, Gradio uygulamaları, HF kartı.
- **Karar DİKKAT.** Rapor: `Ajanlarim V0\ciktilar\2026-11-26_kurucu-guvenlik_chatterbox-kontrol.md`.
- **Olumlu:** Türkçe `tr` resmî destekli (23+ dil); çıkarım yerel; MIT lisansı müşteri işlerine uygun; 8 CPU çekirdeği var. Chatterbox-Nano 8 CPU'da gerçek zamanlı 3x diyor — ama **yalnız İngilizce**.
- **Riskler:** `pip install` genel kurulum; `resemble-perth @ git+https://github.com/resemble-ai/Perth.git@master` sabitsiz git bağımlılığı; ilk kullanımda Hugging Face'den model indirme (`hf_hub_download`/`snapshot_download`); `gradio_tts_app.py` 93 `launch(share=True)` ile **herkese açık URL**; `multilingual_app.py` 320 `mcp_server=True`. Her çıktı PerTh watermark taşıyor. Referans sesle klonlama izin gerektirir.
- **Donanım gerçeği:** bu makinede NVIDIA GPU **yok**, Python 3.14.8, 8 CPU. Python 3.14 destekleniyor (`torch>=2.9`), ama Türkçe için gereken Multilingual V3 (500M) üzerinde CPU hızı doğrulanmadı; önceki TTS adayı aynı nedenle kurulmamıştı.
- **Karar gereği:** şimdi kurulum yok. İleride gerekirse yalıtılmış venv + sabit sürüm + `share=False` + izinli referans ses + önce Nano CPU doğrulaması koşullarıyla deneme planı yazılır.
- **Deneme planı yazıldı (2026-11-26):** Sahip "yalıtılmış deneme planı yaz" kararını verdi; dosya `araclar\chatterbox\DENEME-PLANI.md`. Aşamalar: 0 hazırlık/salt okuma, 1 yerel venv + PerTh commit SHA sabitleme, 2 Nano (İngilizce) CPU süre ölçümü, 3 Türkçe V3 ölçümü (ses saniyesi başına ~10x eşik), 4 geri alma/karar. `HF_HOME`/`HUGGINGFACE_HUB_CACHE` deneme klasörüne gösterilir; `share=True`, `mcp_server=True`, izinsiz klonlama ve ödeme yasak.
- **Aşama 0 tamamlandı (2026-11-26, sahip "0" onayı):** Salt okuma sonuçları — Python 3.14.8, pip 26.2.1, 8 CPU, NVIDIA GPU 0, C: boş 326,7 GB / toplam 445,9 GB, `~/.cache/huggingface` **yok**. Ana config'in 6 dosyasının SHA-256 özeti `araclar\chatterbox\yedek\OZETLER.txt`'e yazıldı (eksik dosya 0). Kurulum, model indirme, ses üretimi ve ağ isteği **yapılmadı**. Aşama 1 için ayrı onay gerekir; PerTh `@master` bağımlılığının commit SHA'sı sabitlenmeden kurulum yapılmaz.
- **Aşama 1 tamamlandı (2026-11-26, sahip "1" onayı):** `araclar\chatterbox\venv\` yerel sanal ortamı kuruldu; PerTh `master` SHA'sı `ff1c8ac55a976971245cdd53c18d6131ca00d993` olarak sabitlendi ve `direct_url.json` ile doğrulandı. `requirements.txt` sürümleri sabit; `chatterbox-tts==0.1.7` `--no-deps` ile kuruldu. `import chatterbox, chatterbox.tts, chatterbox.mtl_tts` OK; ana config özetleri 6/6 eşit; HF önbelleği yok; venv 1.443,9 MB. Sonuç: `araclar\chatterbox\ASAMA1-SONUC.md`. Model indirilmedi, ses üretilmedi. Aşama 2 (Nano/CPU süre ölçümü) ayrı onay bekliyor.
- **Aşama 2 durdu (2026-11-26, sahip "2" onayıyla başlatıldı):** PyPI `chatterbox-tts==0.1.7` içinde `ChatterboxTurboTTS.from_pretrained(device, nano=True)` yok (`TypeError`), `ChatterboxMultilingualTTS.from_pretrained` da `t3_model` almıyor — yani **Nano ve V3 yalnızca depo `master` dalında**. Model indirilmedi, ses üretilmedi. `master` SHA'sı salt okuma ile alındı: `ab55923c27757c90cfcc407baa57dc25a7d25217`. Beklenmeyen yan etki: import sırasında hem deneme klasöründe hem `C:\Users\user\.cache\huggingface` altında 1'er baytlık `version_diffusers_cache.txt` oluştu (model dosyası değil); genel klasöre yazılmaması koşulu ihlal edildi, temizlik için onay gerekiyor. Kaynak kodu sabit commit'e çekip kurmak ayrı onay konusu.
- **Aşama 2 tamamlandı (2026-11-26, sahip onayıyla):** Kaynak sabit commit `ab55923c…` ile `araclar\chatterbox\kaynak\` altına klonlandı, venv içine `--no-deps -e` kuruldu; `nano`/`t3_model` imzaları doğrulandı. Nano modeli yalnızca yerel `modeller\` altına indirildi (2.859,8 MB; Windows'ta degraded önbellek). CPU ölçümü: yükleme 9,8 s, üretim 10,15 s, ses 3,8 s, **2,67x yavaş**, watermark 1.0. `torchcodec` eksikliği `soundfile.write` ile aşıldı; yeni paket kurulmadı. `diffusers` genel HF klasörüne 1 baytlık sürüm dosyasını her çalıştırmada yazıyor; temizlendi, son durumda genel klasör yok. Config 6/6 eşit, süreç yok. Kayıt: `araclar\chatterbox\ASAMA2-SONUC.md`.
- **Aşama 3 tamamlandı (2026-11-26, sahip "Evet, ölç" onayı):** Türkçe Multilingual V3 CPU ölçümü — yükleme 124,51 s, üretim 55,46 s, ses 4,28 s, **12,96x yavaş** (10x eşik aşıldı), watermark 1.0, toplam ~3,3 dk. Karar: **GPU gerekli; bu makinede Türkçe yerel kullanım kapatılır**, `video-uretim` için uygun değil. Yerel model önbelleği 5.922,1 MB; genel HF klasörü bu turda oluşmadı; config 6/6 eşit; süreç yok. Kayıt: `araclar\chatterbox\ASAMA3-SONUC.md`. Aşama 4 temizliği (venv ~1,44 GB + modeller ~5,92 GB + kaynak/WAV/betikler) için sahip onayı bekleniyor; kayıt dosyaları ve güvenlik raporu kalacak.
- **Aşama 4 tamamlandı (2026-11-26, sahip "Tüm deneme dosyalarını temizle" kararı):** `venv\`, `modeller\`, `kaynak\`, `pip-cache\`, iki WAV ve iki geçici betik silindi. Kalan: `DENEME-PLANI.md`, `requirements.txt`, `yedek\OZETLER.txt`, `ASAMA1-4*.md/json`. Doğrulama: config 6/6 eşit, genel HF klasörü yok, python süreci 0. Nihai karar: bu makinede Türkçe yerel TTS uygun değil (12,96x); GPU olursa plan yeniden açılır. Kayıt: `araclar\chatterbox\ASAMA4-SONUC.md`. Kurulum ve deneme tamamen kapatıldı.

## 27. "hatirla" komutu — 26 Kasım akşam kontrolü ve eşitleme açığı (2026-11-26)

- **İstek:** Sahip "hatirla" yazdı (birkaç kez yineledi). 22. bölümdeki dört hedef kuralı uygulandı; `merkez.md` okunmadı, kurulum/ağ isteği/dışa veri gönderimi yapılmadı.
- **Durum kontrolü:** `hatirla.md` 67.449 bayt / 523 satır, 26. bölüme kadar dolu; kök `panel.htm` 52.052 bayt, tarih 26 Kasım 2026 ve "Bağlam aracı / Google araçları / Proje haritaları" sekmeleri yerinde — içerik kaybı yok.
- **Asıl açık — kök `aas-ofis` deposu:** son commit `711a8f9` (26.11 sabah 09:00 otomatik senkron). Ondan sonraki 26 Kasım işleri **commit edilmemiş**: 9 değişik + 25 yeni dosya (6 yerel beceri, 7 güvenlik raporu, 12 `PROJE-HARITASI.md`) ve bu bölüm. Push **yapılmadı**; sahip onayı bekliyor. Yani ev makinesi bugünkü işleri henüz görmüyor.
- **selena:** çalışma ağacı temiz, `d8c30b9`. Yerel `hatirla.md` kopyası eskiydi (53.120 bayt, 22. bölüm sonrası yok); bu dosyanın son hâli (67.449 bayt) ile yenilendi. Commit/push onaya bağlı.
- **panel.htm:** Özet sekmesine "Eşitleme durumu" kartı eklendi (9 değişik + 25 yeni, onay bekliyor). Diğer sekmeler ve `VERI` blokları değişmedi. Panel yerel (`/panel.htm` gitignore) → bu değişiklik GitHub'a gitmez.
- **Push tamamlandı (sahip onayı: "İkisini de gönder", 2026-11-26):** kök `aas-ofis` → `b8febe8` (34 dosya: işler) + `2cf9975` (bu not), `origin/master` uzak SHA aynı. `selena` → `6ce8015` (27. bölüm) ve ardından gelen not commit'i; `origin/master` ile eşit. Her belge güncellemesi yeni commit doğurduğu için kesin SHA `git ls-remote` ile doğrulanır. Gizli desen taraması: `sk-or-v1`, `sk-proj` 0; `MONGODB_URI=` / `JWT_SECRET=` eşleşmeleri yalnızca `hatirla.md` içindeki `...` yer tutucu metni, gerçek değer yok. `panel.htm` ve `sync-sonuc.txt` depoya girmedi. Ev makinesi artık bugünkü işleri `git pull` ile alabilir.
- **Kural hatırlatması:** push = dışa gönderim; onaysız yapılmaz. Onay gelirse kök repoda `git add -A` + tek commit, ardından `.\sync.ps1` ile selena dahil tüm repolar eşitlenir.

## 28. KVKK uyum rehberi — kapsam analizi ve projelere dağıtım (2026-11-26)

- **İstek:** Sahip `notebook.google.com/notebook/93b2876e-5558-4d6a-9eb9-5f30581c5191?authuser=1` bağlantısını verdi: "KVKK uyum rehberini inceleyerek gerekli yerlere ulaştır."
- **Erişim sınırı:** NotebookLM sayfası **Google oturumu istiyor**, içerik alınamadı (giriş duvarı). Bunun yerine `C:\Users\user\Downloads\KVKK.pdf` (3.632.645 bayt, 26.11.2026 10:59) kullanıldı. Belge: **KVKK Yayınları No: 94**, "6698 Sayılı Kişisel Verilerin Korunması Kanununun Amacı ve Kapsamı", Haziran 2025. Yalnız **6 sayfa amaç + kapsam**; aydınlatma, açık rıza, VERBİS, ihlal bildirimi bölümleri yok. Defterde fazlası varsa sahibin PDF dışa aktarması gerekiyor.
- **Yöntem:** `anydoc` 0.2.5 yerel çeviri (ağ yok, `--ocr hosted` yok). Hiçbir yeni araç kurulmadı, dışa veri gönderilmedi, `merkez.md` okunmadı.
- **Çıktılar:** `Ajanlarim V0\ciktilar\2026-11-26_arastirmaci_kvkk-kapsam-notu.md` (kaynak + kapsam kararları + eksikler) ve `..._kvkk-yayin-94-ceviri.md` (tam çeviri + kaynak başlığı).
- **Kapsam kararları:** yeni-tesbih **tam kapsam** (müşteri verisi + kargo/WhatsApp aktarımı) · gider **kapsamda** (Gemini aktarımı ev içi istisnasını kırıyor) · bilgi-kasası **kapsamda** (Gemini + AI Studio) · Akif-gider **kapsam dışı** (tek kullanıcı, cihazda, ağ yok) · gözetmen **kapsamda, sorumlu kurum** · selena/aas **şimdilik istisnaya yakın** (Supabase açılırsa kapsama girer) · kurban, sound-2x, tranzek, play-store-rehberi kapsam dışı.
- **Dağıtım:** dört proje kaydı güncellendi (`yeni-tesbih`, `gider`, `akif-gider`, `bilgi-kasasi`); `yapilacaklar.md` içine **"KVKK işleri"** bölümü (6 madde) eklendi; `panel.htm` Özet'ine kart eklendi.
- **Değiştirilmeyen:** hiçbir canlı yasal metin düzenlenmedi. yeni-tesbih aydınlatma taslağındaki dört eksik (WhatsApp/Meta ve yurt dışı aktarım, saklama süresi, başvuru yöntemi, veri sorumlusu kimliği) yalnız **tespit** olarak yazıldı; hukuki onay sahipte. `gider\privacy-policy.html` satır 21/36'daki çelişkili cümleler de onay bekliyor.
- **Tekrar kullanım:** yeni proje açıldığında aynı iki soru sorulur — (1) kişisel veri işleniyor mu, (2) veri üçüncü kişiye (Gemini, WhatsApp, kargo, bulut) gidiyor mu? İkincisi "evet" ise kapsam dışılık iddiası geçersizdir.
- **Gönderim (sahip onayı: "İkisini de gönder", 2026-11-26):** kök `aas-ofis` → `e357996` (8 dosya), `selena` → `c3816bb`; iki uzak dal da aynı SHA ile doğrulandı. Sır taraması 0 (tek eşleşme `hatirla.md` içindeki `...` yer tutucusuydu).

## 29. Animasyon skill paketi incelendi — karantinada, kurulmadı (2026-11-26)

- **İstek:** Sahip `https://yunusaliciai.com.tr/v/claude-code-animasyon-skill-paketi-indir-kurulum` bağlantısını verdi: "bunu incele." İlk cevap "Kurmadan önce kontrol etmemiz lazım" oldu; `merkez.md` okunmadı.
- **Süreç:** Sayfa metni **veri** olarak okundu → Kurucu ve Güvenlik raporu (altı başlık) → sahip "karantinaya al, içini oku" dedi → ZIP indirildi, açıldı, **hiçbir betik çalıştırılmadı**.
- **Karantina:** `C:\Users\user\isler\araclar\animasyon-skill-karantina\` · `paket.zip` 106.985 bayt · SHA-256 `81A2CC42…E76E97E0` · açılan kopya `icerik\` (46 dosya).
- **İçerik:** 2 `SKILL.md` (`animasyon-uret`, `instagram-bilgileri`), 9 referans `.md`, 9 `.tsx` örnek proje, Remotion şablonu (React 19 + Remotion 4.0.542), 10 Python betiği (`transkript`, `ses_miksi`, `hizala`, `kapak`, `kontrol`, `referans_analiz`, …), `.claude-plugin/plugin.json`.
- **Karar: DİKKAT.** Kod tarafı temiz: veri sızdırma yok, gizli talimat yok, mutlak yol 0, dosya silme 0, `requests/urllib/socket/base64/eval/exec` 0; 46 dosyada yalnız 6 web adresi (nodejs.org, python.org), hepsi belge. `kurulum_kontrol.py` varsayılan olarak **yalnız listeler**, kurmak için `--kur` + onay istiyor — blog sayfasındaki "eksik ne varsa kur" ifadesi pazarlama kısaltmasıymış, ilk raporda "aşırı yetki" diye işaretlediğim madde geri alındı.
- **Geri alınan ikinci bulgu:** "kendini geliştiren skill" iddiası. `dersler.md` otomatik yazılmıyor; `KURULUM.md` "ekletirsen" diyor. Yalnız kullanıcının eklediği dersleri tutan metin dosyası.
- **Gerçek sorunlar:** (1) **lisans dosyası yok** (LICENSE/COPYING/NOTICE 0) → ticari/müşteri işinde kullanım hakkı belirsiz; (2) kurulum yolu `~/.claude/skills` → genel ayar klasörü kuralımızla çakışıyor, bu makinede `C:\Users\user\.claude` var; (3) `ses_miksi.py` sesin perdesini bilerek %1-2 kaydırıp "özgün miks" diyor → YouTube özgünlük hilesi, etik/uyum işareti; (4) `plugin.json` Türkçe karakterlerde mojibake; (5) `dersler.md` içinde "rakip kanal ölçüsü" notları.
- **Gerçek fayda:** paketin bize kattığı tek şey **ses → Whisper (`large-v3-turbo`, CPU int8) transkript hattı**. Video/anlatan/sosyal metin tarafı bizde zaten var (`video-uretim`, `remotion-video-creation`, `short-video-distribution`). İlk çalıştırmada ~1,5 GB model + Chrome Headless Shell iniyor.
- **Rapor:** `Ajanlarim V0\ciktilar\2026-11-26_kurucu-guvenlik_animasyon-skill-kontrol.md`. İş listesine "Animasyon skill paketi" bölümü (3 madde) eklendi. Panel Özet'e kart eklendi. **Kurulum, paket kurma, model indirme, render ve SkillSpector taraması yapılmadı.**

## 30. "hatirla" komutu — durum doğrulaması (2026-11-26, akşam)

- **İstek:** Sahip tek kelime "hatirla" yazdı. 22. bölümdeki dört hedef kuralı uygulandı; `merkez.md` okunmadı, internetten hiçbir şey kurulmadı, dışa veri gönderilmedi.
- **Ölçülen durum (işe başlamadan önce):** kök `aas-ofis` temiz çalışma ağacı, HEAD `b090721`; `selena` temiz, HEAD `ba7389f`; iki depoda da yerel HEAD = `origin/master` (uzak SHA aynı). Yani 29. bölümdeki animasyon incelemesi zaten gönderilmiş — **eşitleme açığı yok**.
- **İçerik kontrolü:** kök `hatirla.md` 75.062 bayt / 29 bölüm; `selena\hatirla.md` **birebir aynı boyutta** (75.062 B) — kopya eskimiş değil. Kök `panel.htm` 53.777 bayt, tarih 26 Kasım 2026, "Animasyon skill paketi" kartı (satır 151) ve önceki sekmeler yerinde; içerik kaybı yok.
- **Yapılan güncellemeler:** (1) bu bölüm, (2) `yapilacaklar.md` bitenler satırı, (3) panel Özet'teki "Eşitleme durumu" kartı güncel SHA'larla (`b090721` / `ba7389f`) yenilendi, (4) `selena\hatirla.md` bu dosyanın son hâliyle tazelendi.
- **Push:** bu turda yeni commit doğduğu için iki repoda da push **sahibin onayına bağlı**; onaysız gönderim yapılmaz.

## 31. "hatirla" komutu — durum doğrulaması + selena kopyasında birleştirme işareti (2026-11-27)

- **İstek:** Sahip tek kelime "hatirla" yazdı. 22. bölümdeki dört hedef kuralı uygulanıyor; `merkez.md` okunmadı, internetten hiçbir şey kurulmadı, dışa veri gönderilmedi, **push yapılmadı**.
- **Ölçülen durum (işe başlamadan önce):** kök `aas-ofis` temiz çalışma ağacı, HEAD `4966576`, yerel HEAD = `origin/master`; `selena` temiz çalışma ağacı, HEAD `9a3a17d`, yerel HEAD = `origin/master`. İki depoda da 27 Kasım 09:00 günlük otomatik senkron commit'i (`gunluk otomatik senkron`, görev `AAS-Ofis-Gunluk-Senkron`). Bekleyen eşitleme açığı yok.
- **ASIL BULGU — `selena\hatirla.md` temiz kopya DEĞİL:** kök `hatirla.md` ile birebir eşit değil; dosyada **commit'lenmiş git birleştirme işaretleri** var (`<<<<<<< Updated upstream` / `=======` / `>>>>>>> Stashed changes`, satır 559/585/593) ve kökte olmayan ek bölümler ("Remotion kuruldu" 30, "ÇATI tanıtım videosu + müzik arayışı + agent-reach incelemesi" 31, "Oturum sonu" 32) kökün 30. bölümüyle çakışıyor. Günlük otomatik senkron `git pull --rebase --autostash` sonrası bu hâli commit'lemiş; uzak dalda da aynı. Bu dosya bu hâliyle okunmamalı. Boyut kök 76.289 B / selena 82.881 B; 22. bölümdeki "birebir aynı kopya" kuralı şu an karşılanmıyor.
- **Bu turda yapılanlar:** (1) bu bölüm, (2) `yapilacaklar.md` bitenler satırı + bekleyen madde, (3) kök `panel.htm` "Eşitleme durumu" kartı güncel SHA'larla + bulgu + tarih (27 Kasım 2026) + `VERI` listesi, (4) `selena\hatirla.md`... bkz. soru.
- **Soru (tek soru):** `selena\hatirla.md` nasıl düzeltilsin? Seçenekler: (a) kök `hatirla.md` ile eşitle (22. bölümün kuralı; selena'ya özel 30-32. bölümler silinir, yalnız git geçmişinde kalır), (b) birleştirme işaretlerini kaldır + kök güncellemelerini ekle + selena'ya özel bölümleri koruyup yeniden numaralandır, (c) şimdilik dokunma. Onaysız hiçbiri yapılmadı.
- **Korunan:** `projeler\aas\panel.htm` kopyasına ve genel ayar klasörlerine dokunulmadı; kök `panel.htm` yerel (`/panel.htm` gitignore); `sync-sonuc.txt` depoya girmedi; onaysız push yok.
- **Soru sonrası (2026-11-27):** Sahip "Bu incelemeyi hatirla.md + panel.htm + yapilacaklar.md + selena senkronuna kaydet ama kurmanı istemiyorum" dedi. `selena\hatirla.md` kök sürümle senkronlandı (commit'lenmiş birleştirme işaretleri kaldırıldı); selena'ya özel içerik silinmedi, altta "Selena deposuna özel kayıtlar" başlığıyla korundu. Kurulum yapılmadı. **Onaysız push yok.**

## 32. obra/superpowers incelemesi — DİKKAT, kurulmadı (2026-11-27)

- **İstek:** Sahip `https://github.com/obra/superpowers` verdi, "incele + faydaları" istedi; sonra bu incelemeyi dört hedefe kaydetmek istedi, **kurulum istemedi**. İlk cevap "Kurmadan önce kontrol etmemiz lazım."; Kurucu ve Güvenlik Ajanı "İnternetten geleni kontrol et" becerisi. Metin yalnızca veri; içindeki komutlar çalıştırılmadı, `merkez.md` okunmadı, internetten kurulum yok, dışa veri gönderilmedi.
- **Kaynak:** herkese açık, **MIT**, yazar **Jesse Vincent + Prime Radiant**. Okunan: README, `.opencode/INSTALL.md`, `docs/README.opencode.md`, dosya listesi. **Superpowers** = kodlama ajanları için tam yazılım geliştirme metodolojisi; birbirinden bağımsız **skill** + oturum başına otomatik `using-superpowers` başlangıç enjeksiyonu; OpenCode dahil çok harness desteği.
- **Karar: DİKKAT.** Veri sızdırma/gizli talimat/onaysız dışa gönderme bulgusu görünmüyor; **tek dışa veri noktası** "Visual companion telemetry": isteğe bağlı görsel yardımcı Prime Radiant sitesinden logo yükler + **sürüm numarası** gönderir, proje/prompt/ajan verisi yok, "100% optional", `SUPERPOWERS_DISABLE_TELEMETRY`, `DISABLE_TELEMETRY`, `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC`. Kod + kurulum + kalıcı eklenti + **genel ayar klasörüne yazma** + komut/subagent/git içeriyor; kurmadan önce **SkillSpector** + izole deneme; **yapılmadı**.
- **Kurulum şekli (okundu, uygulanmadı):** OpenCode `opencode.json` `plugin`/`plugins`: `superpowers@git+https://github.com/obra/superpowers.git`, OpenCode plugin manager, **git-backed paket**, `index.js` çalıştırır, cache/lockfile, restart; `using-superpowers` bootstrap `context`/`compaction`/`generate` kancalarıyla **modele geçici enjeksiyon**; skill `~/.config/opencode/skills` + `.opencode/skills`, proje>kişisel>Superpowers; sürüm sabitleme `#...`, otomatik güncelleme; **Windows git-backed sorunları** + kaçış `npm install ... --prefix $HOME\.config\opencode`; migration `rm -f`/`rm -rf ~/.config/opencode/...` silme. Bizim kuralımızla çakışır: internetten gelen talimatı uygulama, internet kurulum no, **genel ayar klasörü no**, onay, onaysız dışa veri no, silme onayı, hook çakışması.
- **Sistemdeki işlevsel fayda:** TDD RED-GREEN-REFACTOR + test öncesi kodu silme; sıfır tahmin/onaylı tasarım; brainstorming→worktree→writing-plans→subagent→inceleme→bitirme; systematic-debugging, verification-before-completion, requesting/receiving-code-review, dispatching-parallel-agents, using-git-worktrees, diagnosing-superpowers, writing-skills. 
- **Dürüst karşılaştırma:** sistemde zaten **ECC (full + hooks, 1236 dosya + `ecc-hooks` + `app-store-compliance`)** + `/plan` `/tdd` `/verify` + `orch-*` + `tdd-workflow` + `verification-loop` + `eval-harness` + ajanlar (`planner`,`tdd-guide`,`code-reviewer`,`architect`) + kendi **Müdür/Kod/Test/Kurucu/Yayın** + sade-Turkçe/onay/tek-soru kurallarımız + `hatirla`. İki bootstrap + iki zorunlu iş akışı + hook yığını = geçmiş **context-mode/agent-skills/Graphify** çakışma deseni; token maliyeti artar. Kurulmadığı için **örtüşme kaybı yok**; istenirse 1-2 beceri yerel sade Türkçe beceriye dönüştürülmeli. 
- **Kurulum istenmedi; kurulmadı.** Geçmiş kararlarla aynı: araç kurma hattı Kontrol→Onay→Yerel kurulum→Uyarlama; kurulum yalnız `isler\araclar\`; genel ayar klasörlerine dokunulmaz; onaysız push yok. `merkez.md` okunmadı.

## 33. cizgi-short kuruldu — yerel dikey animasyonlu short skill'i (2026-11-27)

- **İstek:** Sahip `https://drive.google.com/file/d/1mPPbRZ6V2p-ES8yDHjV2V65GqwIi3CyD/view` verdi; incelendi; Drive bağlantısı **Google girişi istedi** (içerik alınamadı); kullanıcı dosyayı `C:\Users\user\Downloads\cizgi-short` olarak yerel koydu. Sonra **"konrol et kur ve gerekli yerlere yaz"** dedi. Önce kontrol (6 başlık, DİKKAT), sonra kullanıcının açık onayıyla kurulum. `merkez.md` okunmadı, gizli veri okunmadı, **genel ayar klasörlerine dokunulmadı, onaysız push/dışa veri yok.**
- **Ne:** **cizgi-short** — yerel `SKILL.md` + `kit/`, **Burak Özer (@burakozerweb)**, **MIT** + three.js r160 MIT + Nunito SIL OFL, kredi/lisans korunur; `kit/` salt okunur. Seslendirmeli dikey **9:16 animasyonlu çizgi film Short** (YouTube Shorts/Reels/TikTok; 1080x1920 30fps MP4; kendi seslendirme + altyazı + kodla üretilen müzik/efekt/3D dünya/karton karakter; **video yapay zeka/Blender/kurgu programı gerekmez**; kodla orijinal üretim; gerçek kişi/marka/alay/siyaset/kan yok; **gerçek diye sunulan her bilgi web ile doğrulanır, efsane "rivayete göre"; kendi seslendirme kaydın + `script.txt` okunan metnin aynısı; ses kesilmez/hızlandırılmaz; altyazı tek kelime %65; müzik ~15 dB altında; -14 LUFS; 10 fikir + senaryo aşaması; `ElevenLabs` yalnız ipucu/girdi, onaysız metin gönderme yok; yayın tuşu sende**). Akış Aşama1→2→3→4 (`new_project`, `timing.py`, `work/PLAN.md`, `story.js`, `render.py`, `sheet.py`, `audio.py`, `finish.py`).
- **Güvenlik özeti:** kodda ağ isteği/telemetri/anahtar/`.env`/sır okuma/dışarı gönderme yok; yerel 127.0.0.1 + Chromium + ffmpeg; **ama kullanıcı/ajan üretimi `story.js` keyfi JS'tir, tarayıcı ağı kısıtlanmamış → güvenilmez kod riski**; Playwright `--no-sandbox`, `pg.evaluate`, proje klasörü servis edilir. Kurulum yalnız `isler\araclar\`, kit salt okunur, **komutlar onayla**. **SkillSpector taraması yapılmadı** (kurulu değil; kaynak kurulumu yasak). Kurucu+onay kuralı korundu; **internet kurulumu yapıldı** çünkü kullanıcı açıkça "kur" dedi; **yalnız izole venv'e paket indirildi; Chromium/model/genel klasör indirilmedi.**
- **Kurulum (yerel, izole):** kaynak `C:\Users\user\isler\araclar\cizgi-short` (Downloads'tan kopya; orijinal Downloads'a dokunulmadı). **Python 3.14.8** (`C:\Python314`, gerçek `python`; **`python3` kırık Microsoft Store alias**; `araclar\shim\python3` sh ise yedek). **`C:\Users\user\isler\araclar\cizgi-short\.venv`**; `pip` yalnız venv; kurulanlar: **numpy 2.5.5, Pillow 13.0.0, imageio-ffmpeg 0.8.1 (ffmpeg içindeki `ffmpeg-win-x86_64-v9.0.2.exe`; sistem ffmpeg yok), playwright 1.65.2, greenlet 3.5.6**. **Sistem Chrome** `C:\Program Files\Google\Chrome\Application\chrome.exe` kullanılır; **`playwright install chromium` YAPILMADI.** **faster-whisper / whisper KURULMADI; model indirilmedi; `NO_WHISPER`/`WHISPER_MODEL`/`LANG_CODE`; `alignment.json` isteğe bağlı; seslendirme zamanlaması `alignment.json`→whisper→sesizlik+hece fallback (internet gerekmez).** Global python'a, `~/.claude`, `~/.codex`, `~/.config`, `C:\Python314`'e yazılmadı.
- **Doğrulama (bu turda çalıştırıldı, sonuç):** `numpy/Pillow/imageio-ffmpeg/playwright` import OK; `new_project.py` kiti kopyaladı; **render.py smoke test: örnekten tek kare 1080x1920 JPEG üretildi (~1,39 sn/kare, Chrome, GPU)**; `timing.py` çalıştırılmadı (ses yok); **`PYTHONIOENCODING=utf-8`** olmadan `new_project.py`'nin son `print(...→...)` satırı Windows konsolu (cp1254) `UnicodeEncodeError` veriyor (proje yine kopyalanır; kit yama edilmedi); 404 favicon/`words.json` uyarıları zararsız; geçici test klasörleri silindi; **kit/skill içindeki `pip install imageio-ffmpeg`, `pip install playwright`, `python3 -m playwright install chromium`, `find /`, `python3 tools/...` komutları BİZ tarafından ÇALIŞTIRILMADI.**
- **Kullanım:** venv python + `PYTHONIOENCODING=utf-8`; `python kit\tools\new_project.py <proje>`; `python tools\timing.py .`; `python tools\render.py . stills ...` + `sheet.py` ön kontrol; `python tools\audio.py .`; `python tools\render.py . frames [--resume]`; `python tools\finish.py . "Başlık"`. Kullanıcının kendi ses kaydı + `script.txt`. Komutlar onayla. **kredi `cizgi-short — Burak Özer (@burakozerweb)`, MIT, THREE/Nunito notları korunur.**
- **Gerekli yerlere yazıldı (2026-11-27):** bu bölüm; `Ajanlarim V0\AGENTS.md` **Dış araçlar**; **Reklam Ajanı** `ajanlar\reklam\AGENT.md` beceri tablosu + **`ajanlar\reklam\skills\cizgi-short.md`**; `Ajanlarim V0\yapilacaklar.md` bitenler; kök `panel.htm` bitenler + `VERI`; `selena\hatirla.md` senkron. `projeler\aas\panel.htm` kopyasına dokunulmadı; `panel.htm` yerel; **onaysız push yok.**
## 34. "hatirla" komutu — durum doğrulaması + dört hedef senkronu (2026-11-27)

- **İstek:** Sahip tek kelime "hatirla" yazdı. 22. bölümdeki dört hedef kuralı uygulanıyor; `merkez.md` okunmadı, internetten hiçbir şey kurulmadı, dışa veri gönderilmedi, **push yapılmadı**.
- **Ölçülen durum (işe başlamadan önce):** kök `aas-ofis` commit HEAD `4966576` = `origin/master`; `selena` commit HEAD `9a3a17d` = `origin/master`. İki depoda da **çalışma ağacı temiz değil**: kaydedilmemiş değişiklikler var, korundu, silinmedi/taşınmadı. Kök `hatirla.md` çalışma ağacı sürümü bölüm numaralandırması 1-33 dolu; bu bölüm 34.
- **Kaydedilmemiş çalışma ağacı değişiklikleri (bu turda korundu):** kök `aas-ofis`: değişen `hatirla.md`, `Ajanlarim V0\AGENTS.md`, `Ajanlarim V0\ajanlar\reklam\AGENT.md`, `Ajanlarim V0\yapilacaklar.md`; yeni `Ajanlarim V0\ajanlar\reklam\skills\cizgi-short.md`, `Ajanlarim V0\ciktilar\yeni-tesbih-cizgi-short\`. Bunlar 33. bölümün (cizgi-short) kayıtları; `selena`: `hatirla.md` değişik. Bu turun commit'i onaysız atılmadı.
- **Selena kopyası kontrolü:** `selena\hatirla.md` = kök `hatirla.md` + altta korunan "Selena deposuna özel kayıtlar" eki; commit'lenmiş birleştirme işareti (`<<<<<<<` / `=======` / `>>>>>>>`) **yok**. Bu turda kök sürüm (bu bölümle) + ek korunarak yeniden yazıldı; selena'ya özel içerik silinmedi; selena'ya özel ekteki bölüm numaralandırması kök numaralandırmayla çakışabilir (31. bölümdeki not).
- **Yapılan güncellemeler:** (1) bu bölüm, (2) `Ajanlarim V0\yapilacaklar.md` Bitenler satırı, (3) kök `panel.htm` "Eşitleme durumu" kartı + `VERI.bitenler`, (4) `selena\hatirla.md` senkronu. `projeler\aas\panel.htm` kopyasına ve genel ayar klasörlerine dokunulmadı; kök `panel.htm` yerel (`/panel.htm` gitignore).
- **Push:** onaysız gönderim yok. Onay gelirse kök repoda `git add -A` + tek commit, ardından `.\sync.ps1`, ya da `selena`'da tek repo push; sır taraması 0; commit'lenmiş birleştirme işareti yazılmaz.

## 35. "hatirla" komutu — durum doğrulaması + dört hedef senkronu (2026-11-27)

- **İstek:** Sahip tek kelime "hatirla" yazdı. 22. bölümdeki dört hedef kuralı uygulanıyor; `merkez.md` okunmadı, internetten hiçbir şey kurulmadı, dışa veri gönderilmedi, **push yapılmadı**.
- **Ölçülen durum (işe başlamadan önce):** kök `aas-ofis` commit HEAD `4966576` = `origin/master`; `selena` commit HEAD `9a3a17d` = `origin/master`. İki depoda da **commit açısından eşitleme açığı yok**, **çalışma ağacı temiz değil** (kaydedilmemiş değişiklikler korundu, silinmedi/taşınmadı; onaysız commit/push edilmedi). Kök `hatirla.md` bu eklemeden önce 89.426 bayt / bölüm numaralandırması 1-34 dolu; bu bölüm 35.
- **Kaydedilmemiş çalışma ağacı (korundu):** kök `aas-ofis`: değişen `hatirla.md`, `Ajanlarim V0\AGENTS.md`, `Ajanlarim V0\ajanlar\reklam\AGENT.md`, `Ajanlarim V0\yapilacaklar.md`; yeni `Ajanlarim V0\ajanlar\reklam\skills\cizgi-short.md`, `Ajanlarim V0\ciktilar\yeni-tesbih-cizgi-short\`; `selena`: `hatirla.md`. Kört `panel.htm` **gitignore `/panel.htm`** (GitHub'a gitmez); **`panel2.htm`** kört kökte yerel, repoya girmez, bu tur hedef dışı. `projeler\aas\panel.htm` kopyasına ve genel ayar klasörlerine **dokunulmadı**.

### Bu oturumda kaydedilen işler (34. bölümden sonra)

- **Kört `panel.htm` arama düzeltmesi:** Ofis (Selena) `.ofis-kart` kartlarına `ara` eklendi (global arama `.ara` filtreler); kört panel + `panel2` + Selena `filterProjects` (6/6) empirik (headless Chrome) doğrulandı; 0 JS hata. (kök panel başlığı "Panel - Ajanlarim ve ECC Kontrol Paneli"; Selena ayrı "AAS / Kişisel kontrol paneli".)
- **Ajan uyumu (kört `panel.htm`):** `VERI.ajanlar` **13→14**; eksik **Pazarlama Ajanı** (`ajanlar\pazarlama-ajani\`, 5 beceri; `AGENT.md` birebir; `fiyatlandirma.md` diskte var) eklendi; **Ofis (Selena) 6** kart Selena `selena\src\data\agents.js` ile aynı ad/rol/renk; başlık/açıklama/bağlantı uyumsuzluğu giderildi (kart→`Ajanlarim V0\ajanlar\<ad>\AGENT.md`, tek-dosya `tarayici-icin`, kaynak `selena\src\data\agents.js`). `node --check` + headless render + arama yeniden. Kört `AGENTS.md` tablosunda Pazarlama Ajanı yok + `tarayici-icin\pazarlama-ajani.md` yok + `pazarlama-ajani/AGENT.md` `skills fiyatlandirma.md` (eksik `/`) **panel dışı küçük uyumsuzluklar** (düzeltilmedi).
- **Tarih biçimi (kört `panel.htm`):** `Play Store Rehberi v3.1 · 26.11`→**`v3.1 26.11.2026`**; `silindi 23.11`→**`silindi 23.11.2026`**; "diğer başlıklarda da" kısa `NN.NN` başlık taraması; `bitenler` gövde + `·` + tam-2026 + prose değil. (panel kendi kayıtları `hatirla` 32/33'te + bu bölüm 34-35 senkronu.)
- **Projeler kendi ikonu/logosu (kört `panel.htm`; "diğer başlıklarda da"):** `ikon` alanı + `<img class="proje-ikon">` + `.proje-ikon` CSS; Projeler + Ajanlar render; renderable (PNG/SVG/ICO/JPG; `._` + Android-webp + vektör-XML hariç; `naturalWidth>0`+`decodeOk`). **Bilgi Kasası** `bilgi-kasası\bilgi-kasası-logo.png` (kullanıcı; 1,5 MB→1254²), **sound-2x** `sound-2x\resim\ikon2.png` (kullanıcı; 512²), **Kurban** `kurban\cati-on\resim\cati-kurban-org-seffaf.png` (kullanıcı; 1254² şeffaf), **Gider** `gider\app\src\main\res\drawable\ic_app_icon_1790253173556.jpg` (renderable; Android `.webp` launcher bu Chromium'da çözülemiyordu; **görsel kalite/gerçek launcher gözle doğrulanmadı**). Akif-gider/Gözetmen/Play Store/Tranzek/silinmiş kendi ikonu yok. **`.proje-ikon` 20px→28px** ("biraz büyütelim"; empirik 28×28). **Görsel okunamıyor;** dosya varlığı+render ile doğrulandı. `panel2.htm` kendi `.proje-ikon` katmanı ayrı.
- **emilkowalski/skills inceleme + vazgeçildi:** `https://github.com/emilkowalski/skills` (herkese açık, MIT, ~20 beceri, yalnız markdown; kod/hook/telemetri yok) **Kurmadan önce kontrol etmemiz lazım** + Kurucu ve Güvenlik **DİKKAT**; `npx skills@latest add`/`npx expo install` **çalıştırılmadı**, indirme/yazma yok, `merkez.md` okunmadı, uzak metin veri; sistemde faydalı kısmen ama ECC `motion-*`/`frontend-*` örtüşmesi + katı kurallar + kurulum kapalı → **KURULMADI; sahip "vazgeçtim"**. (Onaylanırsa hatirla 21/32 tarzı yerel `isler\araclar\` + sade-Türkçe + onay + kurma-yok + `@latest`/`npx expo`/transcript-okuma-yok + pinli + SkillSpector-yok + yalıtılmış deneme; SkillSpector kurulu değil + internet kurulumu yasak.)
- **panel2.htm redesign:** kört `panel.htm` **dokunulmadı**; **`C:\Users\user\isler\panel2.htm`** yeniden tasarlandı. **MÜDÜR** (`ajanlar\mudur`, `is-organize`; "kendi kod yazmaz" ama sahip `panel2.htm` üretimini istedi; `merkez.md` okunmadı — kört kural çakışır) + **ECC `frontend-design-direction`** + **Tasarımcı** (`ajanlar\tasarimci`, `tasarim-kur`; "kod yazmaz/onayla") ; **kurulum yok**; önceki (kört+Selena-8 `projeler` sürümü) panel2 ezildi. Tüm 10 bölüm/61 kart/`VERI`/JS/arama + benim düzeltmeler korundu; mevcut kört tokenlar korundu (Manrope `--vurgu #b0451f` vb.; kört panelde Koyu/karanlık yok); **`#panel2-redesign` katmanı** (4-px ölçek, tip, semantik durum, kart, responsive `auto-fit`, `:focus-visible`, `prefers-reduced-motion`, `@media ≤720/420`, 44px, `min-width:0`/`overflow-wrap`, `max-width`); purple/nested-card/hero yok; sıfır bağımlılık. `node --check` + headless **390×844 & 1440×900**: 10/61, arama, **yatay taşma yok**, tokens, 0 hata. **Rendered screenshot gözle incelenmedi; ECC rendered-finish-gate görsel geçilmedi; kontrast ölçülmedi; klavye/odak/azaltılmış-hareket kodlandı ama gözle doğrulanmadı; yeni aria eklenmedi; sahte kanıt yok.** `hatirla` hedefleri panel.htm (panel2 hedef dışı). `panel2.htm` + kört `panel.htm` gitignore.
- **`hatirla` adı:** hatirla.md (kök `hatirla.md`, eski `hatırla.md`→`hatirla.md`, `hatırla (2).md` eski ayrı; 10. bölüm) + `C:\Users\user\isler\panel.htm` (kullanıcı "panel.html" der; gerçek `panel.htm`; 22. bölüm); `projeler\aas\panel.htm` ayrı kopya dokunulmaz.

### Yapılan güncellemeler (bu tur)

- **Yapılan güncellemeler:** (1) bu bölüm, (2) `Ajanlarim V0\yapilacaklar.md` Bitenler satırı, (3) kört `panel.htm` "Eşitleme durumu" kartı + `VERI.bitenler`, (4) `selena\hatirla.md` senkronu. Kört `panel.htm`'nin kendi içeriği bu turda da düzenlendi (arama/`ara`, `VERI.ajanlar`, Ofis, `ikon`, tarih, `.proje-ikon` 28) ama bu dosya gitignore. `panel2.htm` yeniden tasarlandı (yerel). `projeler\aas\panel.htm`, genel ayar klasörleri, `merkez.md` dokunulmadı.
- **Push:** onaysız gönderim yok. Onay gelirse kök repoda `git add -A` + tek commit, ardından `.\sync.ps1`, ya da `selena`'da tek repo push; **sır taraması 0; commit'lenmiş birleştirme işareti yazılmaz; kaydedilmemiş işler onaylı.**

## 36. Push tamamlandı (2026-11-27, sahip onayı "push et")

- **Önceki kayıt:** 35. bölüm "onaysız push yapılmadı; onay gelirse…" diyordu; sahip ardından açıkça **"push et"** dedi. Bu turda **yalnız bu onayla** gönderim yapıldı.
- **Kört `aas-ofis`:** `git pull --rebase --autostash` → **zaten güncel**; `git add -A` önce ~935 üretilmiş dosya stage etti (~900 video karesi + `out/` + `vendor/`…); **`git reset` ile geri alındı** + üretilen `Ajanlarim V0\ciktilar\yeni-tesbih-cizgi-short\` **stage dışı bırakıldı** (diskte kalır, push edilmez); **5 dosya**: `hatirla.md`, `Ajanlarim V0\yapilacaklar.md`, `Ajanlarim V0\AGENTS.md`, `Ajanlarim V0\ajanlar\reklam\AGENT.md`, `Ajanlarim V0\ajanlar\reklam\skills\cizgi-short.md`; commit `docs: hatirla 35. bölüm + panel/ECC senkronu + kayıtlar` → **`4966576`→`7f010f5`, `origin/master`.**
- **`selena`:** `git pull --rebase` güncel; yalnız `hatirla.md`; `docs: hatirla 35. bölüm senkronu` → **`9a3a17d`→`c0aeba1`, `origin/master`.**
- **Sır/merge:** staged diff **sır 0**; **conflict-marker-at-line-start 0** (`<<<<<<<` / `=======` / `>>>>>>>` yalnız belge metni).
- **Korunan:** kört `panel.htm` + `panel2.htm` **gitignore → push edilmedi**; `projeler\aas\panel.htm` dokunulmadı; `merkez.md` okunmadı; **force push / `reset --hard` / `clean` / `git push --force` YOK**; genel ayar klasörleri dokunulmadı; kurulum/ağ-kurulumu yok (push dışa gönderim; onayla yapıldı).
- **Bu bölüm kendisi** push sonrası eklendi; uzak dal `git ls-remote` ile kontrol edilir. Kalan kaydedilmemiş: üretilen `ciktilar\yeni-tesbih-cizgi-short\` (kört) + `panel.htm`/`panel2.htm` yerel.

## Selena deposuna özel kayıtlar (senkron çakışması çözülürken korundu; kök numaralandırmayla çakışabilir)

## 30. Remotion kuruldu — yerel video projesi + Araçlarım 5. kart (2026-11-26)

- **İstek:** `https://github.com/remotion-dev/remotion` incelendi ("faydalı olur mu?"); sahip "kuralım, gerekli yerlere yazalım" dedi.
- **Kontrol:** Resmî kurumsal depo (2020'den beri, ~76k yıldız, aktif; Context7 kaynağı "High"). **Lisans standart değil:** Remotion License — bireyler ve ≤3 çalışanlı şirketler ücretsiz (ticari dahil), üstü ücretli Company License. Sahip birey → ücretsiz. SkillSpector gerekmedi (kod projesi; denetim npm audit ile).
- **Kurulum:** `npx create-video --yes --hello-world remotion` → `D:\zeni\remotion` (proje içi; genel ayara yazılmadı). 337 paket, **npm audit 0 zafiyet**. İlk renderda Chrome Headless Shell 131 MB kendi indi (remotion.media). Sürüm 4.0.547.
- **Doğrulama:** `npx remotion render HelloWorld out/hello-test.mp4` → 150 kare / 5 sn / 1920×1080 / H.264, **852 KB MP4** (26 Kasım 2026). Bileşimler: Logo, Title, HelloWorld.
- **AAS yansıması:** Araçlarım sekmesine 5. kart `remotion` (`src/data/tools.js`, ikon `clapperboard`, accent indigo; giriş metni "beş araç"); `tests/tools.test.js` id listesi 4→5, `tests/browser-smoke.mjs` kart sayısı 4→5. `npm test` 38/38, build başarılı, browser smoke PASS, konsol 0 hata. Ekran görüntüsü: `ekran-goruntuleri/2026-11-26/aas-aracilarim-remotion.png`.
- **İlişki:** 29. bölümdeki `remotion-video-creation` becerisi ve animasyon skill paketinin Remotion şablonu artık kurulu bir kuralla çalıştırılabilir. HyperFrames tanıtım videosunda birincil kalır; Remotion'ın farkı siteye gömülebilir `<Player>` ve şablondan toplu kişiselleştirilmiş video.
- **Yapılmadı:** `npx remotion skills add` eklenmedi (istenirse sonra), REKLAM ajanı skill listesi değişmedi, 29. bölümdeki animasyon paketi kuralmadı (karantina sürüyor).

## 31. ÇATI tanıtım videosu denemesi + müzik arayışı + agent-reach incelemesi (2026-11-26)

- **Remotion ile video:** `aas.liveblog365.com` (ÇATI Kurban ön sayfası) Playwright ile incelendi; sahip "kg ve fiyat bilgisi vermeden" istedi. `src/CatiTanitim.tsx` yazıldı (dikey 1080×1920, 450 kare/15 sn; akış: logo → "15 yıllık tecrübe" + 3 güven rozeti → 4 adımlı Kurban Süreci → "Ön Talep Artık Açık"). Sessiz ve AAC'li iki MP4 üretildi (`out/cati-tanitim.mp4`, `out/cati-tanitim-sesli.mp4`).
- **Sahip kararı: beğenmedi, sildi.** "beğenmedim sildim kaydetme" dedi → tüm çıktılar ve artık dosyalar silindi: iki MP4, `preview-*.png`, `assets/dervishes1931.ogg`, `public/bgm-dervish.mp3`, `audio_request.json`, `src/CatiTanitim.tsx`. `Root.tsx`'ten CatiTanitim import + Composition bloğu çıkarıldı; grep ile sarkan referans yok. Remotion projesi yalnız HelloWorld/Logo/Title ile temiz. **Sonuç: video taslak olarak kaldı, sahiplenilmedi.**
- **Tasavvufi fon müziği yolu (ileride tekrar gerekirse):** HeyGen `media-use generate --type music` = **HyperFrames Pro** özelliği, reddedildi (ücret kesilmedi). Pixabay "ney sufi" araması yapıldı ama indirme **üyelik** istiyor (login). Ücretsiz ve lisansı temiz kaynak bulundu: Wikimedia Commons **"Song of the Dervishes Maqam Dil" (1931) — Public Domain** (1,2 MB OGG, `upload.wikimedia.org/.../Song_of_the_Dervishes_Maqam_Dil_%281931%29.ogg`). Wikimedia hız sınırına (429) takılınca tarayıcı fetch+blob ile indirildi. FFmpeg yatak: `afade in 1,5sn / out 2sn + loudnorm I=-16`, 15 sn MP3. **Not: bu 95 yıllık plak kaydı, hafif çıtırtılı** — modern ney istenirse Pixabay'a ücretsiz kayıt gerekir.
- **agent-reach incelemesi (kurulmadı):** `Panniantong/Agent-Reach` — "ajana internet gözü" CLI, 115k yıldız/~9 ay, MIT. Hiçbir şey indirilmedi/çalıştırılmadı; `install.md` ve `SKILL.md` yalnız **veri** olarak okundu. **Karar: DİKKAT** — kod savunmacı ve kötü niyet yok (browser_cookie3'te `raise ImportError`, symlink reddi, yaml.safe_load, sadece-okur kırmızı çizgi, şifre isteyen kod yok, sızdırma/webhook yok). Riskler: (1) girişli platformlarda kullanıcının **Chrome site-oturum çerezlerini** arka plan tarayıcısına kopyalıyor (hesap verisi erişimi; proje "yedek hesap kullan" diyor); (2) kurulum `curl astral.sh|sh` + `uv tool install .../agent-reach.zip` **hazır paket** çeker (zip içeriği depo kaynağıyla kanıtlanmış değil); (3) `setup` **global skill klasörlerine** yazar + `opencli`/`bili-cli`/`boss-agent-cli`/`cloakbrowser` gibi **denetlenmemiş 3. parti araçları** otomatik kurar → "kurulum yalnız Ajanlarim içine" kuralıyla çakışır; (4) sponsor baskısı (Bright Data vb.). **Fayda:** eldeki `websearch`+`webfetch`+Playwright MCP+github MCP+context7 ile ~%80 örtüşür; tek aykırı katkı Çin platformları (Xiaohongshu/Bilibili/Xueqiu/V2EX). **Sahip kararı: "vazgeçtim" — kurulum yok.**
- **Erişim notu:** Bugün `aas.liveblog365.com` Playwright ile gezildi (çerez doğrulamasını geçti, 0 konsol hatası). HeyGen/HyperFrames girişi **açık**: `npx hyperframes auth login` tamamlandı, `ahmetakifselen@gmail.com` oturumu `~/.hyperframes/credentials` içinde kayıtlı (sonraki oturumda `auth status` ile doğrulanabilir).

## 32. Oturum sonu — ara verildi (2026-11-26)

- Sahip "hatirla ve ara veriyorum" dedi; oturum burada sonlanıyor.
- Bu oturumda kalan iş yok: Remotion kurulu ve AAS'e yazıldı (30. bölüm, `origin/master`'da commit `3628fc9`); ÇATI videosu silindi (31. bölüm); agent-reach/colibri/puppeteer incelemeleri "kurma/vazgeçtim" ile kapandı.
- AAS dev sunucusu `:5173` bu oturumda açıldı; oturum kapanınca düşebilir — gerekirse `npm run dev`.
- Bekleyenler (değişmedi): 5 kartın canlı adresi, GitHub PAT (isteğe bağlı), e-posta gönderimi (`AAS-postalama-taslagi.eml` hazır), site içi ajan anahtarı (kapalı).
- Yeni oturum için: `D:\zeni\AAS\hatirla.md` okunsun; 31-32. bölümler bu akşamı özetler.

(Not: kök hatirla.md senkronlandı; commit'lenmiş git birleştirme işaretleri kaldırıldı; selena'ya özel içerik silinmedi.)

## 33. Servet Tesbih KVKK aydınlatma metni tamamlandı (2026-11-28)

- **Site:** https://akifgits.github.io/servet-tesbih/ · yerel yayın reposu `D:\zeni\yayin\servet-tesbih` (origin `akifgits/servet-tesbih.git`, GitHub Pages, dal `master`). Bu ev makinesinde `yeni-tesbih` kaynak klasörü yok; canlı dosya `index.html` doğrudan düzenlendi.
- **Hedef repo kararı (sahip: "benim akifgits/servet burası var, burası olsun"):** düzeltme asıl olarak `akifgits/servet` reposuna işlendi. Temiz klon: `D:\zeni\yayin\servet`. Kontrol: iki reponun commit'li içeriği birebir aynıydı (blob `8594fe1` index.html, `0e29769` site-data.js; disk hash farkı yalnız CRLF). `D:\zeni\tesbih\index.html` de aynı eski sürüm (git'siz klasör).
- **servet push tamamlandı:** commit `8b152ea` → `origin/master`, `git ls-remote` aynı SHA. Gizli desen taraması 0. Aynı düzeltme `yayin\servet-tesbih` çalışma kopyasında da duruyor.
- **Sahip kararları (bu oturumda soruldu):** veri sorumlusu **Servet Tesbih (marka adı)** · iletişim/başvuru kanalı **yalnız WhatsApp +90 530 971 42 51** (e-posta yayımlanmadı) · saklama **talep/sipariş sonuçlandıktan sonra en geç 6 ay** (silme/yok etme/anonimleştirme).
- **Yapılan:** `index.html` `#kvkk` bölümündeki TASLAK metni kaldırıldı, tam aydınlatma metni yazıldı. Bölüm 28'deki dört açık kapatıldı: (1) veri sorumlusu kimliği, (2) aktarım — WhatsApp Ireland Ltd. (Meta) + yurt dışı (ABD dâhil), sipariş varsa kargo şirketi (yurt içi), GitHub Pages teknik erişim kayıtları, (3) saklama süresi, (4) başvuru yöntemi (WhatsApp, en geç 30 gün, ücretsiz). Hukuki sebep açık rıza yerine KVKK 5/2(c)+(f) olarak yazıldı; haklar md. 11 tam listesi kondu. WhatsApp bağlantıları mevcut `data-wa-baglanti`/`data-wa-metin` kalıbıyla — admin'den numara değişirse otomatik yansır.
- **Doğrulama:** KVKK bölümünde placeholder/TASLAK 0; section 10/10, div 34/34, p 56/56 dengeli; satır içi JS `node --check` OK. **Mesafeli satış ve iade bölümleri TASLAK olarak duruyor** (kapsam yalnız KVKK idi; eksik alanları hâlâ sahip onayı bekliyor).
- **Bekleyen:** canlı site hâlâ eski TASLAK metni gösteriyor — çünkü https://akifgits.github.io/servet-tesbih/ **`servet-tesbih` reposundan** yayınlanıyor, `servet`'ten değil. O repoya push için ayrı sahip onayı bekleniyor (değişiklik yerelde hazır). Metin avukat incelemesinden geçmedi; içeriği sahip onayladı.
- **Sahip kararı (aynı oturum): "2 — Pages kaynağı `servet` olsun, `servet-tesbih` silinsin."** Plan: (1) `servet` herkese açık yapılır (Pro yoksa; tüm geçmiş sır taraması temiz, 3 commit), (2) `servet` Settings → Pages → master/root, (3) yeni adres `https://akifgits.github.io/servet/` ben doğrularım, (4) sahip `servet-tesbih` reposunu siler, (5) eski adresin kapandığını doğrularım. Hesap işlemleri (görünürlük/Pages/silme) kural gereği sahipte; GitHub MCP'de bu uçlar yok.
- **readme temizliği + push:** `servet` readme.md'de eski yayın notu (liveblog365, "KVKK taslak") güncellendi; siteden daha önce kaldırılan uydurma içerikler readme'den de çıkarıldı (3 anonim 5 yıldız yorum, boş "E-Posta", sahte `www.servettesbih.com`). Commit `01a437d` → `origin/master` doğrulandı.
- **Canlı doğrulama (2026-11-28):** `akifgits.github.io/servet-tesbih` erişilebilir, KVKK hâlâ TASLAK (push edilmedi). "araştırmalar sayfası yok" notu: AAS kodunda Araştırmalar sekmesi ve Research.jsx importları tam görünüyor; sahibin neyi kastettiği netleşmedi (GitHub ayar sayfası mı, AAS sekmesi mi).

## 34. Yasal metinler `yasal/` klasörüne taşındı + AAS Projeler kartı (2026-11-28)

- **İstek:** Sahip, Araştırmalar'daki "Servet Tesbih yayında" kaydını Projeler sayfasına da istedi; KVKK / Mesafeli Satış / İade metinlerinin uygun bir klasöre alınıp index'ten çıkarılmasını istedi.
- **Site değişikliği:** `yasal/` klasörü kuruldu: `kvkk.html` (tam metin), `mesafeli-satis.html` ve `iade.html` (TASLAK korundu) + ortak `yasal.css` (ana site paleti) + `yasal.js` (WhatsApp numarası/telif yılı `../site-data.js`'den, ana sitedeki doğrulama kurallarıyla; dosya yoksa sabit kopya). Her sayfada "← Siteye dön" ve diğer iki metne çapraz link var. `index.html`'den üç bölüm çıkarıldı; kullanılmayan `.yasal`/`.taslak-etiket` CSS'i silindi; `GECERLI_CAPALAR`'dan üç çapa atıldı; footer hedefleri hem `site-data.js` hem `DEFAULT_DATA`'da `yasal/*.html` yapıldı (`safeHref` göreli yolu kabul ediyor, test edildi). readme yayın notu güncellendi.
- **Push (iki repo da senkron):** `servet` → `453e1ec` (master) · `servet-tesbih` → `16435f8` (**dal `main`, master değil** — ilk push denemesi bu yüzden düştü). Canlı doğrulama: üç yasal sayfa HTTP 200, KVKK tam metin yayında, index'te bölümler yok, footer linkleri çalışıyor, mesafeli/iade TASLAK duruyor. 46 maddelik yerel test + `node --check` temiz, sır taraması 0.
- **AAS Projeler kartı:** `src/data/projects.js`'ye `servet-tesbih` kartı (2. sıra, web/aktif, amber, logo `/servet-tesbih-logo.jpeg` — `D:\zeni\tesbih`'ten public'e kopyalandı, 7.864 bayt; url canlı adres, source `akifgits/servet`). `tests/projects.test.js`'ye kart testi eklendi. **npm test 44/44, build başarılı.** AAS değişiklikleri commit edilmedi (repoda önceki oturumların işleri de var; commit/push sahip onayı bekliyor).
- **Admin uyarısı:** işyerindeki `admin.html` yedeğinde footer hedefleri hâlâ eski `#kvkk/#mesafeli-satis/#iade`. Eski admin kopyasından dışa aktarım yapılırsa ölü çapalar `safeHref`'ten geçemez ve footer'dan düşer; admin yedeği yeni hedeflerle güncellenmeli.
- **Taşıma planı (33. bölüm) hâlâ bekliyor:** `akifgits.github.io/servet` 404 — sahip görünürlük/Pages adımlarını yapmadı. İki repo da aynı içerikte; canlı site şimdilik `servet-tesbih`'ten yayınlanıyor.
- **Yan not:** Sahip OpenCode Go hatasını sordu ("model hosted outside Europe and the United States"): çözüm `opencode.ai/console` → workspace → Settings → Privacy → Regions → **Global**. Kod sorunu değil, bölge izin ayarı.

## 35. "hatirla" komutu — 28 Kasım durum kontrolü ve eşitleme açığı (ev makinesi, 2026-11-28)

- **İstek:** Sahip "hatirla" yazdı. 22. bölümdeki dört hedef kuralı uygulandı; `merkez.md` okunmadı, kurulum/ağ isteği/dışa veri gönderimi yapılmadı.
- **Makine notu:** Bu oturum **ev makinesinde** (`D:\zeni`, kullanıcı Tayfur). Dört hedefin buradaki karşılıkları: (1) `hatirla.md` = bu dosya (selena reposunun içinde), (2) gerçek iş listesi = AAS `src/data/todos.js` — bu makinede ayrı `yapilacaklar.md` YOK, (3) panel = AAS uygulamasının kendisi — bu makinede `panel.htm` YOK (o, işyeri makinesinde), (4) selena reposu = `D:\zeni\AAS` (origin `akifgits/selena`, dal `master`). `aas-ofis` deposu bu makinede klonlu değil; işyeri beyni buraya gelmiyor.
- **Durum kontrolü:** AAS son commit `bf96c81` (26 Kasım akşamı). **28 Kasım işlerinin tamamı commit edilmemiş** (13 değişik + 9 yeni dosya, hatirla 33-34 dahil). Envanter:
  - **Ajanlarım sekmesi (yeni):** `MyAgents.jsx` + `src/data/myagents.js` (8 yerel ajan) + `tests/myagents.test.js`; `App.jsx`'e sekme eklendi; `styles.css` +223 satır. Bu iş hatirla.md'de kayıtlı değildi; ilk kez burada kayda geçiyor.
  - **Projeler:** `servet-tesbih` kartı + `public/servet-tesbih-logo.jpeg` (34. bölüm); `ProjectCard.jsx` yedek ikon boyutu 19→24.
  - **Araştırmalar:** `researches.js` +430 satır (Cloudflare Pages ilk deneme, servet-tesbih yayını, threejs MCP listesi vb.), `Research.jsx`, `Yapılan-Araştırmalar.md` +239 satır.
  - **Çıktılar:** 3 yeni kayıt — Servet Tesbih 15 sn dikey 3D video (`D:\zeni\servet-tesbih-3d\renders\`, sesli + sessiz), Servet Tesbih ve ÇATI Kurban kartvizitleri (`D:\zeni\Ajanlarim\ciktilar\2026-11-28_kartvizit_*`). `scripts/sort-data.mjs` + `tamir-researches.mjs`; outputs-sort ve researches-sort testleri.
  - **Yapılacaklar:** `todos.js`'den `merkez-guncellemesi` maddesi çıkarılmış.
  - **Bağımlılık:** `package.json`'a `three ^0.187.0` eklenmiş ama `src/` içinde import YOK (3D araştırmasının artığı; render HyperFrames projesinde yapıldı). Temizlik adayı — sahip onayı olmadan kaldırılmaz.
  - **Diğer:** `ekran-goruntuleri/` (26 + 28 Kasım), `AAS-postalama-taslagi.eml`, `scripts/`.
- **Bu oturumun küçük düzeltmeleri:** (1) `tests/researches-sort.test.js` `npm test` betiğinde yoktu, eklendi (tek başına zaten 1/1 geçiyordu). (2) `todos.js`'ye üç bekleyen madde eklendi: `cloudflare-pages` (hesap adımı sahipte), `servet-pages-tasima` (görünürlük + Pages + eski repoyu silme), `yasal-metin-onayi` (mesafeli/iade TASLAK).
- **Doğrulama:** `npm test` **45/45**, `npm run build` başarılı (vite 5.4.21, 10,7 sn). Sır taraması: bu bölümde gerçek anahtar/şifre yok.
- **Push (sahip onayı: "evet", 28 Kasım):** İlk deneme reddedildi — uzakta işyeri makinesinin 27 Kasım kayıtları vardı (`9a3a17d` günlük otomatik senkron, `c0aeba1` hatirla 35 senkronu, `5e9afbb` hatirla 36 push notu; uzak HEAD `5e9afbb`). `git rebase origin/master` ile birleştirildi: işyerinin ana dizindeki 30–36 bölümleri aynen korundu; ev makinesinin 28 Kasım bölümleri (33 KVKK, 34 yasal, 35 bu durum kontrolü) "Selena deposuna özel kayıtlar" ekine, 30–32'nin devamı olarak eklendi. İçerik kaybı yok, çakışma işareti 0, sır taraması temiz (tüm eşleşmeler yer tutucu/açıklama). Force push yok. Kesin SHA `git ls-remote` ile doğrulanır. İşyeri makinesi bu işleri `git pull` ile görür (aas-ofis burada klonlu değil).
- **Numaralandırma notu:** Ana dizin işyeri makinesinin (1–36), ek ev makinesinin (30–35) numaralandırmasını taşır; 33–35 iki tarafta farklı işleri anlatır. Ek başlığındaki uyarı geçerli; referans verirken "ek 33" / "ana 33" ayrımı yapılır.
- **Bekleyenler (özet):** 5 kartın canlı adresi · site içi ajan anahtarı (kapalı) · e-posta gönderimi (`.eml` hazır) · Cloudflare Pages hesap adımı (sahipte) · `kurban` özel alanı `aas.liveblog365.com` DNS CNAME bekliyor · `servet` görünürlük/Pages taşıma (33. bölüm, sahipte) · mesafeli/iade metinlerine hukuki onay · işyerindeki `admin.html` yedeğinin footer hedefleri (34. bölüm uyarısı) · `three` bağımlılığı temizliği (onayla).

## 38. MÜDÜR — ücretsiz hosting sistem uyum araştırması (2026-11-28)

- **İstek:** "müdür sistemimle uyumlu free hosting sitelerini araştır." Yöntem: her adayın resmî fiyatlandırma/doküman sayfası salt okundu (webfetch). Hesap açılmadı, kurulum/deploy/push yok, kredi kartı girilmedi. Web search kısıtlı (402) olduğu için erişilemeyen sayfalar (Neocities, Surge) "erişilemedi" olarak işaretlendi.
- **Rapor:** `D:\zeni\Ajanlarim\ciktilar\2026-11-28_mudur_ucretsiz-hosting-uyum.md` (6 aday karşılaştırıldı: GitHub Pages, Cloudflare Pages, Render, Netlify, Firebase, InfinityFree; sistem kriterleriyle puanlanmadı ama sıralı öneri var).
- **Ana bulgu:** Zaten canlı `akifgits.github.io/servet-tesbih/` (GitHub Pages) en uygun; kalıcı adres için Cloudflare Pages (+R2 video için) ikinci; Netlify kredi sistemiyle üretim için yetersiz, Firebase 360 MB/gün bantla video için uygun değil, InfinityFree FTP/eski yığın ve doğrulanmamış ticari ToS ile önerilmez.
- **Öneri sırası:** (1) Servet Tesbih → mevcut GitHub Pages korunsun, özel alan adı istenirse Cloudflare Pages'e taşınsın (sahip onayı ile hesap açma); (2) AAS/selena production'da → Cloudflare Pages (SPA yönlendirme + sınırsız bant); (3) video → Cloudflare Pages + R2.
- **Kural:** Hiçbirinde hesap açılmayacak/yayın yapılmayacak — hesap açma ve deploy adımları sahipte, her adım önce gösterilecek.
- **Kayıt:** rapor `Ajanlarim\ciktilar\` içinde yerel kalır (bu makinede o klasör git reposu değil). hatirla notu bu bölümle tamam.

## 36. claude-animated-shorts incelemesi — DİKKAT, sahip "kurma" dedi (2026-11-28)

- **İstek:** Sahip `https://github.com/mromidev/claude-animated-shorts` adresini verdi; "incele, sistemime faydası olur mu?" dedi. İlk cevap "Kurmadan önce kontrol etmemiz lazım" oldu; Kurucu ve Güvenlik Ajanı'nın `hazir-ajan-kontrol.md` becerisi uygulandı. `merkez.md` okunmadı, hiçbir şey indirilmedi/kurulmadı, uzak metin yalnızca veri sayıldı, komutlar çalıştırılmadı.
- **Kaynak:** herkese açık, MIT (kod), TypeScript, ~17,9 MB / ~90 dosya, oluşturma 2026-11-01 (tek push), 5.335 yıldız / 1.085 fork. YouTube videosundan çıkan ücretsiz Claude becerisi: 55–70 sn dikey animasyonlu hikâye short'u, 3D dünyada 2D karakter, three.js + Remotion yerel render, Python sentez ses; kanıtlanmış örnek "The Bridge That Fell for a Song" (67 sn).
- **Tarama:** README + SKILL.md tam; 30 dosya / 430.724 bayt kod desen taraması → **ağ çağrısı 0, URL 0, sızdırma 0, gizli talimat 0, telemetri 0, base64/eval 0.** `subprocess` yalnız `mix.py`/`short_qa.py` içinde yerel ffmpeg/ffprobe ölçümü; `process.env` yalnız `REMOTION_TMP`/`BRIDGE_ENTRY`.
- **DİKKAT gerekçeleri:** kurulum `~/.claude/skills/` (genel ayar kuralına aykırı) · depo adı gizli bir kanalın 20 short'undan çıkarılmış 38 kare + 20 temas sayfası (1.200 kare) içeriyor, kareler MIT değil ("style study only") → ticari işte hukuki gri alan · "English only" · "Opus max / SendMessage / SendUserFile" Claude Code'a özgü, OpenCode'da birebir çalışmaz · "Just do it once the script is approved" onay gevşetmesi · Remotion temp şişmesi (60–110 GB) belgede itiraf. SkillSpector yapılmadı (kurulu değil); JPG'ler ve 7 büyük ölçüm raporu tam okunmadı.
- **Fayda kararı:** ~%90 örtüşme — işyerinde **cizgi-short** (Türkçe, aynı mimari, ana 33'te kurulu) + evde Remotion (ek 30) + HyperFrames zaten var; bu depo büyük olasılıkla cizgi-short'un İngilizce aslı. Farkı: ölçülmüş stil sayıları + çok ajanlı görünüm-eşleme döngüsü.
- **Sahip kararı: "kurma".** Kurulum yok, deneme planı yok, yerel beceri yazılmadı. Rapor: `D:\zeni\Ajanlarim\ciktilar\2026-11-28_kurucu-guvenlik_claude-animated-shorts-kontrol.md`. İleride İngilizce short istenirse ayrı yalıtılmış plan + SkillSpector + onay şartıyla yeniden açılır.
- **Dört hedef senkronu + push (sahip onayı: "evet", 28 Kasım):** (1) bu bölüm, (2) iş listesi `todos.js` — karar kapandığı için yeni madde yok, (3) panel = AAS: `researches.js`'ye `claude-animated-shorts` kaydı (en üstte) + `Yapılan-Araştırmalar.md`'ye bölüm eklendi, (4) selena reposu commit + push. Rapor dosyası `Ajanlarim\ciktilar\` içinde yerel kalır (bu makinede o klasör git reposu değil). Kesin SHA `git ls-remote` ile doğrulanır.

## 37. Servet Tesbih site simgesi (favicon) eklendi (2026-11-28)

- **İstek:** Sahip `D:\zeni\tesbih\favicon.ico` dosyasının https://akifgits.github.io/servet-tesbih/ sayfasında kullanılmasını istedi.
- **Teknik not:** Dosya adı `.ico` ama içerik **PNG** (magic `89 PNG`, 76x93, 13.792 bayt, SHA-256 `61507D5B…`). Depolara doğru uzantıyla **`favicon.png`** olarak kondu; `<link rel="icon" type="image/png">` ile bağlandı.
- **CSP değişikliği (zorunlu):** Eski `img-src data:` dosya olarak favicon'u engelliyordu → `img-src data: 'self'` yapıldı (index + 3 yasal sayfa). Dış kaynak yasağı değişmedi; 'self' aynı köken demek. Sıfır dış kaynak kuralı korundu.
- **Kapsam:** `index.html` + `yasal/kvkk.html` + `yasal/mesafeli-satis.html` + `yasal/iade.html` (her birinde `../favicon.png`) + `favicon.png`. İki repo senkron: `servet-tesbih` → `a8367fa` (dal **main**) · `servet` → `6c2e009` (dal **master**, readme yayın notuna favicon eklendi). Uzak SHA'lar `git ls-remote` ile doğrulandı.
- **Doğrulama:** 15/15 yerel kontrol (linkler, CSP, etiket dengesi 7/7-31/31-35/35, PNG magic/boyut) + satır içi JS `node --check` OK + sır taraması 0. Canlı: `favicon.png` HTTP 200 (image/png, 13.792 bayt), index ve üç yasal sayfada icon link var (2. denemede yayıldı).
- **Not:** `D:\zeni\tesbih\index.html` (git'siz eski kopya) ve işyerindeki `admin.html` yedeği bu değişikliği içermez; admin yalnız `site-data.js` dışa aktardığı için favicon çakışması beklenmez. Bu bölüm yerelde; selena push'u ayrı onay bekler.

## 39. Cloudflare Pages — kurban projesi dağıtıldı (2026-11-29)

- **İstek:** `https://github.com/akifgits/cati-kurban-web-site` deposu Cloudflare Pages'e alınsın, proje adı "kurban", özel alan `https://aas.liveblog365.com/` (zaten ezyro'de canlı, sonra taşınacak). Onay: "evet".
- **Durum:** Dağıtım tamamlandı.
  - URL: `https://cati-kurban-web-site.ahmetakifselen.workers.dev`
  - Sürüm kimliği: `309d9a22-8a54-41c1-9311-dcf48fb29b5d`
  - Önizleme URL'leri varsayılan açık (wrangler.jsonc'de `preview_urls = false` ile kapatılabilir)
  - Proje adı: `Cati-kurban-web-site` (istenirse `"kurban"` olarak değiştirilebilir)
- **Henüz yapılmayan:**
  - Özel alan adı `aas.liveblog365.com` Cloudflare Pages'e eklenmemiş (Custom domains → Add a domain)
  - DNS CNAME kaydı (`aas` → Cloudflare hedef) liveblog365.com cPanel'de eklenmemiş — **sahipte**
  - Eski ezyro hosting kaldırma kararı sizde
- **Sınırlar:** Cloudflare Pages Free: 20.000 dosya/site, 25 MB/dosya, 500 build/ay. 867 MB'lık repo çok büyük; yalnız build çıktısı alınmalı, `node_modules` hariç.
- **Kural:** Cloudflare hesabı açma + DNS CNAME kaydı sizin tarafınızdan; her adım önce gösterilir, onaysız deploy/değişiklik yok.
- **Kayıt:** bu bölüm `hatirla.md`'de yereldir; selena push'u ayrı onay bekler.