'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Heart } from 'lucide-react'
import { MAX_QTY, useStore } from '@/components/store-provider'
import { QtyStepper } from '@/components/qty-stepper'
import { cn } from '@/lib/utils'

export function ProductActions({ productId }: { productId: string }) {
  const router = useRouter()
  const { addToCart, toggleWishlist, isWishlisted } = useStore()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const wished = isWishlisted(productId)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium">Quantity</span>
        <QtyStepper value={qty} onChange={setQty} max={MAX_QTY} label="Quantity" />
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            addToCart(productId, qty)
            setAdded(true)
          }}
          className="h-12 flex-1 rounded-lg bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary/90"
        >
          Add to Cart
        </button>
        <button
          type="button"
          onClick={() => {
            addToCart(productId, qty)
            router.push('/checkout')
          }}
          className="h-12 flex-1 rounded-lg bg-gold px-6 font-semibold text-gold-foreground hover:brightness-95"
        >
          Buy Now
        </button>
        <button
          type="button"
          onClick={() => toggleWishlist(productId)}
          aria-pressed={wished}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          className="flex size-12 items-center justify-center rounded-lg border bg-card"
        >
          <Heart className={cn('size-5', wished && 'fill-destructive text-destructive')} />
        </button>
      </div>
      <p className="min-h-5 text-sm text-muted-foreground" role="status">
        {added ? 'Added to your cart.' : ''}
      </p>
    </div>
  )
}
