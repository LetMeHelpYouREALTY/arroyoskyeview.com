import JsonLdScript from './json-ld-script'

interface FloorPlan {
  name: string
  price: number
  sqft: number
  bedrooms: number
  bathrooms: number
  parking: number
  description: string
  image?: string
}

interface Home {
  address: string
  lot: string
  floorPlan: string
  price: number
  sqft: number
  bedrooms: number
  bathrooms: number
  parking: number
  completion: string
  features: string[]
  image?: string
}

interface ProductSchemasProps {
  floorPlans?: FloorPlan[]
  homes?: Home[]
}

const LISTING_IMAGE_FALLBACK = '/images/hero/luxury-hero-skye-canyon.webp'
const LISTINGS_URL = 'https://www.arroyoskyeview.com/arroyo-at-skyeview/available-homes'
const FLOOR_PLANS_URL = 'https://www.arroyoskyeview.com/arroyo-at-skyeview/floor-plans'

function listingImage(baseUrl: string, image?: string): string {
  if (!image) return `${baseUrl}${LISTING_IMAGE_FALLBACK}`
  return image.startsWith('http') ? image : `${baseUrl}${image}`
}

/**
 * Emits RealEstateListing JSON-LD (not Product/Offer ecommerce markup).
 * Product schema triggers Google Merchant Listings / product snippets on a
 * real-estate site — the wrong vertical and a GSC noise source.
 */
export default function ProductSchemas({ floorPlans = [], homes = [] }: ProductSchemasProps) {
  const baseUrl = 'https://www.arroyoskyeview.com'

  const floorPlanSchemas = floorPlans.map((plan) => ({
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: `${plan.name} Floor Plan - Arroyo at Skyeview Homes`,
    description: `The ${plan.name} floor plan at Arroyo at Skyeview Homes in Skye Canyon, northwest Las Vegas, Nevada (zip code 89166). ${plan.description}. ${plan.sqft} square feet, ${plan.bedrooms} bedrooms, ${plan.bathrooms} bathrooms, ${plan.parking}-bay garage.`,
    url: FLOOR_PLANS_URL,
    image: listingImage(baseUrl, plan.image),
    offers: {
      '@type': 'Offer',
      price: plan.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      businessFunction: 'https://schema.org/Sell',
      url: FLOOR_PLANS_URL,
      seller: {
        '@type': 'RealEstateAgent',
        name: 'Dr. Jan Duffy',
        telephone: '+1-702-903-4687',
      },
    },
    about: {
      '@type': 'Apartment',
      name: `${plan.name} Floor Plan`,
      floorSize: {
        '@type': 'QuantitativeValue',
        value: plan.sqft,
        unitCode: 'FTK',
      },
      numberOfBedrooms: plan.bedrooms,
      numberOfBathroomsTotal: plan.bathrooms,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Las Vegas',
        addressRegion: 'NV',
        postalCode: '89166',
        addressCountry: 'US',
      },
    },
  }))

  const homeSchemas = homes.map((home) => ({
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: `${home.floorPlan} - ${home.address}`,
    description: `Available new construction home at ${home.address} in Arroyo at Skyeview Homes, Skye Canyon, northwest Las Vegas, Nevada (zip code 89166). ${home.floorPlan} floor plan with ${home.sqft} square feet, ${home.bedrooms} bedrooms, ${home.bathrooms} bathrooms, ${home.parking}-bay garage. ${home.features.join(', ')}. ${home.completion}.`,
    url: LISTINGS_URL,
    image: listingImage(baseUrl, home.image),
    offers: {
      '@type': 'Offer',
      price: home.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      businessFunction: 'https://schema.org/Sell',
      url: LISTINGS_URL,
      seller: {
        '@type': 'RealEstateAgent',
        name: 'Dr. Jan Duffy',
        telephone: '+1-702-903-4687',
      },
    },
    about: {
      '@type': 'Apartment',
      name: `${home.floorPlan} at ${home.address}`,
      floorSize: {
        '@type': 'QuantitativeValue',
        value: home.sqft,
        unitCode: 'FTK',
      },
      numberOfBedrooms: home.bedrooms,
      numberOfBathroomsTotal: home.bathrooms,
      address: {
        '@type': 'PostalAddress',
        streetAddress: home.address,
        addressLocality: 'Las Vegas',
        addressRegion: 'NV',
        postalCode: '89166',
        addressCountry: 'US',
      },
    },
  }))

  const allSchemas = [...floorPlanSchemas, ...homeSchemas]

  if (allSchemas.length === 0) {
    return null
  }

  return (
    <>
      {allSchemas.map((schema, index) => (
        <JsonLdScript
          key={`listing-schema-${index}`}
          id={`listing-schema-${index}`}
          data={schema}
        />
      ))}
    </>
  )
}
