export type OperationType = "sale" | "longterm" | "rental";

export type PropertyStatus = "available" | "sold" | "reserved" | "rented";

export interface PropertyImage {
  url: string;
  alt: string;
}

export interface PropertyCharacteristics {
  airConditioning?: string;
  construction?: string;
  equipment?: string[];
  features?: string[];
  furniture?: string;
  heating?: string;
  kitchen?: string;
  orientations?: string[];
  pool?: string;
  terrain?: string;
  views?: string[];
}

export interface Property {
  id: string;
  operation: OperationType;
  slug: string;
  reference: string;
  status: PropertyStatus;
  featured: boolean;
  isNewBuild: boolean;
  propertyType: string;
  title: string;
  description: string;
  price: number | null;
  oldPrice: number | null;
  consultPrice: boolean;
  city: string;
  province: string;
  area: string;
  housingEstate: string;
  coordinates: { lat: number; lng: number } | null;
  bedrooms: number | null;
  bathrooms: number | null;
  builtArea: number | null;
  usefulArea: number | null;
  plotArea: number | null;
  characteristics: PropertyCharacteristics;
  energyRating: {
    consumption?: string | null;
    emissions?: string | null;
  } | null;
  images: PropertyImage[];
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  publishedAt: string | null;
  featured: boolean;
  featuredImageUrl: string | null;
  featuredImageAlt: string;
  categories: Array<{ id?: string; name?: string; slug?: string } | string>;
  tags: string[];
}

export interface Testimonial {
  id: string;
  authorName: string;
  text: string;
  rating: number;
  avatarUrl: string | null;
}

export interface ProjectDevelopment {
  slug: string;
  title: string;
  location: string;
  delivery: string;
  status: string;
  developer: string;
  plotSize: string;
  builtSize: string;
  summary: string;
  description: string;
  highlights: string[];
  heroImage: string;
  heroAlt: string;
  gallery: PropertyImage[];
  partners: Array<{ name: string; logoUrl: string; alt: string }>;
}
