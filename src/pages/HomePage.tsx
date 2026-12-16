import { Link } from 'react-router'
import { Page } from '../components/Page'

const ENDPOINTS = [
  { label: 'Anime por identificador', path: 'GET /desafio/anime/{id}', to: '/filtrar' },
  { label: 'Animes em alta', path: 'GET /desafio/animesAlta', to: '/animes' },
  { label: 'Filtro de anime ou mangá', path: 'GET /desafio/filtrando/{escolha}/{atributo}/{valor}', to: '/filtrar' },
  { label: 'Mangá por identificador', path: 'GET /desafio/manga/{id}', to: '/filtrar' },
  { label: 'Mangás em alta', path: 'GET /desafio/mangasAlta', to: '/mangas' },
  { label: 'Episódio por identificador', path: 'GET /desafio/episodio/{id}', to: '/episodios' },
  { label: 'Itens mais pesquisados', path: 'GET /desafio/itensPesquisados', to: '/pesquisas' },
]

export function HomePage() {
  return (
    <Page
      title="Consultas Kitsu"
      lede="Este site consome a API do desafio Kitsu: animes, mangás, episódios e o relatório do que já foi pesquisado."
    >
      <ul className="routes">
        {ENDPOINTS.map((endpoint) => (
          <li key={endpoint.path}>
            {endpoint.to ? <Link to={endpoint.to}>{endpoint.label}</Link> : <span>{endpoint.label}</span>}
            <code>{endpoint.path}</code>
          </li>
        ))}
      </ul>
    </Page>
  )
}