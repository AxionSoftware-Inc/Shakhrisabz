import type { MetadataRoute } from "next";
import { history, hotels, places, projects, site } from "@/data/site-content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = ["/", "/history", "/about", "/contact", "/gallery", "/places", "/hotels", "/projects"];

  const placeRoutes = places.map((place) => `/places/${place.slug}`);
  const hotelRoutes = hotels.map((hotel) => `/hotels/${hotel.slug}`);
  const projectRoutes = projects.map((project) => `/projects/${project.slug}`);
  const historyRoutes = history.cards.map((card) => `/history/${card.slug}`);

  return [...staticRoutes, ...historyRoutes, ...placeRoutes, ...hotelRoutes, ...projectRoutes].map((path) => ({
    url: new URL(path, site.domain).toString(),
    lastModified: now,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.75,
  }));
}
