'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Heart, MapPin, Search, ShoppingBag } from 'lucide-react'
import { CATEGORIES } from '@/lib/products'
import { useStore } from '@/components/store-provider'

export function SiteHeader() {
  const router = useRouter()
  const { cartCount, wishlist, ready } = useStore()
  const [query, setQuery] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const q = query.trim()
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop')
  }

  return (
    <header className="sticky top-0 z-40 bg-primary text-primary-foreground shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 md:flex-nowrap">
        <Link href="/" className="font-serif text-2xl font-bold tracking-wide" aria-label="FurnishFusion home">
          Furnish<span className="text-gold">Fusion</span>
        </Link>

        <form onSubmit={submit} role="search" className="order-last flex w-full md:order-none md:flex-1">
          <label htmlFor="site-search" className="sr-only">
            Search furniture
          </label>
          <input
            id="site-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sofas, beds, wardrobes..."
            className="h-10 w-full rounded-l-lg border-0 bg-card px-4 text-sm text-card-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold"
          />
          <button
            type="submit"
            className="flex h-10 items-center rounded-r-lg bg-gold px-4 text-gold-foreground hover:brightness-95"
            aria-label="Search"
          >
            <Search className="size-5" />
          </button>
        </form>

        <nav aria-label="Account" className="ml-auto flex items-center gap-5 md:ml-0">
          <Link href="/checkout" className="hidden items-center gap-1 text-sm lg:flex">
            <MapPin className="size-4 text-gold" aria-hidden="true" />
            <span>Deliver to India</span>
          </Link>
          <Link href="/wishlist" className="relative flex items-center gap-1 text-sm" aria-label={`Wishlist, ${wishlist.length} items`}>
            <Heart className="size-5" aria-hidden="true" />
            <span className="hidden sm:inline">Wishlist</span>
            {ready && wishlist.length > 0 && <Badge count={wishlist.length} />}
          </Link>
          <Link href="/cart" className="relative flex items-center gap-1 text-sm" aria-label={`Cart, ${cartCount} items`}>
            <ShoppingBag className="size-5" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            {ready && cartCount > 0 && <Badge count={cartCount} />}
          </Link>
        </nav>
      </div>

      <nav aria-label="Categories" className="border-t border-primary-foreground/10 bg-primary">
        <ul className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-4 py-2 text-sm">
          <li>
            <Link href="/shop" className="whitespace-nowrap hover:text-gold">
              All Furniture
            </Link>
          </li>
          {CATEGORIES.map((c) => (
            <li key={c.name}>
              <Link href={`/shop?category=${c.name}`} className="whitespace-nowrap hover:text-gold">
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

function Badge({ count }: { count: number }) {
  return (
    <span className="absolute -top-2 left-3 flex min-w-5 items-center justify-center rounded-full bg-gold px-1 text-xs font-semibold text-gold-foreground">
      {count}
    </span>
  )
}
