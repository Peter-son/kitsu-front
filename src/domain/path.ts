const SAFE_SEGMENT = /^[A-Za-z0-9._~%'!*()-]+$/

export function apiUrl(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) {
    throw new Error('Caminho de consulta inválido.')
  }

  const segments = path.split('/').slice(1)
  const safe = segments.every((segment) => segment !== '.' && segment !== '..' && SAFE_SEGMENT.test(segment))
  if (segments.length === 0 || !safe) {
    throw new Error('Caminho de consulta inválido.')
  }

  return `/desafio${path}`
}

export function filterPath(escolha: string, atributo: string, valor: string): string {
  return `/filtrando/${encodeURIComponent(escolha)}/${encodeURIComponent(atributo)}/${encodeURIComponent(valor)}`
}
