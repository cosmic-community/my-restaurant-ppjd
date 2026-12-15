import { getLocations } from '@/lib/data'
import PageHeader from '@/components/PageHeader'
import LocationCard from '@/components/LocationCard'

export const metadata = { title: 'Locations & Reservations | My Restaurant' }

export default async function LocationsPage() {
  const locations = await getLocations()

  return (
    <>
      <PageHeader
        eyebrow="Visit Us"
        title="Locations & Reservations"
        subtitle="Find our hours, get in touch and reserve your table."
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-24 lg:grid-cols-2">
        {locations.map((location) => (
          <LocationCard key={location.id} location={location} />
        ))}
        {locations.length === 0 && (
          <p className="text-center text-cream/60 lg:col-span-2">Location details coming soon.</p>
        )}
      </div>
    </>
  )
}