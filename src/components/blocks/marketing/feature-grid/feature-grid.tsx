import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { FeatureItem } from '../../types'

const featureGridVariants = cva('grid gap-6', {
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

type FeatureGridProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> &
  VariantProps<typeof featureGridVariants> & {
    eyebrow?: string
    title: string
    description?: string
    items: FeatureItem[]
    align?: 'left' | 'center'
    layout?: 'cards' | 'plain' | 'alternating' | 'split'
    emptyState?: React.ReactNode
  }

function FeatureGrid({
  className,
  eyebrow,
  title,
  description,
  items,
  columns,
  align = 'left',
  layout = 'cards',
  emptyState,
  ...props
}: FeatureGridProps) {
  const { Badge, Card, CardDescription, CardHeader, CardTitle } =
    React.useContext(BlockUiContext)
  const split = layout === 'split'
  const plain = layout === 'plain' || split
  const alternating = layout === 'alternating'
  const centered = align === 'center' && !split

  const header = (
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
  )

  const iconBox = (icon: React.ReactNode) => (
    <div
      data-slot="feature-icon"
      className="mb-1 flex size-10 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-5"
    >
      {icon}
    </div>
  )

  const renderItems = () => {
    if (items.length === 0) return emptyState

    if (alternating) {
      return (
        <div className="flex flex-col gap-12 md:gap-16">
          {items.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              data-slot="feature-row"
              className={cn(
                'grid items-center gap-6 md:gap-10',
                item.media && 'md:grid-cols-2',
              )}
            >
              <div className="flex flex-col gap-3">
                {item.icon ? iconBox(item.icon) : null}
                <h3 className="font-heading text-2xl font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
              {item.media ? (
                <div
                  data-slot="feature-media"
                  className={cn(
                    'aspect-video w-full overflow-hidden rounded-2xl bg-muted [&_img]:size-full [&_img]:object-cover',
                    index % 2 === 1 && 'md:order-first',
                  )}
                >
                  {item.media}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      )
    }

    if (plain) {
      return (
        <div className={cn(featureGridVariants({ columns }))}>
          {items.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              data-slot="feature-item"
              className="flex flex-col gap-3"
            >
              {item.icon ? iconBox(item.icon) : null}
              <h3 className="font-heading text-base font-medium tracking-tight">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      )
    }

    return (
      <div className={cn(featureGridVariants({ columns }))}>
        {items.map((item, index) => (
          <Card
            key={`${item.title}-${index}`}
            data-slot="feature-card"
            size="sm"
          >
            <CardHeader>
              {item.icon ? iconBox(item.icon) : null}
              <CardTitle>{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <Section
      data-slot="feature-grid"
      data-align={align}
      data-layout={layout}
      className={className}
      {...props}
    >
      <Container>
        {split ? (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
            {header}
            {renderItems()}
          </div>
        ) : (
          <div className="flex flex-col gap-10 md:gap-12">
            {header}
            {renderItems()}
          </div>
        )}
      </Container>
    </Section>
  )
}

export { FeatureGrid, featureGridVariants }
export type { FeatureGridProps }
