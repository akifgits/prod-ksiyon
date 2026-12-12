#!/usr/bin/env node
/**
 * ÇATI Kurban — uçtan uca akış testi
 * ---------------------------------------------------------------------------
 * Siteye yönetici hesabıyla girer, TEST işaretli kayıtlarla şu akışı dener:
 *   müşteri kaydı → hayvan kaydı → hisse satışı (kısmi ödeme) → kalan ödeme
 *   → makbuz → rapor tutarlılıkları (özet, ödeme hareketleri, borçlular,
 *   bölge özeti, muhasebe) → olumsuz kontroller (dolu hisseye satış, fazla
 *   ödeme, hasta hayvana satış) → temizlik (satış iptali, hayvan ve müşteri
 *   silme) → başlangıç değerlerine dönüş kontrolü.
 * Sonuçlar konsola ve `raporlar/` klasörüne Markdown + JSON raporu olarak
 * yazılır. Şifre ve oturum anahtarı rapora GİRMEZ.
 *
 * Güvenlik:
 *   - Canlı siteye (localhost dışı) test verisi yazmak için
 *     CKURBAN_CANLI_TEST=evet şarttır; yoksa hiçbir istek atılmadan durur.
 *   - E-posta/şifre yalnız ortam değişkenlerinden okunur (sohbete yazılmaz).
 *   - Oluşturulan her kayıt TEST işaretlidir ve denemede sonunda silinir.
 *     Kayıtlar silinse de denetim izi (audit log) kalır; bu normaldir.
 *
 * Kullanım (PowerShell):
 *   $env:CKURBAN_EMAIL="hesap@ornek.com"
 *   $env:CKURBAN_SIFRE="********"
 *   $env:CKURBAN_CANLI_TEST="evet"        # canlı sitede çalışacaksan
 *   node .\ckurban-akis-testi.mjs
 * Yerel kopya için: $env:CKURBAN_URL="http://127.0.0.1:8080"
 *
 * Çıkış kodları: 0 = hepsi geçti, 1 = en az bir kontrol kaldı, 2 = test koşulamadı.
 */

import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const kokDizin = dirname(fileURLToPath(import.meta.url)) // site-testleri/
const BASE = (process.env.CKURBAN_URL || 'https://ckurban.liveblog365.com').replace(/\/+$/, '')

// ---------------------------------------------------------------------------
// Kontrol kaydı ve rapor
// ---------------------------------------------------------------------------
const kontroller = []

function kaydet(ad, durum, ayrinti = '') {
  kontroller.push({ ad, durum, ayrinti: String(ayrinti ?? '') })
  const isaret = durum === 'GECTI' ? '✓' : durum === 'KALDI' ? '✗' : '–'
  console.log(`${isaret} [${durum}] ${ad}${ayrinti ? ` — ${ayrinti}` : ''}`)
}
const gecti = (ad, ayrinti = '') => kaydet(ad, 'GECTI', ayrinti)
const kaldi = (ad, ayrinti = '') => kaydet(ad, 'KALDI', ayrinti)
const atlandi = (ad, ayrinti = '') => kaydet(ad, 'ATLANDI', ayrinti)
const paraEsit = (a, b) => Math.abs(Number(a || 0) - Number(b || 0)) < 0.005
const tl = (n) => `${Number(n || 0).toLocaleString('tr-TR')} TL`

// ---------------------------------------------------------------------------
// API istemcisi (sitenin kendi Bearer oturum düzenini kullanır)
// ---------------------------------------------------------------------------
let token = ''

class ApiHata extends Error {
  constructor(mesaj, kod) {
    super(mesaj)
    this.kod = kod
  }
}

async function api(yol, secenek = {}) {
  const { yontem = 'GET', govde } = secenek
  const baslik = { Accept: 'application/json' }
  if (token) baslik.Authorization = `Bearer ${token}`

  let govdeMetin
  if (govde !== undefined) {
    baslik['Content-Type'] = 'application/json; charset=utf-8'
    govdeMetin = JSON.stringify(govde)
  }

  const denetleyici = new AbortController()
  const zamanAsimi = setTimeout(() => denetleyici.abort(), 20000)
  let yanit
  try {
    yanit = await fetch(BASE + '/api' + yol, {
      method: yontem,
      headers: baslik,
      body: govdeMetin,
      signal: denetleyici.signal,
    })
  } catch (e) {
    clearTimeout(zamanAsimi)
    throw new ApiHata(`Sunucuya ulaşılamadı (${BASE}): ${e.message}`, 0)
  }
  clearTimeout(zamanAsimi)

  const metin = await yanit.text()
  let veri = null
  try {
    veri = metin ? JSON.parse(metin) : null
  } catch {
    veri = null
  }
  if (!yanit.ok) {
    throw new ApiHata((veri && veri.error) || `HTTP ${yanit.status}`, yanit.status)
  }
  return veri || {}
}

