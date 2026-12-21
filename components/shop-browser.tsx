'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { CATEGORIES, PRODUCTS, type Category } from '@/lib/products'
import { ProductCard } from '@/components/product-card'
import { cn } from '@/lib/utils'

const SORTS = {
  popular: 'Popularity',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
  rating: 'Customer Rating',
} as const
type SortKey = keyof typeof SORTS

export function ShopBrowser() {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()

  const q = params.get('q')?.trim() ?? ''
  const categoryParam = params.get('category')
  const category = CATEGORIES.some((c) => c.name === categoryParam) ? (categoryParam as Category) : null
  const sortParam = params.get('sort') as SortKey | null
  const sort: SortKey = sortParam && sortParam in SORTS ? sortParam : 'popular'

  const update = (key: string, value: string | null) => {
    const next = new URLSearchParams(params.toString())
    if (value) next.set(key, value)
    else next.delete(key)
    router.replace(`${pathname}?${next.toString()}`, { scroll: false })
  }

  const needle = q.toLowerCase()
  const results = PRODUCTS.filter(
    (p) =>
      (!category || p.category === category) &&
      (!needle ||
        [p.name, p.category, p.material, p.colour, p.description].some((f) => f.toLowerCase().includes(needle))),
  ).sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price
    if (sort === 'price-desc') return b.price - a.price
    if (sort === 'rating') return b.rating - a.rating
    return b.reviews - a.reviews
  })

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex flex-col gap-1">
        <h1 className="font-serif text-3xl font-bold md:text-4xl">
          {q ? `Results for “${q}”` : (category ?? 'All Furniture')}
        </h1>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {results.length} {results.length === 1 ? 'product' : 'products'}
        </p>
      </div>

      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <FilterChip active={!category} onClick={() => update('category', null)}>
            All
          </FilterChip>
          {CATEGORIES.map((c) => (
            <FilterChip key={c.name} active={category === c.name} onClick={() => update('category', c.name)}>
              {c.name}
            </FilterChip>
          ))}
        </div>
        <div className="flex items-center gap-3">
          {q && (
            <button type="button" onClick={() => update('q', null)} className="text-sm underline underline-offset-4">
              Clear search
            </button>
          )}
          <label htmlFor="sort" className="text-sm text-muted-foreground">
            Sort by
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => update('sort', e.target.value)}
            className="h-10 rounded-lg border bg-card px-3 text-sm"
          >
            {Object.entries(SORTS).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-xl border bg-card py-16 text-center">
          <p className="font-serif text-2xl font-semibold">No furniture found</p>
          <p className="text-muted-foreground">Try a different search like “teak”, “velvet” or “king bed”.</p>
        </div>
      )}
    </main>
  )
}

function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'h-9 rounded-full border px-4 text-sm font-medium transition-colors',
        active ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:bg-secondary',
      )}
    >
      {children}
    </button>
  )
}
