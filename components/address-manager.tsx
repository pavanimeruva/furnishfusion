'use client'

import { useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { useStore, type Address } from '@/components/store-provider'
import { cn } from '@/lib/utils'

const STATES = [
  'Andhra Pradesh', 'Assam', 'Bihar', 'Chandigarh', 'Chhattisgarh', 'Delhi', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jammu & Kashmir', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra',
  'Odisha', 'Puducherry', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'Uttarakhand',
  'West Bengal',
]

type Draft = Omit<Address, 'id'> & { id?: string }
const emptyDraft: Draft = { name: '', phone: '', line1: '', line2: '', city: '', state: '', pincode: '' }

function validate(d: Draft) {
  const errors: Partial<Record<keyof Draft, string>> = {}
  if (d.name.trim().length < 2) errors.name = 'Enter the full name'
  if (!/^[6-9]\d{9}$/.test(d.phone)) errors.phone = 'Enter a valid 10-digit mobile number'
  if (d.line1.trim().length < 5) errors.line1 = 'Enter house no. and street'
  if (d.city.trim().length < 2) errors.city = 'Enter the city'
  if (!STATES.includes(d.state)) errors.state = 'Select a state'
  if (!/^[1-9]\d{5}$/.test(d.pincode)) errors.pincode = 'Enter a valid 6-digit PIN code'
  return errors
}

export function AddressManager() {
  const { addresses, selectedAddressId, selectAddress, saveAddress, deleteAddress } = useStore()
  const [draft, setDraft] = useState<Draft | null>(null)
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({})
  const showForm = draft !== null || addresses.length === 0
  const current = draft ?? emptyDraft

  const set = (key: keyof Draft, value: string) => setDraft({ ...current, [key]: value })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = Object.fromEntries(Object.entries(current).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v])) as Draft
    const found = validate(clean)
    setErrors(found)
    if (Object.keys(found).length) return
    saveAddress(clean)
    setDraft(null)
  }

  return (
    <section aria-labelledby="address-heading" className="flex flex-col gap-4 rounded-2xl border bg-card p-6">
      <div className="flex items-center justify-between">
        <h2 id="address-heading" className="font-serif text-xl font-semibold">
          1. Delivery Address
        </h2>
        {!showForm && (
          <button type="button" onClick={() => { setErrors({}); setDraft(emptyDraft) }} className="flex items-center gap-1 text-sm font-semibold">
            <Plus className="size-4" aria-hidden="true" /> Add new
          </button>
        )}
      </div>

      {addresses.length > 0 && (
        <fieldset className="flex flex-col gap-3">
          <legend className="sr-only">Choose a delivery address</legend>
          {addresses.map((a) => (
            <label
              key={a.id}
              className={cn(
                'flex cursor-pointer gap-3 rounded-xl border p-4',
                selectedAddressId === a.id ? 'border-gold bg-secondary' : 'bg-background',
              )}
            >
              <input
                type="radio"
                name="address"
                checked={selectedAddressId === a.id}
                onChange={() => selectAddress(a.id)}
                className="mt-1 accent-primary"
              />
              <span className="flex flex-1 flex-col text-sm">
                <span className="font-semibold">
                  {a.name} · {a.phone}
                </span>
                <span className="text-muted-foreground">
                  {a.line1}
                  {a.line2 && `, ${a.line2}`}, {a.city}, {a.state} – {a.pincode}
                </span>
              </span>
              <span className="flex items-start gap-2">
                <button type="button" onClick={() => { setErrors({}); setDraft(a) }} aria-label={`Edit address for ${a.name}`} className="p-1">
                  <Pencil className="size-4" />
                </button>
                <button type="button" onClick={() => deleteAddress(a.id)} aria-label={`Delete address for ${a.name}`} className="p-1 text-destructive">
                  <Trash2 className="size-4" />
                </button>
              </span>
            </label>
          ))}
        </fieldset>
      )}

      {showForm && (
        <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
          <Field id="name" label="Full name" value={current.name} error={errors.name} onChange={(v) => set('name', v)} autoComplete="name" />
          <Field id="phone" label="Mobile number" value={current.phone} error={errors.phone} onChange={(v) => set('phone', v.replace(/\D/g, '').slice(0, 10))} inputMode="numeric" autoComplete="tel-national" />
          <Field id="line1" label="House no., building, street" value={current.line1} error={errors.line1} onChange={(v) => set('line1', v)} autoComplete="address-line1" className="sm:col-span-2" />
          <Field id="line2" label="Area, landmark (optional)" value={current.line2} onChange={(v) => set('line2', v)} autoComplete="address-line2" className="sm:col-span-2" />
          <Field id="city" label="City" value={current.city} error={errors.city} onChange={(v) => set('city', v)} autoComplete="address-level2" />
          <Field id="pincode" label="PIN code" value={current.pincode} error={errors.pincode} onChange={(v) => set('pincode', v.replace(/\D/g, '').slice(0, 6))} inputMode="numeric" autoComplete="postal-code" />
          <div className="flex flex-col gap-1 sm:col-span-2">
            <label htmlFor="state" className="text-sm font-medium">State</label>
            <select
              id="state"
              value={current.state}
              onChange={(e) => set('state', e.target.value)}
              aria-invalid={Boolean(errors.state)}
              aria-describedby={errors.state ? 'state-error' : undefined}
              className="h-11 rounded-lg border bg-background px-3 text-sm"
            >
              <option value="">Select state</option>
              {STATES.map((s) => <option key={s}>{s}</option>)}
            </select>
            {errors.state && <p id="state-error" className="text-xs text-destructive">{errors.state}</p>}
          </div>
          <div className="flex gap-3 sm:col-span-2">
            <button type="submit" className="h-11 rounded-lg bg-primary px-6 font-semibold text-primary-foreground">
              Save address
            </button>
            {addresses.length > 0 && (
              <button type="button" onClick={() => setDraft(null)} className="h-11 rounded-lg border px-6 font-semibold">
                Cancel
              </button>
            )}
          </div>
        </form>
      )}
    </section>
  )
}

export function Field({
  id,
  label,
  value,
  onChange,
  error,
  className,
  ...rest
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  error?: string
  className?: string
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'id'>) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="h-11 rounded-lg border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        {...rest}
      />
      {error && <p id={`${id}-error`} className="text-xs text-destructive">{error}</p>}
    </div>
  )
}