const GET = (yol) => api(yol)
const POST = (yol, govde) => api(yol, { yontem: 'POST', govde })
const PUT = (yol, govde) => api(yol, { yontem: 'PUT', govde })
const DEL = (yol) => api(yol, { yontem: 'DELETE' })

/** İşlemin hata vermesini bekler; hata verirse GECTI sayar. */
async function hataBekle(ad, fn, ayrinti = '') {
  try {
    await fn()
    kaldi(ad, ayrinti || 'İşlem reddedilmeliydi ama kabul edildi')
    return false
  } catch (e) {
    gecti(ad, `${ayrinti} (HTTP ${e.kod}: ${e.message})`)
    return true
  }
}

// ---------------------------------------------------------------------------
// Durum
// ---------------------------------------------------------------------------
const calisma = { musteriId: null, hayvanId: null, hastaHayvanId: null, bolgeId: null }
const olusturulan = { musteriId: null, hayvanId: null, shareId: null, tag: null, musteriAdi: null }
let baslangic = null // { ozet, tahsilatMeta, muhasebeGelir|null, bolgeOdenen|null }
let muhasebeYetkiVar = true

// ---------------------------------------------------------------------------
// Güvenlik kapısı: canlıda onaysız, kimliksiz hiçbir istek atılmaz
// ---------------------------------------------------------------------------
function korumaKontrolu() {
  let adres
  try {
    adres = new URL(BASE)
  } catch {
    console.error(`CKURBAN_URL geçersiz: ${BASE}`)
    return 2
  }
  const yerli = ['localhost', '127.0.0.1', '::1'].includes(adres.hostname)
  if (!yerli && process.env.CKURBAN_CANLI_TEST !== 'evet') {
    console.error('DUR — Canlı siteye test verisi yazılmadı.')
    console.error('Test; TEST işaretli müşteri, hayvan, satış ve ödeme kaydı oluşturup sonunda siler.')
    console.error('Canlıda çalıştırmaya hazırsan önce şunu ayarla:  $env:CKURBAN_CANLI_TEST="evet"')
    return 2
  }
  if (!process.env.CKURBAN_EMAIL || !process.env.CKURBAN_SIFRE) {
    console.error('E-posta/şifre yok. Kendi PowerShell oturumunda şunları ayarla (şifreyi sohbete yazma):')
    console.error('  $env:CKURBAN_EMAIL="hesap@ornek.com"')
    console.error('  $env:CKURBAN_SIFRE="********"')
    console.error('Hesap; hayvan ekleyip silebilen yönetici (admin) olmalı.')
    return 2
  }
  return null
}

// ---------------------------------------------------------------------------
// Baz değerler ve karşılaştırma yardımcıları
// ---------------------------------------------------------------------------
async function ozetAl() {
  const r = await GET('/ozet')
  return r.kpi || {}
}

async function tahsilatToplamiAl() {
  const r = await GET('/rapor/odeme-hareketleri?boy=1')
  return Number((r.meta || {}).toplam_tahsilat || 0)
}

async function muhasebeGelirAl() {
  const r = await GET('/muhasebe?boy=1')
  return Number((r.ozet || {}).gelir || 0)
}

async function bolgeOdenenAl() {
  const r = await GET('/rapor/bolgeler')
  const satir = (r.items || []).find((i) => String(i.id) === String(calisma.bolgeId))
  return satir ? Number(satir.odenen || 0) : null
}

async function detayAl(hayvanId) {
  const r = await GET(`/hayvanlar/${hayvanId}`)
  return r.animal || {}
}

function hisseBul(hayvan, no = 1) {
  return (hayvan.hisseler || []).find((h) => Number(h.share_no) === no) || null
}

