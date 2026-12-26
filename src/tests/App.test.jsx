import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'
import { AuthProvider } from '../context/AuthContext'
import { FavoritesProvider } from '../context/FavoritesContext'
import { ThemeProvider } from '../context/ThemeContext'

const testGpus = [
  { id: 'rtx', name: 'RTX 4090', brand: 'NVIDIA', vram: 24, price: 900000, rating: 4.9, image: '/images/nvidia.png' },
  { id: 'arc', name: 'Arc B580', brand: 'Intel', vram: 12, price: 150000, rating: 4.4, image: '/images/intel.png' }
]

function openPage(path) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <ThemeProvider>
        <AuthProvider>
          <FavoritesProvider>
            <App />
          </FavoritesProvider>
        </AuthProvider>
      </ThemeProvider>
    </MemoryRouter>
  )
}

beforeEach(() => {
  window.fetch = async () => ({ ok: true, json: async () => testGpus })
})

test('поиск оставляет только подходящие видеокарты', async () => {
  openPage('/catalog')
  await userEvent.type(await screen.findByLabelText('Поиск'), 'arc')

  expect(screen.getByText('Arc B580')).toBeInTheDocument()
  expect(screen.queryByText('RTX 4090')).not.toBeInTheDocument()
})

test('пустая форма показывает ошибки', async () => {
  openPage('/login')
  await userEvent.click(screen.getByRole('button', { name: 'Войти' }))

  expect(screen.getByText('Введите имя')).toBeInTheDocument()
  expect(screen.getByText('Минимум 6 символов')).toBeInTheDocument()
})

test('гость вместо избранного видит страницу входа', () => {
  openPage('/favorites')

  expect(screen.getByRole('heading', { name: 'Вход' })).toBeInTheDocument()
})
