/**
 * Proje listesini tür ve arama kelimesine göre filtreler.
 * Saf fonksiyon: React'ten bağımsız olduğu için doğrudan test edilebilir.
 */
export function filterProjects(items, filter, query) {
  const term = String(query || '').trim().toLocaleLowerCase('tr-TR')

  return (items || []).filter((item) => {
    const matchesType = filter === 'tumu' || item.type === filter
    if (!matchesType) return false
    if (!term) return true

    const haystack = [item.title, item.description, ...(item.tags || [])]
      .filter(Boolean)
      .join(' ')
      .toLocaleLowerCase('tr-TR')

    return haystack.includes(term)
  })
}