// ---------------------------------------------------------------------------
// Temizlik: oluşturulan test kayıtları hangi aşamada kalırsa kalsın silinir
// ---------------------------------------------------------------------------
async function temizle() {
  if (!token) return

  if (calisma.hastaHayvanId) {
    try {
      await DEL(`/hayvanlar/${calisma.hastaHayvanId}`)
      gecti('Temizlik: hasta test hayvanı silindi')
    } catch (e) {
      kaldi('Temizlik: hasta test hayvanı silindi', e.message)
    }
    calisma.hastaHayvanId = null
  }

  if (calisma.hayvanId) {
    try {
      await DEL(`/hayvanlar/${calisma.hayvanId}/hisse/1`)
      gecti('Temizlik: test hissesi satışı iptal edildi (ödemeler geri alınır)')
    } catch (e) {
      kaldi('Temizlik: test hissesi satışı iptal edildi', e.message)
    }
    try {
      await DEL(`/hayvanlar/${calisma.hayvanId}`)
      gecti('Temizlik: test hayvanı silindi')
    } catch (e) {
      kaldi('Temizlik: test hayvanı silindi', e.message)
    }
    calisma.hayvanId = null
  }

  if (calisma.musteriId) {
    try {
      await DEL(`/musteriler/${calisma.musteriId}`)
      gecti('Temizlik: test müşterisi silindi')
    } catch (e) {
      kaldi('Temizlik: test müşterisi silindi', e.message)
    }
    calisma.musteriId = null
  }
}

// ---------------------------------------------------------------------------
// Temizlik sonrası tutarlılık: her şey başlangıç değerine döndü mü?
// ---------------------------------------------------------------------------
async function sonKontroller() {
  if (!baslangic || !token) {
    atlandi('Temizlik sonrası tutarlılık kontrolleri', 'Test akışı başlangıç değerlerini alamadan bitti')
    return
  }

  if (olusturulan.hayvanId) {
    await hataBekle('Temizlik sonrası: test hayvanı bulunamıyor', () => GET(`/hayvanlar/${olusturulan.hayvanId}`), 'Silinen hayvan hâlâ görünüyor olabilir')
  }
  if (olusturulan.musteriId) {
    await hataBekle('Temizlik sonrası: test müşterisi bulunamıyor', () => GET(`/musteriler/${olusturulan.musteriId}`), 'Silinen müşteri hâlâ görünüyor olabilir')
  }

  const ozet = await ozetAl()
  const b = baslangic.ozet
  if (paraEsit(ozet.tahsilat, b.tahsilat)) gecti('Temizlik sonrası: toplam tahsilat başlangıca döndü', tl(ozet.tahsilat))
  else kaldi('Temizlik sonrası: toplam tahsilat başlangıca döndü', `başlangıç ${tl(b.tahsilat)}, bitiş ${tl(ozet.tahsilat)}`)
  if (Number(ozet.satilan_hisse) === Number(b.satilan_hisse)) gecti('Temizlik sonrası: satılan hisse sayısı başlangıca döndü', `${ozet.satilan_hisse} hisse`)
  else kaldi('Temizlik sonrası: satılan hisse sayısı başlangıca döndü', `başlangıç ${b.satilan_hisse}, bitiş ${ozet.satilan_hisse}`)
  if (paraEsit(ozet.bekleyen, b.bekleyen)) gecti('Temizlik sonrası: bekleyen bakiye başlangıca döndü', tl(ozet.bekleyen))
  else kaldi('Temizlik sonrası: bekleyen bakiye başlangıca döndü', `başlangıç ${tl(b.bekleyen)}, bitiş ${tl(ozet.bekleyen)}`)

  const metaToplam = await tahsilatToplamiAl()
  if (paraEsit(metaToplam, baslangic.tahsilatMeta)) gecti('Temizlik sonrası: ödeme hareketleri toplamı başlangıca döndü', tl(metaToplam))
  else kaldi('Temizlik sonrası: ödeme hareketleri toplamı başlangıca döndü', `başlangıç ${tl(baslangic.tahsilatMeta)}, bitiş ${tl(metaToplam)}`)

  if (muhasebeYetkiVar && baslangic.muhasebeGelir !== null) {
    const gelir = await muhasebeGelirAl()
    if (paraEsit(gelir, baslangic.muhasebeGelir)) gecti('Temizlik sonrası: muhasebe geliri başlangıca döndü', tl(gelir))
    else kaldi('Temizlik sonrası: muhasebe geliri başlangıca döndü', `başlangıç ${tl(baslangic.muhasebeGelir)}, bitiş ${tl(gelir)} (satış iptalinde muhasebe kaydı silinmiyor olabilir)`)
  } else {
    atlandi('Temizlik sonrası: muhasebe geliri başlangıca döndü', 'muhasebe yetkisi yok')
  }
}

