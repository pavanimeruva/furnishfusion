'use client'

import Link from 'next/link'
import { Trash2 } from 'lucide-react'
import { formatINR } from '@/lib/products'
import { MAX_QTY, useStore } from '@/components/store-provider'
import { QtyStepper } from '@/components/qty-stepper'
import { OrderSummary } from '@/components/order-summary'
import { EmptyState } from '@/components/empty-state'

export function CartView() {
  const { ready, cartItems, cartCount, subtotal, delivery, total, setQty, removeFromCart, toggleWishlist, isWishlisted } =
    useStore()

  if (!ready) return <p className="text-muted-foreground">Loading your cart…</p>
  if (cartItems.length === 0)
    return <EmptyState title="Your cart is empty" text="Discover furniture you'll love coming home to." />

  const savings = cartItems.reduce((n, i) => n + (i.product.mrp - i.product.price) * i.qty, 0)

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <ul className="flex flex-col gap-4">
        {cartItems.map(({ product, qty }) => (
          <li key={product.id} className="flex gap-4 rounded-2xl border bg-card p-4">
            <Link href={`/product/${product.id}`} className="shrink-0">
              <img src={product.image} alt={product.name} className="size-24 rounded-lg object-cover sm:size-32" />
            </Link>
            <div className="flex flex-1 flex-col gap-2">
              <Link href={`/product/${product.id}`} className="font-serif text-lg font-semibold hover:underline">
                {product.name}
              </Link>
              <p className="text-sm text-muted-foreground">
                {product.colour} · {product.material}
              </p>
              <p className="flex items-baseline gap-2">
                <span className="font-bold">{formatINR(product.price * qty)}</span>
                <span className="text-sm text-muted-foreground line-through">{formatINR(product.mrp * qty)}</span>
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-4">
                <QtyStepper value={qty} onChange={(v) => setQty(product.id, v)} max={MAX_QTY} label={`Quantity of ${product.name}`} />
                {!isWishlisted(product.id) && (
                  <button
                    type="button"
                    onClick={() => {
                      toggleWishlist(product.id)
                      removeFromCart(product.id)
                    }}
                    className="text-sm font-medium underline underline-offset-4"
                  >
                    Save for later
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => removeFromCart(product.id)}
                  className="flex items-center gap-1 text-sm font-medium text-destructive"
                >
                  <Trash2 className="size-4" aria-hidden="true" /> Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="lg:sticky lg:top-32 lg:self-start">
        <OrderSummary itemCount={cartCount} subtotal={subtotal} savings={savings} delivery={delivery} total={total}>
          <Link
            href="/checkout"
            className="flex h-12 items-center justify-center rounded-lg bg-gold font-semibold text-gold-foreground hover:brightness-95"
          >
            Proceed to Checkout
          </Link>
        </OrderSummary>
      </div>
    </div>
  )
}
