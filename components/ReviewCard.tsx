import { getMetafieldValue, formatDate } from '@/lib/cosmic'
import type { Review } from '@/types'

export default function ReviewCard({ review }: { review: Review }) {
  const name = getMetafieldValue(review.metadata?.reviewer_name) || review.title
  const text = getMetafieldValue(review.metadata?.review_text)
  const date = formatDate(review.metadata?.review_date)
  const rawRating = Number(getMetafieldValue(review.metadata?.rating))
  const rating = Number.isNaN(rawRating) ? 0 : Math.max(0, Math.min(5, Math.round(rawRating)))
  const locationName =
    getMetafieldValue(review.metadata?.location?.metadata?.name) || review.metadata?.location?.title || ''

  return (
    <article className="flex h-full flex-col rounded-2xl border border-cream/10 bg-ink-soft p-6">
      <div className="text-xl tracking-widest text-gold" aria-label={`${rating} out of 5 stars`}>
        {'★'.repeat(rating)}
        <span className="text-cream/20">{'★'.repeat(5 - rating)}</span>
      </div>
      {text && <p className="mt-4 flex-1 leading-relaxed text-cream/80">&ldquo;{text}&rdquo;</p>}
      <div className="mt-5 border-t border-cream/10 pt-4 text-sm">
        <p className="font-medium">{name}</p>
        <p className="text-cream/50">
          {[locationName, date].filter((v) => v.length > 0).join(' · ')}
        </p>
      </div>
    </article>
  )
}