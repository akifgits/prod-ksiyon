import test from 'node:test'
import assert from 'node:assert/strict'
import { researches } from '../src/data/researches.js'

test('araştırmalar yeni-üstte tarih sıralı durur', () => {
  for (let i = 1; i < researches.length; i++) {
    assert.ok(
      researches[i].date <= researches[i - 1].date,
      `${researches[i].id}: ${researches[i].date} kendinden önceki ${researches[i - 1].date}'den eski olamaz`,
    )
  }
})
