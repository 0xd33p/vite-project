import type * as React from 'react'

type CartItem = {
  id: string
  name: string
  variant?: string
  price: string
  quantity: number
  image?: React.ReactNode
}

type CartTotals = {
  subtotal: string
  shipping?: string
  tax?: string
  total: string
}

type CartSummaryLabels = {
  subtotal: string
  shipping: string
  tax: string
  total: string
  remove: string
  decreaseQuantity: (name: string) => string
  increaseQuantity: (name: string) => string
}

type CartPromo = {
  title?: string
  label: string
  placeholder: string
  actionLabel: string
  onApply?: (code: string) => void
}

export type { CartItem, CartPromo, CartSummaryLabels, CartTotals }
