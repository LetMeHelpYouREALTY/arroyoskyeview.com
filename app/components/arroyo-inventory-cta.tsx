import Link from 'next/link'
import { cn } from '@/lib/utils'

interface ArroyoInventoryCtaProps {
  communityName: string
}

/**
 * Sibling community pages must not mount Arroyo AvailableHomes / FloorPlans /
 * Overview — that duplicates inventory and drives "Crawled - currently not indexed".
 * Point buyers to the canonical Arroyo listing pages instead.
 */
export default function ArroyoInventoryCta({ communityName }: ArroyoInventoryCtaProps) {
  return (
    <section className="rounded-lg border border-border bg-muted/30 p-6 sm:p-8">
      <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        Live inventory at Arroyo at Skyeview
      </h2>
      <p className="mt-3 max-w-3xl text-base text-muted-foreground sm:text-lg">
        {communityName} sits in the same Skye Canyon / Las Vegas new-home market Dr. Jan
        Duffy covers. Current move-in-ready homes and floor plans are listed on the Arroyo
        at Skyeview pages — starting at $392,640.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Link
          href="/arroyo-at-skyeview/available-homes"
          className={cn(
            'inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5',
            'text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90',
          )}
        >
          View available Arroyo homes
        </Link>
        <Link
          href="/arroyo-at-skyeview/floor-plans"
          className={cn(
            'inline-flex items-center justify-center rounded-md border border-border bg-background px-5 py-2.5',
            'text-sm font-semibold text-foreground transition-colors hover:bg-muted',
          )}
        >
          Compare Arroyo floor plans
        </Link>
        <Link
          href="/arroyo-at-skyeview/overview"
          className={cn(
            'inline-flex items-center justify-center rounded-md border border-border bg-background px-5 py-2.5',
            'text-sm font-semibold text-foreground transition-colors hover:bg-muted',
          )}
        >
          Arroyo community overview
        </Link>
      </div>
    </section>
  )
}
