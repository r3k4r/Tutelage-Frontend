import { fireEvent, render } from '@testing-library/react'
import { expect, it } from 'vitest'
import PageHero from '@/components/app/PageHero'

const src = (container) => decodeURIComponent(container.querySelector('img').getAttribute('src'))

it('shows our own picture when the hero image link is dead', () => {
  const { container } = render(<PageHero title="Reading" image="https://example.com/gone.jpg" />)
  expect(src(container)).toContain('example.com/gone.jpg')
  fireEvent.error(container.querySelector('img'))
  expect(src(container)).toContain('/eslresource/hero.jpg')
})
