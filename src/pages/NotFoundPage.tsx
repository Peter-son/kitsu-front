import { Link } from 'react-router'
import { Page } from '../components/Page'

export function NotFoundPage() {
  return (
    <Page title="Página não encontrada" lede="Esse endereço não existe neste site.">
      <Link to="/">Voltar ao início</Link>
    </Page>
  )
}
