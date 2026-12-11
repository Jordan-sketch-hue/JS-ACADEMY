// Core domain types for Shearer Don Records

export type ArtistRelationship =
  | "signed_artist"
  | "recording_collaborator"
  | "featured_artist"
  | "producer"
  | "songwriter"
  | "former_affiliate";

export type ReleaseType = "single" | "ep" | "album" | "compilation" | "riddim";

export type EnquiryType =
  | "music_production"
  | "artist_collaboration"
  | "licensing"
  | "industry_partnership"
  | "general";

export interface Artist {
  id: string;
  slug: string;
  stageName: string;
  fullName?: string;
  relationship: ArtistRelationship;
  bio?: string;
  imageUrl?: string;
  instagramHandle?: string;
  youtubeHandle?: string;
  country?: string;
  isPublished: boolean;
}

export interface Release {
  id: string;
  slug: string;
  title: string;
  artistId: string;
  artistName: string;
  releaseType: ReleaseType;
  releaseDate?: string;
  catalogueNumber?: string;
  artworkUrl?: string;
  description?: string;
  isrcCode?: string;
  riddimId?: string;
  isPublished: boolean;
  streamingLinks?: StreamingLink[];
}

export interface StreamingLink {
  platform: string;
  url: string;
  label: string;
}

export interface Riddim {
  id: string;
  slug: string;
  title: string;
  producerName?: string;
  bpm?: number;
  musicalKey?: string;
  releaseDate?: string;
  artworkUrl?: string;
  description?: string;
  catalogueNumber?: string;
  isPublished: boolean;
}

export interface MusicVideo {
  id: string;
  slug: string;
  title: string;
  artistId: string;
  artistName: string;
  releaseId?: string;
  youtubeId: string;
  thumbnailUrl?: string;
  publishedAt?: string;
  description?: string;
  videoType: "official" | "studio_session" | "interview" | "live_performance";
  isFeatured: boolean;
  isPublished: boolean;
}

export interface Enquiry {
  id: string;
  type: EnquiryType;
  name: string;
  email: string;
  phone?: string;
  whatsapp?: string;
  company?: string;
  message: string;
  projectBudget?: string;
  projectDeadline?: string;
  status: "new" | "in_review" | "contacted" | "closed";
  createdAt: string;
}

export interface ArtistSubmission {
  id: string;
  artistName: string;
  fullName: string;
  email: string;
  phone?: string;
  whatsapp?: string;
  country: string;
  genre: string;
  bio: string;
  musicLinks: string;
  socialProfiles?: string;
  objectives: string;
  rightsDeclaration: boolean;
  status: "new" | "under_review" | "shortlisted" | "meeting_requested" | "accepted" | "declined";
  createdAt: string;
}

export interface SiteSettings {
  id: string;
  key: string;
  value: string;
  label: string;
  type: "text" | "textarea" | "url" | "boolean";
}
