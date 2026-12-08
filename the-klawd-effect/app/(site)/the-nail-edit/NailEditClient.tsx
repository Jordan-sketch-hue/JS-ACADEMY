'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { X } from 'lucide-react'
import type { PortfolioItem, PortfolioCategory } from '@/lib/types'
import { BRAND } from '@/lib/constants'

interface Props {
  items: PortfolioItem[]
  categories: PortfolioCategory[]
}

type FilterState = {
  shape: string
  length: string
  style: string
}

export default function NailEditClient({ items, categories }: Props) {
  const [filters, setFilters] = useState<FilterState>({ shape: '', length: '', style: '' })
  const [lightbox, setLightbox] = useState<PortfolioItem | null>(null)

  const shapes = categories.filter(c => c.category_type === 'shape')
  const lengths = categories.filter(c => c.category_type === 'length')
  const styles = categories.filter(c => c.category_type === 'style')

  const filtered = useMemo(() => {
    return items.filter(item => {
      if (filters.shape && item.shape !== filters.shape) return false
      if (filters.length && item.length !== filters.length) return false
      if (filters.style && item.style !== filters.style) return false
      return true
    })
  }, [items, filters])

  const toggleFilter = (type: keyof FilterState, value: string) => {
    setFilters(prev => ({ ...prev, [type]: prev[type] === value ? '' : value }))
  }

  const clearFilters = () => setFilters({ shape: '', length: '', style: '' })
  const hasFilters = Object.values(filters).some(Boolean)

  return (
    <>
      {/* Header */}
      <section className="py-20" style={{ backgroundColor: 'var(--warm-ivory)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>Portfolio</p>
          <h1 className="font-display font-light" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: 'var(--espresso)', lineHeight: '1.1' }}>
            The Nail Edit
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed" style={{ color: 'var(--soft-charcoal)' }}>
            Browse our work. Filter by shape, length, or style to find your next set — then use it as inspiration when you book.
          </p>
          <p className="mt-3 text-xs italic" style={{ color: 'var(--rose-bronze)' }}>
            All work shown with client consent. No AI-generated imagery.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-16 z-40 border-b" style={{ backgroundColor: 'rgba(248,245,240,0.97)', backdropFilter: 'blur(8px)', borderColor: 'rgba(216,193,178,0.4)' }}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-wrap gap-6 items-center">
            {/* Shape */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-medium tracking-widest uppercase" style={{ color: 'var(--espresso)', letterSpacing: '0.1em', minWidth: '3rem' }}>Shape</span>
              {shapes.map(c => (
                <button
                  key={c.slug}
                  onClick={() => toggleFilter('shape', c.slug)}
                  className="px-3 py-1 text-xs tracking-wider transition-all"
                  style={{
                    backgroundColor: filters.shape === c.slug ? 'var(--espresso)' : 'transparent',
                    color: filters.shape === c.slug ? 'var(--porcelain)' : 'var(--soft-charcoal)',
                    border: '1px solid',
                    borderColor: filters.shape === c.slug ? 'var(--espresso)' : 'rgba(216,193,178,0.6)',
                    letterSpacing: '0.08em',
                  }}
                >
                  {c.name}
                </button>
              ))}
            </div>

            {/* Length */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-medium tracking-widest uppercase" style={{ color: 'var(--espresso)', letterSpacing: '0.1em', minWidth: '3rem' }}>Length</span>
              {lengths.map(c => (
                <button
                  key={c.slug}
                  onClick={() => toggleFilter('length', c.slug)}
                  className="px-3 py-1 text-xs tracking-wider transition-all"
                  style={{
                    backgroundColor: filters.length === c.slug ? 'var(--espresso)' : 'transparent',
                    color: filters.length === c.slug ? 'var(--porcelain)' : 'var(--soft-charcoal)',
                    border: '1px solid',
                    borderColor: filters.length === c.slug ? 'var(--espresso)' : 'rgba(216,193,178,0.6)',
                    letterSpacing: '0.08em',
                  }}
                >
                  {c.name}
                </button>
              ))}
            </div>

            {/* Style */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-medium tracking-widest uppercase" style={{ color: 'var(--espresso)', letterSpacing: '0.1em', minWidth: '2.5rem' }}>Style</span>
              {styles.map(c => (
                <button
                  key={c.slug}
                  onClick={() => toggleFilter('style', c.slug)}
                  className="px-3 py-1 text-xs tracking-wider transition-all"
                  style={{
                    backgroundColor: filters.style === c.slug ? 'var(--espresso)' : 'transparent',
                    color: filters.style === c.slug ? 'var(--porcelain)' : 'var(--soft-charcoal)',
                    border: '1px solid',
                    borderColor: filters.style === c.slug ? 'var(--espresso)' : 'rgba(216,193,178,0.6)',
                    letterSpacing: '0.08em',
                  }}
                >
                  {c.name}
                </button>
              ))}
            </div>

            {hasFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-xs"
                style={{ color: 'var(--rose-bronze)' }}
              >
                <X size={12} />
                Clear
              </button>
            )}

            <span className="ml-auto text-xs" style={{ color: 'var(--soft-charcoal)' }}>
              {filtered.length} {filtered.length === 1 ? 'set' : 'sets'}
            </span>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-12" style={{ backgroundColor: 'var(--porcelain)' }}>
        <div className="max-w-7xl mx-auto px-6">
          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <p className="font-display font-light text-2xl mb-4" style={{ color: 'var(--espresso)' }}>No results.</p>
              <p className="text-sm mb-6" style={{ color: 'var(--soft-charcoal)' }}>Try adjusting your filters.</p>
              <button onClick={clearFilters} className="text-xs font-medium tracking-widest uppercase" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
              {filtered.map(item => (
                <button
                  key={item.id}
                  onClick={() => setLightbox(item)}
                  className="break-inside-avoid w-full block overflow-hidden group"
                  style={{ backgroundColor: 'var(--soft-nude)' }}
                >
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src={item.image_url}
                      alt={item.alt_text ?? item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ backgroundColor: 'var(--espresso)' }}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="font-display font-light mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--porcelain)' }}>
            Found your inspiration?
          </h2>
          <p className="text-sm mb-8" style={{ color: 'var(--soft-nude)' }}>
            Bring your inspo and we&apos;ll bring it to life.
          </p>
          <a
            href={BRAND.acuityUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 text-xs font-medium tracking-widest uppercase"
            style={{ backgroundColor: 'var(--porcelain)', color: 'var(--espresso)', letterSpacing: '0.12em' }}
          >
            Use This as Inspiration — Book Now
          </a>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(48,37,34,0.95)' }}
          onClick={() => setLightbox(null)}
        >
          <div
            className="max-w-lg w-full"
            onClick={e => e.stopPropagation()}
          >
            <img
              src={lightbox.image_url}
              alt={lightbox.alt_text ?? lightbox.title}
              className="w-full object-cover"
              style={{ maxHeight: '70vh' }}
            />
            <div className="p-6" style={{ backgroundColor: 'var(--warm-ivory)' }}>
              <h3 className="font-display font-medium text-xl mb-2" style={{ color: 'var(--espresso)' }}>{lightbox.title}</h3>
              <div className="flex gap-3 flex-wrap mb-4">
                {lightbox.shape && <span className="text-xs" style={{ color: 'var(--soft-charcoal)' }}>{lightbox.shape}</span>}
                {lightbox.length && <span className="text-xs" style={{ color: 'var(--soft-charcoal)' }}>{lightbox.length}</span>}
                {lightbox.style && <span className="text-xs" style={{ color: 'var(--soft-charcoal)' }}>{lightbox.style}</span>}
              </div>
              <div className="flex items-center justify-between">
                <a
                  href={BRAND.acuityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium tracking-widest uppercase"
                  style={{ color: 'var(--rose-bronze)', letterSpacing: '0.12em' }}
                >
                  Use This as Inspiration →
                </a>
                <button
                  onClick={() => setLightbox(null)}
                  className="text-xs"
                  style={{ color: 'var(--soft-charcoal)' }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
