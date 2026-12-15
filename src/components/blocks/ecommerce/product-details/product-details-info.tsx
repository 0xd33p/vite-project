import * as React from 'react'
import { BlockUiContext } from '@/components/block-ui-context'
import type { ProductBreadcrumb } from './types'

function ProductBadge({ badge }: { badge?: string }) {
  const { Badge } = React.useContext(BlockUiContext)

  if (!badge) {
    return null
  }

  return (
    <div data-slot="product-badge">
      <Badge>{badge}</Badge>
    </div>
  )
}

function ProductEyebrow({ eyebrow }: { eyebrow?: string }) {
  if (!eyebrow) {
    return null
  }

  return <p className="text-sm font-medium text-muted-foreground">{eyebrow}</p>
}

function ProductTitle({ title }: { title: string }) {
  return (
    <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
      {title}
    </h2>
  )
}

function ProductRating({ rating }: { rating?: React.ReactNode }) {
  if (!rating) {
    return null
  }

  return (
    <div
      data-slot="product-rating"
      className="flex items-center gap-2 text-sm text-muted-foreground"
    >
      {rating}
    </div>
  )
}

function ProductPriceRow({
  price,
  compareAtPrice,
}: {
  price: string
  compareAtPrice?: string
}) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="font-heading text-2xl font-semibold">{price}</span>
      {compareAtPrice ? (
        <span className="text-muted-foreground line-through">
          {compareAtPrice}
        </span>
      ) : null}
    </div>
  )
}

function ProductFeatureList({
  features,
  featureIcon,
}: {
  features?: string[]
  featureIcon?: React.ReactNode
}) {
  if (!features || features.length === 0) {
    return null
  }

  return (
    <ul className="flex flex-col gap-2">
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-2 text-sm">
          {featureIcon ? (
            <span aria-hidden="true" className="mt-0.5 text-primary">
              {featureIcon}
            </span>
          ) : null}
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  )
}

function ProductNotice({ notice }: { notice?: React.ReactNode }) {
  if (!notice) {
    return null
  }

  return (
    <div
      data-slot="product-notice"
      className="rounded-xl border border-border bg-muted/40 p-3 text-sm text-muted-foreground"
    >
      {notice}
    </div>
  )
}

function ProductBreadcrumbs({
  breadcrumbs,
}: {
  breadcrumbs?: ProductBreadcrumb[]
}) {
  const {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
  } = React.useContext(BlockUiContext)

  if (!breadcrumbs || breadcrumbs.length === 0) {
    return null
  }

  return (
    <Breadcrumb aria-label="Breadcrumb">
      <BreadcrumbList>
        {breadcrumbs.map((crumb, index) => {
          const last = index === breadcrumbs.length - 1
          return (
            <React.Fragment key={`${crumb.label}-${index}`}>
              <BreadcrumbItem>
                {crumb.href && !last ? (
                  <BreadcrumbLink href={crumb.href}>
                    {crumb.label}
                  </BreadcrumbLink>
                ) : (
                  <BreadcrumbPage aria-current={last ? 'page' : undefined}>
                    {crumb.label}
                  </BreadcrumbPage>
                )}
              </BreadcrumbItem>
              {!last ? <BreadcrumbSeparator /> : null}
            </React.Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

export {
  ProductBadge,
  ProductBreadcrumbs,
  ProductEyebrow,
  ProductFeatureList,
  ProductNotice,
  ProductPriceRow,
  ProductRating,
  ProductTitle,
}
