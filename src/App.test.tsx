import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from './App'

test('renders VELMORA brand name', () => {
  render(<App />)
  const brandElements = screen.getAllByText(/VELMORA/i)
  expect(brandElements.length).toBeGreaterThan(0)
})
