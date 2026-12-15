import type * as React from 'react'

type CheckoutField = {
  name: string
  label: string
  placeholder?: string
  type?: React.HTMLInputTypeAttribute
  defaultValue?: string
  autoComplete?: string
  span?: 2 | 3
}

type CheckoutFormSection = {
  id: string
  title: string
  description?: string
  fields: CheckoutField[]
  columns?: 2 | 3
}

type CheckoutShippingOption = {
  id: string
  label: string
  description?: string
  price?: string
}

type CheckoutShippingOptions = {
  label: string
  options: CheckoutShippingOption[]
  defaultValue?: string
}

type CheckoutPaymentMethod = {
  id: string
  label: string
  fields?: CheckoutField[]
}

type CheckoutPaymentSection = {
  id: string
  title: string
  description?: string
  methods: CheckoutPaymentMethod[]
  defaultValue?: string
  columns?: 2 | 3
}

type CheckoutItem = {
  id: string
  name: string
  description?: string
  price: string
  quantity: number
  image?: React.ReactNode
}

type CheckoutTotals = {
  subtotal: string
  shipping?: string
  tax?: string
  discount?: string
  total: string
}

type CheckoutLabels = {
  subtotal: string
  shipping: string
  tax: string
  discount: string
  total: string
  remove: string
  decreaseQuantity: (name: string) => string
  increaseQuantity: (name: string) => string
}

type CheckoutPromo = {
  label: string
  placeholder: string
  actionLabel: string
  onApply?: (code: string) => void
}

type CheckoutLayout = 'form-first' | 'summary-first'
type CheckoutSummaryLayout = 'combined' | 'split'
type CheckoutPaymentStyle = 'radio' | 'segmented'

export type {
  CheckoutField,
  CheckoutFormSection,
  CheckoutItem,
  CheckoutLabels,
  CheckoutLayout,
  CheckoutPaymentMethod,
  CheckoutPaymentSection,
  CheckoutPaymentStyle,
  CheckoutPromo,
  CheckoutShippingOption,
  CheckoutShippingOptions,
  CheckoutSummaryLayout,
  CheckoutTotals,
}
