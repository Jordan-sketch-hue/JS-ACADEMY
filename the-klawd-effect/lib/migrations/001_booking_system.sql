-- Custom booking system schema for The Klawd Effect
-- Run once against the Neon project (klawd schema)

-- Business hours (what days/times the studio is open)
CREATE TABLE IF NOT EXISTS klawd_business_hours (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  day_of_week smallint NOT NULL CHECK (day_of_week BETWEEN 0 AND 6), -- 0=Sun
  open_time   time NOT NULL,
  close_time  time NOT NULL,
  slot_duration_mins int NOT NULL DEFAULT 90,
  is_open     boolean NOT NULL DEFAULT true,
  UNIQUE (day_of_week)
);

-- Blocked slots (holidays, booked-out days, manual blocks)
CREATE TABLE IF NOT EXISTS klawd_blocked_slots (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  blocked_date date NOT NULL,
  start_time  time,          -- NULL = whole day blocked
  end_time    time,
  reason      text,
  created_at  timestamptz DEFAULT now()
);

-- Public booking requests
CREATE TABLE IF NOT EXISTS klawd_bookings (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_ref       text UNIQUE NOT NULL DEFAULT 'KE-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,6)),
  full_name         text NOT NULL,
  email             text NOT NULL,
  phone             text,
  instagram_handle  text,
  service_slug      text NOT NULL,
  nail_shape        text,
  nail_length       text,
  design_notes      text,
  appointment_date  date NOT NULL,
  appointment_time  time NOT NULL,
  status            text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','confirmed','cancelled','completed','no_show')),
  deposit_required  integer NOT NULL DEFAULT 0,  -- JMD cents
  deposit_paid      integer NOT NULL DEFAULT 0,
  deposit_paid_at   timestamptz,
  reminder_sent_at  timestamptz,
  confirmation_sent_at timestamptz,
  cancellation_reason text,
  staff_notes       text,
  created_at        timestamptz DEFAULT now(),
  updated_at        timestamptz DEFAULT now()
);

-- Seed default business hours (Tue-Sat, 9am-5pm, 90-min slots)
INSERT INTO klawd_business_hours (day_of_week, open_time, close_time, slot_duration_mins, is_open)
VALUES
  (0, '09:00', '17:00', 90, false), -- Sun closed
  (1, '09:00', '17:00', 90, false), -- Mon closed
  (2, '09:00', '17:00', 90, true),  -- Tue
  (3, '09:00', '17:00', 90, true),  -- Wed
  (4, '09:00', '17:00', 90, true),  -- Thu
  (5, '09:00', '17:00', 90, true),  -- Fri
  (6, '09:00', '15:00', 90, true)   -- Sat shorter
ON CONFLICT (day_of_week) DO NOTHING;

-- Index for fast slot lookup
CREATE INDEX IF NOT EXISTS idx_bookings_date ON klawd_bookings(appointment_date);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON klawd_bookings(status);
CREATE INDEX IF NOT EXISTS idx_blocked_date ON klawd_blocked_slots(blocked_date);
