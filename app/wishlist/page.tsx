import type { Metadata } from 'next'
import { WishlistView } from '@/components/wishlist-view'

export const metadata: Metadata = { title: 'Your Wishlist — FurnishFusion' }

export default function WishlistPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 font-serif text-3xl font-bold md:text-4xl">My Wishlist</h1>
      <WishlistView />
    </main>
  )
}
