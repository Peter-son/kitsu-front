import { useCallback } from 'react'
import { useNavigate, useParams } from 'react-router'
import { IdForm } from '../components/IdForm'
import { MediaDetail } from '../components/MediaDetail'
import { Page } from '../components/Page'
import { QueryPanel } from '../components/QueryPanel'
import { validarId } from '../domain/validation'
import { useApi } from '../hooks/useApi'
import { getEpisode } from '../services/kitsuApi'

export function EpisodePage() {
  const params = useParams()
  const navigate = useNavigate()
  const id = params.id
  const idError = id === undefined ? null : validarId(id)
  const loader = useCallback(
    (signal: AbortSignal) => getEpisode(id ?? '', signal),
    [id],
  )
  const state = useApi(id !== undefined && idError === null, loader)

  return (
    <Page
      title="Episódio"
      lede="A API reutiliza o formato de anime, então só parte dos dados do episódio aparece. A consulta por identificador entra no relatório."
      endpoint={id ? `GET /desafio/episodio/${id}` : 'GET /desafio/episodio/{id}'}
    >
      <IdForm
        key={id ?? 'novo'}
        label="Identificador do episódio"
        hint="Use um número acima de 27. Abaixo disso a Kitsu não publica episódio e a API responde 404."
        defaultValue={id ?? ''}
        onSubmit={(nextId) => {
          void navigate(`/episodios/${nextId}`)
        }}
      />
      {idError ? (
        <p className="panel panel-error" role="alert">
          {idError}
        </p>
      ) : null}
      {id !== undefined && idError === null ? (
        <QueryPanel state={state}>{(item) => <MediaDetail item={item} />}</QueryPanel>
      ) : null}
    </Page>
  )
}
