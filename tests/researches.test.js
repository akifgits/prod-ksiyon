import test from 'node:test'
import assert from 'node:assert/strict'
import { researches } from '../src/data/researches.js'

test('araştırma kayıtları eksiksiz ve benzersiz', () => {
  const ids = researches.map((item) => item.id)
  assert.equal(new Set(ids).size, ids.length)

  for (const item of researches) {
    assert.ok(item.title && item.category, `${item.id}: başlık/kategori eksik`)
    assert.ok(item.date && item.dateLabel, `${item.id}: tarih eksik`)
    assert.ok(item.summary && item.method && item.conclusion, `${item.id}: metin eksik`)
    assert.ok(item.sections.length >= 1, `${item.id}: en az bir bölüm olmalı`)

    for (const section of item.sections) {
      assert.ok(section.id && section.heading, `${item.id}: bölüm başlığı eksik`)
      assert.ok(
        section.text || section.rows?.length > 0,
        `${item.id}/${section.id}: içerik eksik`,
      )
    }
  }
})

test('bağlantılar geçerli http(s) adresleri', () => {
  for (const item of researches) {
    if (item.link) {
      assert.match(item.link, /^https?:\/\//, `${item.id}: geçersiz kart bağlantısı`)
    }
    for (const section of item.sections) {
      for (const row of section.rows || []) {
        if (!row.url) continue
        assert.match(row.url, /^https?:\/\//, `${item.id}/${row.name}: geçersiz URL`)
        assert.ok(row.label, `${item.id}/${row.name}: bağlantı etiketi eksik`)
      }
    }
  }
})

test('berber araştırması mevcut ve dört başlığı taşıyor', () => {
  const item = researches.find((entry) => entry.id === 'berber-uygulamalari')
  assert.ok(item, 'berber araştırması bulunamadı')

  const headings = item.sections.map((section) => section.heading).join(' ')
  assert.match(headings, /Türkiye — hazır yönetim yazılımları/)
  assert.match(headings, /müşteri tarafı randevu uygulamaları/)
  assert.match(headings, /Global SaaS/)
  assert.match(headings, /Açık kaynak/)
})
