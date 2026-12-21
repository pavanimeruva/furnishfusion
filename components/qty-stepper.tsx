'use client'

import { Minus, Plus } from 'lucide-react'

export function QtyStepper({
  value,
  onChange,
  max,
  label,
}: {
  value: number
  onChange: (v: number) => void
  max: number
  label: string
}) {
  return (
    <div className="flex items-center rounded-lg border bg-card" role="group" aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value <= 1}
        aria-label="Decrease quantity"
        className="flex size-9 items-center justify-center disabled:opacity-40"
      >
        <Minus className="size-4" />
      </button>
      <span className="w-8 text-center text-sm font-semibold" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className="flex size-9 items-center justify-center disabled:opacity-40"
      >
        <Plus className="size-4" />
      </button>
    </div>
  )
}
