import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'

type CategoryItem = {
  name: string
  description?: string
  count?: string
  href: string
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
  icon?: React.ReactNode
  image?: React.ReactNode
}

const categoryGridVariants = cva('grid gap-4', {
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

type CategoryGridProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> &
  VariantProps<typeof categoryGridVariants> & {
    eyebrow?: string
    title: string
    description?: string
    categories: CategoryItem[]
    align?: 'left' | 'center'
    emptyState?: React.ReactNode
  }

function CategoryGrid({
  className,
  eyebrow,
  title,
  description,
  categories,
  columns,
  align = 'left',
  emptyState,
  ...props
}: CategoryGridProps) {
  const { Badge, Card, CardDescription, CardHeader, CardTitle } =
    React.useContext(BlockUiContext)
  const centered = align === 'center'

  return (
    <Section
      data-slot="category-grid"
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

          {categories.length === 0 ? (
            emptyState
          ) : (
            <div className={cn(categoryGridVariants({ columns }))}>
              {categories.map((category, index) => (
                <a
                  key={`${category.name}-${index}`}
                  href={category.href}
                  onClick={category.onClick}
                  data-slot="category-link"
                  className="group block rounded-2xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  <Card
                    data-slot="category-card"
                    size="sm"
                    className={cn(
                      'h-full transition-colors group-hover:bg-muted/40',
                      category.image && 'pt-0',
                    )}
                  >
                    {category.image ? (
                      <div
                        data-slot="category-media"
                        className="aspect-[16/9] w-full overflow-hidden bg-muted"
                      >
                        {category.image}
                      </div>
                    ) : null}
                    <CardHeader>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {category.icon ? (
                            <span
                              aria-hidden="true"
                              className="flex size-9 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-4"
                            >
                              {category.icon}
                            </span>
                          ) : null}
                          <CardTitle>{category.name}</CardTitle>
                        </div>
                        {category.count ? (
                          <Badge variant="outline">{category.count}</Badge>
                        ) : null}
                      </div>
                      {category.description ? (
                        <CardDescription>
                          {category.description}
                        </CardDescription>
                      ) : null}
                    </CardHeader>
                  </Card>
                </a>
              ))}
            </div>
          )}
        </div>
      </Container>
    </Section>
  )
}

export { CategoryGrid, categoryGridVariants }
export type { CategoryGridProps, CategoryItem }
