import { getSql } from "./index";

// ── Auth helper ────────────────────────────────────────────────────────────

export async function getAdminProfile(clerkId: string) {
  const rows = await getSql()`
    SELECT ap.*, r.name as role_name, r.permissions
    FROM lmr_admin_profiles ap
    JOIN lmr_roles r ON r.id = ap.role_id
    WHERE ap.clerk_id = ${clerkId} AND ap.is_active = true
  `;
  return rows[0] ?? null;
}

export async function upsertAdminLastLogin(clerkId: string) {
  await getSql()`
    UPDATE lmr_admin_profiles SET last_login = NOW() WHERE clerk_id = ${clerkId}
  `;
}

// ── Dashboard stats ───────────────────────────────────────────────────────

export async function getDashboardStats() {
  const [bookings, revenue, beats, subscribers] = await Promise.all([
    getSql()`
      SELECT
        COUNT(*) FILTER (WHERE status = 'new')           as new_inquiries,
        COUNT(*) FILTER (WHERE status = 'confirmed' AND preferred_date = CURRENT_DATE) as today_sessions,
        COUNT(*) FILTER (WHERE status = 'awaiting_deposit') as awaiting_deposit,
        COUNT(*) FILTER (WHERE preferred_date >= CURRENT_DATE AND preferred_date <= CURRENT_DATE + 7
          AND status NOT IN ('cancelled','no_show')) as upcoming_7d
      FROM lmr_bookings
    `,
    getSql()`
      SELECT
        COALESCE(SUM(amount) FILTER (WHERE currency = 'JMD'), 0) as total_jmd,
        COALESCE(SUM(amount) FILTER (WHERE currency = 'USD'), 0) as total_usd,
        COALESCE(SUM(amount) FILTER (WHERE currency = 'JMD'
          AND DATE_TRUNC('month', payment_date) = DATE_TRUNC('month', NOW())), 0) as month_jmd
      FROM lmr_payments
    `,
    getSql()`
      SELECT
        COUNT(*) as total_published,
        COUNT(*) FILTER (WHERE exclusive_sold = true) as exclusive_sold
      FROM lmr_beats WHERE is_published = true
    `,
    getSql()`
      SELECT COUNT(*) as total FROM lmr_subscribers WHERE is_active = true
    `,
  ]);
  return {
    bookings: bookings[0],
    revenue: revenue[0],
    beats: beats[0],
    subscribers: subscribers[0],
  };
}

// ── Bookings CRUD ─────────────────────────────────────────────────────────

export async function listBookings(filters?: {
  status?: string;
  from?: string;
  to?: string;
}) {
  return await getSql()`
    SELECT b.*, s.name as service_name,
      ap.full_name as assigned_to_name
    FROM lmr_bookings b
    JOIN lmr_services s ON s.id = b.service_id
    LEFT JOIN lmr_admin_profiles ap ON ap.id = b.assigned_staff_id
    ORDER BY b.preferred_date ASC, b.preferred_time ASC
  `;
}

export async function updateBookingStatus(
  bookingId: string,
  status: string,
  staffId: string,
  note?: string
) {
  await getSql()`BEGIN`;
  const prev = await getSql()`SELECT status FROM lmr_bookings WHERE id = ${bookingId}`;
  await getSql()`
    UPDATE lmr_bookings SET status = ${status}, updated_at = NOW()
    WHERE id = ${bookingId}
  `;
  await getSql()`
    INSERT INTO lmr_booking_status_history (booking_id, from_status, to_status, changed_by, note)
    VALUES (${bookingId}, ${prev[0]?.status ?? null}, ${status}, ${staffId}, ${note ?? null})
  `;
  await getSql()`COMMIT`;
}

// ── Beats CRUD ────────────────────────────────────────────────────────────

export async function listAdminBeats() {
  return await getSql()`
    SELECT b.*, bc.name as category_name,
      COUNT(bl.id) as license_count
    FROM lmr_beats b
    LEFT JOIN lmr_beat_categories bc ON bc.id = b.category_id
    LEFT JOIN lmr_beat_licenses bl ON bl.beat_id = b.id AND bl.payment_status = 'paid'
    GROUP BY b.id, bc.name
    ORDER BY b.created_at DESC
  `;
}

