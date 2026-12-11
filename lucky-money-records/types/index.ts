// ── Shared domain types ───────────────────────────────────────────────────────

export type Beat = {
  id: string;
  title: string;
  slug: string;
  category_name?: string;
  genre?: string;
  mood?: string[];
  bpm?: number;
  musical_key?: string;
  tags?: string[];
  preview_url?: string;
  artwork_url?: string;
  is_published: boolean;
  is_featured: boolean;
  exclusive_sold: boolean;
  play_count: number;
  created_at: string;
};

export type Release = {
  id: string;
  title: string;
  slug: string;
  release_type: "single" | "ep" | "album" | "collaboration" | "remix";
  artwork_url?: string;
  release_date?: string;
  description?: string;
  genres?: string[];
  is_published: boolean;
  is_featured: boolean;
  streaming_links: { platform: string; url: string }[];
  credits: { role: string; name: string }[];
  tracks?: { number: number; title: string; duration: number }[];
};

export type Service = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  duration_hours?: number;
  price_jmd?: number;
  price_usd?: number;
  is_bookable: boolean;
};

export type LicenseTier = {
  id: number;
  name: string;
  display_name: string;
  price_jmd?: number;
  price_usd?: number;
  price_on_request: boolean;
  deliverables?: string[];
  stream_limit?: number;
  is_exclusive: boolean;
  description?: string;
};

export type BookingFormData = {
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
};

export type StreamingPlatform =
  | "spotify"
  | "apple_music"
  | "youtube"
  | "audiomack"
  | "soundcloud"
  | "tidal";

export const STREAMING_PLATFORM_LABELS: Record<StreamingPlatform, string> = {
  spotify: "Spotify",
  apple_music: "Apple Music",
  youtube: "YouTube",
  audiomack: "Audiomack",
  soundcloud: "SoundCloud",
  tidal: "Tidal",
};

export type BookingStatus =
  | "new"
  | "under_review"
  | "awaiting_deposit"
  | "confirmed"
  | "in_session"
  | "completed"
  | "cancelled"
  | "rescheduled"
  | "no_show";

export const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = {
  new: "New Inquiry",
  under_review: "Under Review",
  awaiting_deposit: "Awaiting Deposit",
  confirmed: "Confirmed",
  in_session: "In Session",
  completed: "Completed",
  cancelled: "Cancelled",
  rescheduled: "Rescheduled",
  no_show: "No Show",
};
