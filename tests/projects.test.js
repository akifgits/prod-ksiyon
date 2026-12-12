import test from 'node:test'
import assert from 'node:assert/strict'
import { projects, typeLabels, statusLabels } from '../src/data/projects.js'

const EXPECTED_IDS = [
  'cati-kurban-tanitim',
  'social-reels-dizisi',
  '2d-karakter-animasyonu',
  'kurumsal-storyboard',
]

test('projeler benzersiz id ve geçerli alanlara sahip', () => {
  const ids = projects.map((item) => item.id)
  assert.equal(new Set(ids).size, ids.length, 'id tekrarı var')

  for (const item of projects) {
    assert.ok(item.id && item.title && item.description, `${item.id}: alan eksik`)
    assert.ok(typeLabels[item.type], `${item.id}: bilinmeyen tür ${item.type}`)
    assert.ok(statusLabels[item.status], `${item.id}: bilinmeyen durum ${item.status}`)
    assert.ok(item.brief, `${item.id}: brief eksik`)
    assert.ok(item.targetDuration, `${item.id}: hedef süre eksik`)
    assert.ok(item.format, `${item.id}: format eksik`)
    assert.ok(item.tags && item.tags.length > 0, `${item.id}: etiket eksik`)
    assert.ok(item.updated, `${item.id}: güncelleme tarihi eksik`)
  }
})

test('hisse ve fiyat alanları yoktur (V1.0 kapsamında kullanılmaz)', () => {
  for (const item of projects) {
    assert.ok(!('fiyat' in item), `${item.id}: fiyat alanı olmamalı`)
    assert.ok(!('hisse' in item), `${item.id}: hisse alanı olmamalı`)
  }
})

test('12-ajan prodüksiyon akışına uygun örnek projeler kayıtlı', () => {
  const ids = projects.map((item) => item.id)
  for (const expected of EXPECTED_IDS) {
    assert.ok(ids.includes(expected), `${expected} projesi eksik`)
  }
})
