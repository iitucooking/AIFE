import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="layout">
      <Header />
      <main className="container main">
        <Outlet />
      </main>
      <footer className="footer">
        <p className="container">AIFE — видеокарты для нейросетей. Учебный проект, 2026.</p>
      </footer>
    </div>
  )
}
