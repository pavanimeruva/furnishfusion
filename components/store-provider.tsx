'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD, getProduct, type Product } from '@/lib/products'

export type CartLine = { id: string; qty: number }
export type Address = {
  id: string
  name: string
  phone: string
  line1: string
  line2: string
  city: string
  state: string
  pincode: string
}
export type PaymentMethod = 'upi' | 'card' | 'cod'
export type Order = {
  id: string
  placedAt: string
  items: { product: Product; qty: number }[]
  address: Address
  payment: PaymentMethod
  subtotal: number
  delivery: number
  total: number
}

type StoreState = {
  cart: CartLine[]
  wishlist: string[]
  addresses: Address[]
  selectedAddressId: string | null
  lastOrder: Order | null
}

const initialState: StoreState = { cart: [], wishlist: [], addresses: [], selectedAddressId: null, lastOrder: null }
const STORAGE_KEY = 'furnishfusion-store-v1'
export const MAX_QTY = 5

type StoreContextValue = StoreState & {
  ready: boolean
  cartItems: { product: Product; qty: number }[]
  cartCount: number
  subtotal: number
  delivery: number
  total: number
  addToCart: (id: string, qty?: number) => void
  setQty: (id: string, qty: number) => void
  removeFromCart: (id: string) => void
  toggleWishlist: (id: string) => void
  isWishlisted: (id: string) => boolean
  saveAddress: (address: Omit<Address, 'id'> & { id?: string }) => void
  deleteAddress: (id: string) => void
  selectAddress: (id: string) => void
  placeOrder: (payment: PaymentMethod) => Order | null
}

const StoreContext = createContext<StoreContextValue | null>(null)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StoreState>(initialState)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setState({ ...initialState, ...JSON.parse(saved) })
    } catch {}
    setReady(true)
  }, [])

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state, ready])

  const cartItems = useMemo(
    () =>
      state.cart.flatMap((line) => {
        const product = getProduct(line.id)
        return product ? [{ product, qty: line.qty }] : []
      }),
    [state.cart],
  )
  const cartCount = cartItems.reduce((n, i) => n + i.qty, 0)
  const subtotal = cartItems.reduce((n, i) => n + i.product.price * i.qty, 0)
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE
  const total = subtotal + delivery

  const clampQty = (qty: number) => Math.min(MAX_QTY, Math.max(1, Math.floor(qty)))

  const addToCart = useCallback((id: string, qty = 1) => {
    setState((s) => {
      const existing = s.cart.find((l) => l.id === id)
      const cart = existing
        ? s.cart.map((l) => (l.id === id ? { ...l, qty: clampQty(l.qty + qty) } : l))
        : [...s.cart, { id, qty: clampQty(qty) }]
      return { ...s, cart }
    })
  }, [])

  const setQty = useCallback((id: string, qty: number) => {
    setState((s) => ({ ...s, cart: s.cart.map((l) => (l.id === id ? { ...l, qty: clampQty(qty) } : l)) }))
  }, [])

  const removeFromCart = useCallback((id: string) => {
    setState((s) => ({ ...s, cart: s.cart.filter((l) => l.id !== id) }))
  }, [])

  const toggleWishlist = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      wishlist: s.wishlist.includes(id) ? s.wishlist.filter((w) => w !== id) : [...s.wishlist, id],
    }))
  }, [])

  const isWishlisted = useCallback((id: string) => state.wishlist.includes(id), [state.wishlist])

  const saveAddress = useCallback((address: Omit<Address, 'id'> & { id?: string }) => {
    setState((s) => {
      if (address.id && s.addresses.some((a) => a.id === address.id)) {
        return { ...s, addresses: s.addresses.map((a) => (a.id === address.id ? (address as Address) : a)) }
      }
      const created = { ...address, id: crypto.randomUUID() }
      return { ...s, addresses: [...s.addresses, created], selectedAddressId: created.id }
    })
  }, [])

  const deleteAddress = useCallback((id: string) => {
    setState((s) => {
      const addresses = s.addresses.filter((a) => a.id !== id)
      const selectedAddressId = s.selectedAddressId === id ? (addresses[0]?.id ?? null) : s.selectedAddressId
      return { ...s, addresses, selectedAddressId }
    })
  }, [])

  const selectAddress = useCallback((id: string) => setState((s) => ({ ...s, selectedAddressId: id })), [])

  const placeOrder = (payment: PaymentMethod) => {
    const address = state.addresses.find((a) => a.id === state.selectedAddressId)
    if (!address || cartItems.length === 0) return null
    const order: Order = {
      id: `FF${Date.now().toString().slice(-8)}`,
      placedAt: new Date().toISOString(),
      items: cartItems,
      address,
      payment,
      subtotal,
      delivery,
      total,
    }
    setState((s) => ({ ...s, cart: [], lastOrder: order }))
    return order
  }

  return (
    <StoreContext.Provider
      value={{
        ...state,
        ready,
        cartItems,
        cartCount,
        subtotal,
        delivery,
        total,
        addToCart,
        setQty,
        removeFromCart,
        toggleWishlist,
        isWishlisted,
        saveAddress,
        deleteAddress,
        selectAddress,
        placeOrder,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
