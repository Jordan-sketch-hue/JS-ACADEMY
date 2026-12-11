import { getSql } from "./index";

// ── Beats ──────────────────────────────────────────────────────────────────

export async function getPublishedBeats(limitOrFilters?: number | {
  category?: string;
  mood?: string;
  bpmMin?: number;
  bpmMax?: number;
  priceMax?: number;
}) {
  return await getSql()`
    SELECT b.*, bc.name as category_name
    FROM lmr_beats b
    LEFT JOIN lmr_beat_categories bc ON b.category_id = bc.id
    WHERE b.is_published = true
      AND b.exclusive_sold = false
    ORDER BY b.is_featured DESC, b.display_order ASC, b.created_at DESC
    LIMIT ${typeof limitOrFilters === "number" ? limitOrFilters : 50}
  `;
}

export async function getBeatBySlug(slug: string) {
  const rows = await getSql()`
    SELECT b.*, bc.name as category_name
    FROM lmr_beats b
    LEFT JOIN lmr_beat_categories bc ON b.category_id = bc.id
    WHERE b.slug = ${slug} AND b.is_published = true
  `;
  return rows[0] ?? null;
}

export async function incrementBeatPlayCount(beatId: string) {
  await getSql()`
    UPDATE lmr_beats SET play_count = play_count + 1 WHERE id = ${beatId}
  `;
}

// ── Releases ──────────────────────────────────────────────────────────────

export async function getPublishedReleases(limit = 20) {
  return await getSql()`
    SELECT r.*,
      COALESCE(
        json_agg(DISTINCT jsonb_build_object('platform', sl.platform, 'url', sl.url))
        FILTER (WHERE sl.id IS NOT NULL), '[]'
      ) as streaming_links,
      COALESCE(
        json_agg(DISTINCT jsonb_build_object('role', rc.role, 'name', rc.name))
        FILTER (WHERE rc.id IS NOT NULL), '[]'
      ) as credits
    FROM lmr_releases r
    LEFT JOIN lmr_streaming_links sl ON sl.release_id = r.id
    LEFT JOIN lmr_release_credits rc ON rc.release_id = r.id
    WHERE r.is_published = true
    GROUP BY r.id
    ORDER BY r.is_featured DESC, r.release_date DESC
    LIMIT ${limit}
  `;
}

export async function getReleaseBySlug(slug: string) {
  const rows = await getSql()`
    SELECT r.*,
      COALESCE(
        json_agg(DISTINCT jsonb_build_object('platform', sl.platform, 'url', sl.url))
        FILTER (WHERE sl.id IS NOT NULL), '[]'
      ) as streaming_links,
      COALESCE(
        json_agg(DISTINCT jsonb_build_object('role', rc.role, 'name', rc.name))
        FILTER (WHERE rc.id IS NOT NULL), '[]'
      ) as credits,
      COALESCE(
        json_agg(DISTINCT jsonb_build_object('number', t.track_number, 'title', t.title, 'duration', t.duration_sec))
        FILTER (WHERE t.id IS NOT NULL), '[]'
      ) as tracks
    FROM lmr_releases r
    LEFT JOIN lmr_streaming_links sl ON sl.release_id = r.id
    LEFT JOIN lmr_release_credits rc ON rc.release_id = r.id
    LEFT JOIN lmr_release_tracks t ON t.release_id = r.id
    WHERE r.slug = ${slug} AND r.is_published = true
    GROUP BY r.id
  `;
  return rows[0] ?? null;
}

// ── Services ──────────────────────────────────────────────────────────────

export async function getPublishedServices() {
  return await getSql()`
    SELECT * FROM lmr_services
    WHERE is_published = true
    ORDER BY display_order ASC
  `;
}

// ── Bookings ──────────────────────────────────────────────────────────────

export async function createBooking(data: {
  service_id: string;
  full_name: string;
  artist_name?: string;
  email: string;
  whatsapp?: string;
  preferred_date: string;
  preferred_time: string;
  budget_jmd?: number;
  project_description?: string;
  reference_url?: string;
  consent: boolean;
}) {
  const rows = await getSql()`
    INSERT INTO lmr_bookings (
      service_id, full_name, artist_name, email, whatsapp,
      preferred_date, preferred_time, budget_jmd, project_description,
      reference_url, consent
    ) VALUES (
      ${data.service_id}, ${data.full_name}, ${data.artist_name ?? null},
      ${data.email}, ${data.whatsapp ?? null}, ${data.preferred_date},
      ${data.preferred_time}, ${data.budget_jmd ?? null},
      ${data.project_description ?? null}, ${data.reference_url ?? null},
      ${data.consent}
    )
    RETURNING id, created_at
  `;
  return rows[0];
}

// ── Subscribers ───────────────────────────────────────────────────────────

export async function createSubscriber(email: string, firstName?: string) {
  const rows = await getSql()`
    INSERT INTO lmr_subscribers (email, first_name)
    VALUES (${email}, ${firstName ?? null})
    ON CONFLICT (email) DO UPDATE SET is_active = true
    RETURNING id
  `;
  return rows[0];
}

// ── Beat License Inquiry ──────────────────────────────────────────────────

export async function createBeatLicenseInquiry(data: {
  beat_id: string;
  tier_id: number;
  licensee_name: string;
  licensee_email: string;
  artist_name?: string;
  currency: "JMD" | "USD";
}) {
  const rows = await getSql()`
    INSERT INTO lmr_beat_licenses (
      beat_id, tier_id, licensee_name, licensee_email,
      artist_name, currency
    ) VALUES (
      ${data.beat_id}, ${data.tier_id}, ${data.licensee_name},
      ${data.licensee_email}, ${data.artist_name ?? null}, ${data.currency}
    )
    RETURNING id, created_at
  `;
  return rows[0];
}

// ── Site Settings ─────────────────────────────────────────────────────────

export async function getSiteSettings() {
  const rows = await getSql()`SELECT key, value FROM lmr_site_settings`;
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
}

// ── News ──────────────────────────────────────────────────────────────────

export async function getPublishedNews(limit = 6) {
  return await getSql()`
    SELECT * FROM lmr_news
    WHERE is_published = true
    ORDER BY published_at DESC
    LIMIT ${limit}
  `;
}

// ── License Tiers ─────────────────────────────────────────────────────────

export async function getLicenseTiers() {
  return await getSql()`SELECT * FROM lmr_license_tiers ORDER BY id ASC`;
}
