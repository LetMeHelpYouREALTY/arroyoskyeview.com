'use client'

import { trackPhoneClick, trackCTAClick } from './analytics-tracker'
import CalendlyLinkWidget from './calendly-link-widget'
import { CALENDLY_SHOWING_URL } from '@/lib/calendly'

/**
 * Mobile engagement bar — call + book. Hidden on lg+ where header CTAs are visible.
 */
export default function StickyPhoneCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-luxury-champagne/30 bg-luxury-navy pb-[env(safe-area-inset-bottom,0px)] lg:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-px bg-luxury-champagne/20">
        <a
          href="tel:7029034687"
          onClick={() => trackPhoneClick('702-903-4687', 'sticky_mobile_cta')}
          className="flex min-h-14 items-center justify-center bg-luxury-navy px-3 text-center font-sans text-xs font-semibold uppercase tracking-[0.12em] text-luxury-ivory"
          aria-label="Call Dr. Jan Duffy at 702-903-4687"
        >
          Call now
        </a>
        <CalendlyLinkWidget
          text="Book showing"
          url={CALENDLY_SHOWING_URL}
          medium="sticky_mobile_cta"
          className="flex min-h-14 items-center justify-center bg-luxury-champagne px-3 text-center font-sans text-xs font-semibold uppercase tracking-[0.12em] text-luxury-navy"
          onClick={() => trackCTAClick('Book showing', 'sticky_mobile_cta')}
        />
      </div>
    </div>
  )
}
