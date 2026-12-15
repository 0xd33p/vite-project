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
  emptyState,
  ...props
}: FeatureGridProps) {
  const { Badge, Card, CardDescription, CardHeader, CardTitle } =
    React.useContext(BlockUiContext)
  const centered = align === 'center'

  return (
    <Section
      data-slot="feature-grid"
      data-align={align}
      className={className}
      {...props}
    >
      <Container>
        <div className="flex flex-col gap-10 md:gap-12">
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
            <div className={cn(featureGridVariants({ columns }))}>
              {items.map((item, index) => (
                <Card
                  key={`${item.title}-${index}`}
                  data-slot="feature-card"
                  size="sm"
                >
                  <CardHeader>
                    {item.icon ? (
                      <div
                        data-slot="feature-icon"
                        className="mb-2 flex size-10 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-5"
                      >
                        {item.icon}
                      </div>
                    ) : null}
                    <CardTitle>{item.title}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          )}
        </div>
      </Container>
    </Section>
  )
}

export { FeatureGrid, featureGridVariants }
export type { FeatureGridProps }
