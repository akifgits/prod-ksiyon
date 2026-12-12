# Site testleri — ÇATI Kurban uçtan uca akış testi

`ckurban-akis-testi.mjs`, siteye gerçek ekrandaki akışla girip baştan sona
deneme yapan test aracıdır. Ping (erişim kontrolü) değildir; kayıt oluşturur,
satış ve ödeme yapar, raporları karşılaştırır ve tutarsızlıkları raporlar.

## Ne yapar?

1. Yönetici hesabıyla giriş yapar, aktif dönemi ve bölgeyi alır; başlangıç
   değerlerini kaydeder (toplam tahsilat, satılan hisse, bekleyen bakiye,
   ödeme hareketleri toplamı, bölge ödeneni, muhasebe geliri).
2. **Müşteri kaydı** oluşturur (`TEST AKIS MUSTERI …`) ve geri okunabildiğini
   doğrular.
3. **Hayvan kaydı** oluşturur (`TEST-…` küpe no, küçükbaş, 1 hisse).
4. **Hisse satışı** yapar: 7.000 TL bedel, 3.000 TL kısmi ödeme.
   Özet ve borçlu listesinin 4.000 TL kalanı doğru gösterdiğini denetler.
5. **Kalan ödemeyi** alır (4.000 TL), hissenin `Odendi` olduğunu denetler.
6. **Makbuzu** açar: toplam ödenen, kalan ve ödeme geçmişi (2 kayıt) tutarlı mı?
7. **Raporları** karşılaştırır: özet (tahsilat/satılan/bekleyen), ödeme
   hareketleri, borçlu listesi, bölge özeti, muhasebe geliri, hayvan detayı.
8. **Olumsuz kontroller:** dolu hisseye tekrar satış, fazla ödeme ve hasta
   hayvana satış reddediliyor mu?
9. **Temizlik:** satış iptali → hayvan silme → müşteri silme; ardından her
   şeyin başlangıç değerine döndüğünü (muhasebe geliri dahil) denetler.

Sonuç konsola ve `raporlar/` klasörüne Markdown + JSON raporu olarak yazılır.
Şifre ve oturum anahtarı rapora girmez.

## Güvenlik kuralları

- Canlı siteye test verisi yazmak için `CKURBAN_CANLI_TEST=evet` şarttır;
  yoksa araç hiçbir istek atmadan durur.
- Oluşturulan her kayıt `TEST` işaretlidir; test sonunda silinir. Kayıtlar
  silinse de denetim izi (audit log) kalır — bu normaldir.
- Giriş hesabı, hayvan ekleyip silebilen **yönetici (admin)** olmalıdır.
  Saha hesabıyla hayvan kaydı adımı çalışmaz.
- Şifre sohbete yazılmaz; yalnız kendi PowerShell oturumundaki ortam
  değişkenine girilir.

## Çalıştırma (PowerShell)

```powershell
cd D:\zeni\AAS\site-testleri
$env:CKURBAN_EMAIL = "hesap@ornek.com"
$env:CKURBAN_SIFRE = "********"
$env:CKURBAN_CANLI_TEST = "evet"
node .\ckurban-akis-testi.mjs
```

Yerel kopyada çalıştırmak için `$env:CKURBAN_URL="http://127.0.0.1:8080"`
eklenir (yerel adreslerde canlı onayı gerekmez).

Çıkış kodları: `0` hepsi geçti · `1` en az bir kontrol kaldı · `2` test koşulamadı
(onay/şifre/ağ sorunu).

## Öneri

Mümkünse test, gerçek satışların yoğun olmadığı bir anda koşulmalıdır:
başlangıç/bitiş karşılaştırmaları arada gerçek ödeme girilirse sapabilir
ve o sapma raporu yanıltabilir.
