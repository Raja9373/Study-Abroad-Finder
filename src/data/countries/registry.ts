import { TIER_1_COUNTRIES } from './tier1';
import { TIER_2_COUNTRIES } from './tier2';
import { TIER_3_COUNTRIES } from './tier3';
import type { CountryRecord, CountryTier, WorldRegion } from '@/src/types/education';

export const ALL_COUNTRIES: CountryRecord[] = [
  ...TIER_1_COUNTRIES,
  ...TIER_2_COUNTRIES,
  ...TIER_3_COUNTRIES,
].sort((a, b) => a.name.localeCompare(b.name));

export const COUNTRIES_BY_ID: Record<string, CountryRecord> = Object.fromEntries(
  ALL_COUNTRIES.map((c) => [c.id, c])
);

export const COUNTRIES_BY_SLUG: Record<string, CountryRecord> = Object.fromEntries(
  ALL_COUNTRIES.map((c) => [c.slug, c])
);

export const TOTAL_ORIGIN_DESTINATION_ROUTES =
  ALL_COUNTRIES.length * (ALL_COUNTRIES.length - 1); // 249 * 248 = 61,752

export const REGIONS_LIST: WorldRegion[] = [
  'Europe',
  'Americas',
  'Asia',
  'Oceania',
  'Africa',
  'Antarctica',
];

export function getCountryBySlug(slug: string): CountryRecord | undefined {
  return COUNTRIES_BY_SLUG[slug.toLowerCase()];
}

export function getCountriesByTier(tier: CountryTier): CountryRecord[] {
  return ALL_COUNTRIES.filter((c) => c.tier === tier);
}

export function getVerificationAuditStats() {
  const total = ALL_COUNTRIES.length;
  const officiallyVerified = ALL_COUNTRIES.filter(
    (c) => c.verificationStatus === 'OFFICIALLY_VERIFIED'
  ).length;
  const secondaryVerified = ALL_COUNTRIES.filter(
    (c) => c.verificationStatus === 'SECONDARY_VERIFIED'
  ).length;
  const awaitingVerification = ALL_COUNTRIES.filter(
    (c) => c.verificationStatus === 'AWAITING_VERIFICATION'
  ).length;

  return {
    total,
    officiallyVerified,
    secondaryVerified,
    awaitingVerification,
    tier1Count: TIER_1_COUNTRIES.length,
    tier2Count: TIER_2_COUNTRIES.length,
    tier3Count: TIER_3_COUNTRIES.length,
    totalRoutes: TOTAL_ORIGIN_DESTINATION_ROUTES,
  };
}

export { TIER_1_COUNTRIES, TIER_2_COUNTRIES, TIER_3_COUNTRIES };
