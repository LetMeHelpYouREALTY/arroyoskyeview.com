/**
 * Previously emitted a duplicate RealEstateAgent entity labeled as "reviews"
 * without any Review or aggregateRating fields — which invited product-snippet
 * warnings while adding no review rich results.
 *
 * SitewideStructuredData already publishes the canonical RealEstateAgent.
 * Keep this component as a no-op so existing imports stay stable.
 */
export default function ReviewSchema() {
  return null
}
