import test from 'node:test'
import assert from 'node:assert/strict'
import { todos } from '../src/data/todos.js'

test('yapılacak kayıtları eksiksiz ve benzersiz', () => {
  assert.ok(todos.length >= 5)
  const ids = todos.map((todo) => todo.id)
  assert.equal(new Set(ids).size, ids.length)

  for (const todo of todos) {
    assert.ok(todo.title && todo.category && todo.detail && todo.next, `${todo.id}: alan eksik`)
    assert.ok(
      ['bekliyor', 'sırada', 'onay bekliyor'].includes(todo.status),
      `${todo.id}: durum geçersiz`,
    )
  }
})
