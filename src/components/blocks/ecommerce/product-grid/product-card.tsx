import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import {
  ProductCardAction,
  ProductName,
  ProductPrice,
  ProductRating,
  ProductSwatches,
} from './product-card-parts'
import type { ProductCardVariant, ProductItem } from './types'

type ProductCardProps = {
  product: ProductItem
  variant: ProductCardVariant
}

function ProductCard({ product, variant }: ProductCardProps) {
  const { Badge, Card, CardDescription, CardFooter, CardHeader, CardTitle } =
    React.useContext(BlockUiContext)
  const hasOverlayBadge =
    variant !== 'default' && Boolean(product.image) && Boolean(product.badge)

  if (variant === 'default') {
    return (
      <Card
        data-slot="product-card"
        data-variant={variant}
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
                <ProductName product={product} />
              </CardTitle>
            </div>
            {product.badge ? (
              <Badge variant="secondary">{product.badge}</Badge>
            ) : null}
          </div>
          <ProductRating rating={product.rating} />
          {product.description ? (
            <p className="text-sm text-muted-foreground">
              {product.description}
            </p>
          ) : null}
          <ProductPrice product={product} />
          <ProductSwatches swatches={product.swatches} />
        </CardHeader>
        {product.action ? (
          <CardFooter>
            <ProductCardAction action={product.action} variant="outline" />
          </CardFooter>
        ) : null}
      </Card>
    )
  }

  if (variant === 'detailed') {
    return (
      <Card
        data-slot="product-card"
        data-variant={variant}
        className="h-full gap-0 py-0"
      >
        {product.image ? (
          <div
            data-slot="product-media"
            className="relative aspect-square w-full overflow-hidden bg-muted"
          >
            {product.image}
            {hasOverlayBadge ? (
              <Badge variant="secondary" className="absolute top-3 left-3">
                {product.badge}
              </Badge>
            ) : null}
          </div>
        ) : null}
        <CardHeader className="flex-1 gap-3 py-5">
          <ProductRating rating={product.rating} />
          {product.category ? (
            <CardDescription>{product.category}</CardDescription>
          ) : null}
          {!hasOverlayBadge && product.badge ? (
            <div>
              <Badge variant="secondary">{product.badge}</Badge>
            </div>
          ) : null}
          <div className="flex items-start justify-between gap-3">
            <CardTitle>
              <ProductName product={product} />
            </CardTitle>
            <ProductPrice product={product} />
          </div>
          {product.description ? (
            <p className="text-sm text-muted-foreground">
              {product.description}
            </p>
          ) : null}
          <ProductSwatches swatches={product.swatches} />
        </CardHeader>
        {product.action ? (
          <CardFooter className="pb-6">
            <ProductCardAction action={product.action} variant="default" />
          </CardFooter>
        ) : null}
      </Card>
    )
  }

  const centered = variant === 'centered'

  return (
    <article
      data-slot="product-card"
      data-variant={variant}
      className={cn(
        'flex h-full flex-col gap-4',
        centered && 'items-center text-center',
      )}
    >
      {product.image ? (
        <div
          data-slot="product-media"
          className="relative aspect-square w-full overflow-hidden rounded-2xl bg-muted"
        >
          {product.image}
          {hasOverlayBadge ? (
            <Badge variant="secondary" className="absolute top-3 left-3">
              {product.badge}
            </Badge>
          ) : null}
        </div>
      ) : null}
      <div
        className={cn(
          'flex flex-1 flex-col gap-2',
          centered && 'w-full items-center',
        )}
      >
        <ProductRating rating={product.rating} />
        {!hasOverlayBadge && product.badge ? (
          <Badge variant="secondary">{product.badge}</Badge>
        ) : null}
        <div
          className={cn(
            'flex items-start justify-between gap-3',
            centered && 'w-full flex-col items-center gap-1',
          )}
        >
          <CardTitle className={cn(centered && 'text-lg')}>
            <ProductName product={product} />
          </CardTitle>
          {!centered ? <ProductPrice product={product} /> : null}
        </div>
        {product.description ? (
          <p className="text-sm text-muted-foreground">{product.description}</p>
        ) : null}
        {centered ? <ProductPrice product={product} /> : null}
        <ProductSwatches
          swatches={product.swatches}
          className={cn(centered && 'justify-center')}
        />
      </div>
      <ProductCardAction action={product.action} variant="default" />
    </article>
  )
}

export { ProductCard }
export type { ProductCardProps }
export type {
  ProductCardVariant,
  ProductItem,
  ProductSwatch,
  ProductSwatchTone,
} from './types'
