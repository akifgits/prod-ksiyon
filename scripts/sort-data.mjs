// Veri dosyalarini tarihe gore (yenisi ustte) siralar.
// Kullanim: node scripts/sort-data.mjs
import fs from 'node:fs'

const hedefler = [
  { yol: 'src/data/researches.js', marka: '// Yapılan araştırmaların okunabilir özeti.' },
  { yol: 'src/data/outputs.js', marka: null },
]

for (const { yol } of hedefler) {
  const mod = await import(new URL(`../${yol}`, import.meta.url))
  const diziAd = Object.keys(mod)[0]
  const dizi = mod[diziAd]
  const sirali = [...dizi].sort((a, b) => (b.date > a.date ? 1 : b.date < a.date ? -1 : 0))
  let degisti = false
  for (let i = 0; i < dizi.length; i++) if (dizi[i].id !== sirali[i].id) degisti = true
  if (!degisti) {
    console.log(`${yol}: zaten sirali (${dizi.length} kayit)`)
    continue
  }
  let h = fs.readFileSync(yol, 'utf8')
  const bas = h.indexOf(`export const ${diziAd} = [`)
  const girift = h.slice(bas + `export const ${diziAd} = [`.length)
  const son = girift.lastIndexOf('\n]')
  const govde = girift.slice(0, son)
  // Nesne bloklarini virgul-sonrasi satir sonu sinirlarindan ayir
  const bloklar = govde.split(/\n(?=\s{2}\},?\s*\n)/).map((b) => b.trimEnd())
  const harita = new Map()
  for (const b of bloklar) {
    const m = b.match(/id:\s*'([^']+)'/)
    if (m) harita.set(m[1], b.replace(/,$/, ''))
  }
  const yeniGovde = sirali.map((k) => harita.get(k.id)).join(',\n')
  h = h.slice(0, bas + `export const ${diziAd} = [`.length) + '\n' + yeniGovde + girift.slice(son)
  fs.writeFileSync(yol, h, 'utf8')
  console.log(`${yol}: siralandi (${sirali.map((k) => k.date + ' ' + k.id).join(' | ')})`)
}
