import * as React from 'react'
import { BlockUiContext } from '@/components/block-ui-context'
import type { BlockAction } from '../../types'
import type { CartSummaryLabels, CartTotals } from './types'

function CartTotalsList({
  totals,
  labels,
  className,
}: {
  totals: CartTotals
  labels: CartSummaryLabels
  className?: string
}) {
  return (
    <dl className={className ?? 'flex flex-col gap-2 text-sm'}>
      <div className="flex items-center justify-between gap-4">
        <dt className="text-muted-foreground">{labels.subtotal}</dt>
        <dd className="tabular-nums">{totals.subtotal}</dd>
      </div>
      {totals.shipping ? (
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">{labels.shipping}</dt>
          <dd className="tabular-nums">{totals.shipping}</dd>
        </div>
      ) : null}
      {totals.tax ? (
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">{labels.tax}</dt>
          <dd className="tabular-nums">{totals.tax}</dd>
        </div>
      ) : null}
      <div className="flex items-center justify-between gap-4 border-t border-border pt-2 text-base font-medium">
        <dt>{labels.total}</dt>
        <dd className="tabular-nums">{totals.total}</dd>
      </div>
    </dl>
  )
}

function CartActionLinks({
  checkoutAction,
  continueAction,
}: {
  checkoutAction: BlockAction
  continueAction?: BlockAction
}) {
  const { buttonVariants } = React.useContext(BlockUiContext)

  return (
    <>
      <a
        href={checkoutAction.href}
        onClick={checkoutAction.onClick}
        className={buttonVariants({ size: 'lg', className: 'w-full' })}
      >
        {checkoutAction.label}
      </a>
      {continueAction ? (
        <a
          href={continueAction.href}
          onClick={continueAction.onClick}
          className={buttonVariants({
            variant: 'ghost',
            className: 'w-full',
          })}
        >
          {continueAction.label}
        </a>
      ) : null}
    </>
  )
}

export { CartActionLinks, CartTotalsList }
