import { useEffect, useState } from 'react'

type PosterProps = {
  src: string | null
}

export function Poster({ src }: PosterProps) {
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [src])

  if (!src || failed) {
    return <div className="poster poster-empty" aria-hidden="true" />
  }

  return (
    <img
      className="poster"
      src={src}
      alt=""
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  )
}
