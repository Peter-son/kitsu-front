import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { useEffect } from 'react'

const LINKS = [
  { to: '/', label: 'Início', end: true },
  { to: '/animes', label: 'Animes', end: false },
  { to: '/mangas', label: 'Mangás', end: false },
  { to: '/filtrar', label: 'Filtro', end: false },
  { to: '/episodios', label: 'Episódio', end: false },
  { to: '/pesquisas', label: 'Pesquisas', end: false },
]

export function AppLayout() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname, location.search])

  return (
    <div className="shell">
      <a className="skip" href="#conteudo">
        Ir para o conteúdo
      </a>
      <header className="topbar">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            K
          </span>
          <span>
            <strong>Kitsu</strong>
            <small>consultas</small>
          </span>
        </Link>
        <nav aria-label="Principal">
          {LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={({ isActive }) => (isActive ? 'active' : '')}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main id="conteudo" className="content">
        <Outlet />
      </main>
      <footer className="footer">
      </footer>
    </div>
  )
}
