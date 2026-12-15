import * as React from 'react'
import { BlockUiContext } from '@/components/block-ui-context'
import type { CartItem, CartSummaryLabels } from './types'

type CartItemRowProps = {
  item: CartItem
  labels: CartSummaryLabels
  onQuantityChange?: (id: string, quantity: number) => void
  onRemove?: (id: string) => void
  removeIcon?: React.ReactNode
}

function CartItemRow({
  item,
  labels,
  onQuantityChange,
  onRemove,
  removeIcon,
}: CartItemRowProps) {
  const { Button } = React.useContext(BlockUiContext)

  return (
    <li
      data-slot="cart-item"
      className="flex items-start gap-4 border-b border-border py-4 first:pt-0 last:border-b-0 last:pb-0"
    >
      {item.image ? (
        <div className="size-20 shrink-0 overflow-hidden rounded-xl bg-muted">
          {item.image}
        </div>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium">{item.name}</span>
            {item.variant ? (
              <span className="text-sm text-muted-foreground">
                {item.variant}
              </span>
            ) : null}
          </div>
          <span className="text-sm font-medium tabular-nums">{item.price}</span>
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
              data-slot="cart-quantity"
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
  )
}

export { CartItemRow }
export type { CartItemRowProps }
