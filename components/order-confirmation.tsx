'use client'

import Link from 'next/link'
import { CircleCheck } from 'lucide-react'
import { formatINR } from '@/lib/products'
import { useStore } from '@/components/store-provider'
import { EmptyState } from '@/components/empty-state'

const PAYMENT_LABEL = { upi: 'UPI', card: 'Debit / Credit Card', cod: 'Cash on Delivery' }

export function OrderConfirmation() {
  const { ready, lastOrder: order } = useStore()
  if (!ready) return <p className="text-muted-foreground">Loading your order…</p>
  if (!order) return <EmptyState title="No recent order" text="Your confirmed orders will appear here." />

  const eta = new Date(order.placedAt)
  eta.setDate(eta.getDate() + 7)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-3 rounded-2xl bg-primary p-8 text-center text-primary-foreground">
        <CircleCheck className="size-12 text-gold" aria-hidden="true" />
        <h1 className="font-serif text-3xl font-bold">Thank you, {order.address.name.split(' ')[0]}!</h1>
        <p className="text-primary-foreground/80">
          Order <span className="font-semibold text-gold">#{order.id}</span> is confirmed. Expected delivery by{' '}
          {eta.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}.
        </p>
      </div>

      <section className="flex flex-col gap-4 rounded-2xl border bg-card p-6" aria-labelledby="items-heading">
        <h2 id="items-heading" className="font-serif text-xl font-semibold">Order Summary</h2>
        <ul className="flex flex-col gap-3">
          {order.items.map(({ product, qty }) => (
            <li key={product.id} className="flex items-center gap-3 text-sm">
              <img src={product.image} alt="" className="size-14 rounded-md object-cover" />
              <span className="flex-1">
                {product.name} <span className="text-muted-foreground">× {qty}</span>
              </span>
              <span className="font-medium">{formatINR(product.price * qty)}</span>
            </li>
          ))}
        </ul>
        <dl className="flex flex-col gap-2 border-t pt-4 text-sm">
          <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{formatINR(order.subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-muted-foreground">Delivery</dt><dd>{order.delivery ? formatINR(order.delivery) : 'FREE'}</dd></div>
          <div className="flex justify-between text-base font-bold"><dt>Total</dt><dd>{formatINR(order.total)}</dd></div>
        </dl>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="flex flex-col gap-1 rounded-2xl border bg-card p-6 text-sm">
          <h2 className="mb-1 font-serif text-lg font-semibold">Delivering to</h2>
          <p className="font-semibold">{order.address.name} · {order.address.phone}</p>
          <p className="text-muted-foreground">
            {order.address.line1}{order.address.line2 && `, ${order.address.line2}`}, {order.address.city}, {order.address.state} – {order.address.pincode}
          </p>
        </section>
        <section className="flex flex-col gap-1 rounded-2xl border bg-card p-6 text-sm">
          <h2 className="mb-1 font-serif text-lg font-semibold">Payment</h2>
          <p className="font-semibold">{PAYMENT_LABEL[order.payment]}</p>
          <p className="text-muted-foreground">{order.payment === 'cod' ? `Pay ${formatINR(order.total)} on delivery` : 'Paid successfully'}</p>
        </section>
      </div>

      <Link href="/shop" className="self-center rounded-lg bg-gold px-6 py-3 font-semibold text-gold-foreground">
        Continue shopping
      </Link>
    </div>
  )
}
