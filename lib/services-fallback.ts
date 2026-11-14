import { SEED_SERVICES, SEED_CATEGORIES, SeedService, SeedCategory } from "@/convex/seedServicesData";

export type { SeedService, SeedCategory };

export function getFallbackServiceBySlug(slug: string): SeedService | null {
  const service = SEED_SERVICES.find((s) => s.slug === slug);
  return service ?? null;
}

export function getAllFallbackServices(): SeedService[] {
  return SEED_SERVICES;
}

export function getAllFallbackCategories(): SeedCategory[] {
  return SEED_CATEGORIES;
}

export function getRelatedFallbackServices(slug: string, categorySlug?: string, limit = 3): SeedService[] {
  let related: SeedService[] = [];
  if (categorySlug) {
    related = SEED_SERVICES.filter(
      (s) => s.categorySlug === categorySlug && s.slug !== slug
    ).slice(0, limit);
  }

  if (related.length < limit) {
    const more = SEED_SERVICES.filter(
      (s) => s.slug !== slug && !related.some((r) => r.slug === s.slug)
    ).slice(0, limit - related.length);
    related = [...related, ...more];
  }

  return related;
}

