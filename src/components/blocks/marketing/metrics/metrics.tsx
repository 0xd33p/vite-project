import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'

type MetricItem = {
  value: string
  label: string
  action?: BlockAction
}

const metricValueVariants = cva(
  'font-heading font-semibold tracking-tight text-foreground',
  {
    variants: {
      size: {
        default: 'text-3xl sm:text-4xl',
        large: 'text-4xl sm:text-5xl',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  },
)

const metricsGridVariants = cva('grid gap-x-8 gap-y-8', {
  variants: {
    columns: {
      two: 'sm:grid-cols-2',
      four: 'sm:grid-cols-2 lg:grid-cols-4',
    },
  },
  defaultVariants: {
    columns: 'four',
  },
})

type MetricsProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> &
  VariantProps<typeof metricValueVariants> & {
    title?: string
    description?: string
    items: MetricItem[]
    layout?: 'stacked' | 'split' | 'map'
    align?: 'left' | 'center'
    itemAlign?: 'left' | 'center'
    surface?: 'plain' | 'cards'
    media?: React.ReactNode
    actionIcon?: React.ReactNode
    emptyState?: React.ReactNode
  }

function Metrics({
  className,
  title,
  description,
  items,
  layout = 'stacked',
  align = 'left',
  itemAlign = 'left',
  surface = 'plain',
  size = 'default',
  media,
  actionIcon,
  emptyState,
  ...props
}: MetricsProps) {
  const { Card } = React.useContext(BlockUiContext)
  const split = layout === 'split'
  const map = layout === 'map'
  const centeredHeader = align === 'center'
  const centeredItems = itemAlign === 'center'
  const hasHeader = Boolean(title || description)
  const columns = split ? 'two' : 'four'

  const header = hasHeader ? (
    <div
      data-slot="metrics-header"
      className={cn(
        'flex max-w-2xl flex-col gap-3',
        centeredHeader && 'mx-auto items-center text-center',
      )}
    >
      {title ? (
        <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {title}
        </h2>
      ) : null}
      {description ? (
        <p className="text-muted-foreground sm:text-lg">{description}</p>
      ) : null}
    </div>
  ) : null

  const mediaNode = media ? (
    <div
      data-slot="metrics-media"
      className={cn(
        'w-full overflow-hidden',
        split
          ? 'aspect-[10/9] rounded-2xl bg-muted [&_img]:size-full [&_img]:object-cover'
          : '[&_img]:w-full [&_svg]:h-auto [&_svg]:w-full',
      )}
    >
      {media}
    </div>
  ) : null

  const statBody = (item: MetricItem) => (
    <>
      <span data-slot="metric-value" className={metricValueVariants({ size })}>
        {item.value}
      </span>
      <span
        data-slot="metric-label"
        className="text-base text-muted-foreground"
      >
        {item.label}
      </span>
      {item.action ? (
        <a
          href={item.action.href}
          onClick={item.action.onClick}
          className="mt-1 inline-flex w-fit items-center gap-1 text-sm font-medium text-foreground underline-offset-4 transition-colors hover:text-muted-foreground"
        >
          {item.action.label}
          {actionIcon ? (
            <span
              aria-hidden="true"
              className="inline-flex [&_svg:not([class*='size-'])]:size-4"
            >
              {actionIcon}
            </span>
          ) : null}
        </a>
      ) : null}
    </>
  )

  const stats =
    items.length === 0 ? (
      emptyState
    ) : (
      <ul
        data-slot="metrics-grid"
        data-columns={columns}
        className={cn(metricsGridVariants({ columns }))}
      >
        {items.map((item, index) => (
          <li
            key={`${item.value}-${item.label}-${index}`}
            data-slot="metric-item"
            data-surface={surface}
            className="min-w-0"
          >
            {surface === 'cards' ? (
              <Card
                data-slot="metric-card"
                className={cn(
                  'h-full gap-1.5 bg-muted/50 px-6 py-6 ring-foreground/5',
                  centeredItems ? 'items-center text-center' : 'items-start',
                )}
              >
                {statBody(item)}
              </Card>
            ) : (
              <div
                className={cn(
                  'flex h-full flex-col gap-1.5',
                  centeredItems
                    ? 'items-center text-center'
                    : 'items-start border-l border-border pl-4 text-left',
                )}
              >
                {statBody(item)}
              </div>
            )}
          </li>
        ))}
      </ul>
    )

  return (
    <Section
      data-slot="metrics"
      data-layout={layout}
      data-align={align}
      data-item-align={itemAlign}
      data-size={size}
      data-surface={surface}
      className={className}
      {...props}
    >
      <Container>
        {split ? (
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-8">
              {header}
              {stats}
            </div>
            {mediaNode}
          </div>
        ) : (
          <div className="flex flex-col gap-10 md:gap-12">
            {map ? mediaNode : null}
            {header}
            {stats}
          </div>
        )}
      </Container>
    </Section>
  )
}

export { Metrics }
export type { MetricItem, MetricsProps }
