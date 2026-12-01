'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { trackPhoneClick, trackCTAClick } from './analytics-tracker'
import CalendlyLinkWidget from './calendly-link-widget'
import { CALENDLY_SHOWING_URL } from '@/lib/calendly'

interface Home {
  id: string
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

const homes: Home[] = [
  {
    id: '1',
    address: '8933 Grabill Spruce St',
    lot: 'ARR224',
    floorPlan: 'Delray',
    price: 424590,
    sqft: 1729,
    bedrooms: 4,
    bathrooms: 2.5,
    parking: 2,
    completion: 'Dec. Move In',
    features: ['Gray cabinets'],
    image: '/images/homes/homes-1.jpg',
  },
  {
    id: '2',
    address: '8925 Grabill Spruce St',
    lot: 'ARR223',
    floorPlan: 'Captiva',
    price: 405720,
    sqft: 1643,
    bedrooms: 3,
    bathrooms: 2.5,
    parking: 2,
    completion: 'Dec. Move In',
    features: ['LVP Flooring', 'White Cabinets'],
    image: '/images/homes/homes-2.jpg',
  },
  {
    id: '3',
    address: '8942 Grabill Spruce St',
    lot: 'ARR183',
    floorPlan: 'Delray',
    price: 416960,
    sqft: 1729,
    bedrooms: 3,
    bathrooms: 2.5,
    parking: 2,
    completion: 'Dec. Move In',
    features: ['End Unit', 'White Cabinets'],
    image: '/images/homes/homes-3.jpg',
  },
  {
    id: '4',
    address: '8917 Grabill Spruce St',
    lot: 'ARR222',
    floorPlan: 'Beverly',
    price: 392640,
    sqft: 1531,
    bedrooms: 3,
    bathrooms: 2.5,
    parking: 2,
    completion: 'Dec. Move In',
    features: ['LG Kitchen Appliances', 'Java Cabinets'],
    image: '/images/homes/homes-4.jpg',
  },
  {
    id: '5',
    address: '8909 Grabill Spruce St',
    lot: 'ARR221',
    floorPlan: 'Captiva',
    price: 411090,
    sqft: 1643,
    bedrooms: 3,
    bathrooms: 2.5,
    parking: 2,
    completion: 'Dec. Move In',
    features: ['End unit', 'Courtyard Entry'],
    image: '/images/homes/homes-5.jpg',
  },
]

type SortOption = 'price-low' | 'price-high' | 'sqft-low' | 'sqft-high' | 'completion'

function sortHomes(list: Home[], option: SortOption): Home[] {
  return [...list].sort((a, b) => {
    switch (option) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'sqft-low':
        return a.sqft - b.sqft
      case 'sqft-high':
        return b.sqft - a.sqft
      case 'completion':
        return a.completion.localeCompare(b.completion)
      default: {
        const _exhaustive: never = option
        return _exhaustive
      }
    }
  })
}

export default function AvailableHomes() {
  const [sortBy, setSortBy] = useState<SortOption>('price-low')
  const [sortedHomes, setSortedHomes] = useState(() => sortHomes(homes, 'price-low'))

  const handleSort = (option: SortOption) => {
    setSortBy(option)
    setSortedHomes(sortHomes(homes, option))
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price)
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">Available homes</h2>
        <div className="flex flex-wrap items-center gap-4">
          <span className="text-sm font-medium text-muted-foreground">Sort By:</span>
          <select
            aria-label="Sort available homes"
            value={sortBy}
            onChange={(e) => handleSort(e.target.value as SortOption)}
            className="rounded-md border border-input bg-background px-4 py-2 text-sm text-foreground shadow-xs focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="sqft-low">Sq Ft: Low to High</option>
            <option value="sqft-high">Sq Ft: High to Low</option>
            <option value="completion">Est Completion Date</option>
          </select>
        </div>
      </div>

      <div className="mb-6 rounded-lg border border-luxury-champagne/40 border-l-4 border-l-luxury-champagne bg-luxury-navy/5 p-4 sm:p-5">
        <p className="text-sm leading-relaxed text-foreground sm:text-base">
          <strong className="font-semibold text-foreground">5 move-in ready homes</strong> on
          Grabill Spruce St — from $392,640. Dr. Jan Duffy represents you, not the builder. Call{' '}
          <a
            href="tel:7029034687"
            className="font-semibold text-primary underline-offset-2 hover:underline"
            onClick={() => trackPhoneClick('702-903-4687', 'available_homes_intro')}
          >
            (702) 903-4687
          </a>{' '}
          or book a showing before the next lot goes pending.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {sortedHomes.map((home) => (
          <article
            key={home.id}
            className="surface-elevated overflow-hidden transition hover:shadow-md"
          >
            <div className="relative h-48 overflow-hidden bg-muted">
              {home.image ? (
                <Image
                  src={home.image}
                  alt={`${home.floorPlan} floor plan at ${home.address}`}
                  fill
                  className="object-cover transition duration-500 hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                  }}
                />
              ) : (
                <div
                  className="absolute inset-0 flex items-center justify-center text-muted-foreground"
                  aria-hidden
                >
                  <svg className="h-16 w-16" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                  </svg>
                </div>
              )}
              <span className="absolute left-3 top-3 rounded-sm bg-luxury-navy/90 px-2.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-luxury-champagne">
                {home.completion}
              </span>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <h3 className="mb-1 text-xl font-bold text-foreground">{home.address}</h3>
                <p className="text-sm text-muted-foreground">Lot {home.lot}</p>
              </div>

              <div className="mb-4">
                <p className="mb-2 text-lg font-semibold text-primary">{home.floorPlan}</p>
                <p className="mb-1 text-2xl font-bold text-foreground">{formatPrice(home.price)}</p>
                <p className="text-sm text-muted-foreground">Ask Dr. Jan for payment scenarios</p>
              </div>

              <div className="mb-4 grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-muted-foreground">Square Footage:</span>
                  <span className="ml-1 font-semibold text-foreground">{home.sqft} sq ft</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Bedrooms:</span>
                  <span className="ml-1 font-semibold text-foreground">{home.bedrooms} br</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Bathrooms:</span>
                  <span className="ml-1 font-semibold text-foreground">{home.bathrooms} ba</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Parking Bays:</span>
                  <span className="ml-1 font-semibold text-foreground">{home.parking} bay</span>
                </div>
              </div>

              {home.features.length > 0 && (
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {home.features.map((feature) => (
                      <span
                        key={feature}
                        className="rounded bg-muted px-2 py-1 text-xs text-muted-foreground"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-2 sm:flex-row">
                <Button asChild className={cn('min-h-11 flex-1 font-semibold')}>
                  <a
                    href="tel:7029034687"
                    onClick={() => {
                      trackPhoneClick('702-903-4687', `home_card_${home.lot}`)
                      trackCTAClick(`Call about ${home.address}`, 'available_homes_card')
                    }}
                  >
                    Call about this home
                  </a>
                </Button>
                <CalendlyLinkWidget
                  text="Book a showing"
                  url={CALENDLY_SHOWING_URL}
                  medium={`home_card_${home.lot}`}
                  className={cn(
                    'inline-flex min-h-11 flex-1 items-center justify-center rounded-md border border-input bg-background px-4 text-sm font-semibold text-foreground',
                    'transition-colors hover:bg-muted',
                  )}
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