export async function upsertBeat(data: Record<string, unknown>) {
  if (data.id) {
    return await getSql()`
      UPDATE lmr_beats SET
        title = ${data.title as string},
        slug = ${data.slug as string},
        category_id = ${data.category_id as number ?? null},
        genre = ${data.genre as string ?? null},
        bpm = ${data.bpm as number ?? null},
        musical_key = ${data.musical_key as string ?? null},
        is_published = ${data.is_published as boolean},
        is_featured = ${data.is_featured as boolean},
        updated_at = NOW()
      WHERE id = ${data.id as string}
      RETURNING *
    `;
  }
  return await getSql()`
    INSERT INTO lmr_beats (title, slug, category_id, genre, bpm, musical_key, is_published, is_featured)
    VALUES (${data.title as string}, ${data.slug as string}, ${data.category_id as number ?? null},
      ${data.genre as string ?? null}, ${data.bpm as number ?? null},
      ${data.musical_key as string ?? null}, ${data.is_published as boolean ?? false},
      ${data.is_featured as boolean ?? false})
    RETURNING *
  `;
}

// ── Clients CRUD ──────────────────────────────────────────────────────────

export async function listClients() {
  return await getSql()`
    SELECT c.*,
      COUNT(DISTINCT b.id) as booking_count,
      COUNT(DISTINCT bl.id) as license_count
    FROM lmr_clients c
    LEFT JOIN lmr_bookings b ON b.client_id = c.id
    LEFT JOIN lmr_beat_licenses bl ON bl.client_id = c.id
    WHERE c.is_archived = false
    GROUP BY c.id
    ORDER BY c.created_at DESC
  `;
}

// ── Releases CRUD ─────────────────────────────────────────────────────────

export async function listAdminReleases() {
  return await getSql()`
    SELECT r.*,
      COUNT(DISTINCT t.id) as track_count,
      COUNT(DISTINCT sl.id) as platform_count
    FROM lmr_releases r
    LEFT JOIN lmr_release_tracks t ON t.release_id = r.id
    LEFT JOIN lmr_streaming_links sl ON sl.release_id = r.id
    GROUP BY r.id
    ORDER BY r.release_date DESC NULLS LAST
  `;
}

// ── Finance ───────────────────────────────────────────────────────────────

export async function getRevenueReport(months = 6) {
  return await getSql()`
    SELECT
      DATE_TRUNC('month', payment_date) as month,
      currency,
      SUM(amount) as total,
      COUNT(*) as payment_count
    FROM lmr_payments
    WHERE payment_date >= CURRENT_DATE - INTERVAL '${months} months'
    GROUP BY 1, 2
    ORDER BY 1 DESC
  `;
}

export async function listInvoices() {
  return await getSql()`
    SELECT i.*, c.full_name as client_name, c.artist_name
    FROM lmr_invoices i
    LEFT JOIN lmr_clients c ON c.id = i.client_id
    ORDER BY i.created_at DESC
  `;
}

// ── Subscribers ───────────────────────────────────────────────────────────

export async function listSubscribers() {
  return await getSql()`
    SELECT * FROM lmr_subscribers
    WHERE is_active = true
    ORDER BY created_at DESC
  `;
}

// ── Audit log ─────────────────────────────────────────────────────────────

export async function writeAuditLog(data: {
  staff_id?: string;
  action: string;
  table_name?: string;
  record_id?: string;
  old_data?: unknown;
  new_data?: unknown;
}) {
  await getSql()`
    INSERT INTO lmr_audit_logs (staff_id, action, table_name, record_id, old_data, new_data)
    VALUES (
      ${data.staff_id ?? null}, ${data.action},
      ${data.table_name ?? null}, ${data.record_id ?? null},
      ${data.old_data ? JSON.stringify(data.old_data) : null},
      ${data.new_data ? JSON.stringify(data.new_data) : null}
    )
  `;
}
