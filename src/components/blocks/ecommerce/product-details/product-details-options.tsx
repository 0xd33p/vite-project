import * as React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import type { BlockAction } from '../../types'
import type { ProductOption, ProductQuantity } from './types'

const swatchVariants = cva('size-4 rounded-full border', {
  variants: {
    tone: {
      background: 'border-foreground/40 bg-background',
      foreground: 'border-transparent bg-foreground',
      primary: 'border-transparent bg-primary',
      secondary: 'border-transparent bg-secondary',
    },
  },
  defaultVariants: {
    tone: 'background',
  },
})

function ProductOptions({
  options,
  onOptionSelect,
}: {
  options?: ProductOption[]
  onOptionSelect?: (optionLabel: string, valueLabel: string) => void
}) {
  const { Button } = React.useContext(BlockUiContext)

  if (!options || options.length === 0) {
    return null
  }

  return (
    <div className="flex flex-col gap-4">
      {options.map((option) => (
        <div
          key={option.label}
          role="group"
          aria-label={option.label}
          className="flex flex-col gap-2"
        >
          <span className="text-sm font-medium">{option.label}</span>
          <div className="flex flex-wrap items-center gap-2">
            {option.values.map((value, index) => (
              <Button
                key={`${value.label}-${index}`}
                type="button"
                variant={
                  option.display === 'swatches'
                    ? 'ghost'
                    : value.selected
                      ? 'default'
                      : 'outline'
                }
                size={option.display === 'swatches' ? 'icon-sm' : 'sm'}
                aria-label={
                  option.display === 'swatches' ? value.label : undefined
                }
                aria-pressed={value.selected ?? false}
                onClick={() => onOptionSelect?.(option.label, value.label)}
                className={cn(
                  option.display === 'swatches' && 'rounded-full p-0',
                  option.display === 'swatches' &&
                    value.selected &&
                    'ring-2 ring-ring ring-offset-2 ring-offset-background',
                )}
              >
                {option.display === 'swatches' ? (
                  <span
                    aria-hidden="true"
                    className={swatchVariants({ tone: value.tone })}
                  />
                ) : (
                  value.label
                )}
              </Button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function ProductQuantityControl({ quantity }: { quantity: ProductQuantity }) {
  const { Button } = React.useContext(BlockUiContext)
  const minimum = quantity.minimum ?? 1

  return (
    <div
      data-slot="product-quantity"
      className="flex items-center gap-1 rounded-4xl border border-border p-1"
    >
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={quantity.decreaseLabel}
        disabled={quantity.value <= minimum}
        onClick={() => quantity.onChange(Math.max(minimum, quantity.value - 1))}
      >
        <span aria-hidden="true">−</span>
      </Button>
      <span className="min-w-7 text-center text-sm tabular-nums">
        {quantity.value}
      </span>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={quantity.increaseLabel}
        onClick={() => quantity.onChange(quantity.value + 1)}
      >
        <span aria-hidden="true">+</span>
      </Button>
    </div>
  )
}

function ProductPurchaseActions({
  primaryAction,
  secondaryAction,
  quantity,
}: {
  primaryAction: BlockAction
  secondaryAction?: BlockAction
  quantity?: ProductQuantity
}) {
  const { buttonVariants } = React.useContext(BlockUiContext)

  if (quantity) {
    return (
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <ProductQuantityControl quantity={quantity} />
          <a
            href={primaryAction.href}
            onClick={primaryAction.onClick}
            className={buttonVariants({
              size: 'lg',
              className: 'flex-1',
            })}
          >
            {primaryAction.label}
          </a>
        </div>
        {secondaryAction ? (
          <a
            href={secondaryAction.href}
            onClick={secondaryAction.onClick}
            className={buttonVariants({ size: 'lg', variant: 'outline' })}
          >
            {secondaryAction.label}
          </a>
        ) : null}
      </div>
    )
  }

  return (
    <div className="flex flex-wrap gap-3 pt-2">
      <a
        href={primaryAction.href}
        onClick={primaryAction.onClick}
        className={buttonVariants({ size: 'lg' })}
      >
        {primaryAction.label}
      </a>
      {secondaryAction ? (
        <a
          href={secondaryAction.href}
          onClick={secondaryAction.onClick}
          className={buttonVariants({ size: 'lg', variant: 'outline' })}
        >
          {secondaryAction.label}
        </a>
      ) : null}
    </div>
  )
}

export { ProductOptions, ProductPurchaseActions }
