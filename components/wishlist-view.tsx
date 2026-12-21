'use client'

import { getProduct, type Product } from '@/lib/products'
import { useStore } from '@/components/store-provider'
import { ProductCard } from '@/components/product-card'
import { EmptyState } from '@/components/empty-state'

export function WishlistView() {
  const { ready, wishlist } = useStore()
  if (!ready) return <p className="text-muted-foreground">Loading your wishlist…</p>

  const products = wishlist.map(getProduct).filter((p): p is Product => Boolean(p))
  if (products.length === 0)
    return <EmptyState title="Your wishlist is empty" text="Tap the heart on any piece to save it here." />

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}
