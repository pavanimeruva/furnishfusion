import Link from 'next/link'
import { BadgeIndianRupee, ShieldCheck, Truck, Wrench } from 'lucide-react'
import { CATEGORIES, HERO_IMAGE, PRODUCTS } from '@/lib/products'
import { ProductCard } from '@/components/product-card'

const PROMISES = [
  { icon: Truck, title: 'Free delivery', text: 'On orders above ₹25,000' },
  { icon: Wrench, title: 'Free assembly', text: 'By trained FurnishFusion experts' },
  { icon: ShieldCheck, title: '3-year warranty', text: 'On all solid-wood furniture' },
  { icon: BadgeIndianRupee, title: 'Pay your way', text: 'UPI, cards or Cash on Delivery' },
]

export default function HomePage() {
  const bestsellers = [...PRODUCTS].sort((a, b) => b.reviews - a.reviews).slice(0, 8)

  return (
    <main>
      <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
        <img src={HERO_IMAGE} alt="" className="absolute inset-0 -z-10 size-full object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-primary/80 to-primary/20" />
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-20 md:py-32">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold">The Festive Home Edit</p>
          <h1 className="max-w-2xl text-balance font-serif text-4xl font-bold leading-tight md:text-6xl">
            Where comfort and craft fuse beautifully.
          </h1>
          <p className="max-w-xl text-pretty leading-relaxed text-primary-foreground/80 md:text-lg">
            Handpicked sofas, beds, chairs, tables and wardrobes in warm woods and rich fabrics. Up to 30% off, with free
            delivery and assembly.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/shop" className="rounded-lg bg-gold px-6 py-3 font-semibold text-gold-foreground hover:brightness-95">
              Shop the collection
            </Link>
            <Link
              href="/shop?category=Sofas"
              className="rounded-lg border border-primary-foreground/40 px-6 py-3 font-semibold hover:bg-primary-foreground/10"
            >
              Explore sofas
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Our promises" className="border-b bg-card">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 lg:grid-cols-4">
          {PROMISES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-3">
              <Icon className="size-6 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-xs text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        <SectionHeading title="Shop by room essentials" subtitle="Five collections, fifty pieces, endless comfort." />
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {CATEGORIES.map((c) => (
            <li key={c.name}>
              <Link href={`/shop?category=${c.name}`} className="group relative block aspect-[3/4] overflow-hidden rounded-xl">
                <img
                  src={c.image}
                  alt=""
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 flex flex-col bg-gradient-to-t from-primary to-transparent p-4 pt-16 text-primary-foreground">
                  <span className="font-serif text-xl font-semibold">{c.name}</span>
                  <span className="text-xs text-gold">{c.tagline}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-6">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading title="Bestsellers this season" subtitle="Loved by thousands of Indian homes." />
          <Link href="/shop" className="mb-8 shrink-0 text-sm font-semibold underline underline-offset-4">
            View all 50
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bestsellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-7xl px-4">
        <div className="flex flex-col items-start gap-4 rounded-2xl bg-secondary p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div className="flex flex-col gap-2">
            <h2 className="text-balance font-serif text-3xl font-bold">No-cost EMI & Cash on Delivery</h2>
            <p className="leading-relaxed text-muted-foreground">
              Pay with UPI, debit or credit card — or simply pay when your furniture arrives.
            </p>
          </div>
          <Link href="/shop" className="rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground">
            Start shopping
          </Link>
        </div>
      </section>
    </main>
  )
}

function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-8 flex flex-col gap-1">
      <h2 className="text-balance font-serif text-3xl font-bold md:text-4xl">{title}</h2>
      <p className="text-muted-foreground">{subtitle}</p>
    </div>
  )
}
