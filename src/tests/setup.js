import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'

window.scrollTo = () => {}

afterEach(() => {
  cleanup()
  localStorage.clear()
})