// ---------------------------------------------------------------------------
// Ana akış
// ---------------------------------------------------------------------------
async function akisTesti() {
  const ts = String(Date.now()).slice(-10)
  const musteriAdi = `TEST AKIS MUSTERI ${ts}`
  const telefon = `0555${ts.slice(-7)}`
  const tag = `TEST-${ts}`
  const FIYAT = 7000
  const ILK_ODEME = 3000
  const KALAN_ODEME = FIYAT - ILK_ODEME

  // 1) Giriş
  const giris = await POST('/giris', {
    email: process.env.CKURBAN_EMAIL,
    password: process.env.CKURBAN_SIFRE,
  })
  token = giris.token || ''
  if (token) gecti('Giriş yapılabildi', giris.user ? `${giris.user.full_name || giris.user.email || ''}` : '')
  else kaldi('Giriş yapılabildi', 'Yanıt içinde oturum anahtarı yok')
  if (!token) throw new ApiHata('Oturum anahtarı alınamadı; akış sürdürülemiyor', 401)

  // 2) Aktif dönem ve bölge
  const donem = await GET('/donem/aktif')
  const donemId = (donem.period || {}).id || null
  if (donemId) gecti('Aktif dönem bulundu')
  else kaldi('Aktif dönem bulundu', 'Aktif dönem yok; hayvan kaydı yapılamaz')

  const bolgeler = await GET('/bolgeler')
  const ilkBolge = (bolgeler.items || [])[0] || null
  calisma.bolgeId = ilkBolge ? ilkBolge.id : null
  if (calisma.bolgeId) gecti('Test bölgesi seçildi', ilkBolge.name || '')
  else kaldi('Test bölgesi seçildi', 'Bölge listesi boş')
  if (!donemId || !calisma.bolgeId) throw new ApiHata('Dönem veya bölge eksik; akış sürdürülemiyor', 422)

  // 3) Baz değerler (karşılaştırmalar bunlara göre yapılır)
  const ozet0 = await ozetAl()
  let muhasebe0 = null
  try {
    muhasebe0 = await muhasebeGelirAl()
  } catch (e) {
    muhasebeYetkiVar = false
    atlandi('Muhasebe başlangıç değeri', `okunamadı (HTTP ${e.kod}); muhasebe kontrolleri atlanacak`)
  }
  baslangic = {
    ozet: ozet0,
    tahsilatMeta: await tahsilatToplamiAl(),
    muhasebeGelir: muhasebe0,
    bolgeOdenen: await bolgeOdenenAl(),
  }

  // 4) Müşteri kaydı
  const musteriResp = await POST('/musteriler', {
    name: musteriAdi,
    phone: telefon,
    region_id: calisma.bolgeId,
    notes: 'Otomatik akış testi kaydı — test sonunda silinir.',
    vekalet: true,
  })
  const musteri = musteriResp.customer || {}
  calisma.musteriId = musteri.id || null
  olusturulan.musteriId = calisma.musteriId
  olusturulan.musteriAdi = musteriAdi
  if (calisma.musteriId) gecti('Müşteri kaydı oluşturuldu', musteriAdi)
  else kaldi('Müşteri kaydı oluşturuldu', 'Yanıt içinde müşteri kimliği yok')
  if (!calisma.musteriId) throw new ApiHata('Müşteri oluşmadı; akış sürdürülemiyor', 422)

  const musteriDetay = await GET(`/musteriler/${calisma.musteriId}`)
  const bulunanMusteri = musteriDetay.customer || {}
  if (bulunanMusteri.name === musteriAdi) gecti('Müşteri kaydı listeden geri okunabildi')
  else kaldi('Müşteri kaydı listeden geri okunabildi', `okunan ad: ${bulunanMusteri.name || 'yok'}`)

  // 5) Hayvan kaydı (küçükbaş, tek hisse)
  const hayvanResp = await POST('/hayvanlar', {
    type: 'KBAS',
    tag_no: tag,
    breed: 'TEST IRK',
    buy_price: 0,
    sale_price: FIYAT,
    share_count: 1,
    slaughterhouse: 'TEST KESIMHANE',
  })
  const hayvan = hayvanResp.animal || {}
  calisma.hayvanId = hayvan.id || null
  olusturulan.hayvanId = calisma.hayvanId
  olusturulan.tag = tag
  if (calisma.hayvanId) gecti('Hayvan kaydı oluşturuldu', tag)
  else kaldi('Hayvan kaydı oluşturuldu', 'Yanıt içinde hayvan kimliği yok')
  if (!calisma.hayvanId) throw new ApiHata('Hayvan oluşmadı; akış sürdürülemiyor', 422)

  let detay = await detayAl(calisma.hayvanId)
  let hisse = hisseBul(detay, 1)
  if (hisse && Number(detay.bos_hisse) === 1) gecti('Hayvanın tek boş hissesi açıldı')
  else kaldi('Hayvanın tek boş hissesi açıldı', `hisse sayısı ${(detay.hisseler || []).length}, boş ${detay.bos_hisse}`)
  if (!hisse) throw new ApiHata('Hisse satırı bulunamadı; akış sürdürülemiyor', 422)
  olusturulan.shareId = hisse.id

  // 6) Hisse satışı — kısmi ilk ödemeyle
  await POST(`/hayvanlar/${calisma.hayvanId}/hisse-sat`, {
    share_no: 1,
    customer_id: calisma.musteriId,
    price: FIYAT,
    paid_amount: ILK_ODEME,
  })
  detay = await detayAl(calisma.hayvanId)
  hisse = hisseBul(detay, 1)
  if (String(hisse.customer_id) === String(calisma.musteriId) && paraEsit(hisse.paid_amount, ILK_ODEME)) {
    gecti('Hisse satışı yapıldı (kısmi ödeme ile)', `${tl(hisse.paid_amount)} ödendi`)
  } else {
    kaldi('Hisse satışı yapıldı (kısmi ödeme ile)', `müşteri eşleşti mi: ${String(hisse.customer_id) === String(calisma.musteriId)}, ödenen: ${hisse.paid_amount}`)
  }
  if (hisse.payment_status === 'Kismi') gecti('Kısmi ödemede hisse durumu "Kismi" oldu')
  else kaldi('Kısmi ödemede hisse durumu "Kismi" oldu', `görülen: ${hisse.payment_status}`)

  // Kısmi ödeme sonrası özet ve borçlu tutarlılığı
  const ozet1 = await ozetAl()
  if (paraEsit(ozet1.tahsilat, Number(baslangic.ozet.tahsilat || 0) + ILK_ODEME)) gecti('Kısmi ödeme sonrası: toplam tahsilat ilk ödeme kadar arttı', tl(ozet1.tahsilat))
  else kaldi('Kısmi ödeme sonrası: toplam tahsilat ilk ödeme kadar arttı', `beklenen ${tl(Number(baslangic.ozet.tahsilat || 0) + ILK_ODEME)}, görülen ${tl(ozet1.tahsilat)}`)
  if (paraEsit(ozet1.bekleyen, Number(baslangic.ozet.bekleyen || 0) + KALAN_ODEME)) gecti('Kısmi ödeme sonrası: bekleyen bakiye kalan kadar arttı', tl(ozet1.bekleyen))
  else kaldi('Kısmi ödeme sonrası: bekleyen bakiye kalan kadar arttı', `beklenen ${tl(Number(baslangic.ozet.bekleyen || 0) + KALAN_ODEME)}, görülen ${tl(ozet1.bekleyen)}`)

  const borc1 = await GET(`/rapor/borclular?boy=200&bolge=${encodeURIComponent(calisma.bolgeId)}`)
  const borcKaydi = (borc1.items || []).find((i) => String(i.id) === String(olusturulan.shareId))
  if (borcKaydi && paraEsit(borcKaydi.kalan, KALAN_ODEME)) gecti('Kısmi ödeme: borçlu listesinde kalan bakiyeyle görünüyor', tl(borcKaydi.kalan))
  else kaldi('Kısmi ödeme: borçlu listesinde kalan bakiyeyle görünüyor', borcKaydi ? `kalan ${borcKaydi.kalan}` : 'kayıt bulunamadı')

  // 7) Kalan ödemenin alınması
  const odemeResp = await POST(`/dagitim/${olusturulan.shareId}/odeme`, {
    amount: KALAN_ODEME,
    method: 'Nakit',
    description: 'TEST AKIS kalan ödeme',
  })
  const odemeHisse = odemeResp.share || {}
  if (paraEsit(odemeHisse.paid_amount, FIYAT) && paraEsit(odemeHisse.kalan, 0)) {
    gecti('Kalan ödeme alındı, bakiye sıfırlandı', tl(odemeHisse.paid_amount))
  } else {
    kaldi('Kalan ödeme alındı, bakiye sıfırlandı', `ödenen ${odemeHisse.paid_amount}, kalan ${odemeHisse.kalan}`)
  }
  if (odemeHisse.payment_status === 'Odendi') gecti('Tam ödemede hisse durumu "Odendi" oldu')
  else kaldi('Tam ödemede hisse durumu "Odendi" oldu', `görülen: ${odemeHisse.payment_status}`)

  // 8) Makbuz tutarlılığı
  if (odemeResp.payment_id) {
    const makbuzResp = await GET(`/odemeler/${odemeResp.payment_id}/makbuz`)
    const m = makbuzResp.makbuz || {}
    const gecmisToplam = (m.gecmis || []).reduce((t, g) => t + Number(g.amount || 0), 0)
    if (paraEsit(m.toplam_odenen_after, FIYAT) && paraEsit(m.kalan_after, 0)) {
      gecti('Makbuz: toplam ödenen ve kalan doğru', `toplam ${tl(m.toplam_odenen_after)}, kalan ${tl(m.kalan_after)}`)
    } else {
      kaldi('Makbuz: toplam ödenen ve kalan doğru', `toplam ${m.toplam_odenen_after}, kalan ${m.kalan_after}`)
    }
    if ((m.gecmis || []).length >= 2 && paraEsit(gecmisToplam, FIYAT)) {
      gecti('Makbuz: ödeme geçmişi iki ödemeyi de içeriyor', `${(m.gecmis || []).length} kayıt, toplam ${tl(gecmisToplam)}`)
    } else {
      kaldi('Makbuz: ödeme geçmişi iki ödemeyi de içeriyor', `${(m.gecmis || []).length} kayıt, toplam ${gecmisToplam}`)
    }
  } else {
    atlandi('Makbuz kontrolleri', 'ödeme yanıtında ödeme kimliği yok')
  }

  // 9) Rapor tutarlılıkları (tam ödeme sonrası)
  const ozet2 = await ozetAl()
  if (paraEsit(ozet2.tahsilat, Number(baslangic.ozet.tahsilat || 0) + FIYAT)) gecti('Rapor: toplam tahsilat hisse bedeli kadar arttı', tl(ozet2.tahsilat))
  else kaldi('Rapor: toplam tahsilat hisse bedeli kadar arttı', `beklenen ${tl(Number(baslangic.ozet.tahsilat || 0) + FIYAT)}, görülen ${tl(ozet2.tahsilat)}`)
  if (Number(ozet2.satilan_hisse) === Number(baslangic.ozet.satilan_hisse || 0) + 1) gecti('Rapor: satılan hisse sayısı 1 arttı')
  else kaldi('Rapor: satılan hisse sayısı 1 arttı', `başlangıç ${baslangic.ozet.satilan_hisse}, şimdi ${ozet2.satilan_hisse}`)
  if (paraEsit(ozet2.bekleyen, baslangic.ozet.bekleyen)) gecti('Rapor: bekleyen bakiye başlangıç değerinde (borç kapandı)', tl(ozet2.bekleyen))
  else kaldi('Rapor: bekleyen bakiye başlangıç değerinde (borç kapandı)', `başlangıç ${tl(baslangic.ozet.bekleyen)}, şimdi ${tl(ozet2.bekleyen)}`)

  const hareketler = await GET('/rapor/odeme-hareketleri?boy=200')
  const testHareketleri = (hareketler.items || []).filter((i) => i.tag_no === tag && i.musteri === musteriAdi)
  const hareketToplam = testHareketleri.reduce((t, i) => t + Number(i.amount || 0), 0)
  if (testHareketleri.length >= 2 && paraEsit(hareketToplam, FIYAT)) {
    gecti('Rapor: ödeme hareketlerinde iki test ödemesi de görünüyor', `${testHareketleri.length} kayıt, ${tl(hareketToplam)}`)
  } else {
    kaldi('Rapor: ödeme hareketlerinde iki test ödemesi de görünüyor', `${testHareketleri.length} kayıt, toplam ${hareketToplam}`)
  }
  if (paraEsit((hareketler.meta || {}).toplam_tahsilat, baslangic.tahsilatMeta + FIYAT)) gecti('Rapor: ödeme hareketleri toplamı hisse bedeli kadar arttı', tl((hareketler.meta || {}).toplam_tahsilat))
  else kaldi('Rapor: ödeme hareketleri toplamı hisse bedeli kadar arttı', `beklenen ${tl(baslangic.tahsilatMeta + FIYAT)}, görülen ${tl((hareketler.meta || {}).toplam_tahsilat)}`)

  const borc2 = await GET(`/rapor/borclular?boy=200&bolge=${encodeURIComponent(calisma.bolgeId)}`)
  const hâlâBorcda = (borc2.items || []).some((i) => String(i.id) === String(olusturulan.shareId))
  if (!hâlâBorcda) gecti('Rapor: tam ödeme sonrası borçlu listesinden düştü')
  else kaldi('Rapor: tam ödeme sonrası borçlu listesinden düştü', 'hisse hâlâ borçlu listesinde')

  const bolgeSon = await bolgeOdenenAl()
  if (baslangic.bolgeOdenen !== null && bolgeSon !== null && paraEsit(bolgeSon, baslangic.bolgeOdenen + FIYAT)) {
    gecti('Rapor: bölge özeti ödeneni hisse bedeli kadar arttı', tl(bolgeSon))
  } else if (baslangic.bolgeOdenen === null || bolgeSon === null) {
    atlandi('Rapor: bölge özeti ödeneni hisse bedeli kadar arttı', 'bölge satırı bulunamadı')
  } else {
    kaldi('Rapor: bölge özeti ödeneni hisse bedeli kadar arttı', `beklenen ${tl(baslangic.bolgeOdenen + FIYAT)}, görülen ${tl(bolgeSon)}`)
  }

  if (muhasebeYetkiVar && baslangic.muhasebeGelir !== null) {
    const gelir = await muhasebeGelirAl()
    if (paraEsit(gelir, baslangic.muhasebeGelir + FIYAT)) gecti('Muhasebe: gelir hisse bedeli kadar arttı', tl(gelir))
    else kaldi('Muhasebe: gelir hisse bedeli kadar arttı', `beklenen ${tl(baslangic.muhasebeGelir + FIYAT)}, görülen ${tl(gelir)}`)
  } else {
    atlandi('Muhasebe: gelir hisse bedeli kadar arttı', 'muhasebe yetkisi yok')
  }

  detay = await detayAl(calisma.hayvanId)
  if (Number(detay.satilan_hisse) === 1 && Number(detay.bos_hisse) === 0) gecti('Hayvan detayı: 1 satılan / 0 boş hisse görünüyor')
  else kaldi('Hayvan detayı: 1 satılan / 0 boş hisse görünüyor', `satılan ${detay.satilan_hisse}, boş ${detay.bos_hisse}`)

  // 10) Olumsuz kontroller: reddedilmesi gereken işlemler
  await hataBekle('Olumsuz: dolu hisseye tekrar satış reddedildi', () =>
    POST(`/hayvanlar/${calisma.hayvanId}/hisse-sat`, {
      share_no: 1,
      customer_id: calisma.musteriId,
      price: FIYAT,
      paid_amount: 0,
    }), 'beklenen ret')

  await hataBekle('Olumsuz: ödemesi bitmiş hisseye fazla ödeme reddedildi', () =>
    POST(`/dagitim/${olusturulan.shareId}/odeme`, { amount: 1, method: 'Nakit', description: 'TEST AKIS fazla ödeme denemesi' }), 'beklenen ret')

  // Hasta hayvan denemesi
  const hastaTag = `TEST-H-${ts}`
  const hastaResp = await POST('/hayvanlar', {
    type: 'KBAS',
    tag_no: hastaTag,
    breed: 'TEST IRK',
    buy_price: 0,
    sale_price: FIYAT,
    share_count: 1,
    slaughterhouse: 'TEST KESIMHANE',
  })
  calisma.hastaHayvanId = (hastaResp.animal || {}).id || null
  if (calisma.hastaHayvanId) {
    await PUT(`/hayvanlar/${calisma.hastaHayvanId}`, {
      tag_no: hastaTag,
      breed: 'TEST IRK',
      buy_price: 0,
      sale_price: FIYAT,
      slaughterhouse: 'TEST KESIMHANE',
      status: 'Hasta',
    })
    const hastaDetay = await detayAl(calisma.hastaHayvanId)
    if (hastaDetay.status === 'Hasta') gecti('İkinci test hayvanı "Hasta" durumuna alındı')
    else kaldi('İkinci test hayvanı "Hasta" durumuna alındı', `görülen: ${hastaDetay.status}`)

    await hataBekle('Olumsuz: hasta hayvana hisse satışı reddedildi', () =>
      POST(`/hayvanlar/${calisma.hastaHayvanId}/hisse-sat`, {
        share_no: 1,
        customer_id: calisma.musteriId,
        price: FIYAT,
        paid_amount: FIYAT,
      }), 'beklenen ret')
  } else {
    atlandi('Olumsuz: hasta hayvana hisse satışı reddedildi', 'ikinci test hayvanı oluşmadı')
  }
}

