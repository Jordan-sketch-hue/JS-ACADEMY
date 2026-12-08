import { Metadata } from 'next'
import { sql } from '@/lib/db'
import type { PortfolioItem, PortfolioCategory } from '@/lib/types'
import NailEditClient from './NailEditClient'

export const metadata: Metadata = {
  title: 'The Nail Edit — Portfolio',
  description: 'Browse The Klawd Effect portfolio. Filter by shape, length, style, colour, and finish. Find your inspiration and book.',
}

export const revalidate = 3600

async function getPortfolioData() {
  const [items, categories] = await Promise.all([
    sql`SELECT * FROM klawd_portfolio_items WHERE published = true ORDER BY display_order ASC, created_at DESC` as unknown as Promise<PortfolioItem[]>,
    sql`SELECT * FROM klawd_portfolio_categories ORDER BY category_type, display_order` as unknown as Promise<PortfolioCategory[]>,
  ])
  return { items: items as unknown as PortfolioItem[], categories: categories as unknown as PortfolioCategory[] }
}

export default async function NailEditPage() {
  const { items, categories } = await getPortfolioData()
  return <NailEditClient items={items} categories={categories} />
}
