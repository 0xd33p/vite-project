import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'

type PricingPlan = {
  name: string
  description?: string
  price: string
  period?: string
  badge?: string
  features: string[]
  action: BlockAction
  featured?: boolean
}

type PricingBillingToggle = {
  label: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}

const pricingVariants = cva('grid gap-6', {
  variants: {
    columns: {
      one: 'mx-auto w-full max-w-md grid-cols-1',
      two: 'md:grid-cols-2',
      three: 'md:grid-cols-3',
    },
  },
  defaultVariants: {
    columns: 'three',
  },
})

type PricingProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> &
  VariantProps<typeof pricingVariants> & {
    eyebrow?: string
    title: string
    description?: string
    plans: PricingPlan[]
    featureIcon?: React.ReactNode
    align?: 'left' | 'center'
    billingToggle?: PricingBillingToggle
    emptyState?: React.ReactNode
  }

function Pricing({
  className,
  eyebrow,
  title,
  description,
  plans,
  featureIcon,
  columns,
  align = 'left',
  billingToggle,
  emptyState,
  ...props
}: PricingProps) {
  const {
    Badge,
    buttonVariants,
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
    Label,
    Switch,
  } = React.useContext(BlockUiContext)
  const toggleId = React.useId()
  const centered = align === 'center'

  return (
    <Section
      data-slot="pricing"
      data-align={align}
      className={className}
      {...props}
    >
      <Container>
        <div className="flex flex-col gap-10">
          <div
            className={cn(
              'flex max-w-2xl flex-col gap-3',
              centered && 'mx-auto items-center text-center',
            )}
          >
            {eyebrow ? <Badge variant="secondary">{eyebrow}</Badge> : null}
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {title}
            </h2>
            {description ? (
              <p className="text-muted-foreground sm:text-lg">{description}</p>
            ) : null}
            {billingToggle ? (
              <div className="mt-2 flex items-center gap-2">
                <Label htmlFor={toggleId}>{billingToggle.label}</Label>
                <Switch
                  id={toggleId}
                  checked={billingToggle.checked}
                  onCheckedChange={(checked) =>
                    billingToggle.onCheckedChange(checked)
                  }
                />
              </div>
            ) : null}
          </div>

          {plans.length === 0 ? (
            emptyState
          ) : (
            <div className={cn(pricingVariants({ columns }))}>
              {plans.map((plan, index) => (
                <Card
                  key={`${plan.name}-${index}`}
                  data-slot="pricing-card"
                  data-featured={plan.featured ? 'true' : 'false'}
                  className={cn(
                    'flex flex-col',
                    plan.featured && 'bg-muted/50 ring-2 ring-primary/40',
                  )}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-col gap-1">
                        <CardTitle>{plan.name}</CardTitle>
                        {plan.description ? (
                          <CardDescription>{plan.description}</CardDescription>
                        ) : null}
                      </div>
                      {plan.badge ? <Badge>{plan.badge}</Badge> : null}
                    </div>
                    <div className="flex items-end gap-1 pt-2">
                      <span className="font-heading text-4xl font-semibold tracking-tight">
                        {plan.price}
                      </span>
                      {plan.period ? (
                        <span className="pb-1 text-sm text-muted-foreground">
                          {plan.period}
                        </span>
                      ) : null}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <ul className="flex flex-col gap-3">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-sm"
                        >
                          {featureIcon ? (
                            <span
                              aria-hidden="true"
                              className="mt-0.5 text-primary"
                            >
                              {featureIcon}
                            </span>
                          ) : null}
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <a
                      href={plan.action.href}
                      onClick={plan.action.onClick}
                      className={buttonVariants({
                        className: 'w-full',
                        variant: plan.featured ? 'default' : 'outline',
                      })}
                    >
                      {plan.action.label}
                    </a>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </Container>
    </Section>
  )
}

export { Pricing, pricingVariants }
export type { PricingBillingToggle, PricingPlan, PricingProps }
