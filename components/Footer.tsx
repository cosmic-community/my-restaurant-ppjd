import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-cream/10 bg-ink-soft">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-cream/60 sm:flex-row">
        <p>© {year} My Restaurant. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="/menu" className="hover:text-gold">Menu</Link>
          <Link href="/locations" className="hover:text-gold">Locations</Link>
          <Link href="/reviews" className="hover:text-gold">Reviews</Link>
        </div>
      </div>
    </footer>
  )
}