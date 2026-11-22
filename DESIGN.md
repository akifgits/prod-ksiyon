# AAS / Kontrol Paneli — Tasarım Yönü

## Karar kaydı

| Kriter | Karar |
| --- | --- |
| Amaç | Sahip olduğu mobil uygulamaları, web sayfalarını ve araçları tarayıp doğrudan açmak |
| Kullanıcı | Kişisel, tekrar eden kullanım; ilk bakışta başlık + tür + durum + eylem görülür |
| Ton | Teknik, sakin, rafine — "kontrol paneli", landing page değil |
| Ayırt edici detay | Kart üstünde 3 px tür çizgisi, mono numara ve durum noktası; kart içinde kart yok |
| Kısıtlar | React 18 + Vite 5, CSS custom properties, WCAG 2.2 AA, mobil/desktop, harici font yok |
| Marka | `resim/aas-ikon.jpg` (60×60 px) — favicon, üst çubuk ve kart ikonu; 48 px üzerinde büyütülmüyor |
| ÇATI logosu | `resim/cati-kurban-org-seffaf.png` (1254×1254, 1,5 MB) canlı siteden indirildi; `public/cati-kurban-logo.png` olarak 128×128 / 28 KB'a optimize edilip kartta kullanılıyor |
| Bilgi Kasası | PWA ikonu `https://bilgi-kasa.ai.studio/pwa-512x512.png` → `resim/bilgi-kasa-pwa-512.png` (512×512) ve `public/bilgi-kasa-logo.png` (128×128 / 31 KB) |

## Renk gerekçesi

Tek renk hakimiyetinden kaçınmak için dört bağımsız ton kullanıldı:

- **Teal** (`#0f766e`) — web / aktif durum
- **Amber** (`#a15c00`) — mobil / geliştiriliyor
- **Indigo** (`#3f4bb5`) — araç kartları
- **Rose** (`#a83c53`) — ikincil web kartları
- **Green** (`#166534`) — ÇATI Kurban ön sayfası (kaynak sitedeki brand-800 ile aynı)

Zemin sıcak açık gri (`#f6f5f1`), yüzey kırık beyaz (`#fffefa`), metin mürekkep (`#1c262c`). Koyu tema aynı rolleri korur; sadece değerler değişir. Mor gradyan, cam efekti, dekoratif blob kullanılmadı.

## Tipografi ve ritim

- Gövde: sistem sans-serif. Etiket, numara, durum ve alt bilgi: mono.
- Boşluk ölçeği: 6 / 8 / 12 / 14 / 18 / 26 / 40 px.
- Kart yarıçapı 14 px, buton 9 px. Gereksiz yuvarlaklık yok.

## Durumlar

| Durum | Karşılık |
| --- | --- |
| Yükleme | 3 iskelet kart, `aria-busy` |
| Boş | Açıklama + "Filtreleri temizle" eylemi |
| Hata | Supabase erişilemezse sarı uyarı şeridi + yerel veriye düşüş |
| Kısmi | Supabase boş dönerse yerel liste + uyarı |
| Başarı | Kart listesi + sonuç sayısı |
| İzin | Gömülü kimlik bilgisi yok; Supabase okuma anahtarı `.env` içinde tutulur |

## Erişilebilirlik

- "İçeriğe geç" skip link, semantik `main` / `section` / `article`.
- Filtrelerde `aria-pressed`, detay düğmesinde `aria-expanded`.
- Görünür `:focus-visible` halkası, `prefers-reduced-motion` desteği.
- Durum noktası yalnızca renkle değil, metinle de ifade ediliyor.
