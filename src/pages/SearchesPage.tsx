import { useCallback } from 'react'
import { Page } from '../components/Page'
import { QueryPanel } from '../components/QueryPanel'
import { typeLabel } from '../domain/media'
import { useApi } from '../hooks/useApi'
import { getSearches } from '../services/kitsuApi'

export function SearchesPage() {
  const loader = useCallback((signal: AbortSignal) => getSearches(signal), [])
  const state = useApi(true, loader)

  return (
    <Page
      title="Itens mais pesquisados"
      lede="O relatório conta animes, mangás e episódios abertos pelo identificador. Listas em alta e filtros não geram registro."
      endpoint="GET /desafio/itensPesquisados"
    >
      <QueryPanel state={state}>
        {(rows) =>
          rows.length === 0 ? (
            <p className="panel">Nenhuma pesquisa registrada. Abra um anime, um mangá ou um episódio pelo identificador.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <caption>Itens agrupados por título e tipo, do mais pesquisado para o menos pesquisado.</caption>
                <thead>
                  <tr>
                    <th scope="col">Título</th>
                    <th scope="col">Tipo</th>
                    <th scope="col" className="numeric">Recorrências</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={`${row.type}-${row.title}`}>
                      <td>{row.title}</td>
                      <td>{typeLabel(row.type)}</td>
                      <td className="numeric">{new Intl.NumberFormat('pt-BR').format(row.count)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        }
      </QueryPanel>
    </Page>
  )
}
