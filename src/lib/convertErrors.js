const messages = {
  unsupported: 'Bu dosya formatı desteklenmiyor.',
  needsOcr: 'Bu PDF taranmış veya görüntü tabanlı. Yerel OCR yok; metin tabanlı bir PDF deneyin.',
  malformed: 'Dosya okundu ama anlamlı içerik çıkarılamadı.',
  encrypted: 'Dosya şifreli veya korumalı.',
  resourceLimit: 'Dosya güvenlik sınırını aştı (boyut, iç içe yapı veya düğüm sayısı).',
  missingPart: 'Dosyanın gerekli bir parçası eksik.',
}

/** anydoc WASM hatalarını kullanıcıya anlamlı Türkçe mesaja çevirir. */
export function describeConvertError(error) {
  const code = error?.code
  if (code === 'needsOcr') {
    const pages = Array.isArray(error.pages) && error.pages.length
      ? ` (sayfa ${error.pages.slice(0, 5).join(', ')}${error.pages.length > 5 ? '…' : ''})`
      : ''
    return `${messages.needsOcr}${pages}`
  }
  if (code && messages[code]) return messages[code]
  return error?.message || 'Dönüştürme başarısız oldu.'
}

export const MAX_FILE_BYTES = 20 * 1024 * 1024

/** Boyut ve boş dosya kontrolü. İnsan okunabilir hata döndürür. */
export function validateFile(file) {
  if (!file) return 'Lütfen bir dosya seçin.'
  if (file.size === 0) return 'Dosya boş.'
  if (file.size > MAX_FILE_BYTES) return 'Dosya 20 MB sınırını aşıyor.'
  return null
}
