'use client'

import Link from 'next/link'
import { Heart, Star } from 'lucide-react'
import { discountPercent, formatINR, type Product } from '@/lib/products'
import { useStore } from '@/components/store-provider'
import { cn } from '@/lib/utils'

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted, cart } = useStore()
  const wished = isWishlisted(product.id)
  const inCart = cart.some((l) => l.id === product.id)

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Link href={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={`${product.name} in ${product.colour}`}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <span className="absolute left-3 top-3 rounded-full bg-gold px-2 py-0.5 text-xs font-semibold text-gold-foreground">
          {discountPercent(product)}% off
        </span>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={wished}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-card/90 text-primary shadow"
        >
          <Heart className={cn('size-5', wished && 'fill-destructive text-destructive')} />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">{product.category}</p>
        <Link href={`/product/${product.id}`} className="font-serif text-lg font-semibold leading-snug hover:underline">
          {product.name}
        </Link>
        <div className="flex items-center gap-2 text-sm">
          <span className="flex items-center gap-1 rounded bg-primary px-1.5 py-0.5 text-xs font-semibold text-primary-foreground">
            {product.rating}
            <Star className="size-3 fill-gold text-gold" aria-hidden="true" />
          </span>
          <span className="text-muted-foreground">({product.reviews.toLocaleString('en-IN')})</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-bold">{formatINR(product.price)}</span>
          <span className="text-sm text-muted-foreground line-through">{formatINR(product.mrp)}</span>
        </div>
        <button
          type="button"
          onClick={() => addToCart(product.id)}
          className="mt-auto h-10 rounded-lg bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          {inCart ? 'Add another' : 'Add to Cart'}
        </button>
      </div>
    </article>
  )
}
