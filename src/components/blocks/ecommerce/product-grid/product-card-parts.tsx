import * as React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import type { BlockAction } from '../../types'
import type { ProductItem, ProductSwatch } from './types'

const swatchVariants = cva('size-4 rounded-full border', {
  variants: {
    tone: {
      background: 'border-foreground/40 bg-background',
      foreground: 'border-transparent bg-foreground',
      primary: 'border-transparent bg-primary',
      secondary: 'border-transparent bg-secondary',
    },
  },
  defaultVariants: {
    tone: 'background',
  },
})

function ProductName({ product }: { product: ProductItem }) {
  if (product.href) {
    return (
      <a href={product.href} className="hover:underline">
        {product.name}
      </a>
    )
  }

  return product.name
}

function ProductPrice({
  product,
  className,
}: {
  product: ProductItem
  className?: string
}) {
  return (
    <div className={cn('flex items-baseline gap-2', className)}>
      <span className="font-heading text-lg font-semibold whitespace-nowrap">
        {product.price}
      </span>
      {product.compareAtPrice ? (
        <span className="text-sm text-muted-foreground line-through">
          {product.compareAtPrice}
        </span>
      ) : null}
    </div>
  )
}

function ProductRating({
  rating,
  className,
}: {
  rating?: React.ReactNode
  className?: string
}) {
  if (!rating) {
    return null
  }

  return (
    <div
      data-slot="product-rating"
      className={cn(
        'flex items-center gap-1.5 text-sm text-muted-foreground',
        className,
      )}
    >
      {rating}
    </div>
  )
}

function ProductSwatches({
  swatches,
  className,
}: {
  swatches?: ProductSwatch[]
  className?: string
}) {
  if (!swatches || swatches.length === 0) {
    return null
  }

  return (
    <div
      data-slot="product-swatches"
      className={cn('flex items-center gap-2', className)}
    >
      {swatches.map((swatch, index) => (
        <span
          key={`${swatch.label}-${index}`}
          role="img"
          aria-label={swatch.label}
          className={swatchVariants({ tone: swatch.tone })}
        />
      ))}
    </div>
  )
}

function ProductCardAction({
  action,
  variant,
}: {
  action?: BlockAction
  variant: 'default' | 'outline'
}) {
  const { buttonVariants } = React.useContext(BlockUiContext)

  if (!action) {
    return null
  }

  return (
    <a
      href={action.href}
      onClick={action.onClick}
      className={buttonVariants({
        variant,
        size: 'sm',
        className: 'w-full',
      })}
    >
      {action.label}
    </a>
  )
}

export {
  ProductCardAction,
  ProductName,
  ProductPrice,
  ProductRating,
  ProductSwatches,
}
