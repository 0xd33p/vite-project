import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'

type MetricItem = {
  label: string
  value: string
  change?: string
  trend?: 'up' | 'down' | 'neutral'
  description?: string
  trendLabel?: string
  headline?: string
  icon?: React.ReactNode
}

const metricGridVariants = cva('grid gap-4', {
  variants: {
    columns: {
      two: 'sm:grid-cols-2',
      three: 'sm:grid-cols-2 lg:grid-cols-3',
      four: 'sm:grid-cols-2 lg:grid-cols-4',
    },
  },
  defaultVariants: {
    columns: 'three',
  },
})

type MetricGridProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> &
  VariantProps<typeof metricGridVariants> & {
    eyebrow?: string
    title: string
    description?: string
    items: MetricItem[]
    align?: 'left' | 'center'
    variant?: 'default' | 'footer' | 'headline'
    emptyState?: React.ReactNode
  }

function MetricGrid({
  className,
  eyebrow,
  title,
  description,
  items,
  columns,
  align = 'left',
  variant = 'default',
  emptyState,
  ...props
}: MetricGridProps) {
  const {
    Badge,
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
  } = React.useContext(BlockUiContext)
  const centered = align === 'center'

  return (
    <Section
      data-slot="metric-grid"
      data-align={align}
      data-variant={variant}
      className={className}
      {...props}
    >
      <Container>
        <div className="flex flex-col gap-8">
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
          </div>

          {items.length === 0 ? (
            emptyState
          ) : (
            <div className={cn(metricGridVariants({ columns }))}>
              {items.map((item, index) => {
                const iconNode = item.icon ? (
                  <span
                    aria-hidden="true"
                    className="flex size-8 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-4"
                  >
                    {item.icon}
                  </span>
                ) : null
                const changeBadge = item.change ? (
                  <Badge
                    variant={item.trend === 'down' ? 'outline' : 'secondary'}
                  >
                    {item.change}
                  </Badge>
                ) : null

                return (
                  <Card
                    key={`${item.label}-${index}`}
                    data-slot="metric-card"
                    data-trend={item.trend ?? 'neutral'}
                    data-variant={variant}
                    size="sm"
                  >
                    {variant === 'footer' ? (
                      <>
                        <CardHeader>
                          <div className="flex items-start justify-between gap-3">
                            <CardDescription>{item.label}</CardDescription>
                            {iconNode}
                          </div>
                          <CardTitle className="font-heading text-3xl font-semibold tracking-tight">
                            {item.value}
                          </CardTitle>
                          {item.description ? (
                            <CardDescription className="text-sm">
                              {item.description}
                            </CardDescription>
                          ) : null}
                        </CardHeader>
                        {item.change || item.trendLabel ? (
                          <CardFooter className="flex-wrap items-center gap-2">
                            {changeBadge}
                            {item.trendLabel ? (
                              <span className="text-sm text-muted-foreground">
                                {item.trendLabel}
                              </span>
                            ) : null}
                          </CardFooter>
                        ) : null}
                      </>
                    ) : variant === 'headline' ? (
                      <>
                        <CardHeader>
                          <div className="flex items-start justify-between gap-3">
                            <CardDescription>{item.label}</CardDescription>
                            <div className="flex items-center gap-2">
                              {iconNode}
                              {changeBadge}
                            </div>
                          </div>
                          <CardTitle className="font-heading text-3xl font-semibold tracking-tight">
                            {item.value}
                          </CardTitle>
                        </CardHeader>
                        {item.headline || item.description ? (
                          <CardContent className="flex flex-col gap-1">
                            {item.headline ? (
                              <p className="text-sm font-medium">
                                {item.headline}
                              </p>
                            ) : null}
                            {item.description ? (
                              <p className="text-sm text-muted-foreground">
                                {item.description}
                              </p>
                            ) : null}
                          </CardContent>
                        ) : null}
                      </>
                    ) : (
                      <>
                        <CardHeader>
                          <div className="flex items-start justify-between gap-3">
                            <CardDescription>{item.label}</CardDescription>
                            {iconNode}
                          </div>
                          <CardTitle className="font-heading text-3xl font-semibold tracking-tight">
                            {item.value}
                          </CardTitle>
                          {changeBadge ? <div>{changeBadge}</div> : null}
                        </CardHeader>
                        {item.description ? (
                          <CardContent className="text-sm text-muted-foreground">
                            {item.description}
                          </CardContent>
                        ) : null}
                      </>
                    )}
                  </Card>
                )
              })}
            </div>
          )}
        </div>
      </Container>
    </Section>
  )
}

export { MetricGrid, metricGridVariants }
export type { MetricGridProps, MetricItem }
