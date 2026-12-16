import { mediaFacts, mediaTitle, posterUrl, toPlainText, typeLabel } from '../domain/media'
import type { MediaDatum } from '../domain/types'
import { FieldIcon } from './FieldIcon'
import { Poster } from './Poster'

export function MediaDetail({ item }: { item: MediaDatum }) {
  const title = mediaTitle(item)
  const synopsis = toPlainText(item.attributes?.synopsis)
  const facts = mediaFacts(item)

  return (
    <article className="detail">
      <Poster src={posterUrl(item)} />
      <div>
        <p className="eyebrow with-icon">
          <FieldIcon name={item.type} />
          {typeLabel(item.type)}
        </p>
        <h2>{title}</h2>
        {item.attributes?.nsfw ? (
          <p className="badge with-icon">
            <FieldIcon name="nsfw" />
            Conteúdo marcado como NSFW pela Kitsu.
          </p>
        ) : null}
        {facts.length > 0 ? (
          <dl className="facts">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="with-icon">
                  <FieldIcon name={fact.label} />
                  {fact.label}
                </dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {synopsis ? <p className="synopsis">{synopsis}</p> : <p className="hint">Sem sinopse nesta resposta.</p>}
      </div>
    </article>
  )
}
