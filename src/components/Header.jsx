import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useFavorites } from '../context/FavoritesContext'
import { useTheme } from '../context/ThemeContext'
import logo from '../assets/logo.svg'
import Button from './Button'

export default function Header() {
  const { theme, toggleTheme } = useTheme()
  const { user, logout } = useAuth()
  const { favoriteIds } = useFavorites()

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">
          <img src={logo} alt="" width="36" height="36" />
          AIFE
        </Link>

        <nav className="nav" aria-label="Главное меню">
          <NavLink to="/">Главная</NavLink>
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/favorites">Избранное ({favoriteIds.length})</NavLink>
          {!user && <NavLink to="/login">Войти</NavLink>}
        </nav>

        <div className="header-actions">
          {user && <span className="user-name">{user.name}</span>}
          {user && <Button variant="outline" onClick={logout}>Выйти</Button>}
          <Button variant="outline" onClick={toggleTheme}>
            {theme === 'light' ? 'Тёмная тема' : 'Светлая тема'}
          </Button>
        </div>
      </div>
    </header>
  )
}
