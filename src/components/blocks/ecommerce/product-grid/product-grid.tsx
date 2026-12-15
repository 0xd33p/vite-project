import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { ProductCard } from './product-card'
import type { ProductCardVariant, ProductItem } from './types'

const productGridVariants = cva('grid gap-6', {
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

type ProductGridControls = {
  previousLabel: string
  nextLabel: string
  onPrevious?: () => void
  onNext?: () => void
  disablePrevious?: boolean
  disableNext?: boolean
}

type ProductGridProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> &
  VariantProps<typeof productGridVariants> & {
    eyebrow?: string
    title: string
    description?: string
    products: ProductItem[]
    variant?: ProductCardVariant
    align?: 'left' | 'center'
    controls?: ProductGridControls
    emptyState?: React.ReactNode
  }

function ProductGrid({
  className,
  eyebrow,
  title,
  description,
  products,
  columns,
  variant = 'default',
  align = 'left',
  controls,
  emptyState,
  ...props
}: ProductGridProps) {
  const { Badge, Button } = React.useContext(BlockUiContext)
  const centered = align === 'center'

  return (
    <Section
      data-slot="product-grid"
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

          {products.length === 0 ? (
            emptyState
          ) : (
            <>
              <div className={cn(productGridVariants({ columns }))}>
                {products.map((product, index) => (
                  <ProductCard
                    key={`${product.name}-${index}`}
                    product={product}
                    variant={variant}
                  />
                ))}
              </div>
              {controls ? (
                <div
                  data-slot="product-grid-controls"
                  className="flex items-center gap-2"
                >
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label={controls.previousLabel}
                    disabled={controls.disablePrevious}
                    onClick={controls.onPrevious}
                  >
                    <span aria-hidden="true">←</span>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label={controls.nextLabel}
                    disabled={controls.disableNext}
                    onClick={controls.onNext}
                  >
                    <span aria-hidden="true">→</span>
                  </Button>
                </div>
              ) : null}
            </>
          )}
        </div>
      </Container>
    </Section>
  )
}

export { ProductGrid, productGridVariants }
export type { ProductGridControls, ProductGridProps }
export type {
  ProductCardVariant,
  ProductItem,
  ProductSwatch,
  ProductSwatchTone,
} from './types'
