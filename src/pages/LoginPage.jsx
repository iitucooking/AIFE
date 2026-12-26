import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import { useAuth } from '../context/AuthContext'

const emptyForm = { name: '', email: '', password: '', goal: '', agree: false }

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Введите имя'
  if (!form.email.includes('@')) errors.email = 'Введите правильный email'
  if (form.password.length < 6) errors.password = 'Минимум 6 символов'
  if (!form.goal) errors.goal = 'Выберите цель'
  if (!form.agree) errors.agree = 'Нужно согласие'
  return errors
}

export default function LoginPage() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    document.title = 'Вход | AIFE'
  }, [])

  function handleChange(event) {
    const { name, type, value, checked } = event.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
    setErrors({ ...errors, [name]: '' })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const newErrors = validate(form)
    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      login({ name: form.name.trim(), email: form.email })
    }
  }

  function handleReset() {
    setForm(emptyForm)
    setErrors({})
  }

  if (user) {
    return (
      <section className="form" role="status">
        <h1>Вы успешно вошли</h1>
        <p>Здравствуйте, {user.name}!</p>
        <Button onClick={() => navigate(location.state?.from || '/catalog')}>Продолжить</Button>
      </section>
    )
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <h1>Вход</h1>

      <div className="field">
        <label htmlFor="name">Имя</label>
        <input id="name" name="name" type="text" value={form.name} onChange={handleChange} />
        {errors.name && <p className="error">{errors.name}</p>}
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
        {errors.email && <p className="error">{errors.email}</p>}
      </div>

      <div className="field">
        <label htmlFor="password">Пароль</label>
        <input id="password" name="password" type="password" value={form.password} onChange={handleChange} />
        {errors.password && <p className="error">{errors.password}</p>}
      </div>

      <div className="field">
        <label htmlFor="goal">Для чего нужна видеокарта</label>
        <select id="goal" name="goal" value={form.goal} onChange={handleChange}>
          <option value="">Выберите</option>
          <option value="study">Учёба</option>
          <option value="work">Работа</option>
          <option value="hobby">Хобби</option>
        </select>
        {errors.goal && <p className="error">{errors.goal}</p>}
      </div>

      <div className="field">
        <label className="checkbox">
          <input name="agree" type="checkbox" checked={form.agree} onChange={handleChange} />
          Согласен на обработку данных
        </label>
        {errors.agree && <p className="error">{errors.agree}</p>}
      </div>

      <div className="form-actions">
        <Button type="submit">Войти</Button>
        <Button variant="outline" onClick={handleReset}>Очистить</Button>
      </div>
    </form>
  )
}
