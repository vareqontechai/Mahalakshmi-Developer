export type ProjectStatus = "ongoing" | "upcoming" | "completed";

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface NearbyItem {
  group?: string;
  place: string;
  time?: string;
}

export interface Project {
  slug: string;
  name: string;
  shortName: string;
  status: ProjectStatus;
  type: string;
  location: string;
  tagline: string;
  description: string;
  totalPlots?: number;
  plotSize?: string;
  highlights: string[];
  amenities: string[];
  reraNo?: string;
  coverImage: string;
  gallery: GalleryImage[];
  siteProgress?: GalleryImage[];
  layoutPlan?: string;
  teaser?: string;
  coverType?: "render" | "plan";
  address?: string;
  nearby?: NearbyItem[];
  area?: string;
  brochureUrl?: string;
  floors?: string;   
  unitTypes?: string; 
}