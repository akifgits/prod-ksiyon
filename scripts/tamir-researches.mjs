// Bozulan researches.js'i tamir eder: basindaki yetim '},' kaldirilir,
// berber kaydi (gövdesi sona düsmüstü) tarih sirasina göre bastaki yerine taşınır.
import fs from 'node:fs'

const yol = 'src/data/researches.js'
let h = fs.readFileSync(yol, 'utf8')

// 1) "export const researches = [" sonrasindaki yetim "}," + bos satiri sil
h = h.replace(/(export const researches = \[\n)\s*\},\n\n?/, '$1')

// 2) berber bloğunu sondan çıkarıp başa taşı
const baslangic = h.indexOf("\n  {\n    id: 'berber-uygulamalari',")
const bitis = h.lastIndexOf('\n]')
if (baslangic < 0 || bitis < 0 || baslangic > bitis) {
  console.error('berber blogu bulunamadi')
  process.exit(1)
}
let blok = h.slice(baslangic + 1, bitis).trimEnd()
blok = blok.replace(/,\s*$/, '') // sonda virgül varsa temizle (yeni konumda eklenecek)
h = h.slice(0, baslangic + 1) + h.slice(bitis) // sondan cikar
h = h.replace('(export const researches = [\n', '') // guvenlik: no-op
h = h.replace(/(export const researches = \[\n)/, '$1' + blok + ',\n')

fs.writeFileSync(yol, h, 'utf8')

// 3) dogrula
const mod = await import('./' + yol)
const dizi = mod.researches
console.log('kayit sayisi:', dizi.length)
console.log('idler:', dizi.map((x) => x.id).join(', '))
let ok = true
for (let i = 1; i < dizi.length; i++) if (dizi[i].date > dizi[i - 1].date) ok = false
console.log('tarih sirasi yeni-ustte:', ok ? 'TAMAM' : 'BOZUK')
