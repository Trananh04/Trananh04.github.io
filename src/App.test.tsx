import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('Jack portfolio landing page', () => {
  it('renders the portfolio sections in the requested order', () => {
    render(<App />)

    const headings = screen.getAllByRole('heading').map((heading) => heading.textContent)
    expect(headings[0]).toMatch(/hi, i'm jack/i)
    expect(headings).toEqual(expect.arrayContaining(['About me', 'Services', 'Project']))

    const sections = Array.from(document.querySelectorAll('main > section')).map(
      (section) => section.id,
    )
    expect(sections).toEqual(['hero', 'marquee', 'about', 'services', 'projects'])
    expect(screen.getByText(/driven by crafting striking/i)).toBeInTheDocument()
  })

  it('exposes usable navigation and contact links', () => {
    render(<App />)

    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '#about')
    expect(screen.getByRole('link', { name: 'Price' })).toHaveAttribute('href', '#services')
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '#projects')
    expect(screen.getAllByRole('link', { name: /contact me/i })[0]).toHaveAttribute(
      'href',
      'mailto:anhtank47@gmail.com',
    )
  })

  it('provides descriptive image text and lazy-loads gallery media', () => {
    render(<App />)

    expect(screen.getByAltText('Jack, 3D creator')).toBeInTheDocument()
    const lazyImages = Array.from(document.querySelectorAll('img[loading="lazy"]'))
    expect(lazyImages.length).toBeGreaterThanOrEqual(25)
    expect(lazyImages.every((image) => image.getAttribute('alt'))).toBe(true)
  })
})
