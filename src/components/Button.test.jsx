import { render, screen } from '@testing-library/react'
import { Button } from './Button'
import { expect, test } from 'vitest'

test('renders button with children', () => {
  render(<Button>Click me</Button>)
  expect(screen.getByText('Click me')).toBeInTheDocument()
})

test('applies primary variant by default', () => {
  render(<Button>Click me</Button>)
  expect(screen.getByRole('button')).toHaveClass('bg-primary')
})
