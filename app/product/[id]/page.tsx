import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Star, Truck, ShieldCheck, RotateCcw } from 'lucide-react'
import { PRODUCTS, discountPercent, formatINR, getProduct } from '@/lib/products'
import { ProductActions } from '@/components/product-actions'
import { ProductCard } from '@/components/product-card'

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const product = getProduct((await params).id)
  return { title: product ? `${product.name} — FurnishFusion` : 'Product not found — FurnishFusion', description: product?.description }
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const product = getProduct((await params).id)
  if (!product) notFound()

  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
  const specs = [
    ['Material', product.material],
    ['Colour', product.colour],
    ['Dimensions (W x D x H)', product.dimensions],
    ['Category', product.category],
  ]

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <Link href="/" className="hover:underline">Home</Link> /{' '}
        <Link href={`/shop?category=${product.category}`} className="hover:underline">{product.category}</Link> /{' '}
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border bg-muted">
          <img src={product.image.replace('w=800', 'w=1200')} alt={`${product.name} in ${product.colour}`} className="aspect-[4/3] size-full object-cover" />
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <p className="text-sm uppercase tracking-wider text-muted-foreground">{product.category}</p>
            <h1 className="text-balance font-serif text-3xl font-bold md:text-4xl">{product.name}</h1>
            <div className="flex items-center gap-2 text-sm">
              <span className="flex items-center gap-1 rounded bg-primary px-2 py-0.5 font-semibold text-primary-foreground">
                {product.rating} <Star className="size-3.5 fill-gold text-gold" aria-hidden="true" />
              </span>
              <span className="text-muted-foreground">{product.reviews.toLocaleString('en-IN')} ratings</span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold">{formatINR(product.price)}</span>
              <span className="text-muted-foreground line-through">{formatINR(product.mrp)}</span>
              <span className="font-semibold text-gold">{discountPercent(product)}% off</span>
            </div>
            <p className="text-xs text-muted-foreground">Inclusive of all taxes</p>
          </div>

          <p className="leading-relaxed">{product.description}</p>

          <ProductActions productId={product.id} />

          <ul className="grid grid-cols-3 gap-3 rounded-xl border bg-card p-4 text-center text-xs">
            <li className="flex flex-col items-center gap-1"><Truck className="size-5 text-gold" aria-hidden="true" />Free delivery above ₹25,000</li>
            <li className="flex flex-col items-center gap-1"><ShieldCheck className="size-5 text-gold" aria-hidden="true" />3-year warranty</li>
            <li className="flex flex-col items-center gap-1"><RotateCcw className="size-5 text-gold" aria-hidden="true" />7-day easy returns</li>
          </ul>

          <section aria-labelledby="specs" className="flex flex-col gap-3">
            <h2 id="specs" className="font-serif text-xl font-semibold">Specifications</h2>
            <dl className="divide-y rounded-xl border bg-card">
              {specs.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 px-4 py-3 text-sm">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="mb-6 font-serif text-2xl font-bold">More {product.category.toLowerCase()} you may like</h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </main>
  )
}
