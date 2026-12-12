import test from 'node:test'
import assert from 'node:assert/strict'
import { agents } from '../src/data/agents.js'

const EXPECTED_NAMES = [
  'MÜDÜR AJAN / PRODUCTION DIRECTOR',
  'YARATICI YÖNETMEN',
  'SENARYO YAZARI',
  'STORYBOARD UZMANI',
  'GÖRSEL YÖNETMEN',
  'KARAKTER TASARIMCISI',
  'VIDEO YÖNETMENİ',
  'ANİMASYON YÖNETMENİ',
  'SES YÖNETMENİ',
  'KURGU UZMANI',
  'PAZARLAMA UZMANI',
  'KALİTE KONTROL UZMANI',
]

test('12 ajan kaydı var ve benzersiz', () => {
  assert.equal(agents.length, 12)
  const ids = agents.map((agent) => agent.id)
  assert.equal(new Set(ids).size, 12)
})

test('MÜDÜR AJAN ilk sırada', () => {
  assert.ok(agents[0].name.includes('MÜDÜR'), 'ilk kayıt MÜDÜR olmalı')
})

test('12 ajanın hepsi listede mevcut', () => {
  const names = agents.map((agent) => agent.name)
  for (const expected of EXPECTED_NAMES) {
    assert.ok(names.includes(expected), `${expected} eksik`)
  }
})

test('her ajanın rolü, açıklaması ve çağırma talimatı var', () => {
  for (const agent of agents) {
    assert.ok(agent.name && agent.role, `${agent.id}: isim/rol eksik`)
    assert.ok(agent.description.length > 20, `${agent.id}: açıklama çok kısa`)
    assert.ok(agent.duties.length >= 3, `${agent.id}: en az 3 görev olmalı`)
    assert.ok(agent.abilities.length >= 4, `${agent.id}: en az 4 yetenek olmalı`)
    assert.ok(agent.examples.length >= 2, `${agent.id}: en az 2 kullanım örneği olmalı`)
    assert.ok(agent.invoke.includes('ajan'), `${agent.id}: çağırma talimatı eksik`)
    assert.match(agent.color, /^#[0-9a-f]{6}$/i, `${agent.id}: geçersiz renk`)
  }
})

test('renk paleti turuncu, krem ve yeşil üzerinde', () => {
  const turuncu = '#ea580c'
  const yesil = '#166534'
  for (const agent of agents) {
    assert.ok(
      agent.color === turuncu || agent.color === yesil,
      `${agent.id}: renk turuncu (#ea580c) veya yeşil (#166534) olmalı`,
    )
  }
})
