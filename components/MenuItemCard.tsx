import { getMetafieldValue, getMetafieldList, formatPrice } from '@/lib/cosmic'
import type { MenuItem } from '@/types'

export default function MenuItemCard({ item }: { item: MenuItem }) {
  const name = getMetafieldValue(item.metadata?.name) || item.title
  const description = getMetafieldValue(item.metadata?.description)
  const price = formatPrice(item.metadata?.price)
  const image = item.metadata?.image?.imgix_url
  const dietary = getMetafieldList(item.metadata?.dietary_info)

  return (
    <article className="overflow-hidden rounded-2xl border border-cream/10 bg-ink-soft transition hover:border-gold/50">
      {image && (
        <img
          src={`${image}?w=800&h=560&fit=crop&auto=format,compress`}
          alt={name}
          width={400}
          height={280}
          className="h-56 w-full object-cover"
          loading="lazy"
        />
      )}
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-xl">{name}</h3>
          {price && <span className="whitespace-nowrap font-medium text-gold">{price}</span>}
        </div>
        {description && <p className="mt-2 text-sm leading-relaxed text-cream/70">{description}</p>}
        {dietary.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {dietary.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-gold/40 px-3 py-1 text-xs uppercase tracking-wide text-gold"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}