// ---------------------------------------------------------------------------
// Rapor yazımı
// ---------------------------------------------------------------------------
function damgaUret(d) {
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`
}

async function raporYaz() {
  const simdi = new Date()
  const dir = join(kokDizin, 'raporlar')
  await mkdir(dir, { recursive: true })

  const ozet = {
    gecti: kontroller.filter((k) => k.durum === 'GECTI').length,
    kaldi: kontroller.filter((k) => k.durum === 'KALDI').length,
    atlandi: kontroller.filter((k) => k.durum === 'ATLANDI').length,
  }
  const sonucJson = { tarih: simdi.toISOString(), site: BASE, ozet, kontroller }

  const satirlar = (k) => `| ${k.durum} | ${k.ad} | ${k.ayrinti.replace(/\n/g, ' ')} |`
  const md = [
    '# ÇATI Kurban — Uçtan Uca Akış Testi Raporu',
    '',
    `- Tarih: ${simdi.toLocaleString('tr-TR')}`,
    `- Site: ${BASE}`,
    `- Sonuç: ${ozet.gecti} geçti, ${ozet.kaldi} kaldı, ${ozet.atlandi} atlandı`,
    '',
    '| Durum | Kontrol | Ayrıntı |',
    '|---|---|---|',
    ...kontroller.map(satirlar),
    '',
    'Not: Test kayıtları (TEST işaretli müşteri/hayvan/ödeme) temizlik adımında silinir; denetim izi (audit log) kayıtları kalır.',
    '',
  ].join('\n')

  const dosyaAdi = `ckurban-akis-raporu-${damgaUret(simdi)}`
  await writeFile(join(dir, `${dosyaAdi}.md`), md, 'utf8')
  await writeFile(join(dir, `${dosyaAdi}.json`), JSON.stringify(sonucJson, null, 2), 'utf8')
  console.log(`\nRapor yazıldı: ${join(dir, `${dosyaAdi}.md`)}`)
  return ozet
}

// ---------------------------------------------------------------------------
// Çalıştırma
// ---------------------------------------------------------------------------
const koruma = korumaKontrolu()
if (koruma !== null) {
  process.exit(koruma)
}

console.log(`ÇATI Kurban akış testi başlıyor: ${BASE}\n`)

try {
  await akisTesti()
} catch (e) {
  kaldi('Akış tamamlanabildi', `${e.kod ? `HTTP ${e.kod}: ` : ''}${e.message}`)
}

try {
  await temizle()
} catch (e) {
  kaldi('Temizlik tamamlanabildi', e.message)
}

try {
  await sonKontroller()
} catch (e) {
  kaldi('Temizlik sonrası tutarlılık kontrolleri', e.message)
}

const ozet = await raporYaz()
process.exit(ozet.kaldi > 0 ? 1 : 0)
