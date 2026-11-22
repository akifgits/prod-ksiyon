import { createClient } from '@supabase/supabase-js'
import { projects as localProjects } from '../data/projects.js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY
const table = import.meta.env.VITE_SUPABASE_TABLE || 'projects'

const client = url && key ? createClient(url, key) : null

/**
 * Verileri yükler. Supabase yapılandırılmamışsa yerel listeyi döndürür.
 * Supabase hatası durumunda yerel listeye düşer ve kullanıcıya uyarı döndürür.
 */
export async function loadProjects() {
  if (!client) {
    return { items: localProjects, source: 'yerel', warning: null }
  }

  try {
    const { data, error } = await client.from(table).select('*')
    if (error) throw error
    if (!Array.isArray(data) || data.length === 0) {
      return {
        items: localProjects,
        source: 'yerel',
        warning: 'Supabase boş döndü, yerel liste gösteriliyor.',
      }
    }
    return { items: data, source: 'supabase', warning: null }
  } catch (error) {
    return {
      items: localProjects,
      source: 'yerel',
      warning: `Supabase'e erişilemedi (${error.message}). Yerel liste gösteriliyor.`,
    }
  }
}
