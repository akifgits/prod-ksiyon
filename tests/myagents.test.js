import test from 'node:test'
import assert from 'node:assert/strict'
import { myagents } from '../src/data/myagents.js'

test('sekiz yerel ajan kaydı var ve benzersiz', () => {
  assert.equal(myagents.length, 8)
  const ids = myagents.map((agent) => agent.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('her ajanın rolü, özeti, ilk çıktısı ve klasörü var', () => {
  for (const agent of myagents) {
    assert.ok(agent.name && agent.role, `${agent.id}: isim/rol eksik`)
    assert.ok(agent.summary.length > 20, `${agent.id}: özet çok kısa`)
    assert.ok(agent.firstOutput, `${agent.id}: ilk çıktı eksik`)
    assert.ok(agent.folder.startsWith('Ajanlarim/'), `${agent.id}: klasör yolu hatalı`)
    assert.ok(agent.abilities.length >= 4, `${agent.id}: en az 4 yetenek olmalı`)
    assert.match(agent.color, /^#[0-9a-f]{6}$/i, `${agent.id}: geçersiz renk`)
    assert.ok(agent.office, `${agent.id}: ofis karşılığı alanı olmalı`)
  }
})

test('çöp adam video kiti sosyal medya ajanında görünür', () => {
  const ajan = myagents.find((agent) => agent.id === 'sosyal-medya-ajani')
  const text = ajan.abilities.join(' ')
  assert.match(text, /çöp adam/i)
  assert.match(text, /6 aşama/i)
})

test('güvenlik ajanı altı başlığı ve kurulum kuralını taşır', () => {
  const ajan = myagents.find((agent) => agent.id === 'kurucu-ve-guvenlik')
  const text = ajan.abilities.join(' ')
  assert.match(text, /gizli talimat/i)
  assert.match(text, /KURMA \/ DİKKAT/)
  assert.match(text, /yalnız Ajanlarim/i)
})
