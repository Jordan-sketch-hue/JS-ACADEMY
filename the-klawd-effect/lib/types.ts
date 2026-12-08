export interface Service {
  id: string
  slug: string
  name: string
  tagline: string | null
  description: string | null
  intended_result: string | null
  who_its_for: string | null
  details: Record<string, unknown>
  price_range: string | null
  duration_range: string | null
  display_order: number
  active: boolean
}

export interface PortfolioItem {
  id: string
  title: string
  description: string | null
  image_url: string
  alt_text: string | null
  shape: string | null
  length: string | null
  style: string | null
  colour: string | null
  finish: string | null
  service_slug: string | null
  featured: boolean
  published: boolean
  caption: string | null
  client_consented: boolean
  display_order: number
  created_at: string
}

export interface PortfolioCategory {
  id: string
  name: string
  slug: string
  category_type: 'shape' | 'length' | 'style' | 'colour' | 'finish'
  display_order: number
}

export interface Client {
  id: string
  full_name: string
  phone: string | null
  email: string | null
  acuity_client_id: string | null
  preferred_shape: string | null
  preferred_length: string | null
  preferred_style: string | null
  allergies_sensitivities: string | null
  nail_condition_notes: string | null
  instagram_handle: string | null
  preferred_service: string | null
  notes: string | null
  communication_preference: string
  consent_image_publishing: boolean
  created_at: string
  updated_at: string
}

export interface AppointmentRecord {
  id: string
  client_id: string | null
  acuity_appointment_id: string | null
  appointment_date: string | null
  service_name: string | null
  service_slug: string | null
  shape: string | null
  length: string | null
  design_notes: string | null
  price: number | null
  status: string
  no_show: boolean
  late_arrival: boolean
  staff_notes: string | null
  created_at: string
  client_name?: string
}

export interface DesignReference {
  id: string
  client_id: string | null
  appointment_id: string | null
  image_url: string
  source_url: string | null
  caption: string | null
  notes: string | null
  shape: string | null
  style: string | null
  colours: string[] | null
  tags: string[] | null
  created_at: string
  client_name?: string
}
