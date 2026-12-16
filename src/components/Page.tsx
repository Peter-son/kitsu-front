import { useEffect, type ReactNode } from 'react'

type PageProps = {
  title: string
  lede?: string
  endpoint?: string
  children: ReactNode
}

export function Page({ title, lede, endpoint, children }: PageProps) {
  useEffect(() => {
    document.title = `${title} · Kitsu`
  }, [title])

  return (
    <>
      <header className="page-header">
        <h1>{title}</h1>
        {lede ? <p>{lede}</p> : null}
        {endpoint ? <p className="endpoint"><code>{endpoint}</code></p> : null}
      </header>
      {children}
    </>
  )
}
