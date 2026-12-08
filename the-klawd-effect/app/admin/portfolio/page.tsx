import { sql } from '@/lib/db'
import Link from 'next/link'
import Image from 'next/image'
import type { PortfolioItem } from '@/lib/types'

export const dynamic = 'force-dynamic'

export default async function PortfolioAdminPage() {
  const items = await sql`
    SELECT pi.*, pc.name as category_name
    FROM klawd_portfolio_items pi
    LEFT JOIN klawd_portfolio_categories pc ON pi.category_id = pc.id
    ORDER BY pi.published DESC, pi.display_order ASC, pi.created_at DESC
  ` as (PortfolioItem & { category_name: string })[]

  const published = items.filter(i => i.published)
  const drafts = items.filter(i => !i.published)

  return (
    <div className="p-8">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="font-display text-3xl font-light mb-1" style={{ color: '#F8F5F0' }}>Portfolio</h1>
          <p className="text-xs" style={{ color: '#A77C70' }}>{published.length} published · {drafts.length} drafts</p>
        </div>
        <Link
          href="/admin/portfolio/new"
          className="px-4 py-2 text-xs font-medium tracking-widest uppercase"
          style={{ backgroundColor: '#A77C70', color: '#F8F5F0', letterSpacing: '0.1em' }}
        >
          Upload Photo
        </Link>
      </div>

      {/* Published */}
      {published.length > 0 && (
        <div className="mb-10">
          <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: '#A77C70', letterSpacing: '0.12em' }}>Published</p>
          <div className="grid grid-cols-4 gap-3">
            {published.map(item => (
              <Link key={item.id} href={`/admin/portfolio/${item.id}`} className="group block">
                <div className="aspect-square overflow-hidden relative" style={{ backgroundColor: '#302522' }}>
                  {item.image_url ? (
                    <Image
                      src={item.image_url}
                      alt={item.alt_text || item.caption || 'Nail set'}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 25vw, 200px"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-xs" style={{ color: '#514844' }}>No image</span>
                    </div>
                  )}
                  {item.featured && (
                    <span className="absolute top-2 right-2 text-xs px-1.5 py-0.5" style={{ backgroundColor: '#A77C70', color: '#F8F5F0' }}>
                      Featured
                    </span>
                  )}
                </div>
                <div className="pt-2">
                  <p className="text-xs font-medium" style={{ color: '#D8C1B2' }}>{item.caption || 'Untitled'}</p>
                  <p className="text-xs" style={{ color: '#514844' }}>{item.category_name || 'Uncategorised'}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Drafts */}
      {drafts.length > 0 && (
        <div>
          <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: '#514844', letterSpacing: '0.12em' }}>Drafts</p>
          <div className="grid grid-cols-4 gap-3">
            {drafts.map(item => (
              <Link key={item.id} href={`/admin/portfolio/${item.id}`} className="group block opacity-50 hover:opacity-70 transition-opacity">
                <div className="aspect-square overflow-hidden relative" style={{ backgroundColor: '#302522' }}>
                  {item.image_url ? (
                    <Image src={item.image_url} alt={item.alt_text || ''} fill className="object-cover" sizes="200px" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-xs" style={{ color: '#514844' }}>No image</span>
                    </div>
                  )}
                </div>
                <p className="text-xs pt-2" style={{ color: '#514844' }}>{item.caption || 'Draft'}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {items.length === 0 && (
        <div className="text-center py-16 text-xs" style={{ color: '#514844' }}>
          No portfolio items yet. Upload your first nail set photo.
        </div>
      )}
    </div>
  )
}
