'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Banknote, CreditCard, Smartphone } from 'lucide-react'
import { formatINR } from '@/lib/products'
import { useStore, type PaymentMethod } from '@/components/store-provider'
import { AddressManager, Field } from '@/components/address-manager'
import { OrderSummary } from '@/components/order-summary'
import { EmptyState } from '@/components/empty-state'
import { cn } from '@/lib/utils'

const METHODS: { id: PaymentMethod; label: string; hint: string; icon: typeof Smartphone }[] = [
  { id: 'upi', label: 'UPI', hint: 'Google Pay, PhonePe, Paytm, BHIM', icon: Smartphone },
  { id: 'card', label: 'Debit / Credit Card', hint: 'Visa, Mastercard, RuPay', icon: CreditCard },
  { id: 'cod', label: 'Cash on Delivery', hint: 'Pay when your order arrives', icon: Banknote },
]

function luhn(num: string) {
  let sum = 0
  for (let i = 0; i < num.length; i++) {
    let d = Number(num[num.length - 1 - i])
    if (i % 2 === 1) {
      d *= 2
      if (d > 9) d -= 9
    }
    sum += d
  }
  return sum % 10 === 0
}

function expiryValid(v: string) {
  const m = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(v)
  if (!m) return false
  const end = new Date(2000 + Number(m[2]), Number(m[1]), 1)
  return end > new Date()
}

export function CheckoutView() {
  const router = useRouter()
  const { ready, cartItems, cartCount, subtotal, delivery, total, selectedAddressId, addresses, placeOrder } = useStore()
  const [method, setMethod] = useState<PaymentMethod>('upi')
  const [upi, setUpi] = useState('')
  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [placing, setPlacing] = useState(false)

  if (!ready) return <p className="text-muted-foreground">Loading checkout…</p>
  if (cartItems.length === 0 && !placing)
    return <EmptyState title="Nothing to check out" text="Add some furniture to your cart first." />

  const savings = cartItems.reduce((n, i) => n + (i.product.mrp - i.product.price) * i.qty, 0)
  const hasAddress = addresses.some((a) => a.id === selectedAddressId)

  const submit = () => {
    const found: Record<string, string> = {}
    if (!hasAddress) found.address = 'Please add and select a delivery address.'
    if (method === 'upi' && !/^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(upi.trim())) found.upi = 'Enter a valid UPI ID, e.g. name@okaxis'
    if (method === 'card') {
      const digits = card.number.replace(/\s/g, '')
      if (!/^\d{16}$/.test(digits) || !luhn(digits)) found.number = 'Enter a valid 16-digit card number'
      if (card.name.trim().length < 2) found.cardName = 'Enter the name on card'
      if (!expiryValid(card.expiry)) found.expiry = 'Enter a valid future expiry (MM/YY)'
      if (!/^\d{3}$/.test(card.cvv)) found.cvv = 'Enter the 3-digit CVV'
    }
    setErrors(found)
    if (Object.keys(found).length) return
    setPlacing(true)
    const order = placeOrder(method)
    if (order) router.push('/order-confirmation')
    else setPlacing(false)
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div className="flex flex-col gap-6">
        <AddressManager />
        {errors.address && <p className="text-sm font-medium text-destructive" role="alert">{errors.address}</p>}

        <section aria-labelledby="payment-heading" className="flex flex-col gap-4 rounded-2xl border bg-card p-6">
          <h2 id="payment-heading" className="font-serif text-xl font-semibold">
            2. Payment Method
          </h2>
          <fieldset className="flex flex-col gap-3">
            <legend className="sr-only">Choose a payment method</legend>
            {METHODS.map(({ id, label, hint, icon: Icon }) => (
              <label
                key={id}
                className={cn(
                  'flex cursor-pointer items-center gap-3 rounded-xl border p-4',
                  method === id ? 'border-gold bg-secondary' : 'bg-background',
                )}
              >
                <input
                  type="radio"
                  name="payment"
                  value={id}
                  checked={method === id}
                  onChange={() => { setMethod(id); setErrors({}) }}
                  className="accent-primary"
                />
                <Icon className="size-5 text-gold" aria-hidden="true" />
                <span className="flex flex-col">
                  <span className="text-sm font-semibold">{label}</span>
                  <span className="text-xs text-muted-foreground">{hint}</span>
                </span>
              </label>
            ))}
          </fieldset>

          {method === 'upi' && (
            <Field id="upi" label="UPI ID" placeholder="yourname@okaxis" value={upi} onChange={setUpi} error={errors.upi} autoComplete="off" />
          )}
          {method === 'card' && (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                id="card-number"
                label="Card number"
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="1234 5678 9012 3456"
                value={card.number}
                error={errors.number}
                onChange={(v) => setCard({ ...card, number: v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ') })}
                className="sm:col-span-2"
              />
              <Field id="card-name" label="Name on card" autoComplete="cc-name" value={card.name} error={errors.cardName} onChange={(v) => setCard({ ...card, name: v })} className="sm:col-span-2" />
              <Field
                id="card-expiry"
                label="Expiry (MM/YY)"
                inputMode="numeric"
                autoComplete="cc-exp"
                placeholder="08/29"
                value={card.expiry}
                error={errors.expiry}
                onChange={(v) => {
                  const d = v.replace(/\D/g, '').slice(0, 4)
                  setCard({ ...card, expiry: d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d })
                }}
              />
              <Field id="card-cvv" label="CVV" type="password" inputMode="numeric" autoComplete="cc-csc" value={card.cvv} error={errors.cvv} onChange={(v) => setCard({ ...card, cvv: v.replace(/\D/g, '').slice(0, 3) })} />
            </div>
          )}
          {method === 'cod' && (
            <p className="rounded-lg bg-muted p-3 text-sm text-muted-foreground">
              Please keep {formatINR(total)} ready in cash or pay via UPI to our delivery partner at your doorstep.
            </p>
          )}
        </section>
      </div>

      <div className="flex flex-col gap-4 lg:sticky lg:top-32 lg:self-start">
        <OrderSummary itemCount={cartCount} subtotal={subtotal} savings={savings} delivery={delivery} total={total}>
          <ul className="flex flex-col gap-3 border-t pt-4">
            {cartItems.map(({ product, qty }) => (
              <li key={product.id} className="flex items-center gap-3 text-sm">
                <img src={product.image} alt="" className="size-12 rounded-md object-cover" />
                <span className="flex-1">
                  {product.name} <span className="text-muted-foreground">× {qty}</span>
                </span>
                <span className="font-medium">{formatINR(product.price * qty)}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={submit}
            disabled={placing}
            className="h-12 rounded-lg bg-gold font-semibold text-gold-foreground hover:brightness-95 disabled:opacity-60"
          >
            {placing ? 'Placing order…' : method === 'cod' ? 'Place Order' : `Pay ${formatINR(total)}`}
          </button>
          <p className="text-center text-xs text-muted-foreground">Demo store: no real payment is processed.</p>
        </OrderSummary>
      </div>
    </div>
  )
}
