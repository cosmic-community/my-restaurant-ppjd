import { getMenuCategories, getMenuItems } from '@/lib/data'
import { getMetafieldValue } from '@/lib/cosmic'
import PageHeader from '@/components/PageHeader'
import MenuItemCard from '@/components/MenuItemCard'
import type { MenuItem } from '@/types'

export const metadata = { title: 'Menu | My Restaurant' }

export default async function MenuPage() {
  const [categories, items] = await Promise.all([getMenuCategories(), getMenuItems()])

  const grouped: Record<string, MenuItem[]> = {}
  const uncategorized: MenuItem[] = []

  for (const item of items) {
    const categoryId = item.metadata?.category?.id
    if (!categoryId) {
      uncategorized.push(item)
      continue
    }
    const existing = grouped[categoryId]
    if (existing) {
      existing.push(item)
    } else {
      grouped[categoryId] = [item]
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Our Menu"
        title="Savour the Evening"
        subtitle="Premium cuts, fresh sides and house classics."
      />
      <div className="mx-auto max-w-6xl space-y-20 px-6 pb-24">
        {categories.map((category) => {
          const categoryItems = grouped[category.id]
          if (!categoryItems || categoryItems.length === 0) {
            return null
          }
          const description = getMetafieldValue(category.metadata?.description)
          return (
            <section key={category.id}>
              <div className="mb-8 border-b border-gold/30 pb-4">
                <h2 className="font-serif text-3xl text-gold">
                  {getMetafieldValue(category.metadata?.name) || category.title}
                </h2>
                {description && <p className="mt-2 text-cream/70">{description}</p>}
              </div>
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {categoryItems.map((item) => (
                  <MenuItemCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          )
        })}

        {uncategorized.length > 0 && (
          <section>
            <div className="mb-8 border-b border-gold/30 pb-4">
              <h2 className="font-serif text-3xl text-gold">More From the Kitchen</h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {uncategorized.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        )}

        {items.length === 0 && <p className="text-center text-cream/60">Our menu is being updated. Please check back soon.</p>}
      </div>
    </>
  )
}