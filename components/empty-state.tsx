import Link from 'next/link'

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border bg-card px-6 py-16 text-center">
      <p className="font-serif text-2xl font-semibold">{title}</p>
      <p className="text-muted-foreground">{text}</p>
      <Link href="/shop" className="rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground">
        Continue shopping
      </Link>
    </div>
  )
}
