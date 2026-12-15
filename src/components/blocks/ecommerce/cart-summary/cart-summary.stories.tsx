import * as React from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon } from '@hugeicons/core-free-icons'
import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { CartSummary, type CartSummaryProps } from './cart-summary'
import {
  cartItems,
  labels,
  longItems,
  totalsFor,
} from './cart-summary-fixtures'

const checkoutSpy = fn()
const promoSpy = fn()

const promo = {
  label: 'Promo code',
  placeholder: 'Enter code',
  actionLabel: 'Apply',
  onApply: (code: string) => promoSpy(code),
}

function CartWithState(args: CartSummaryProps) {
  const [items, setItems] = React.useState(args.items)

  return (
    <CartSummary
      {...args}
      items={items}
      totals={totalsFor(items)}
      onQuantityChange={(id, quantity) =>
        setItems((current) =>
          current.map((item) =>
            item.id === id ? { ...item, quantity } : item,
          ),
        )
      }
      onRemove={(id) =>
        setItems((current) => current.filter((item) => item.id !== id))
      }
    />
  )
}

const meta = preview.meta({
  title: 'Blocks/E-Commerce/Shopping Cart/Cart Summary',
  component: CartSummary,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Cart',
    title: 'Review your order',
    description: 'Items in your cart are reserved for 30 minutes.',
    items: cartItems,
    totals: totalsFor(cartItems),
    checkoutAction: { label: 'Proceed to checkout', href: '#checkout' },
    continueAction: { label: 'Continue shopping', href: '#shop' },
    labels,
    layout: 'single',
    promoPlacement: 'summary',
  },
  render: (args) => <CartWithState {...args} />,
})

export const Default = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    const increase = canvas.getByRole('button', {
      name: 'Increase quantity for Studio Headphones',
    })
    const quantities = canvasElement.querySelectorAll(
      '[data-slot="cart-quantity"]',
    )
    await expect(quantities[0]).toHaveTextContent('1')
    await userEvent.click(increase)
    await expect(quantities[0]).toHaveTextContent('2')
    await expect(canvas.getByText('$460.56')).toBeVisible()
    const decrease = canvas.getByRole('button', {
      name: 'Decrease quantity for Studio Headphones',
    })
    await userEvent.click(decrease)
    await expect(quantities[0]).toHaveTextContent('1')
    await expect(canvas.getByText('$307.00')).toBeVisible()
    await expect(decrease).toBeDisabled()
  },
})

export const RemoveItem = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText('Studio Headphones')).toBeVisible()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Remove Studio Headphones' }),
    )
    await expect(
      canvas.queryByText('Studio Headphones'),
    ).not.toBeInTheDocument()
    await expect(canvas.getByText('Mechanical Keyboard')).toBeVisible()
  },
})

export const WithoutImages = meta.story({
  args: {
    items: cartItems.map((item) => ({
      id: item.id,
      name: item.name,
      variant: item.variant,
      price: item.price,
      quantity: item.quantity,
    })),
  },
})

export const WithCheckoutCallback = meta.story({
  args: {
    items: cartItems.slice(0, 1),
    checkoutAction: {
      label: 'Proceed to checkout',
      href: '#checkout',
      onClick: (event) => {
        event.preventDefault()
        checkoutSpy(event)
      },
    },
  },
  play: async ({ canvas, userEvent }) => {
    checkoutSpy.mockClear()
    await userEvent.click(
      canvas.getByRole('link', { name: 'Proceed to checkout' }),
    )
    await expect(checkoutSpy).toHaveBeenCalledOnce()
  },
})

export const SplitWithPromo = meta.story({
  args: {
    layout: 'split',
    title: 'Your cart',
    summaryTitle: 'Summary',
    promo,
    items: cartItems,
  },
  play: async ({ canvas, userEvent }) => {
    promoSpy.mockClear()
    const input = canvas.getByLabelText('Promo code')
    await userEvent.type(input, 'SPRING10')
    await userEvent.click(canvas.getByRole('button', { name: 'Apply' }))
    await expect(promoSpy).toHaveBeenCalledOnce()
    await expect(promoSpy).toHaveBeenCalledWith('SPRING10')
  },
})

export const SplitWithSeparatePromo = meta.story({
  args: {
    layout: 'split',
    title: 'Your cart',
    summaryTitle: 'Summary',
    promoPlacement: 'separate',
    promo: { ...promo, title: 'Discount' },
    removeIcon: <HugeiconsIcon icon={Delete02Icon} strokeWidth={2} />,
    items: cartItems,
  },
})

export const WithoutContinueAction = meta.story({
  args: {
    layout: 'split',
    title: 'Your cart',
    summaryTitle: 'Summary',
    continueAction: undefined,
    items: cartItems,
  },
})

export const PlainLayout = meta.story({
  name: 'Plain',
  args: {
    layout: 'plain',
    title: 'Your cart',
    promo,
    items: cartItems,
  },
})

export const LongContent = meta.story({
  args: {
    layout: 'split',
    title: 'Your cart',
    summaryTitle: 'Summary',
    promo: { ...promo, title: 'Discount' },
    items: longItems,
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    title: 'Your cart is empty',
    items: [],
    emptyState: (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>No items in cart</EmptyTitle>
          <EmptyDescription>
            Browse the catalog and add products to see them here.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    ),
  },
})
