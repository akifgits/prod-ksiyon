import test from 'node:test'
import assert from 'node:assert/strict'
import { outputs } from '../src/data/outputs.js'

test('çıktılar tarihe göre azalan sıralanır (yenisi üstte)', () => {
  const sirali = [...outputs].sort((a, b) => (b.date > a.date ? 1 : b.date < a.date ? -1 : 0))
  for (let i = 1; i < sirali.length; i++) {
    assert.ok(sirali[i].date <= sirali[i - 1].date, `${sirali[i].id}: tarih sırası bozuk`)
  }
  assert.equal(sirali[0].id, 'servet-tesbih-3d-video', 'en yeni çıktı başta değil')
})
