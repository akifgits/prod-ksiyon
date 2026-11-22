import test from 'node:test'
import assert from 'node:assert/strict'
import { describeConvertError, validateFile, MAX_FILE_BYTES } from '../src/lib/convertErrors.js'

test('bilinen hata kodlarını Türkçe mesaja çevirir', () => {
  assert.match(describeConvertError({ code: 'encrypted' }), /şifreli/)
  assert.match(describeConvertError({ code: 'unsupported' }), /desteklenmiyor/)
  assert.match(describeConvertError({ code: 'malformed' }), /anlamlı içerik/)
})

test('needsOcr mesajına sayfa numaralarını ekler', () => {
  const msg = describeConvertError({ code: 'needsOcr', pages: [1, 3, 7], pageCount: 10 })
  assert.match(msg, /taranmış/)
  assert.match(msg, /sayfa 1, 3, 7/)
})

test('needsOcr sayfa listesi yoksa sadece genel mesajı verir', () => {
  assert.equal(describeConvertError({ code: 'needsOcr' }).includes('sayfa'), false)
})

test('bilinmeyen hata kodunda mesajı kullanır', () => {
  assert.equal(describeConvertError({ message: 'bozuk dosya' }), 'bozuk dosya')
  assert.equal(describeConvertError(null), 'Dönüştürme başarısız oldu.')
})

test('dosya doğrulaması boyut ve boşluk kontrolü yapar', () => {
  assert.match(validateFile(null), /dosya seçin/)
  assert.match(validateFile({ size: 0 }), /boş/)
  assert.match(validateFile({ size: MAX_FILE_BYTES + 1 }), /20 MB/)
  assert.equal(validateFile({ size: 1024 }), null)
})
