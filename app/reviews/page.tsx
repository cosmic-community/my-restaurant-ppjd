import { getReviews } from '@/lib/data'
import { getMetafieldValue } from '@/lib/cosmic'
import PageHeader from '@/components/PageHeader'
import ReviewCard from '@/components/ReviewCard'

export const metadata = { title: 'Reviews | My Restaurant' }

export default async function ReviewsPage() {
  const reviews = await getReviews()

  const ratings = reviews
    .map((r) => Number(getMetafieldValue(r.metadata?.rating)))
    .filter((n) => !Number.isNaN(n) && n > 0)
  const average = ratings.length > 0 ? ratings.reduce((sum, n) => sum + n, 0) / ratings.length : 0

  return (
    <>
      <PageHeader
        eyebrow="Reviews"
        title="Guest Reviews"
        subtitle={
          average > 0
            ? `Rated ${average.toFixed(1)} out of 5 across ${ratings.length} reviews`
            : 'Hear from our guests'
        }
      />
      <div className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
        {reviews.length === 0 && (
          <p className="text-center text-cream/60 md:col-span-2 lg:col-span-3">No reviews yet.</p>
        )}
      </div>
    </>
  )
}