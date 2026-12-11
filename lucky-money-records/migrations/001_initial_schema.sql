-- Lucky Money Records — Initial Schema
-- Prefix: lmr_*
-- Run against: Neon project lucky-money-records

-- ─── ROLES & STAFF ────────────────────────────────────────────────────────────

CREATE TABLE lmr_roles (
  id          SERIAL PRIMARY KEY,
  name        TEXT NOT NULL UNIQUE, -- owner, label_manager, producer, engineer, content, finance
  permissions JSONB NOT NULL DEFAULT '{}',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO lmr_roles (name, permissions) VALUES
  ('owner',          '{"all": true}'),
  ('label_manager',  '{"bookings": true, "clients": true, "artists": true, "releases": true, "beats": true, "licenses": true, "projects": true, "marketing": true, "reports": true}'),
  ('producer',       '{"beats": true, "releases": true, "projects": true}'),
  ('engineer',       '{"bookings": true, "projects": true}'),
  ('content',        '{"releases": true, "marketing": true, "media": true}'),
  ('finance',        '{"finance": true, "invoices": true, "reports": true}');

CREATE TABLE lmr_admin_profiles (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clerk_id     TEXT NOT NULL UNIQUE,
  role_id      INTEGER NOT NULL REFERENCES lmr_roles(id),
  full_name    TEXT NOT NULL,
  email        TEXT NOT NULL,
  avatar_url   TEXT,
  is_active    BOOLEAN NOT NULL DEFAULT TRUE,
  last_login   TIMESTAMPTZ,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE lmr_staff_availability (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  staff_id     UUID NOT NULL REFERENCES lmr_admin_profiles(id) ON DELETE CASCADE,
  day_of_week  SMALLINT NOT NULL CHECK (day_of_week BETWEEN 0 AND 6),
  start_time   TIME NOT NULL,
  end_time     TIME NOT NULL,
  is_available BOOLEAN NOT NULL DEFAULT TRUE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── CLIENTS ──────────────────────────────────────────────────────────────────

CREATE TABLE lmr_clients (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name         TEXT NOT NULL,
  artist_name       TEXT,
  email             TEXT,
  whatsapp          TEXT,
  instagram         TEXT,
  country           TEXT DEFAULT 'Jamaica',
  notes             TEXT,
  marketing_consent BOOLEAN NOT NULL DEFAULT FALSE,
  consent_date      TIMESTAMPTZ,
  source            TEXT, -- booking, beat_purchase, website, referral
  total_spent_jmd   NUMERIC(12,2) NOT NULL DEFAULT 0,
  total_spent_usd   NUMERIC(10,2) NOT NULL DEFAULT 0,
  is_archived       BOOLEAN NOT NULL DEFAULT FALSE,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── ARTISTS (ROSTER) ─────────────────────────────────────────────────────────

CREATE TABLE lmr_artists (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  stage_name       TEXT NOT NULL,
  full_name        TEXT,
  email            TEXT,
  whatsapp         TEXT,
  instagram        TEXT,
  genres           TEXT[],
  bio_short        TEXT,
  bio_long         TEXT,
  photo_url        TEXT,
  status           TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','inactive','development','signed','unsigned')),
  contract_url     TEXT,
  contract_start   DATE,
  contract_end     DATE,
  notes            TEXT,
  is_featured      BOOLEAN NOT NULL DEFAULT FALSE,
  display_order    INTEGER NOT NULL DEFAULT 0,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── SERVICES ─────────────────────────────────────────────────────────────────

CREATE TABLE lmr_services (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            TEXT NOT NULL,
  slug            TEXT NOT NULL UNIQUE,
  description     TEXT,
  duration_hours  NUMERIC(4,1),
  price_jmd       NUMERIC(10,2),
  price_usd       NUMERIC(8,2),
  is_bookable     BOOLEAN NOT NULL DEFAULT TRUE,
  is_published    BOOLEAN NOT NULL DEFAULT TRUE,
  display_order   INTEGER NOT NULL DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO lmr_services (name, slug, description, is_bookable) VALUES
  ('Recording Session',       'recording-session',   'Professional studio recording with vocal booth and board support.', TRUE),
  ('Beat Production',         'beat-production',     'Custom instrumental production tailored to your sound.', TRUE),
  ('Mixing & Mastering',      'mixing-mastering',    'Professional audio finishing and release preparation.', TRUE),
  ('Artist Development',      'artist-development',  'Creative direction, branding, recording guidance and release planning.', TRUE),
  ('Feature / Collaboration', 'feature-collab',      'Artist features, songwriting and creative partnerships with Cash.', TRUE),
  ('Label Enquiry',           'label-enquiry',       'Potential artist partnerships and independent label opportunities.', FALSE);

-- ─── BOOKINGS ─────────────────────────────────────────────────────────────────

CREATE TABLE lmr_bookings (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id          UUID REFERENCES lmr_clients(id),
  service_id         UUID NOT NULL REFERENCES lmr_services(id),
  assigned_staff_id  UUID REFERENCES lmr_admin_profiles(id),
  full_name          TEXT NOT NULL,
  artist_name        TEXT,
  email              TEXT NOT NULL,
  whatsapp           TEXT,
  preferred_date     DATE NOT NULL,
  preferred_time     TIME NOT NULL,
  budget_jmd         NUMERIC(10,2),
  project_description TEXT,
  reference_url      TEXT,
  status             TEXT NOT NULL DEFAULT 'new'
                     CHECK (status IN ('new','under_review','awaiting_deposit','confirmed','in_session','completed','cancelled','rescheduled','no_show')),
  deposit_amount_jmd NUMERIC(10,2),
  deposit_paid       BOOLEAN NOT NULL DEFAULT FALSE,
  deposit_paid_at    TIMESTAMPTZ,
  session_notes      TEXT,
  internal_notes     TEXT,
  confirmed_at       TIMESTAMPTZ,
  completed_at       TIMESTAMPTZ,
  consent            BOOLEAN NOT NULL DEFAULT FALSE,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE lmr_booking_status_history (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id  UUID NOT NULL REFERENCES lmr_bookings(id) ON DELETE CASCADE,
  from_status TEXT,
  to_status   TEXT NOT NULL,
  changed_by  UUID REFERENCES lmr_admin_profiles(id),
  note        TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── RELEASES ─────────────────────────────────────────────────────────────────

CREATE TABLE lmr_releases (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title            TEXT NOT NULL,
  slug             TEXT NOT NULL UNIQUE,
  release_type     TEXT NOT NULL DEFAULT 'single' CHECK (release_type IN ('single','ep','album','collaboration','remix')),
  artwork_url      TEXT,
  release_date     DATE,
  description      TEXT,
  genres           TEXT[],
  is_published     BOOLEAN NOT NULL DEFAULT FALSE,
  is_featured      BOOLEAN NOT NULL DEFAULT FALSE,
  display_order    INTEGER NOT NULL DEFAULT 0,
  seo_title        TEXT,
  seo_description  TEXT,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE lmr_release_tracks (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  release_id   UUID NOT NULL REFERENCES lmr_releases(id) ON DELETE CASCADE,
  title        TEXT NOT NULL,
  track_number SMALLINT,
  duration_sec INTEGER,
  isrc         TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE lmr_release_credits (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  release_id UUID NOT NULL REFERENCES lmr_releases(id) ON DELETE CASCADE,
  role       TEXT NOT NULL, -- artist, producer, engineer, songwriter, featured
  name       TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE lmr_streaming_links (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  release_id UUID NOT NULL REFERENCES lmr_releases(id) ON DELETE CASCADE,
  platform   TEXT NOT NULL, -- spotify, apple_music, youtube, audiomack, soundcloud, tidal
  url        TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(release_id, platform)
);

-- ─── BEATS ────────────────────────────────────────────────────────────────────

CREATE TABLE lmr_beat_categories (
  id         SERIAL PRIMARY KEY,
  name       TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO lmr_beat_categories (name) VALUES
  ('Dancehall'),('Afrobeats'),('Hip-Hop'),('R&B'),
  ('Reggae'),('Pop'),('Trap'),('Drill');

CREATE TABLE lmr_beats (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title            TEXT NOT NULL,
  slug             TEXT NOT NULL UNIQUE,
  category_id      INTEGER REFERENCES lmr_beat_categories(id),
  genre            TEXT,
  mood             TEXT[],
  bpm              SMALLINT,
  musical_key      TEXT,
  tags             TEXT[],
  preview_url      TEXT,          -- public tagged MP3
  artwork_url      TEXT,
  private_wav_key  TEXT,          -- R2 key — never expose
  private_stems_key TEXT,         -- R2 key — never expose
  is_published     BOOLEAN NOT NULL DEFAULT FALSE,
  is_featured      BOOLEAN NOT NULL DEFAULT FALSE,
  exclusive_sold   BOOLEAN NOT NULL DEFAULT FALSE,
  exclusive_sold_at TIMESTAMPTZ,
  display_order    INTEGER NOT NULL DEFAULT 0,
  play_count       INTEGER NOT NULL DEFAULT 0,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── LICENSING ────────────────────────────────────────────────────────────────

CREATE TABLE lmr_license_tiers (
  id              SERIAL PRIMARY KEY,
  name            TEXT NOT NULL UNIQUE, -- basic_lease, premium_lease, exclusive_buyout
  display_name    TEXT NOT NULL,
  price_jmd       NUMERIC(10,2),
  price_usd       NUMERIC(8,2),
  price_on_request BOOLEAN NOT NULL DEFAULT FALSE,
  deliverables    TEXT[],
  stream_limit    INTEGER,          -- NULL = unlimited
  is_exclusive    BOOLEAN NOT NULL DEFAULT FALSE,
  description     TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO lmr_license_tiers (name, display_name, price_jmd, price_usd, deliverables, stream_limit, is_exclusive, description) VALUES
  ('basic_lease',      'Basic Lease',       5000,  35,  ARRAY['MP3 Instrumental','Non-exclusive licence','Written licence agreement'], 2500,  FALSE, 'Entry-level non-exclusive lease for independent projects.'),
  ('premium_lease',    'Premium Lease',    15000, 100,  ARRAY['WAV Instrumental','Trackouts/Stems','Unlimited streams','Written licence agreement'], NULL, FALSE, 'Full-quality lease with stems for professional releases.'),
  ('exclusive_buyout', 'Exclusive Buyout', NULL,  NULL, ARRAY['Exclusive rights','All deliverables','Negotiated commercial terms'], NULL,  TRUE,  'Full exclusive buyout. Contact for pricing.');

CREATE TABLE lmr_beat_licenses (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  beat_id          UUID NOT NULL REFERENCES lmr_beats(id),
  client_id        UUID REFERENCES lmr_clients(id),
  tier_id          INTEGER NOT NULL REFERENCES lmr_license_tiers(id),
  licensee_name    TEXT NOT NULL,
  licensee_email   TEXT NOT NULL,
  artist_name      TEXT,
  agreed_price_jmd NUMERIC(10,2),
  agreed_price_usd NUMERIC(8,2),
  currency         TEXT NOT NULL DEFAULT 'JMD' CHECK (currency IN ('JMD','USD')),
  payment_status   TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending','partial','paid','refunded')),
  payment_method   TEXT,
  agreement_url    TEXT,          -- R2 signed PDF
  delivery_status  TEXT NOT NULL DEFAULT 'pending' CHECK (delivery_status IN ('pending','processing','delivered','failed')),
  delivered_at     TIMESTAMPTZ,
  download_key     TEXT,          -- R2 key for time-limited access
  download_expires TIMESTAMPTZ,
  notes            TEXT,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE lmr_license_agreements (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  license_id  UUID NOT NULL REFERENCES lmr_beat_licenses(id) ON DELETE CASCADE,
  version     TEXT NOT NULL DEFAULT '1.0',
  content     TEXT NOT NULL,
  signed_at   TIMESTAMPTZ,
  r2_key      TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── PRODUCTION PROJECTS ──────────────────────────────────────────────────────

CREATE TABLE lmr_production_projects (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id        UUID REFERENCES lmr_clients(id),
  assigned_to      UUID REFERENCES lmr_admin_profiles(id),
  title            TEXT NOT NULL,
  project_type     TEXT NOT NULL, -- recording, mixing, mastering, production, development
  status           TEXT NOT NULL DEFAULT 'inquiry'
                   CHECK (status IN ('inquiry','accepted','in_production','review','revisions','approved','delivered','cancelled')),
  deadline         DATE,
  budget_jmd       NUMERIC(10,2),
  budget_usd       NUMERIC(8,2),
  currency         TEXT NOT NULL DEFAULT 'JMD' CHECK (currency IN ('JMD','USD')),
  outstanding_jmd  NUMERIC(10,2) NOT NULL DEFAULT 0,
  outstanding_usd  NUMERIC(10,2) NOT NULL DEFAULT 0,
  description      TEXT,
  client_reference TEXT,
  internal_notes   TEXT,
  completed_at     TIMESTAMPTZ,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE lmr_project_files (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id   UUID NOT NULL REFERENCES lmr_production_projects(id) ON DELETE CASCADE,
  r2_key       TEXT NOT NULL,
  file_name    TEXT NOT NULL,
  file_type    TEXT,
  size_bytes   BIGINT,
  is_private   BOOLEAN NOT NULL DEFAULT TRUE,
  uploaded_by  UUID REFERENCES lmr_admin_profiles(id),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE lmr_project_tasks (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id   UUID NOT NULL REFERENCES lmr_production_projects(id) ON DELETE CASCADE,
  assigned_to  UUID REFERENCES lmr_admin_profiles(id),
  title        TEXT NOT NULL,
  status       TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','in_progress','done')),
  due_date     DATE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── FINANCE ──────────────────────────────────────────────────────────────────

CREATE TABLE lmr_invoices (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_number  TEXT NOT NULL UNIQUE,
  client_id       UUID REFERENCES lmr_clients(id),
  booking_id      UUID REFERENCES lmr_bookings(id),
  project_id      UUID REFERENCES lmr_production_projects(id),
  license_id      UUID REFERENCES lmr_beat_licenses(id),
  currency        TEXT NOT NULL DEFAULT 'JMD' CHECK (currency IN ('JMD','USD')),
  subtotal        NUMERIC(12,2) NOT NULL DEFAULT 0,
  tax             NUMERIC(10,2) NOT NULL DEFAULT 0,
  total           NUMERIC(12,2) NOT NULL DEFAULT 0,
  amount_paid     NUMERIC(12,2) NOT NULL DEFAULT 0,
  status          TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','sent','partial','paid','overdue','cancelled')),
  due_date        DATE,
  paid_at         TIMESTAMPTZ,
  notes           TEXT,
  r2_pdf_key      TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE lmr_invoice_items (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id  UUID NOT NULL REFERENCES lmr_invoices(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  quantity    NUMERIC(6,2) NOT NULL DEFAULT 1,
  unit_price  NUMERIC(10,2) NOT NULL,
  total       NUMERIC(12,2) NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE lmr_payments (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id      UUID NOT NULL REFERENCES lmr_invoices(id),
  amount          NUMERIC(12,2) NOT NULL,
  currency        TEXT NOT NULL DEFAULT 'JMD' CHECK (currency IN ('JMD','USD')),
  method          TEXT, -- cash, bank_transfer, wipay, paypal
  reference       TEXT,
  recorded_by     UUID REFERENCES lmr_admin_profiles(id),
  payment_date    DATE NOT NULL DEFAULT CURRENT_DATE,
  notes           TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── MEDIA ────────────────────────────────────────────────────────────────────

CREATE TABLE lmr_media (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  r2_key       TEXT NOT NULL UNIQUE,
  file_name    TEXT NOT NULL,
  file_type    TEXT NOT NULL,
  mime_type    TEXT,
  size_bytes   BIGINT,
  category     TEXT NOT NULL DEFAULT 'general'
               CHECK (category IN ('artist_photo','branding','release_artwork','beat_preview','private_audio','trackouts','video','document','contract','other')),
  alt_text     TEXT,
  is_public    BOOLEAN NOT NULL DEFAULT FALSE,
  uploaded_by  UUID REFERENCES lmr_admin_profiles(id),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE lmr_gallery (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  media_id     UUID NOT NULL REFERENCES lmr_media(id),
  caption      TEXT,
  section      TEXT, -- hero, studio, artist, label
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── MARKETING ────────────────────────────────────────────────────────────────

CREATE TABLE lmr_subscribers (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email            TEXT NOT NULL UNIQUE,
  first_name       TEXT,
  source           TEXT DEFAULT 'website',
  is_active        BOOLEAN NOT NULL DEFAULT TRUE,
  unsubscribed_at  TIMESTAMPTZ,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE lmr_marketing_consent (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subscriber_id UUID REFERENCES lmr_subscribers(id) ON DELETE CASCADE,
  client_id    UUID REFERENCES lmr_clients(id),
  consent_type TEXT NOT NULL, -- newsletter, promotions, updates
  consented    BOOLEAN NOT NULL DEFAULT TRUE,
  ip_address   INET,
  user_agent   TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE lmr_campaigns (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title        TEXT NOT NULL,
  subject      TEXT,
  content_html TEXT,
  status       TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','scheduled','sent','cancelled')),
  scheduled_at TIMESTAMPTZ,
  sent_at      TIMESTAMPTZ,
  resend_id    TEXT,
  created_by   UUID REFERENCES lmr_admin_profiles(id),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── NOTIFICATIONS ────────────────────────────────────────────────────────────

CREATE TABLE lmr_notifications (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type        TEXT NOT NULL, -- booking_new, booking_confirmed, beat_inquiry, etc.
  title       TEXT NOT NULL,
  body        TEXT,
  recipient   TEXT NOT NULL, -- email or 'admin'
  is_read     BOOLEAN NOT NULL DEFAULT FALSE,
  metadata    JSONB,
  sent_at     TIMESTAMPTZ,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── CONTENT ──────────────────────────────────────────────────────────────────

CREATE TABLE lmr_news (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title           TEXT NOT NULL,
  slug            TEXT NOT NULL UNIQUE,
  excerpt         TEXT,
  content         TEXT,
  cover_image_url TEXT,
  category        TEXT DEFAULT 'update', -- release, studio, artist, event, update
  is_published    BOOLEAN NOT NULL DEFAULT FALSE,
  published_at    TIMESTAMPTZ,
  seo_title       TEXT,
  seo_description TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE lmr_faqs (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question      TEXT NOT NULL,
  answer        TEXT NOT NULL,
  category      TEXT DEFAULT 'general', -- studio, beats, booking, licensing
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published  BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE lmr_epk (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  version         TEXT NOT NULL DEFAULT '1.0',
  bio_short       TEXT,
  bio_long        TEXT,
  genres          TEXT[],
  influences      TEXT[],
  achievements    TEXT[],
  performance_history TEXT[],
  press_links     JSONB,
  tech_rider_url  TEXT,
  r2_pdf_key      TEXT,
  is_active       BOOLEAN NOT NULL DEFAULT TRUE,
  last_generated  TIMESTAMPTZ,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── REVIEWS ──────────────────────────────────────────────────────────────────

CREATE TABLE lmr_reviews (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id    UUID REFERENCES lmr_clients(id),
  booking_id   UUID REFERENCES lmr_bookings(id),
  rating       SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  body         TEXT,
  is_approved  BOOLEAN NOT NULL DEFAULT FALSE,
  is_featured  BOOLEAN NOT NULL DEFAULT FALSE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── SITE SETTINGS ────────────────────────────────────────────────────────────

CREATE TABLE lmr_site_settings (
  key         TEXT PRIMARY KEY,
  value       JSONB NOT NULL,
  updated_by  UUID REFERENCES lmr_admin_profiles(id),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO lmr_site_settings (key, value) VALUES
  ('business_name',         '"Lucky Money Records"'),
  ('tagline',               '"We don''t wait for opportunity. We create it."'),
  ('contact_email',         '"cashupstatemusic456@gmail.com"'),
  ('social_instagram',      '"@cash_the_artist1"'),
  ('currency_primary',      '"JMD"'),
  ('currency_secondary',    '"USD"'),
  ('booking_deposit_pct',   '50'),
  ('booking_advance_days',  '2'),
  ('hero_headline_line1',   '"LUCKY MONEY"'),
  ('hero_headline_line2',   '"RECORDS."'),
  ('hero_subheading',       '"Independent sound. Jamaican roots. Global ambition."');

-- ─── AUDIT LOG ────────────────────────────────────────────────────────────────

CREATE TABLE lmr_audit_logs (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  staff_id    UUID REFERENCES lmr_admin_profiles(id),
  action      TEXT NOT NULL,
  table_name  TEXT,
  record_id   TEXT,
  old_data    JSONB,
  new_data    JSONB,
  ip_address  INET,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── INDEXES ──────────────────────────────────────────────────────────────────

CREATE INDEX idx_lmr_bookings_status       ON lmr_bookings(status);
CREATE INDEX idx_lmr_bookings_date         ON lmr_bookings(preferred_date);
CREATE INDEX idx_lmr_bookings_client       ON lmr_bookings(client_id);
CREATE INDEX idx_lmr_beats_published       ON lmr_beats(is_published, is_featured);
CREATE INDEX idx_lmr_beats_exclusive       ON lmr_beats(exclusive_sold);
CREATE INDEX idx_lmr_releases_published    ON lmr_releases(is_published, release_date DESC);
CREATE INDEX idx_lmr_licenses_client       ON lmr_beat_licenses(client_id);
CREATE INDEX idx_lmr_invoices_client       ON lmr_invoices(client_id);
CREATE INDEX idx_lmr_invoices_status       ON lmr_invoices(status);
CREATE INDEX idx_lmr_media_category        ON lmr_media(category, is_public);
CREATE INDEX idx_lmr_subscribers_active    ON lmr_subscribers(is_active);
CREATE INDEX idx_lmr_audit_logs_staff      ON lmr_audit_logs(staff_id, created_at DESC);
CREATE INDEX idx_lmr_news_published        ON lmr_news(is_published, published_at DESC);
CREATE INDEX idx_lmr_clients_email         ON lmr_clients(email);
CREATE INDEX idx_lmr_admin_clerk           ON lmr_admin_profiles(clerk_id);
