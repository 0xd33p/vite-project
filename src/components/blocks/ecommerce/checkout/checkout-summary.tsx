import * as React from 'react'
import { BlockUiContext } from '@/components/block-ui-context'
import type {
  CheckoutItem,
  CheckoutLabels,
  CheckoutPromo,
  CheckoutTotals,
} from './types'

function CheckoutItems({
  items,
  labels,
  onQuantityChange,
  onRemove,
  removeIcon,
}: {
  items: CheckoutItem[]
  labels: CheckoutLabels
  onQuantityChange?: (id: string, quantity: number) => void
  onRemove?: (id: string) => void
  removeIcon?: React.ReactNode
}) {
  const { Button } = React.useContext(BlockUiContext)

  return (
    <ul className="flex flex-col">
      {items.map((item) => (
        <li
          key={item.id}
          data-slot="checkout-item"
          className="flex items-start gap-4 border-b border-border py-4 first:pt-0 last:border-b-0 last:pb-0"
        >
          {item.image ? (
            <div className="size-16 shrink-0 overflow-hidden rounded-lg bg-muted">
              {item.image}
            </div>
          ) : null}
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium">{item.name}</span>
                {item.description ? (
                  <span className="text-sm text-muted-foreground">
                    {item.description}
                  </span>
                ) : null}
              </div>
              <span className="text-sm font-medium tabular-nums">
                {item.price}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1">
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  aria-label={labels.decreaseQuantity(item.name)}
                  disabled={item.quantity <= 1}
                  onClick={() =>
                    onQuantityChange?.(item.id, Math.max(1, item.quantity - 1))
                  }
                >
                  <span aria-hidden="true">−</span>
                </Button>
                <span
                  data-slot="checkout-quantity"
                  className="min-w-7 text-center text-sm tabular-nums"
                >
                  {item.quantity}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  aria-label={labels.increaseQuantity(item.name)}
                  onClick={() => onQuantityChange?.(item.id, item.quantity + 1)}
                >
                  <span aria-hidden="true">+</span>
                </Button>
              </div>
              {onRemove ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label={`${labels.remove} ${item.name}`}
                  onClick={() => onRemove(item.id)}
                >
                  {removeIcon ? (
                    <span
                      aria-hidden="true"
                      className="[&_svg:not([class*='size-'])]:size-4"
                    >
                      {removeIcon}
                    </span>
                  ) : null}
                  {labels.remove}
                </Button>
              ) : null}
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}

function CheckoutTotalsList({
  totals,
  labels,
}: {
  totals: CheckoutTotals
  labels: CheckoutLabels
}) {
  return (
    <dl className="flex flex-col gap-2 text-sm">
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
      {totals.discount && labels.discount ? (
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">{labels.discount}</dt>
          <dd className="tabular-nums">{totals.discount}</dd>
        </div>
      ) : null}
      <div className="flex items-center justify-between gap-4 border-t border-border pt-2 text-base font-medium">
        <dt>{labels.total}</dt>
        <dd className="tabular-nums">{totals.total}</dd>
      </div>
    </dl>
  )
}

function CheckoutPromoForm({ promo }: { promo: CheckoutPromo }) {
  const { Button, Input, Label } = React.useContext(BlockUiContext)
  const inputId = React.useId()

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    promo.onApply?.(String(data.get('code') ?? ''))
  }

  return (
    <form
      data-slot="checkout-promo"
      onSubmit={handleSubmit}
      className="flex flex-col gap-2"
    >
      <Label htmlFor={inputId}>{promo.label}</Label>
      <div className="flex items-center gap-2">
        <Input id={inputId} name="code" placeholder={promo.placeholder} />
        <Button type="submit" className="shrink-0">
          {promo.actionLabel}
        </Button>
      </div>
    </form>
  )
}

export { CheckoutItems, CheckoutPromoForm, CheckoutTotalsList }
