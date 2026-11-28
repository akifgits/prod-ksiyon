import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { projects, typeLabels, statusLabels } from '../src/data/projects.js'

const publicDir = path.resolve('public')

test('projeler benzersiz id ve geçerli alanlara sahip', () => {
  const ids = projects.map((item) => item.id)
  assert.equal(new Set(ids).size, ids.length, 'id tekrarı var')

  for (const item of projects) {
    assert.ok(item.title && item.description, `${item.id}: başlık/açıklama eksik`)
    assert.ok(typeLabels[item.type], `${item.id}: bilinmeyen tür ${item.type}`)
    assert.ok(statusLabels[item.status], `${item.id}: bilinmeyen durum ${item.status}`)
    assert.ok(item.url === '' || /^https?:\/\//.test(item.url), `${item.id}: geçersiz url`)
    assert.ok(
      item.source === undefined || /^https?:\/\//.test(item.source),
      `${item.id}: geçersiz kaynak url`,
    )
  }
})

test('kart logoları public klasöründe mevcut', () => {
  const withLogo = projects.filter((item) => item.logo)
  assert.ok(withLogo.length >= 2, 'en az iki proje logo kullanmalı')
  for (const item of withLogo) {
    const file = path.join(publicDir, path.basename(item.logo))
    assert.ok(fs.existsSync(file), `${item.logo} bulunamadı`)
  }
})

test('Bilgi Kasası mobil uygulaması kayıtlı', () => {
  const item = projects.find((entry) => entry.id === 'bilgi-kasa')
  assert.ok(item, 'Bilgi Kasası kaydı yok')
  assert.equal(item.type, 'mobil')
  assert.equal(item.url, 'https://bilgi-kasa.ai.studio/')
  assert.equal(item.logo, '/bilgi-kasa-logo.png')
})

test('ÇATI Kurban ön sayfası kaynak ve canlı link ile kayıtlı', () => {
  const item = projects.find((entry) => entry.id === 'cati-kurban-landing')
  assert.ok(item, 'ön sayfa kaydı yok')
  assert.equal(item.url, 'https://aas.liveblog365.com/')
  assert.equal(item.source, 'https://github.com/akifgits/cati-kurban-web-site')
  assert.equal(item.logo, '/cati-kurban-logo.png')
})

test('Servet Tesbih vitrini canlı link ve logo ile kayıtlı', () => {
  const item = projects.find((entry) => entry.id === 'servet-tesbih')
  assert.ok(item, 'Servet Tesbih kaydı yok')
  assert.equal(item.type, 'web')
  assert.equal(item.status, 'aktif')
  assert.equal(item.url, 'https://akifgits.github.io/servet-tesbih/')
  assert.equal(item.logo, '/servet-tesbih-logo.jpeg')
})
