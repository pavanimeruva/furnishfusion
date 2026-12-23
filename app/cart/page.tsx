import type { Metadata } from 'next'
import { CartView } from '@/components/cart-view'

export const metadata: Metadata = { title: 'Your Cart — FurnishFusion' }

export default function CartPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 font-serif text-3xl font-bold md:text-4xl">Shopping Cart</h1>
      <CartView />
    </main>
  )
}
