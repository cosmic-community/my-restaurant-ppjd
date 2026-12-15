import { getMetafieldValue } from '@/lib/cosmic'
import type { Location } from '@/types'

export default function LocationCard({ location }: { location: Location }) {
  const name = getMetafieldValue(location.metadata?.name) || location.title
  const address = getMetafieldValue(location.metadata?.address)
  const phone = getMetafieldValue(location.metadata?.phone)
  const email = getMetafieldValue(location.metadata?.email)
  const hours = getMetafieldValue(location.metadata?.hours)
  const reservationInfo = getMetafieldValue(location.metadata?.reservation_info)
  const reservationUrl = getMetafieldValue(location.metadata?.reservation_url)
  const image = location.metadata?.image?.imgix_url

  return (
    <article className="overflow-hidden rounded-2xl border border-cream/10 bg-ink-soft">
      {image && (
        <img
          src={`${image}?w=1200&h=640&fit=crop&auto=format,compress`}
          alt={name}
          width={600}
          height={320}
          className="h-64 w-full object-cover"
          loading="lazy"
        />
      )}
      <div className="space-y-5 p-6">
        <h2 className="font-serif text-2xl text-gold">{name}</h2>

        <div className="space-y-1 text-cream/80">
          {address && <p className="whitespace-pre-line">{address}</p>}
          {phone && (
            <p>
              <a href={`tel:${phone}`} className="hover:text-gold">{phone}</a>
            </p>
          )}
          {email && (
            <p>
              <a href={`mailto:${email}`} className="hover:text-gold">{email}</a>
            </p>
          )}
        </div>

        {hours && (
          <div>
            <h3 className="mb-1 text-sm uppercase tracking-[0.2em] text-cream/50">Hours</h3>
            <p className="whitespace-pre-line text-cream/80">{hours}</p>
          </div>
        )}

        {reservationInfo && (
          <div>
            <h3 className="mb-1 text-sm uppercase tracking-[0.2em] text-cream/50">Reservations</h3>
            <p className="whitespace-pre-line text-cream/80">{reservationInfo}</p>
          </div>
        )}

        {reservationUrl ? (
          <a
            href={reservationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-gold px-8 py-3 font-medium text-ink transition hover:bg-gold-light"
          >
            Reserve a Table
          </a>
        ) : phone ? (
          <a
            href={`tel:${phone}`}
            className="inline-block rounded-full bg-gold px-8 py-3 font-medium text-ink transition hover:bg-gold-light"
          >
            Call to Reserve
          </a>
        ) : null}
      </div>
    </article>
  )
}