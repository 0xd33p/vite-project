import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'

type PricingComparisonPlan = {
  name: string
  description?: string
  price: string
  period?: string
  badge?: string
  featured?: boolean
  action: BlockAction
}

type PricingComparisonRow = {
  label: string
  icon?: React.ReactNode
  values: string[]
}

type PricingComparisonProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  eyebrow?: string
  title: string
  description?: string
  plans: PricingComparisonPlan[]
  rows: PricingComparisonRow[]
  featureColumnLabel?: string
  emptyState?: React.ReactNode
}

function PricingComparison({
  className,
  eyebrow,
  title,
  description,
  plans,
  rows,
  featureColumnLabel,
  emptyState,
  ...props
}: PricingComparisonProps) {
  const { Badge, Card, buttonVariants } = React.useContext(BlockUiContext)

  return (
    <Section data-slot="pricing-comparison" className={className} {...props}>
      <Container>
        <div className="flex flex-col gap-10">
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
            {eyebrow ? <Badge variant="secondary">{eyebrow}</Badge> : null}
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {title}
            </h2>
            {description ? (
              <p className="text-muted-foreground sm:text-lg">{description}</p>
            ) : null}
          </div>

          {plans.length === 0 ? (
            emptyState
          ) : (
            <Card className="overflow-hidden p-0">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th
                        scope="col"
                        className="w-1/4 p-5 align-bottom font-medium text-muted-foreground"
                      >
                        {featureColumnLabel ? (
                          featureColumnLabel
                        ) : (
                          <span className="sr-only">{title}</span>
                        )}
                      </th>
                      {plans.map((plan) => (
                        <th
                          key={plan.name}
                          scope="col"
                          className={cn(
                            'p-5 align-top font-normal',
                            plan.featured && 'bg-muted/40',
                          )}
                        >
                          <div className="flex flex-col gap-3">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-heading text-base font-medium">
                                {plan.name}
                              </span>
                              {plan.badge ? <Badge>{plan.badge}</Badge> : null}
                            </div>
                            {plan.description ? (
                              <p className="text-sm text-muted-foreground">
                                {plan.description}
                              </p>
                            ) : null}
                            <div className="flex items-end gap-1">
                              <span className="font-heading text-3xl font-semibold tracking-tight">
                                {plan.price}
                              </span>
                              {plan.period ? (
                                <span className="pb-1 text-sm text-muted-foreground">
                                  {plan.period}
                                </span>
                              ) : null}
                            </div>
                            <a
                              href={plan.action.href}
                              onClick={plan.action.onClick}
                              className={buttonVariants({
                                size: 'sm',
                                variant: plan.featured ? 'default' : 'outline',
                                className: 'w-full',
                              })}
                            >
                              {plan.action.label}
                            </a>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row, rowIndex) => (
                      <tr
                        key={`${row.label}-${rowIndex}`}
                        className="border-b border-border last:border-b-0"
                      >
                        <th
                          scope="row"
                          className="p-5 font-medium text-muted-foreground"
                        >
                          <span className="flex items-center gap-2">
                            {row.icon ? (
                              <span
                                aria-hidden="true"
                                className="flex size-4 items-center justify-center [&_svg:not([class*='size-'])]:size-4"
                              >
                                {row.icon}
                              </span>
                            ) : null}
                            {row.label}
                          </span>
                        </th>
                        {plans.map((plan, planIndex) => (
                          <td
                            key={`${plan.name}-${planIndex}`}
                            className={cn(
                              'p-5',
                              plan.featured && 'bg-muted/40',
                            )}
                          >
                            {row.values[planIndex] ?? ''}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </div>
      </Container>
    </Section>
  )
}

export { PricingComparison }
export type {
  PricingComparisonPlan,
  PricingComparisonProps,
  PricingComparisonRow,
}
