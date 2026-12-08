import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

/**
 * Verifies the request is from the studio admin.
 * Returns the userId on success, or a 401/403 NextResponse on failure.
 */
export async function requireAdmin(): Promise<string | NextResponse> {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const adminId = process.env.ADMIN_USER_ID
  if (adminId && userId !== adminId) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  return userId
}
