// Telas que, por padrão, só o Admin vê — mas que podem ser liberadas
// individualmente pra um Operador (coluna users.extra_screens, text[]).
// Administração NÃO entra aqui de propósito: quem mexe em usuário/config é admin.
export const GRANTABLE_SCREENS = [
  { key: 'crm',        label: 'CRM',              path: '/painel/crm' },
  { key: 'financeiro', label: 'Financeiro',       path: '/painel/financeiro' },
  { key: 'catalogo',   label: 'Catálogo Clínico', path: '/painel/catalogo' },
  { key: 'metricas',   label: 'Métricas',         path: '/painel/metricas' },
]

// Rotas que exigem admin (ou liberação da tela). '/painel/admin' só admin.
export const ADMIN_ROUTES = [
  ...GRANTABLE_SCREENS.map(s => [s.path, s.key]),
  ['/painel/admin', null],
]

export function canSeeScreen(user, key) {
  if (user?.role === 'admin') return true
  if (!key) return false
  return Array.isArray(user?.extra_screens) && user.extra_screens.includes(key)
}

// Grava as telas liberadas. Separado do update principal pra não derrubar o
// "Salvar" inteiro se a migration da coluna ainda não tiver rodado.
export async function saveExtraScreens(supabase, userId, screens) {
  const { error } = await supabase.from('users')
    .update({ extra_screens: screens || [] }).eq('id', userId)
  if (error && /extra_screens/i.test(error.message || '')) {
    // Coluna ainda não existe: se não tinha nada pra liberar, não é erro.
    if (!screens?.length) return null
    return 'Falta rodar a migration 20261207_users_extra_screens.sql no Supabase pra liberar telas.'
  }
  return error ? error.message : null
}

export async function loadExtraScreens(supabase, userId) {
  try {
    const { data, error } = await supabase.from('users')
      .select('extra_screens').eq('id', userId).maybeSingle()
    if (error) return []
    return Array.isArray(data?.extra_screens) ? data.extra_screens : []
  } catch { return [] }
}
