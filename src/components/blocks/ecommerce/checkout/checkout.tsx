import * as React from 'react'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'
import {
  CheckoutPaymentSectionView,
  CheckoutShippingSection,
} from './checkout-form-sections'
import { CheckoutSummaryColumn } from './checkout-summary-column'
import type {
  CheckoutFormSection,
  CheckoutItem,
  CheckoutLabels,
  CheckoutLayout,
  CheckoutPaymentSection,
  CheckoutPaymentStyle,
  CheckoutPromo,
  CheckoutShippingOptions,
  CheckoutSummaryLayout,
  CheckoutTotals,
} from './types'

type CheckoutProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  shipping: CheckoutFormSection
  payment: CheckoutPaymentSection
  shippingOptions?: CheckoutShippingOptions
  paymentStyle?: CheckoutPaymentStyle
  items: CheckoutItem[]
  totals: CheckoutTotals
  labels: CheckoutLabels
  layout?: CheckoutLayout
  summaryLayout?: CheckoutSummaryLayout
  summaryTitle?: string
  overviewTitle?: string
  promo?: CheckoutPromo
  confirmAction: BlockAction
  removeIcon?: React.ReactNode
  onQuantityChange?: (id: string, quantity: number) => void
  onRemove?: (id: string) => void
  emptyState?: React.ReactNode
}

function Checkout({
  className,
  shipping,
  payment,
  shippingOptions,
  paymentStyle = 'radio',
  items,
  totals,
  labels,
  layout = 'form-first',
  summaryLayout = 'combined',
  summaryTitle,
  overviewTitle,
  promo,
  confirmAction,
  removeIcon,
  onQuantityChange,
  onRemove,
  emptyState,
  ...props
}: CheckoutProps) {
  const { Card, CardContent } = React.useContext(BlockUiContext)
  const baseId = React.useId()
  const initialMethodId = payment.defaultValue ?? payment.methods[0]?.id ?? ''
  const [selectedMethodId, setSelectedMethodId] =
    React.useState(initialMethodId)
  const activeMethodId = payment.methods.some(
    (method) => method.id === selectedMethodId,
  )
    ? selectedMethodId
    : initialMethodId
  const shippingOptionList = shippingOptions?.options ?? []
  const initialShippingId =
    shippingOptions?.defaultValue ?? shippingOptionList[0]?.id ?? ''
  const [selectedShippingId, setSelectedShippingId] =
    React.useState(initialShippingId)
  const activeShippingId = shippingOptionList.some(
    (option) => option.id === selectedShippingId,
  )
    ? selectedShippingId
    : initialShippingId

  const shippingSection = (
    <CheckoutShippingSection
      shipping={shipping}
      baseId={baseId}
      shippingOptions={shippingOptions}
      selectedShippingId={activeShippingId}
      onShippingChange={setSelectedShippingId}
    />
  )

  const paymentSection = (
    <CheckoutPaymentSectionView
      payment={payment}
      baseId={baseId}
      paymentStyle={paymentStyle}
      selectedMethodId={activeMethodId}
      onMethodChange={setSelectedMethodId}
    />
  )

  const formColumn = (
    <div className="flex flex-col gap-8">
      {layout === 'summary-first' ? (
        <>
          <Card data-slot="checkout-shipping-card">
            <CardContent>{shippingSection}</CardContent>
          </Card>
          <Card data-slot="checkout-payment-card">
            <CardContent>{paymentSection}</CardContent>
          </Card>
        </>
      ) : (
        <>
          {shippingSection}
          <div role="separator" className="border-t border-border" />
          {paymentSection}
        </>
      )}
    </div>
  )

  const summaryColumn = (
    <CheckoutSummaryColumn
      summaryLayout={summaryLayout}
      summaryTitle={summaryTitle}
      overviewTitle={overviewTitle}
      items={items}
      labels={labels}
      totals={totals}
      promo={promo}
      confirmAction={confirmAction}
      removeIcon={removeIcon}
      onQuantityChange={onQuantityChange}
      onRemove={onRemove}
      emptyState={emptyState}
    />
  )

  return (
    <Section
      data-slot="checkout"
      data-layout={layout}
      data-summary-layout={summaryLayout}
      data-payment-style={paymentStyle}
      className={className}
      {...props}
    >
      <Container>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,26rem)]">
          {layout === 'form-first' ? (
            <>
              {formColumn}
              {summaryColumn}
            </>
          ) : (
            <>
              {summaryColumn}
              {formColumn}
            </>
          )}
        </div>
      </Container>
    </Section>
  )
}

export { Checkout }
export type { CheckoutProps }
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
} from './types'
