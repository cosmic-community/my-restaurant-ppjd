import Link from 'next/link'
import { getMenuItems, getReviews, getLocations } from '@/lib/data'
import { isTrue } from '@/lib/cosmic'
import MenuItemCard from '@/components/MenuItemCard'
import ReviewCard from '@/components/ReviewCard'

export default async function HomePage() {
  const [items, reviews, locations] = await Promise.all([
    getMenuItems(),
    getReviews(),
    getLocations(),
  ])

  const featuredItems = items.filter((item) => isTrue(item.metadata?.featured))
  const dishes = (featuredItems.length > 0 ? featuredItems : items).slice(0, 6)

  const featuredReviews = reviews.filter((r) => isTrue(r.metadata?.featured))
  const quotes = (featuredReviews.length > 0 ? featuredReviews : reviews).slice(0, 3)

  const heroImage = locations.find((l) => l.metadata?.image)?.metadata?.image?.imgix_url

  return (
    <>
      <section className="relative isolate overflow-hidden">
        {heroImage && (
          <img
            src={`${heroImage}?w=2400&h=1200&fit=crop&auto=format,compress`}
            alt="My Restaurant dining room"
            width={1200}
            height={600}
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/80 to-ink" />
        <div className="mx-auto max-w-4xl px-6 py-28 text-center sm:py-40">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-gold">Fine Dining Steakhouse</p>
          <h1 className="font-serif text-5xl font-semibold sm:text-7xl">My Restaurant</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-cream/80">
            Prime cuts, perfectly aged and fired to order. An evening worth savouring.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/locations"
              className="rounded-full bg-gold px-8 py-3 font-medium text-ink transition hover:bg-gold-light"
            >
              Reserve a Table
            </Link>
            <Link
              href="/menu"
              className="rounded-full border border-cream/30 px-8 py-3 font-medium transition hover:border-gold hover:text-gold"
            >
              View Menu
            </Link>
          </div>
        </div>
      </section>

      {dishes.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-gold">Chef&apos;s Selection</p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl">Featured Dishes</h2>
            </div>
            <Link href="/menu" className="text-sm text-gold hover:underline">
              Full menu →
            </Link>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {dishes.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}

      {quotes.length > 0 && (
        <section className="border-t border-cream/10 bg-ink-soft">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="mb-10 text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-gold">Guest Experiences</p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl">What Our Guests Say</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {quotes.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link href="/reviews" className="text-sm text-gold hover:underline">
                Read all reviews →
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h2 className="font-serif text-3xl sm:text-4xl">Join Us This Evening</h2>
        <p className="mt-4 text-cream/70">Find our hours and reserve your table at a location near you.</p>
        <Link
          href="/locations"
          className="mt-8 inline-block rounded-full bg-gold px-8 py-3 font-medium text-ink transition hover:bg-gold-light"
        >
          Hours &amp; Reservations
        </Link>
      </section>
    </>
  )
}