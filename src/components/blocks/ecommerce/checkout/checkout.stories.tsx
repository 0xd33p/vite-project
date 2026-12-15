import * as React from 'react'
import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { Checkout, type CheckoutProps } from './checkout'
import {
  checkoutItems,
  checkoutLabels,
  checkoutTotals,
  shippingOptions,
  shippingSection,
} from './checkout-fixtures'
import {
  paymentSection,
  paymentSectionThreeColumns,
} from './checkout-payment-fixtures'

const confirmSpy = fn()
const promoSpy = fn()

const promo = {
  label: 'Promo code',
  placeholder: 'Enter code',
  actionLabel: 'Apply',
  onApply: (code: string) => promoSpy(code),
}

function CheckoutWithState(args: CheckoutProps) {
  const [items, setItems] = React.useState(args.items)

  return (
    <Checkout
      {...args}
      items={items}
      totals={checkoutTotals(items)}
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

function withConfirmSpy(args: CheckoutProps): CheckoutProps {
  return {
    ...args,
    confirmAction: {
      ...args.confirmAction,
      onClick: (event) => {
        event.preventDefault()
        confirmSpy(event)
      },
    },
  }
}

const meta = preview.meta({
  title: 'Blocks/E-Commerce/Checkout/Checkout',
  component: Checkout,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    layout: 'form-first',
    summaryLayout: 'combined',
    summaryTitle: 'Summary',
    shipping: shippingSection,
    payment: paymentSection,
    shippingOptions,
    paymentStyle: 'radio',
    items: checkoutItems,
    totals: checkoutTotals(checkoutItems),
    labels: checkoutLabels,
    confirmAction: { label: 'Confirm order', href: '#confirm' },
  },
  render: (args) => <CheckoutWithState {...withConfirmSpy(args)} />,
})

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const increase = canvas.getByRole('button', {
      name: 'Increase quantity for White T-Shirt',
    })
    const updatedTotal = checkoutTotals(
      checkoutItems.map((item) =>
        item.id === 'tshirt' ? { ...item, quantity: 2 } : item,
      ),
    ).total
    await userEvent.click(increase)
    await expect(canvas.getByText(updatedTotal)).toBeVisible()
    const express = canvas.getByRole('radio', {
      name: /express \(1-2 days\)/i,
    })
    const regular = canvas.getByRole('radio', {
      name: /regular \(4-5 days\)/i,
    })
    await expect(regular).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(express)
    await expect(express).toHaveAttribute('aria-checked', 'true')
    await expect(regular).toHaveAttribute('aria-checked', 'false')
    await expect(canvas.getByLabelText('Card Number')).toBeVisible()
    await userEvent.click(canvas.getByRole('radio', { name: 'PayPal' }))
    await expect(canvas.queryByLabelText('Card Number')).not.toBeInTheDocument()
    await expect(canvas.getByLabelText('PayPal email')).toBeVisible()
    confirmSpy.mockClear()
    await userEvent.click(canvas.getByRole('link', { name: 'Confirm order' }))
    await expect(confirmSpy).toHaveBeenCalledOnce()
  },
})

export const SummaryFirst = meta.story({
  args: {
    layout: 'summary-first',
    summaryLayout: 'split',
    summaryTitle: 'Summary',
    overviewTitle: 'Overview',
    promo,
  },
  play: async ({ canvas, userEvent }) => {
    promoSpy.mockClear()
    await userEvent.type(canvas.getByLabelText('Promo code'), 'AUTUMN10')
    await userEvent.click(canvas.getByRole('button', { name: 'Apply' }))
    await expect(promoSpy).toHaveBeenCalledOnce()
    await expect(promoSpy).toHaveBeenCalledWith('AUTUMN10')
  },
})

export const SummaryFirstSegmented = meta.story({
  args: {
    layout: 'summary-first',
    summaryLayout: 'split',
    summaryTitle: 'Summary',
    overviewTitle: 'Overview',
    paymentStyle: 'segmented',
    payment: paymentSectionThreeColumns,
    promo,
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByLabelText('Month')).toBeVisible()
    const card = canvas.getByRole('radio', { name: 'Credit card' })
    const bank = canvas.getByRole('radio', { name: 'Bank transfer' })
    await expect(card).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(bank)
    await expect(bank).toHaveAttribute('aria-checked', 'true')
    await expect(canvas.queryByLabelText('Month')).not.toBeInTheDocument()
  },
})

export const WithoutPromo = meta.story({
  args: {
    summaryTitle: 'Summary',
  },
})

export const WithoutShippingOptions = meta.story({
  args: {
    shippingOptions: undefined,
    summaryTitle: 'Summary',
  },
})

export const LongContent = meta.story({
  args: {
    layout: 'summary-first',
    summaryLayout: 'split',
    summaryTitle: 'Order summary',
    overviewTitle: 'Payment overview',
    promo,
    shipping: {
      ...shippingSection,
      title: 'Shipping and delivery information for your order',
      description:
        'Enter the address where you would like to receive this order and choose a delivery window that works for you.',
    },
    items: checkoutItems.map((item) => ({
      ...item,
      name: `${item.name} with extended warranty and gift packaging`,
      description: `${item.description} Includes care instructions and a longer description that wraps across lines.`,
    })),
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    items: [],
    summaryTitle: 'Summary',
    emptyState: (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>No items to check out</EmptyTitle>
          <EmptyDescription>
            Add products to your cart before confirming an order.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    ),
  },
})
