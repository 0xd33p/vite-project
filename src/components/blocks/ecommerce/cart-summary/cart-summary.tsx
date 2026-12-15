import * as React from 'react'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'

type CartItem = {
  id: string
  name: string
  variant?: string
  price: string
  quantity: number
  image?: React.ReactNode
}

type CartTotals = {
  subtotal: string
  shipping?: string
  tax?: string
  total: string
}

type CartSummaryLabels = {
  subtotal: string
  shipping: string
  tax: string
  total: string
  remove: string
  decreaseQuantity: (name: string) => string
  increaseQuantity: (name: string) => string
}

type CartSummaryProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  eyebrow?: string
  title: string
  description?: string
  items: CartItem[]
  totals: CartTotals
  checkoutAction: BlockAction
  continueAction?: BlockAction
  labels: CartSummaryLabels
  onQuantityChange?: (id: string, quantity: number) => void
  onRemove?: (id: string) => void
  emptyState?: React.ReactNode
}

function CartSummary({
  className,
  eyebrow,
  title,
  description,
  items,
  totals,
  checkoutAction,
  continueAction,
  labels,
  onQuantityChange,
  onRemove,
  emptyState,
  ...props
}: CartSummaryProps) {
  const { Badge, Button, buttonVariants, Card, CardContent, CardFooter } =
    React.useContext(BlockUiContext)

  return (
    <Section data-slot="cart-summary" className={className} {...props}>
      <Container size="narrow">
        <div className="flex flex-col gap-6">
          <div className="flex max-w-2xl flex-col gap-3">
            {eyebrow ? <Badge variant="secondary">{eyebrow}</Badge> : null}
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {title}
            </h2>
            {description ? (
              <p className="text-muted-foreground sm:text-lg">{description}</p>
            ) : null}
          </div>

          {items.length === 0 ? (
            emptyState
          ) : (
            <Card data-slot="cart-card">
              <CardContent className="flex flex-col gap-0">
                <ul className="flex flex-col">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      data-slot="cart-item"
                      className="flex items-start gap-4 border-b border-border py-4 first:pt-0 last:border-b-0"
                    >
                      {item.image ? (
                        <div className="size-20 shrink-0 overflow-hidden rounded-xl bg-muted">
                          {item.image}
                        </div>
                      ) : null}
                      <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="flex flex-col gap-1">
                            <span className="text-sm font-medium">
                              {item.name}
                            </span>
                            {item.variant ? (
                              <span className="text-sm text-muted-foreground">
                                {item.variant}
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
                                onQuantityChange?.(
                                  item.id,
                                  Math.max(1, item.quantity - 1),
                                )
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
                              onClick={() =>
                                onQuantityChange?.(item.id, item.quantity + 1)
                              }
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
                              {labels.remove}
                            </Button>
                          ) : null}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <dl className="flex flex-col gap-2 border-t border-border pt-4 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted-foreground">{labels.subtotal}</dt>
                    <dd className="tabular-nums">{totals.subtotal}</dd>
                  </div>
                  {totals.shipping ? (
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-muted-foreground">
                        {labels.shipping}
                      </dt>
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
              </CardContent>
              <CardFooter className="flex flex-col gap-2">
                <a
                  href={checkoutAction.href}
                  onClick={checkoutAction.onClick}
                  className={buttonVariants({
                    size: 'lg',
                    className: 'w-full',
                  })}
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
              </CardFooter>
            </Card>
          )}
        </div>
      </Container>
    </Section>
  )
}

export { CartSummary }
export type { CartItem, CartSummaryLabels, CartSummaryProps, CartTotals }
