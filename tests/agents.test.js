import test from 'node:test'
import assert from 'node:assert/strict'
import { agents } from '../src/data/agents.js'

test('altı ajan kaydı var ve benzersiz', () => {
  assert.equal(agents.length, 6)
  const ids = agents.map((agent) => agent.id)
  assert.equal(new Set(ids).size, 6)
})

test('her ajanın rolü, açıklaması ve çağırma talimatı var', () => {
  for (const agent of agents) {
    assert.ok(agent.name && agent.role, `${agent.id}: isim/rol eksik`)
    assert.ok(agent.description.length > 20, `${agent.id}: açıklama çok kısa`)
    assert.ok(agent.duties.length >= 3, `${agent.id}: en az 3 görev olmalı`)
    assert.ok(agent.abilities.length >= 4, `${agent.id}: en az 4 yetenek olmalı`)
    assert.ok(agent.examples.length >= 2, `${agent.id}: en az 2 kullanım örneği olmalı`)
    assert.ok(agent.file.includes(`/${agent.id}.md`), `${agent.id}: tanım dosyası yolu hatalı`)
    assert.ok(agent.invoke.includes('ajan'), `${agent.id}: çağırma talimatı eksik`)
    assert.match(agent.color, /^#[0-9a-f]{6}$/i, `${agent.id}: geçersiz renk`)
  }
})

test('REKLAM ajanı 5 beceriyi ve HyperFrames video üretimini içeriyor', () => {
  const reklam = agents.find((agent) => agent.id === 'reklam')
  const text = reklam.abilities.join(' ')
  for (const keyword of ['ses analizi', 'içerik planı', 'video senaryosu', 'mağaza', 'mesaj cevapları', 'hyperframes', 'render', 'pazarlama skill', 'ad-creative']) {
    assert.match(text, new RegExp(keyword, 'i'), `REKLAM: ${keyword} eksik`)
  }
})

test('MÜDÜR ilk sırada, GÜVENLİK ve ARAŞTIRMACI mevcut', () => {
  assert.equal(agents[0].name, 'MÜDÜR')
  const names = agents.map((agent) => agent.name)
  assert.ok(names.includes('GÜVENLİK'))
  assert.ok(names.includes('TASARIMCI'))
  assert.ok(names.includes('REKLAM'))
  assert.ok(names.includes('ARAŞTIRMACI'))
  assert.ok(names.includes('KOD'))
})

test('KOD ajanı uzman kodlamacı olarak tanımlı', () => {
  const kod = agents.find((agent) => agent.id === 'kod')
  assert.equal(kod.name, 'KOD')
  assert.match(kod.role, /kodlamacı/i)
  const text = kod.abilities.join(' ')
  for (const keyword of ['test', 'hata', 'gözden geçir', 'güvenlik']) {
    assert.match(text, new RegExp(keyword, 'i'), `KOD: ${keyword} eksik`)
  }
})
