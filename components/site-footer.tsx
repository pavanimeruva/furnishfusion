import Link from 'next/link'
import { CATEGORIES } from '@/lib/products'

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <p className="font-serif text-2xl font-bold">
            Furnish<span className="text-gold">Fusion</span>
          </p>
          <p className="text-sm leading-relaxed text-primary-foreground/75">
            Premium furniture, crafted for Indian homes. Delivered and assembled across 500+ cities.
          </p>
        </div>
        <FooterList title="Shop" items={CATEGORIES.map((c) => ({ label: c.name, href: `/shop?category=${c.name}` }))} />
        <FooterList
          title="Your Account"
          items={[
            { label: 'Cart', href: '/cart' },
            { label: 'Wishlist', href: '/wishlist' },
            { label: 'Checkout', href: '/checkout' },
          ]}
        />
        <div className="flex flex-col gap-3 text-sm">
          <p className="font-semibold text-gold">We accept</p>
          <p className="text-primary-foreground/75">UPI · Debit & Credit Cards · Cash on Delivery</p>
          <p className="text-primary-foreground/75">Customer care: 1800-123-4567 (Toll free)</p>
        </div>
      </div>
      <p className="border-t border-primary-foreground/10 py-4 text-center text-xs text-primary-foreground/60">
        © 2026 FurnishFusion Furnishings Pvt. Ltd. Product photography via Unsplash.
      </p>
    </footer>
  )
}

function FooterList({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-col gap-3 text-sm">
      <p className="font-semibold text-gold">{title}</p>
      <ul className="flex flex-col gap-2">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="text-primary-foreground/75 hover:text-primary-foreground">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
