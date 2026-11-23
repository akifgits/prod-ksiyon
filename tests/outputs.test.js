import test from 'node:test'
import assert from 'node:assert/strict'
import { outputs } from '../src/data/outputs.js'

test('çıktı kayıtları eksiksiz ve benzersiz', () => {
  assert.ok(outputs.length >= 4)
  const ids = outputs.map((output) => output.id)
  assert.equal(new Set(ids).size, ids.length)

  for (const output of outputs) {
    assert.ok(
      output.title && output.category && output.detail && output.path && output.size,
      `${output.id}: alan eksik`,
    )
    assert.ok(output.dateLabel, `${output.id}: Türkçe tarih eksik`)
    assert.match(output.date, /^\d{4}-\d{2}-\d{2}$/, `${output.id}: tarih biçimi hatalı`)
    assert.ok(
      output.path.startsWith('http') || output.path.includes('\\'),
      `${output.id}: yol hatalı`,
    )
  }
})

test('tanıtım paketinin HTML görünümü bağlantısı var', () => {
  const paket = outputs.find((output) => output.id === 'tanitim-paketi')
  assert.ok(paket.htmlPath.endsWith('.html'))
  assert.equal(paket.htmlUrl, '/reklam-tanitim-paketi.html')
})
