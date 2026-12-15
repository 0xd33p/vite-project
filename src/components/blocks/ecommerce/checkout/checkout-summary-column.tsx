import * as React from 'react'
import { BlockUiContext } from '@/components/block-ui-context'
import type { BlockAction } from '../../types'
import {
  CheckoutItems,
  CheckoutPromoForm,
  CheckoutTotalsList,
} from './checkout-summary'
import type {
  CheckoutItem,
  CheckoutLabels,
  CheckoutPromo,
  CheckoutSummaryLayout,
  CheckoutTotals,
} from './types'

type CheckoutSummaryColumnProps = {
  summaryLayout: CheckoutSummaryLayout
  summaryTitle?: string
  overviewTitle?: string
  items: CheckoutItem[]
  labels: CheckoutLabels
  totals: CheckoutTotals
  promo?: CheckoutPromo
  confirmAction: BlockAction
  removeIcon?: React.ReactNode
  onQuantityChange?: (id: string, quantity: number) => void
  onRemove?: (id: string) => void
  emptyState?: React.ReactNode
}

function CheckoutSummaryColumn({
  summaryLayout,
  summaryTitle,
  overviewTitle,
  items,
  labels,
  totals,
  promo,
  confirmAction,
  removeIcon,
  onQuantityChange,
  onRemove,
  emptyState,
}: CheckoutSummaryColumnProps) {
  const {
    buttonVariants,
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
  } = React.useContext(BlockUiContext)

  const itemListNode =
    items.length === 0 ? (
      emptyState
    ) : (
      <CheckoutItems
        items={items}
        labels={labels}
        onQuantityChange={onQuantityChange}
        onRemove={onRemove}
        removeIcon={removeIcon}
      />
    )

  const confirmLink = (
    <a
      href={confirmAction.href}
      onClick={confirmAction.onClick}
      className={buttonVariants({ size: 'lg', className: 'w-full' })}
    >
      {confirmAction.label}
    </a>
  )

  if (summaryLayout === 'split') {
    return (
      <div className="flex flex-col gap-6">
        <Card data-slot="checkout-items-card">
          {summaryTitle ? (
            <CardHeader>
              <CardTitle className="text-xl">{summaryTitle}</CardTitle>
            </CardHeader>
          ) : null}
          <CardContent>{itemListNode}</CardContent>
        </Card>
        <Card data-slot="checkout-overview-card">
          {overviewTitle ? (
            <CardHeader>
              <CardTitle className="text-xl">{overviewTitle}</CardTitle>
            </CardHeader>
          ) : null}
          <CardContent className="flex flex-col gap-4">
            {promo ? <CheckoutPromoForm promo={promo} /> : null}
            <CheckoutTotalsList totals={totals} labels={labels} />
          </CardContent>
          <CardFooter className="flex flex-col gap-2">{confirmLink}</CardFooter>
        </Card>
      </div>
    )
  }

  return (
    <Card data-slot="checkout-summary-card">
      {summaryTitle ? (
        <CardHeader>
          <CardTitle className="text-xl">{summaryTitle}</CardTitle>
        </CardHeader>
      ) : null}
      <CardContent className="flex flex-col gap-4">
        {itemListNode}
        {promo ? <CheckoutPromoForm promo={promo} /> : null}
        <CheckoutTotalsList totals={totals} labels={labels} />
      </CardContent>
      <CardFooter className="flex flex-col gap-2">{confirmLink}</CardFooter>
    </Card>
  )
}

export { CheckoutSummaryColumn }
export type { CheckoutSummaryColumnProps }
