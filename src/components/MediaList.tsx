import { Link } from 'react-router'
import { clip, detailPath, mediaTitle, posterUrl, toPlainText, typeLabel } from '../domain/media'
import type { MediaDatum } from '../domain/types'
import { FieldIcon } from './FieldIcon'
import { Poster } from './Poster'

export function MediaCard({ item }: { item: MediaDatum }) {
  const title = mediaTitle(item)
  const path = detailPath(item)
  const synopsis = clip(toPlainText(item.attributes?.synopsis), 160)
  const rating = item.attributes?.averageRating
  const body = (
    <>
      <Poster src={posterUrl(item)} />
      <div className="card-body">
        <p className="eyebrow with-icon">
          <FieldIcon name={item.type} />
          {typeLabel(item.type)}
        </p>
        <h2>{title}</h2>
        {rating ? (
          <p className="meta with-icon">
            <FieldIcon name="Nota" />
            Nota {rating}
          </p>
        ) : null}
        {synopsis ? <p>{synopsis}</p> : null}
      </div>
    </>
  )

  if (!path) {
    return <article className="card">{body}</article>
  }

  return (
    <article className="card">
      <Link to={path}>{body}</Link>
    </article>
  )
}

export function MediaList({ items }: { items: MediaDatum[] }) {
  if (items.length === 0) {
    return <p className="panel">Nenhum resultado para esta consulta.</p>
  }

  return (
    <div className="grid">
      {items.map((item) => (
        <MediaCard key={`${item.type}-${item.id}`} item={item} />
      ))}
    </div>
  )
}
