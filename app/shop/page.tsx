import { Suspense } from 'react'
import type { Metadata } from 'next'
import { ShopBrowser } from '@/components/shop-browser'

export const metadata: Metadata = { title: 'Shop All Furniture — FurnishFusion' }

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-8 text-muted-foreground">Loading furniture…</div>}>
      <ShopBrowser />
    </Suspense>
  )
}
