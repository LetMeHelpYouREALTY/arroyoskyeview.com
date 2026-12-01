/**
 * RealScout embed: office listings widget (realscout-office-listings).
 * The widget script loads when a listings block nears the viewport (not on first paint).
 *
 * Placement policy (one MLS surface per page — never double-embed):
 * 1. Price-band pages → RealScoutOfficePriceBands only
 * 2. Pages with DrJanCTABanner → inline RealScoutOfficeWidget (banner skips price-band routes)
 * 3. Arroyo hub inventory pages → dedicated inline widget under primary content
 * 4. Footer fallback → only hub/conversion gaps that have neither of the above
 * 5. Legal / policy → never
 */

export const REALSCOUT_AGENT_ENCODED_ID =
  process.env.NEXT_PUBLIC_REALSCOUT_AGENT_ENCODED_ID ?? 'QWdlbnQtMjI1MDUw'

/** Matches RealScout embed generator defaults unless overridden by env */
export const REALSCOUT_OFFICE_SORT_ORDER =
  process.env.NEXT_PUBLIC_REALSCOUT_OFFICE_SORT_ORDER ?? 'PRICE_LOW'

export const REALSCOUT_OFFICE_LISTING_STATUS =
  process.env.NEXT_PUBLIC_REALSCOUT_OFFICE_LISTING_STATUS ?? 'For Sale'

/** Leading comma is intentional per RealScout embed */
export const REALSCOUT_OFFICE_PROPERTY_TYPES =
  process.env.NEXT_PUBLIC_REALSCOUT_OFFICE_PROPERTY_TYPES ?? ',SFR'

export const REALSCOUT_OFFICE_PRICE_MIN =
  process.env.NEXT_PUBLIC_REALSCOUT_OFFICE_PRICE_MIN ?? '500000'

export const REALSCOUT_OFFICE_PRICE_MAX =
  process.env.NEXT_PUBLIC_REALSCOUT_OFFICE_PRICE_MAX ?? '800000'

/** Presets for multi-band MLS sections (replaces hero carousels) */
export type RealScoutPriceBand = {
  id: string
  title: string
  description: string
  priceMin: string
  priceMax: string
}

export const REALSCOUT_OFFICE_PRICE_BANDS: RealScoutPriceBand[] = [
  {
    id: 'under-400k',
    title: 'Under $400,000',
    description: 'Affordable single-family and townhome options across the Las Vegas valley.',
    priceMin: '150000',
    priceMax: '399999',
  },
  {
    id: '400-500k',
    title: '$400,000 – $500,000',
    description: 'Mid-range new and resale homes in Skye Canyon and nearby communities.',
    priceMin: '400000',
    priceMax: '499999',
  },
  {
    id: '500-800k',
    title: '$500,000 – $800,000',
    description: 'Move-up homes and larger floor plans — aligns with many new construction neighborhoods.',
    priceMin: '500000',
    priceMax: '800000',
  },
  {
    id: '800k-plus',
    title: '$800,000 and above',
    description: 'Luxury and estate-style inventory across Las Vegas and Henderson.',
    priceMin: '800000',
    priceMax: '35000000',
  },
]

/**
 * Routes that render `RealScoutOfficePriceBands` (multi-band MLS).
 * Banner inline widget + footer fallback must skip these.
 */
export const REALSCOUT_PRICE_BANDS_ROUTE_PATHS: ReadonlySet<string> = new Set([
  '/',
  '/sierra-at-skyeview',
  '/terra-at-skyeview',
  '/ironwood',
  '/homestead-west',
  '/eaglepointe-skye-canyon',
  '/homebuying-process',
])

/** Never mount MLS office listings (policy / compliance pages). */
export const REALSCOUT_WIDGET_EXCLUDED_PATHS: ReadonlySet<string> = new Set([
  '/legal',
  '/privacy-policy',
  '/terms-of-use',
  '/accessibility',
])

/**
 * Arroyo hub pages that mount a dedicated inline office widget under primary
 * inventory/content (not via DrJanCTABanner).
 */
export const REALSCOUT_ARROYO_INLINE_PATHS: ReadonlySet<string> = new Set([
  '/arroyo-at-skyeview/available-homes',
  '/arroyo-at-skyeview/floor-plans',
  '/arroyo-at-skyeview/overview',
])

/**
 * Marketing pages without DrJanCTABanner / price bands / Arroyo inline widget.
 * Footer supplies a single MLS strip here only.
 */
export const REALSCOUT_FOOTER_FALLBACK_PATHS: ReadonlySet<string> = new Set([
  '/arroyo-at-skyeview/area',
  '/arroyo-at-skyeview/homesite-map',
  '/work-with-dr-jan',
  '/sellers/sell-to-buy-at-arroyo-skyeview',
])

export function isRealScoutExcludedPath(pathname: string | null): boolean {
  return pathname != null && REALSCOUT_WIDGET_EXCLUDED_PATHS.has(pathname)
}

export function isRealScoutPriceBandsPath(pathname: string | null): boolean {
  return pathname != null && REALSCOUT_PRICE_BANDS_ROUTE_PATHS.has(pathname)
}

/** DrJanCTABanner may show its inline office widget. */
export function shouldShowBannerRealScout(pathname: string | null): boolean {
  if (pathname == null) return true
  if (isRealScoutExcludedPath(pathname)) return false
  if (isRealScoutPriceBandsPath(pathname)) return false
  if (REALSCOUT_ARROYO_INLINE_PATHS.has(pathname)) return false
  return true
}

/** Footer may show its office-widget fallback strip. */
export function shouldShowFooterRealScout(
  pathname: string | null,
  suppressRealScout = false,
): boolean {
  if (suppressRealScout || pathname == null) return false
  if (isRealScoutExcludedPath(pathname)) return false
  if (isRealScoutPriceBandsPath(pathname)) return false
  if (REALSCOUT_ARROYO_INLINE_PATHS.has(pathname)) return false
  return REALSCOUT_FOOTER_FALLBACK_PATHS.has(pathname)
}
