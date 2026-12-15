import type {
  CheckoutFormSection,
  CheckoutItem,
  CheckoutLabels,
  CheckoutShippingOptions,
  CheckoutTotals,
} from './checkout'

function CheckoutArt({ label }: { label: string }) {
  return (
    <div className="flex size-full items-center justify-center bg-gradient-to-br from-muted to-secondary text-xs font-medium text-muted-foreground/70">
      {label}
    </div>
  )
}

const shippingSection: CheckoutFormSection = {
  id: 'shipping',
  title: 'Shipping Information',
  fields: [
    {
      name: 'first-name',
      label: 'First Name',
      placeholder: 'John',
      defaultValue: 'John',
      autoComplete: 'given-name',
    },
    {
      name: 'last-name',
      label: 'Last Name',
      placeholder: 'Doe',
      defaultValue: 'Doe',
      autoComplete: 'family-name',
    },
    {
      name: 'email',
      label: 'E-mail',
      type: 'email',
      placeholder: 'email@example.com',
      defaultValue: 'john@example.com',
      autoComplete: 'email',
    },
    {
      name: 'phone',
      label: 'Phone',
      type: 'tel',
      placeholder: '919-555-8247',
      autoComplete: 'tel',
    },
    {
      name: 'address',
      label: 'Address',
      placeholder: '1920 N Tyler Street',
      defaultValue: '1920 N Tyler Street',
      autoComplete: 'street-address',
      span: 2,
    },
    {
      name: 'city',
      label: 'City',
      placeholder: 'Tacoma',
      autoComplete: 'address-level2',
    },
    {
      name: 'country',
      label: 'Country',
      placeholder: 'United States',
      autoComplete: 'country-name',
    },
    {
      name: 'state',
      label: 'State / Province',
      placeholder: 'Washington',
      autoComplete: 'address-level1',
    },
    {
      name: 'postal-code',
      label: 'Postal code',
      placeholder: '98406',
      autoComplete: 'postal-code',
    },
  ],
}

const shippingOptions: CheckoutShippingOptions = {
  label: 'Delivery method',
  defaultValue: 'regular',
  options: [
    {
      id: 'express',
      label: 'Express (1-2 days)',
      price: '$4.99',
    },
    {
      id: 'regular',
      label: 'Regular (4-5 days)',
      price: 'Free',
    },
  ],
}

const checkoutItems: CheckoutItem[] = [
  {
    id: 'tshirt',
    name: 'White T-Shirt',
    description: 'Minimalist T-Shirt.',
    price: '$19.99',
    quantity: 1,
    image: <CheckoutArt label="WT" />,
  },
  {
    id: 'socks',
    name: 'Socks',
    description: 'Knitted socks with ribbed cuffs.',
    price: '$14.99',
    quantity: 1,
    image: <CheckoutArt label="SK" />,
  },
  {
    id: 'sneakers',
    name: 'Green Sneakers',
    description: 'Sneaker with textured pattern.',
    price: '$89.99',
    quantity: 1,
    image: <CheckoutArt label="GS" />,
  },
]

const checkoutLabels: CheckoutLabels = {
  subtotal: 'Subtotal',
  shipping: 'Shipping',
  tax: 'Taxes',
  discount: 'Discount',
  total: 'Total',
  remove: 'Remove',
  decreaseQuantity: (name: string) => `Decrease quantity for ${name}`,
  increaseQuantity: (name: string) => `Increase quantity for ${name}`,
}

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

function checkoutTotals(items: CheckoutItem[]): CheckoutTotals {
  const subtotal = items.reduce(
    (total, item) =>
      total + Number(item.price.replace(/[^0-9.]/g, '')) * item.quantity,
    0,
  )
  const tax = Math.round(subtotal * 0.08 * 100) / 100

  return {
    subtotal: currency.format(subtotal),
    shipping: 'Free',
    tax: currency.format(tax),
    total: currency.format(subtotal + tax),
  }
}

export {
  CheckoutArt,
  checkoutItems,
  checkoutLabels,
  checkoutTotals,
  shippingOptions,
  shippingSection,
}
