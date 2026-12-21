import { FREE_DELIVERY_THRESHOLD, formatINR } from '@/lib/products'

export function OrderSummary({
  itemCount,
  subtotal,
  savings,
  delivery,
  total,
  children,
}: {
  itemCount: number
  subtotal: number
  savings: number
  delivery: number
  total: number
  children?: React.ReactNode
}) {
  return (
    <aside className="flex flex-col gap-4 rounded-2xl border bg-card p-6" aria-label="Order summary">
      <h2 className="font-serif text-xl font-semibold">Order Summary</h2>
      <dl className="flex flex-col gap-3 text-sm">
        <Row label={`Price (${itemCount} ${itemCount === 1 ? 'item' : 'items'})`} value={formatINR(subtotal + savings)} />
        <Row label="Discount" value={`− ${formatINR(savings)}`} accent />
        <Row label="Delivery" value={delivery === 0 ? 'FREE' : formatINR(delivery)} accent={delivery === 0} />
        <div className="flex justify-between border-t pt-3 text-base font-bold">
          <dt>Total Amount</dt>
          <dd>{formatINR(total)}</dd>
        </div>
      </dl>
      {delivery > 0 && (
        <p className="text-xs text-muted-foreground">
          Add {formatINR(FREE_DELIVERY_THRESHOLD - subtotal)} more for free delivery.
        </p>
      )}
      {savings > 0 && <p className="text-sm font-semibold text-gold">You save {formatINR(savings)} on this order</p>}
      {children}
    </aside>
  )
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex justify-between">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className={accent ? 'font-semibold text-gold' : ''}>{value}</dd>
    </div>
  )
}
