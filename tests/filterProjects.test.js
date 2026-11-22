import test from 'node:test'
import assert from 'node:assert/strict'
import { filterProjects } from '../src/lib/filterProjects.js'

const projects = [
  {
    id: '1',
    title: 'Kurban Web',
    type: 'web',
    description: 'React ve Supabase uygulaması',
    tags: ['React', 'Supabase'],
  },
  {
    id: '2',
    title: 'Kurban Takip',
    type: 'mobil',
    description: 'QR ile saha takibi',
    tags: ['QR'],
  },
  {
    id: '3',
    title: 'Finans Özeti',
    type: 'araç',
    description: 'Aylık rapor aracı',
    tags: [],
  },
]

test('filtre ve arama yoksa tüm projeleri döndürür', () => {
  assert.equal(filterProjects(projects, 'tumu', '').length, 3)
})

test('türe göre filtreler', () => {
  const result = filterProjects(projects, 'mobil', '')
  assert.deepEqual(
    result.map((item) => item.id),
    ['2'],
  )
})

test('başlıkta büyük/küçük harf fark etmeden arar', () => {
  const result = filterProjects(projects, 'tumu', 'KURBAN')
  assert.deepEqual(
    result.map((item) => item.id),
    ['1', '2'],
  )
})

test('etiketlerde arar', () => {
  const result = filterProjects(projects, 'tumu', 'supabase')
  assert.equal(result.length, 1)
  assert.equal(result[0].id, '1')
})

test('tür ve aramayı birlikte uygular', () => {
  const result = filterProjects(projects, 'mobil', 'kurban')
  assert.equal(result.length, 1)
  assert.equal(result[0].id, '2')

  assert.equal(filterProjects(projects, 'web', 'kurban').length, 1)
  assert.equal(filterProjects(projects, 'araç', 'kurban').length, 0)
})

test('boşluklu arama ve eksik etiketler hataya yol açmaz', () => {
  assert.equal(filterProjects(projects, 'tumu', '   ').length, 3)
  assert.equal(filterProjects([{ title: 'A', type: 'web' }], 'tumu', 'a').length, 1)
  assert.deepEqual(filterProjects(null, 'tumu', ''), [])
})
