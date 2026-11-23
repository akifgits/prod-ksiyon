import test from 'node:test'
import assert from 'node:assert/strict'
import { AGENT_IDS, loadSystemPrompt } from '../server/agent-prompts.js'

test('altı ajan kimliği tanımlı', () => {
  assert.deepEqual(AGENT_IDS, [
    'mudur',
    'guvenlik',
    'tasarimci',
    'reklam',
    'arastirmaci',
    'kod',
  ])
})

test('her ajan için boş olmayan sistem talimatı var', () => {
  for (const id of AGENT_IDS) {
    const prompt = loadSystemPrompt(id)
    assert.ok(prompt.length > 20, `${id}: prompt çok kısa`)
  }
})

test('bilinmeyen ajan reddedilir', () => {
  assert.throws(() => loadSystemPrompt('bilinmeyen'), /Bilinmeyen ajan/)
})
