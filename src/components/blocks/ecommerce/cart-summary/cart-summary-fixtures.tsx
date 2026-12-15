import type { CartItem, CartTotals } from './cart-summary'

const labels = {
  subtotal: 'Subtotal',
  shipping: 'Shipping',
  tax: 'Tax',
  total: 'Total',
  remove: 'Remove',
  decreaseQuantity: (name: string) => `Decrease quantity for ${name}`,
  increaseQuantity: (name: string) => `Increase quantity for ${name}`,
}

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

function CartArt({ label }: { label: string }) {
  return (
    <div className="flex size-full items-center justify-center bg-gradient-to-br from-muted to-secondary text-sm font-medium text-muted-foreground/70">
      {label}
    </div>
  )
}

const cartItems: CartItem[] = [
  {
    id: 'headphones',
    name: 'Studio Headphones',
    variant: 'Graphite',
    price: '$129',
    quantity: 1,
    image: <CartArt label="SH" />,
  },
  {
    id: 'keyboard',
    name: 'Mechanical Keyboard',
    variant: 'Tactile switches',
    price: '$89',
    quantity: 2,
    image: <CartArt label="MK" />,
  },
]

const longItems: CartItem[] = [
  {
    id: 'headphones-long',
    name: 'Studio Monitoring Headphones with Replaceable Ear Cushions',
    variant:
      'Graphite, detachable braided cable, hard travel case included with every order',
    price: '$1,429',
    quantity: 1,
    image: <CartArt label="SH" />,
  },
  {
    id: 'keyboard-long',
    name: 'Mechanical Keyboard with Hot-Swappable Tactile Switches',
    variant: 'Compact layout, PBT keycaps, programmable layers',
    price: '$289',
    quantity: 2,
    image: <CartArt label="MK" />,
  },
  {
    id: 'lamp-long',
    name: 'Adjustable Desk Lamp with Warm and Cool Light Modes',
    variant: 'Weighted base, touch controls, wide articulated arm',
    price: '$164',
    quantity: 1,
    image: <CartArt label="DL" />,
  },
]

function totalsFor(items: CartItem[]): CartTotals {
  const subtotal = items.reduce(
    (total, item) =>
      total + Number(item.price.replace(/[^0-9.]/g, '')) * item.quantity,
    0,
  )
  const tax = 24.56

  return {
    subtotal: currency.format(subtotal),
    shipping: 'Free',
    tax: currency.format(tax),
    total: currency.format(subtotal + tax),
  }
}

export { CartArt, cartItems, labels, longItems, totalsFor }
