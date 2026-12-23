import type { Metadata } from 'next'
import { CheckoutView } from '@/components/checkout-view'

export const metadata: Metadata = { title: 'Checkout — FurnishFusion' }

export default function CheckoutPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 font-serif text-3xl font-bold md:text-4xl">Secure Checkout</h1>
      <CheckoutView />
    </main>
  )
}
