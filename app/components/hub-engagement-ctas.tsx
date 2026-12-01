'use client'

import { trackPhoneClick, trackCTAClick } from './analytics-tracker'
import CalendlyLinkWidget from './calendly-link-widget'
import { CALENDLY_SHOWING_URL } from '@/lib/calendly'
import { cn } from '@/lib/utils'

type HubEngagementCtasProps = {
  /** Analytics location label */
  location: string
  className?: string
  /** Use light text on navy hero backgrounds */
  tone?: 'on-dark' | 'on-light'
}

/**
 * Primary engagement pair for luxury hub heroes: call + book a showing.
 */
export default function HubEngagementCtas({
  location,
  className,
  tone = 'on-dark',
}: HubEngagementCtasProps) {
  const onDark = tone === 'on-dark'

  return (
    <div className={cn('mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap', className)}>
      <a
        href="tel:7029034687"
        onClick={() => {
          trackPhoneClick('702-903-4687', location)
          trackCTAClick('Call Dr. Jan', location)
        }}
        className={cn(
          'inline-flex min-h-11 items-center justify-center rounded-md px-6 text-sm font-semibold transition-colors',
          onDark
            ? 'bg-luxury-champagne text-luxury-navy hover:bg-luxury-sand'
            : 'bg-primary text-primary-foreground hover:bg-primary/90',
        )}
      >
        Call (702) 903-4687
      </a>
      <CalendlyLinkWidget
        text="Book a private showing"
        url={CALENDLY_SHOWING_URL}
        medium={location}
        onClick={() => trackCTAClick('Book a private showing', location)}
        className={cn(
          'inline-flex min-h-11 items-center justify-center rounded-md border px-6 text-sm font-semibold transition-colors',
          onDark
            ? 'border-luxury-champagne/60 text-luxury-ivory hover:bg-luxury-champagne/10'
            : 'border-border text-foreground hover:bg-muted',
        )}
      />
    </div>
  )
}
