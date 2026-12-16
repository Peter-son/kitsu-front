import type { ReactNode } from 'react'

const GRAPHICS: Record<string, ReactNode> = {
  Nota: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 3.2 14.5 8.4l5.7.7-4.2 3.9 1.1 5.6L12 16.1 6.9 18.6l1.1-5.6L3.8 9.1l5.7-.7L12 3.2Z"
    />
  ),
  Subtipo: (
    <>
      <path d="M12 4 4.5 8 12 12l7.5-4L12 4Z" />
      <path d="M4.5 12 12 16l7.5-4" />
      <path d="M4.5 16 12 20l7.5-4" />
    </>
  ),
  Situação: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M8.5 12.2 11 14.6 15.7 9.6" />
    </>
  ),
  Classificação: <path d="M12 3.2 19.2 6v6.1c0 3.9-2.9 6.8-7.2 8.7-4.3-1.9-7.2-4.8-7.2-8.7V6L12 3.2Z" />,
  Início: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M8 3.5v3M16 3.5v3M4 10h16" />
    </>
  ),
  Fim: (
    <>
      <path d="M6 3.5v17" />
      <path d="M6 4.5h11.2L14.6 8l2.6 3.5H6" />
    </>
  ),
  Episódios: (
    <>
      <rect x="3.5" y="5" width="17" height="14" rx="2" />
      <path d="M8 5v14M16 5v14" />
      <path d="M3.5 8.5h4.5M3.5 12h4.5M3.5 15.5h4.5M16 8.5h4.5M16 12h4.5M16 15.5h4.5" />
    </>
  ),
  Duração: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4.5l3 1.8" />
    </>
  ),
  Capítulos: (
    <>
      <path d="M12 6.2C10.3 5 7.8 4.4 4.5 4.4v13.2c3.3 0 5.8.6 7.5 1.8 1.7-1.2 4.2-1.8 7.5-1.8V4.4c-3.3 0-5.8.6-7.5 1.8Z" />
      <path d="M12 6.2v13.2" />
    </>
  ),
  Volumes: (
    <>
      <path d="M5 4.5h5.5v15H6.2A1.7 1.7 0 0 1 4.5 17.8V6.2A1.7 1.7 0 0 1 6.2 4.5" />
      <path d="M13.5 4.5H19a1.5 1.5 0 0 1 1.5 1.5v12.2a1.3 1.3 0 0 1-1.3 1.3H13.5" />
      <path d="M10.5 4.5v15M16.2 4.5v15" />
    </>
  ),
  Serialização: (
    <>
      <path d="M5 5h11.5A1.5 1.5 0 0 1 18 6.5V18H7.2A2.2 2.2 0 0 0 5 20.2V5Z" />
      <path d="M5 18.2A2.2 2.2 0 0 0 7.2 20H18" />
      <path d="M8 9h7M8 13h7" />
    </>
  ),
  Popularidade: (
    <>
      <path d="M4 16.5 9 11l3.2 3.2L20 6.5" />
      <path d="M14.5 6.5H20V12" />
    </>
  ),
  Ranking: (
    <>
      <circle cx="12" cy="8.5" r="4" />
      <path d="M8.8 12.2 7.2 20l4.8-2.2L16.8 20l-1.6-7.8" />
    </>
  ),
  Favoritos: (
    <path d="M12 19.6c-.4-.3-6.8-4.4-6.8-8.7A3.6 3.6 0 0 1 8.9 7c1.3 0 2.3.6 3.1 1.7C12.8 7.6 13.8 7 15.1 7a3.6 3.6 0 0 1 3.7 3.9c0 4.3-6.4 8.4-6.8 8.7Z" />
  ),
  Usuários: (
    <>
      <circle cx="9" cy="9" r="2.7" />
      <path d="M4.2 18.4c.6-2.5 2.5-3.9 4.8-3.9s4.2 1.4 4.8 3.9" />
      <circle cx="16.4" cy="9.4" r="2.1" />
      <path d="M15.2 14.6c1.7.3 3 1.4 3.6 3.3" />
    </>
  ),
  anime: (
    <>
      <path d="M4.5 9h15v9.2a1.3 1.3 0 0 1-1.3 1.3H5.8a1.3 1.3 0 0 1-1.3-1.3V9Z" />
      <path d="M4.5 9 7 5.2h2.6L7.4 9M9.8 9l2.4-3.8h2.6L12.4 9M15.2 9l2.4-3.8H20L17.6 9" />
    </>
  ),
  manga: (
    <>
      <path d="M6 4.5h8.5A2.5 2.5 0 0 1 17 7v12.5H8A2 2 0 0 0 6 21.5V4.5Z" />
      <path d="M6 19.5a2 2 0 0 0 2 2h9" />
    </>
  ),
  episode: <path fill="currentColor" stroke="none" d="M7.5 4.8v14.4l12-7.2-12-7.2Z" />,
  episodes: <path fill="currentColor" stroke="none" d="M7.5 4.8v14.4l12-7.2-12-7.2Z" />,
  nsfw: (
    <>
      <path d="M12 4.2 20.2 19H3.8L12 4.2Z" />
      <path d="M12 10v4" />
      <path d="M12 16.6h.01" />
    </>
  ),
}

export function FieldIcon({ name }: { name: string }) {
  const graphic = GRAPHICS[name]
  if (!graphic) {
    return null
  }
  return (
    <svg
      className="field-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {graphic}
    </svg>
  )
}
