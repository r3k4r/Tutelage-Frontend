import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import NotFound from '@/app/not-found'
import { Footer } from '@/components/layouts/site/Footer'

const LEVELS = ['a1', 'a2', 'b1', 'b2', 'c1']
const SKILLS = ['listening', 'speaking', 'reading', 'writing']

/** Is there a page for this path? Knows the two dynamic routes the footer links to. */
function pageExists(path) {
  const [, area, slug] = path.split('/')
  if (area === 'levels' && slug) return LEVELS.includes(slug)
  if (area === 'skills' && slug) return SKILLS.includes(slug)
  return ['page.jsx', 'page.js'].some((file) => existsSync(join(process.cwd(), 'app', path, file)))
}

describe.each([['footer', Footer], ['404 page', NotFound]])('%s', (_, Component) => {
  it('links only to pages that exist', () => {
    const { container } = render(<Component />)
    const paths = [...container.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href'))
    expect(paths.length).toBeGreaterThan(0)
    expect(paths.filter((p) => !pageExists(p))).toEqual([])
  })
})

it('footer phone numbers match what they dial', () => {
  const { container } = render(<Footer />)
  const digits = (s) => s.replace(/\D/g, '').replace(/^9640?/, '')
  for (const a of container.querySelectorAll('a[href^="tel:"]')) {
    expect(digits(a.textContent)).toBe(digits(a.getAttribute('href')))
  }
})
