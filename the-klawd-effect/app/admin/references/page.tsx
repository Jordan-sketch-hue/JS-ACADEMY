import { sql } from '@/lib/db'
import Link from 'next/link'
import Image from 'next/image'
import type { DesignReference } from '@/lib/types'

export const dynamic = 'force-dynamic'

export default async function ReferencesPage() {
  const refs = await sql`
    SELECT dr.*, c.full_name
    FROM klawd_design_references dr
    LEFT JOIN klawd_clients c ON dr.client_id = c.id
    ORDER BY dr.created_at DESC
  ` as (DesignReference & { full_name: string | null })[]

  return (
    <div className="p-8">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="font-display text-3xl font-light mb-1" style={{ color: '#F8F5F0' }}>Design References</h1>
          <p className="text-xs" style={{ color: '#A77C70' }}>Client inspo images saved for reference</p>
        </div>
        <Link
          href="/admin/references/new"
          className="px-4 py-2 text-xs font-medium tracking-widest uppercase"
          style={{ backgroundColor: '#A77C70', color: '#F8F5F0', letterSpacing: '0.1em' }}
        >
          Save Reference
        </Link>
      </div>

      {refs.length === 0 && (
        <div className="text-center py-16 text-xs" style={{ color: '#514844' }}>
          No design references saved yet.
        </div>
      )}

      <div className="grid grid-cols-4 gap-4">
        {refs.map(ref => (
          <Link key={ref.id} href={`/admin/references/${ref.id}`} className="block group">
            <div className="aspect-square relative overflow-hidden" style={{ backgroundColor: '#302522' }}>
              {ref.image_url ? (
                <Image src={ref.image_url} alt={ref.caption || 'Reference'} fill className="object-cover" sizes="200px" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-xs" style={{ color: '#514844' }}>No image</span>
                </div>
              )}
            </div>
            <div className="pt-2">
              <p className="text-xs font-medium" style={{ color: '#D8C1B2' }}>{ref.caption || 'Untitled reference'}</p>
              {ref.full_name && <p className="text-xs" style={{ color: '#A77C70' }}>{ref.full_name}</p>}
              {ref.tags && ref.tags.length > 0 && (
                <div className="flex gap-1 flex-wrap mt-1">
                  {(ref.tags as string[]).slice(0, 3).map(tag => (
                    <span key={tag} className="text-xs px-1.5 py-0.5" style={{ backgroundColor: 'rgba(248,245,240,0.06)', color: '#514844' }}>{tag}</span>
                  ))}
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
