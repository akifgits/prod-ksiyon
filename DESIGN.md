# AI Production Studio — Tasarım Yönü

## Karar kaydı

| Kriter | Karar |
| --- | --- |
| Amaç | Proje brief'ini alan ve 12 uzman yapay zekâ ajanıyla dijital prodüksiyon planı üreten yerel masaüstü web arayüzü |
| Kullanıcı | Tek kullanıcı, masaüstü odaklı; ilk bakışta brief, tür, hedef süre, durum ve eylem görülür |
| Ton | Teknik, sakin, endüstriyel — "prodüksiyon kontrol merkezi", landing page değil |
| Renk paleti | Turuncu (`#ea580c`), Krem (`#fdfaf5`), Yeşil (`#166534`) |
| Kısıtlar | React 18 + Vite 5, CSS custom properties, WCAG 2.2 AA, masaüstü odaklı (mobil responsive yok), harici font yok |
| Marka | `resim/ai-production-studio-logo.jpg` (favicon, üst çubuk ve kart ikonu; 48 px üzerinde büyütülmüyor) |

## Renk gerekçesi

- **Turuncu** (`#ea580c`) — ana vurgu, Müdür Ajan, eylem düğmeleri, aktif sekme
- **Krem** (`#fdfaf5`) — zemin/rengi, kartların arka planı
- **Yeşil** (`#166534`) — aktif durum, onay, tamamlanmış görev, kalite kontrol

Zemin krem açık (`#fdfaf5`), yüzey kırık beyaz (`#ffffff`), metin mürekkep (`#1c262c`). Koyu tema aynı rolleri korur; sadece değerler değişir. Mor gradyan, cam efekti, dekoratif blob kullanılmadı.

## Tipografi ve ritim

- Gövde: sistem sans-serif. Etiket, numara, durum ve alt bilgi: mono.
- Boşluk ölçeği: 6 / 8 / 12 / 14 / 18 / 26 / 40 px.
- Kart yarıçapı 14 px, buton 9 px. Gereksiz yuvarlaklık yok.

## Ajan organizasyonu (12)

Sistemde bir Müdür Ajan ve ona bağlı 11 uzman ajan bulunur. Toplam 12.

| # | Ajan | Rol | Edinilen beceriler (sorumluluklar) |
|---|---|---|---|
| 1 | Müdür Ajan / Production Director | Yönetici · Orkestra | Brief analizi, görev dağıtımı, sonuç birleştirme, kullanıcı onayı yönetimi |
| 2 | Yaratıcı Yönetmen | Konsept · Yaratıcılık | Konsept, hedef kitle ve yaratıcı yaklaşım belirleme |
| 3 | Senaryo Yazarı | Yazım · İçerik | Senaryo, diyalog ve anlatıcı metni hazırlama |
| 4 | Storyboard Uzmanı | Görsel plan | Sahne sırası, kamera açları ve storyboard açıklamaları |
| 5 | Görsel Yönetmen | Görsel kimlik | Renk, ışık, kompozisyon ve görsel kimlik tanımlama |
| 6 | Karakter Tasarımcısı | Karakter · Animasyon | Karakter özellikleri ve sahneler arası görsel devamlılık |
| 7 | Video Yönetmeni | Video · Üretim | Video sahneleri ve üretim prompt'ları |
| 8 | Animasyon Yönetmeni | 2D/3D · Hareket | 2D/3D animasyon ve hareket tasarımı planlama |
| 9 | Ses Yönetmeni | Ses · Müzik | Seslendirme, müzik ve ses efektleri planlama |
| 10 | Kurgu Uzmanı | Montaj · Çıktı | Montaj akışı, süreler, geçişler ve çıktı düzeni |
| 11 | Pazarlama Uzmanı | Platform · Tanıtım | Platforma uygun format, başlık ve tanıtım metinleri |
| 12 | Kalite Kontrol Uzmanı | Kalite · Denetim | Görsel, ses, dil ve teknik kalite kontrolü |

## İş akışı (hibrit)

Kullanıcı proje brief'i → Müdür Ajan → Yaratıcı Yönetmen → Senaryo Yazarı → Storyboard Uzmanı → (Görsel Yönetmen + Karakter Tasarımcısı) → Video Yönetmeni → Animasyon Yönetmeni → Ses Yönetmeni → Kurgu Uzmanı → Pazarlama Uzmanı → Kalite Kontrol → Müdür Ajan (sonuç birleştirme) → Kullanıcı onayı ve revizyon.

## Durumlar

| Durum | Karşılık |
| --- | --- |
| Yükleme | 3 iskelet kart, `aria-busy` |
| Boş | Açıklama + "Yeni prodüksiyon başlat" eylemi |
| Hata | Yerel veriye düşüş + uyarı şeridi |
| Kısmi | Yerel liste + uyarı |
| Başarı | Plan listesi + sonuç sayısı |

## Erişilebilirlik

- "İçeriğe geç" skip link, semantik `main` / `section` / `article`.
- Filtrelerde `aria-pressed`, detay düğmesinde `aria-expanded`.
- Görünür `:focus-visible` halkası, `prefers-reduced-motion` desteği.
- Durum noktası yalnızca renkle değil, metinle de ifade ediliyor.

## Not: Hisse / Fiyat

V1.0 kapsamında **hisse ve fiyat alanları kullanılmaz**. Herhangi bir hisse veya fiyat değeri arayüzde gösterilmez, formda veya kartta karşılık gelen bir alan yoktur.
