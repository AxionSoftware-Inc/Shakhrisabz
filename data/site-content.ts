import rawContent from "./site-content.json";

export interface LinkItem {
  label: string;
  href: string;
}

export interface StatItem {
  label: string;
  value: string;
}

export interface ContentCard {
  title: string;
  description: string;
}

export interface HistoryCard extends ContentCard {
  slug: string;
  period: string;
  image: string;
  longDescription: string;
  highlights: string[];
}

export interface HistoryTimelineItem {
  period: string;
  title: string;
  description: string;
}

export interface HistoryMonument {
  name: string;
  fact: string;
}

export interface HistoryContent {
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
  quote: string;
  cards: HistoryCard[];
  timeline: HistoryTimelineItem[];
  monuments: HistoryMonument[];
}

export interface HeroContent {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: LinkItem;
  secondaryCta: LinkItem;
  backgroundImage: string;
}

export interface SiteInfo {
  name: string;
  brand: string;
  domain: string;
  defaultTitle: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
}

export interface AboutContent {
  title: string;
  subtitle: string;
  mission: string;
  vision: string;
  values: string[];
}

export interface ContactContent {
  address: string;
  phone: string[];
  email: string;
  workHours: string;
  mapUrl: string;
}

export interface Place {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  longDescription: string;
  highlights: string[];
  location: string;
  buildYear: string;
  visitDuration: string;
  rating: number;
  bestSeason: string;
  mapUrl: string;
  images: string[];
}

export interface Hotel {
  slug: string;
  name: string;
  type: string;
  stars: number;
  rating: number;
  priceFrom: number;
  currency: string;
  distanceToCenter: string;
  summary: string;
  description: string;
  amenities: string[];
  address: string;
  phone: string;
  mapUrl: string;
  images: string[];
}

export interface Project {
  slug: string;
  name: string;
  status: string;
  sector: string;
  budget: string;
  timeline: string;
  location: string;
  summary: string;
  description: string;
  highlights: string[];
  impact: string[];
  images: string[];
}

export interface GalleryImage {
  src: string;
  alt: string;
  category: string;
}

export interface SiteContent {
  site: SiteInfo;
  navigation: LinkItem[];
  hero: HeroContent;
  stats: StatItem[];
  homeHighlights: ContentCard[];
  history: HistoryContent;
  about: AboutContent;
  contact: ContactContent;
  places: Place[];
  hotels: Hotel[];
  projects: Project[];
  gallery: GalleryImage[];
}

export const siteContent = rawContent as SiteContent;

export const site = siteContent.site;
export const navigation = siteContent.navigation;
export const hero = siteContent.hero;
export const stats = siteContent.stats;
export const homeHighlights = siteContent.homeHighlights;
export const history = siteContent.history;
export const about = siteContent.about;
export const contact = siteContent.contact;
export const places = siteContent.places;
export const hotels = siteContent.hotels;
export const projects = siteContent.projects;
export const gallery = siteContent.gallery;

export const getPlaceBySlug = (slug: string) =>
  places.find((place) => place.slug === slug);

export const getHotelBySlug = (slug: string) =>
  hotels.find((hotel) => hotel.slug === slug);

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const getHistoryCardBySlug = (slug: string) =>
  history.cards.find((card) => card.slug === slug);
