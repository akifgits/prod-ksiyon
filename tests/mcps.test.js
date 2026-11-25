import test from 'node:test'
import assert from 'node:assert/strict'
import { mcps } from '../src/data/mcps.js'

test('MCP kayıtları eksiksiz ve benzersiz', () => {
  const ids = mcps.map((mcp) => mcp.id)
  assert.equal(new Set(ids).size, ids.length)

  for (const mcp of mcps) {
    assert.ok(mcp.name && mcp.purpose && mcp.note, `${mcp.id}: alan eksik`)
    assert.ok(mcp.status && mcp.tools, `${mcp.id}: durum/araç bilgisi eksik`)
    assert.ok(['Bağlı', 'Pasif'].some((s) => mcp.status.startsWith(s)), `${mcp.id}: geçersiz durum`)
  }
})

test('MCP bağlantıları geçerli http(s) adresleri', () => {
  for (const mcp of mcps) {
    assert.match(mcp.url, /^https?:\/\//, `${mcp.id}: geçersiz URL`)
  }
})

test('kurulu beş MCP sunucusu kayıtlı', () => {
  assert.deepEqual(
    mcps.map((mcp) => mcp.id),
    ['context7', 'playwright', 'memory', 'sequential-thinking', 'github'],
  )
  assert.equal(mcps.filter((mcp) => mcp.status === 'Bağlı').length, 4)
  assert.ok(mcps.find((mcp) => mcp.id === 'github').status.startsWith('Bağlı'))
  assert.match(mcps.find((mcp) => mcp.id === 'github').status, /PAT bekliyor/)
})
