import test from 'node:test'
import assert from 'node:assert/strict'
import { tools } from '../src/data/tools.js'

test('araç kayıtları eksiksiz ve benzersiz', () => {
  const ids = tools.map((tool) => tool.id)
  assert.equal(new Set(ids).size, ids.length)

  for (const tool of tools) {
    assert.ok(tool.name && tool.tagline && tool.description, `${tool.id}: alan eksik`)
    assert.ok(tool.version && tool.license && tool.status, `${tool.id}: sürüm/lisans eksik`)
    assert.ok(tool.facts.length >= 3, `${tool.id}: en az 3 bilgi olmalı`)
    assert.ok(tool.links.length >= 2, `${tool.id}: en az 2 bağlantı olmalı`)
  }
})

test('bağlantılar geçerli http(s) adresleri', () => {
  for (const tool of tools) {
    for (const link of tool.links) {
      assert.match(link.url, /^https?:\/\//, `${tool.id}/${link.label}: geçersiz URL`)
    }
  }
})

test('ECC, anydoc, HyperFrames, Remotion, edge-tts, rea-video, security-audit, last30days, Instagram Agent Skill ve Marketing Skills kayıtları mevcut', () => {
  assert.deepEqual(
    tools.map((tool) => tool.id),
    ['ecc', 'anydoc', 'hyperframes', 'remotion', 'edge-tts', 'rea-video', 'security-audit', 'last30days', 'instagram-agent-skill', 'marketing-skills'],
  )
})
