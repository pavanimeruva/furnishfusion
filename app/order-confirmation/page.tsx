import type { Metadata } from 'next'
import { OrderConfirmation } from '@/components/order-confirmation'

export const metadata: Metadata = { title: 'Order Confirmed — FurnishFusion' }

export default function OrderConfirmationPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <OrderConfirmation />
    </main>
  )
}
