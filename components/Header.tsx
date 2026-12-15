import Link from 'next/link'

const links = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/locations', label: 'Locations' },
  { href: '/reviews', label: 'Reviews' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-cream/10 bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
        <Link href="/" className="font-serif text-2xl font-semibold text-gold">
          My Restaurant
        </Link>
        <nav className="flex flex-wrap items-center gap-5 text-sm">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-cream/80 transition hover:text-gold">
              {link.label}
            </Link>
          ))}
          <Link
            href="/locations"
            className="rounded-full bg-gold px-5 py-2 font-medium text-ink transition hover:bg-gold-light"
          >
            Reserve
          </Link>
        </nav>
      </div>
    </header>
  )
}