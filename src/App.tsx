import { Route, Routes } from 'react-router'
import { AppLayout } from './layouts/AppLayout'
import { DetailPage } from './pages/DetailPage'
import { EpisodePage } from './pages/EpisodePage'
import { FilterPage } from './pages/FilterPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { SearchesPage } from './pages/SearchesPage'
import { TrendingPage } from './pages/TrendingPage'

export function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="animes" element={<TrendingPage kind="anime" />} />
        <Route path="animes/:id" element={<DetailPage kind="anime" />} />
        <Route path="mangas" element={<TrendingPage kind="manga" />} />
        <Route path="mangas/:id" element={<DetailPage kind="manga" />} />
        <Route path="filtrar" element={<FilterPage />} />
        <Route path="episodios" element={<EpisodePage />} />
        <Route path="episodios/:id" element={<EpisodePage />} />
        <Route path="pesquisas" element={<SearchesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
