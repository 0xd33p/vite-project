import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'

type CategoryItem = {
  name: string
  description?: string
  count?: string
  href: string
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
  icon?: React.ReactNode
  image?: React.ReactNode
}

type CategoryCardVariant = 'card' | 'plain' | 'overlay' | 'bento' | 'feature'

const categoryAspectVariants = cva('', {
  variants: {
    aspect: {
      landscape: 'aspect-[4/3]',
      portrait: 'aspect-[3/4]',
      wide: 'aspect-[21/9]',
    },
  },
  defaultVariants: {
    aspect: 'landscape',
  },
})

type CategoryAspect = NonNullable<
  VariantProps<typeof categoryAspectVariants>['aspect']
>

type CategoryCardProps = {
  category: CategoryItem
  variant: CategoryCardVariant
  itemAlign?: 'start' | 'center'
  aspect?: CategoryAspect
  className?: string
}

function CategoryIcon({ icon }: { icon?: React.ReactNode }) {
  if (!icon) {
    return null
  }

  return (
    <span
      aria-hidden="true"
      className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-4"
    >
      {icon}
    </span>
  )
}

function CategoryOverlayContent({
  category,
  centered,
}: {
  category: CategoryItem
  centered: boolean
}) {
  const { Badge } = React.useContext(BlockUiContext)

  return (
    <div
      className={cn(
        'absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5 text-background',
        centered && 'items-center text-center',
      )}
    >
      <h3 className="font-heading text-xl font-semibold">{category.name}</h3>
      {category.description ? (
        <p className="text-sm text-background/80">{category.description}</p>
      ) : null}
      {category.count ? (
        <div className="pt-1">
          <Badge variant="secondary">{category.count}</Badge>
        </div>
      ) : null}
    </div>
  )
}

function CategoryCard({
  category,
  variant,
  itemAlign = 'start',
  aspect = 'landscape',
  className,
}: CategoryCardProps) {
  const { Badge, Card, CardDescription, CardHeader, CardTitle } =
    React.useContext(BlockUiContext)
  const centered = itemAlign === 'center'

  if (variant === 'card') {
    return (
      <a
        href={category.href}
        onClick={category.onClick}
        data-slot="category-link"
        className={cn(
          'group block rounded-2xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50',
          className,
        )}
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
                <CategoryIcon icon={category.icon} />
                <CardTitle>{category.name}</CardTitle>
              </div>
              {category.count ? (
                <Badge variant="outline">{category.count}</Badge>
              ) : null}
            </div>
            {category.description ? (
              <CardDescription>{category.description}</CardDescription>
            ) : null}
          </CardHeader>
        </Card>
      </a>
    )
  }

  if (variant === 'plain') {
    return (
      <a
        href={category.href}
        onClick={category.onClick}
        data-slot="category-link"
        className={cn(
          'group flex flex-col gap-3 rounded-2xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50',
          className,
        )}
      >
        <div data-slot="category-card" className="flex h-full flex-col gap-3">
          {category.image ? (
            <div
              data-slot="category-media"
              className={cn(
                'w-full overflow-hidden rounded-2xl bg-muted',
                categoryAspectVariants({ aspect }),
              )}
            >
              {category.image}
            </div>
          ) : null}
          <div
            className={cn(
              'flex flex-col gap-1',
              centered && 'items-center text-center',
            )}
          >
            <div className="flex items-center gap-2">
              <CategoryIcon icon={category.icon} />
              <h3 className="font-heading text-lg font-medium">
                {category.name}
              </h3>
            </div>
            {category.description ? (
              <p className="text-sm text-muted-foreground">
                {category.description}
              </p>
            ) : null}
            {category.count ? (
              <Badge variant="outline">{category.count}</Badge>
            ) : null}
          </div>
        </div>
      </a>
    )
  }

  return (
    <a
      href={category.href}
      onClick={category.onClick}
      data-slot="category-link"
      className={cn(
        'group block rounded-2xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50',
        variant === 'bento' && 'h-full',
        className,
      )}
    >
      <div
        data-slot="category-card"
        className={cn(
          'relative w-full overflow-hidden rounded-2xl bg-muted',
          variant === 'bento'
            ? 'h-full min-h-72'
            : categoryAspectVariants({ aspect }),
        )}
      >
        {category.image ? (
          <div
            data-slot="category-media"
            className="absolute inset-0 size-full"
          >
            {category.image}
          </div>
        ) : category.icon ? (
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center text-muted-foreground [&_svg:not([class*='size-'])]:size-10"
          >
            {category.icon}
          </div>
        ) : null}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/30 to-transparent"
        />
        <CategoryOverlayContent category={category} centered={centered} />
      </div>
    </a>
  )
}

export { CategoryCard, categoryAspectVariants }
export type {
  CategoryAspect,
  CategoryCardProps,
  CategoryCardVariant,
  CategoryItem,
}
