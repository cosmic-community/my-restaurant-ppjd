interface PageHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
}

export default function PageHeader({ eyebrow, title, subtitle }: PageHeaderProps) {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16 text-center sm:py-24">
      {eyebrow && <p className="mb-3 text-sm uppercase tracking-[0.3em] text-gold">{eyebrow}</p>}
      <h1 className="font-serif text-4xl font-semibold sm:text-5xl">{title}</h1>
      {subtitle && <p className="mt-4 text-lg text-cream/70">{subtitle}</p>}
    </section>
  )
}