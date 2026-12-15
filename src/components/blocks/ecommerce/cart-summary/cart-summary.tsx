import * as React from 'react'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'
import { CartItemRow } from './cart-item'
import { CartPromoForm } from './cart-promo'
import { CartActionLinks, CartTotalsList } from './cart-summary-parts'
import type {
  CartItem,
  CartPromo,
  CartSummaryLabels,
  CartTotals,
} from './types'

type CartSummaryLayout = 'single' | 'plain' | 'split'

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
  layout?: CartSummaryLayout
  promo?: CartPromo
  promoPlacement?: 'summary' | 'separate'
  summaryTitle?: string
  removeIcon?: React.ReactNode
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
  layout = 'single',
  promo,
  promoPlacement = 'summary',
  summaryTitle,
  removeIcon,
  onQuantityChange,
  onRemove,
  emptyState,
  ...props
}: CartSummaryProps) {
  const { Badge, Card, CardContent, CardFooter, CardHeader, CardTitle } =
    React.useContext(BlockUiContext)

  const header = (
    <div className="flex max-w-2xl flex-col gap-3">
      {eyebrow ? <Badge variant="secondary">{eyebrow}</Badge> : null}
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-muted-foreground sm:text-lg">{description}</p>
      ) : null}
    </div>
  )

  const itemList = (
    <ul className="flex flex-col">
      {items.map((item) => (
        <CartItemRow
          key={item.id}
          item={item}
          labels={labels}
          onQuantityChange={onQuantityChange}
          onRemove={onRemove}
          removeIcon={removeIcon}
        />
      ))}
    </ul>
  )

  const totalsBlock = (withTopBorder: boolean) => (
    <CartTotalsList
      totals={totals}
      labels={labels}
      className={
        withTopBorder
          ? 'flex flex-col gap-2 border-t border-border pt-4 text-sm'
          : 'flex flex-col gap-2 text-sm'
      }
    />
  )

  return (
    <Section
      data-slot="cart-summary"
      data-layout={layout}
      data-promo-placement={promoPlacement}
      className={className}
      {...props}
    >
      <Container size={layout === 'split' ? 'default' : 'narrow'}>
        {layout === 'split' && items.length > 0 ? (
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,24rem)]">
            <Card data-slot="cart-card">
              <CardHeader>{header}</CardHeader>
              <CardContent>{itemList}</CardContent>
            </Card>
            <div className="flex flex-col gap-6 lg:sticky lg:top-6">
              {promo && promoPlacement === 'separate' ? (
                <Card data-slot="cart-promo-card">
                  {promo.title ? (
                    <CardHeader>
                      <CardTitle>{promo.title}</CardTitle>
                    </CardHeader>
                  ) : null}
                  <CardContent>
                    <CartPromoForm promo={promo} />
                  </CardContent>
                </Card>
              ) : null}
              <Card data-slot="cart-summary-card">
                {summaryTitle ? (
                  <CardHeader>
                    <CardTitle>{summaryTitle}</CardTitle>
                  </CardHeader>
                ) : null}
                <CardContent className="flex flex-col gap-4">
                  {promo && promoPlacement !== 'separate' ? (
                    <CartPromoForm promo={promo} />
                  ) : null}
                  {totalsBlock(false)}
                </CardContent>
                <CardFooter className="flex flex-col gap-2">
                  <CartActionLinks
                    checkoutAction={checkoutAction}
                    continueAction={continueAction}
                  />
                </CardFooter>
              </Card>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {header}
            {items.length === 0 ? (
              emptyState
            ) : layout === 'plain' ? (
              <div className="flex flex-col gap-6">
                {itemList}
                {promo ? <CartPromoForm promo={promo} /> : null}
                {totalsBlock(true)}
                <div className="flex flex-col gap-2">
                  <CartActionLinks
                    checkoutAction={checkoutAction}
                    continueAction={continueAction}
                  />
                </div>
              </div>
            ) : (
              <Card data-slot="cart-card">
                <CardContent className="flex flex-col gap-0">
                  {itemList}
                  {totalsBlock(true)}
                </CardContent>
                <CardFooter className="flex flex-col gap-2">
                  <CartActionLinks
                    checkoutAction={checkoutAction}
                    continueAction={continueAction}
                  />
                </CardFooter>
              </Card>
            )}
          </div>
        )}
      </Container>
    </Section>
  )
}

export { CartSummary }
export type { CartSummaryLayout, CartSummaryProps }
export type {
  CartItem,
  CartPromo,
  CartSummaryLabels,
  CartTotals,
} from './types'
