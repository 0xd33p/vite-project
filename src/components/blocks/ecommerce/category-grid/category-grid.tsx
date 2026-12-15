import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'
import { CategoryCard } from './category-card'
import type {
  CategoryAspect,
  CategoryCardVariant,
  CategoryItem,
} from './category-card'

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
    variant?: CategoryCardVariant
    itemAlign?: 'start' | 'center'
    aspect?: CategoryAspect
    action?: BlockAction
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
  variant = 'card',
  itemAlign = 'start',
  aspect = 'landscape',
  action,
  align = 'left',
  emptyState,
  ...props
}: CategoryGridProps) {
  const { Badge, buttonVariants } = React.useContext(BlockUiContext)
  const centered = align === 'center'
  const isBento = variant === 'bento' || variant === 'feature'

  return (
    <Section
      data-slot="category-grid"
      data-align={align}
      data-variant={variant}
      className={className}
      {...props}
    >
      <Container>
        <div className="flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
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
                <p className="text-muted-foreground sm:text-lg">
                  {description}
                </p>
              ) : null}
            </div>
            {action ? (
              <a
                href={action.href}
                onClick={action.onClick}
                className={buttonVariants({
                  variant: 'link',
                  className: 'h-auto px-0',
                })}
              >
                {action.label}
              </a>
            ) : null}
          </div>

          {categories.length === 0 ? (
            emptyState
          ) : (
            <div
              className={cn(
                isBento
                  ? 'grid gap-4 lg:grid-cols-2'
                  : categoryGridVariants({ columns }),
              )}
            >
              {categories.map((category, index) => (
                <CategoryCard
                  key={`${category.name}-${index}`}
                  category={category}
                  variant={variant}
                  itemAlign={itemAlign}
                  aspect={
                    variant === 'feature' && index === 0 ? 'wide' : aspect
                  }
                  className={cn(
                    variant === 'bento' && index === 0 && 'lg:row-span-2',
                    variant === 'feature' && index === 0 && 'lg:col-span-2',
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </Container>
    </Section>
  )
}

export { CategoryGrid, categoryGridVariants }
export type { CategoryGridProps }
export type {
  CategoryAspect,
  CategoryCardVariant,
  CategoryItem,
} from './category-card'
