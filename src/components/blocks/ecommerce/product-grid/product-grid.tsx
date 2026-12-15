import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'

type ProductItem = {
  id?: string
  name: string
  category?: string
  price: string
  compareAtPrice?: string
  badge?: string
  image?: React.ReactNode
  href?: string
  action?: BlockAction
}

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

type ProductGridProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> &
  VariantProps<typeof productGridVariants> & {
    eyebrow?: string
    title: string
    description?: string
    products: ProductItem[]
    align?: 'left' | 'center'
    emptyState?: React.ReactNode
  }

function ProductGrid({
  className,
  eyebrow,
  title,
  description,
  products,
  columns,
  align = 'left',
  emptyState,
  ...props
}: ProductGridProps) {
  const {
    Badge,
    buttonVariants,
    Card,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
  } = React.useContext(BlockUiContext)
  const centered = align === 'center'

  return (
    <Section
      data-slot="product-grid"
      data-align={align}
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
            <div className={cn(productGridVariants({ columns }))}>
              {products.map((product, index) => (
                <Card
                  key={`${product.name}-${index}`}
                  data-slot="product-card"
                  className={cn('h-full', product.image && 'pt-0')}
                >
                  {product.image ? (
                    <div
                      data-slot="product-media"
                      className="aspect-[4/3] w-full overflow-hidden bg-muted"
                    >
                      {product.image}
                    </div>
                  ) : null}
                  <CardHeader className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-col gap-1">
                        {product.category ? (
                          <CardDescription>{product.category}</CardDescription>
                        ) : null}
                        <CardTitle>
                          {product.href ? (
                            <a href={product.href} className="hover:underline">
                              {product.name}
                            </a>
                          ) : (
                            product.name
                          )}
                        </CardTitle>
                      </div>
                      {product.badge ? (
                        <Badge variant="secondary">{product.badge}</Badge>
                      ) : null}
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-heading text-lg font-semibold">
                        {product.price}
                      </span>
                      {product.compareAtPrice ? (
                        <span className="text-sm text-muted-foreground line-through">
                          {product.compareAtPrice}
                        </span>
                      ) : null}
                    </div>
                  </CardHeader>
                  {product.action ? (
                    <CardFooter>
                      <a
                        href={product.action.href}
                        onClick={product.action.onClick}
                        className={buttonVariants({
                          variant: 'outline',
                          size: 'sm',
                          className: 'w-full',
                        })}
                      >
                        {product.action.label}
                      </a>
                    </CardFooter>
                  ) : null}
                </Card>
              ))}
            </div>
          )}
        </div>
      </Container>
    </Section>
  )
}

export { ProductGrid, productGridVariants }
export type { ProductGridProps, ProductItem }
