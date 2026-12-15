import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'

type ProductImage = {
  alt: string
  content: React.ReactNode
}

type ProductDetailsProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  eyebrow?: string
  title: string
  description?: React.ReactNode
  price: string
  compareAtPrice?: string
  badge?: string
  features?: string[]
  featureIcon?: React.ReactNode
  images?: ProductImage[]
  primaryAction: BlockAction
  secondaryAction?: BlockAction
  notice?: React.ReactNode
}

function ProductDetails({
  className,
  eyebrow,
  title,
  description,
  price,
  compareAtPrice,
  badge,
  features,
  featureIcon,
  images,
  primaryAction,
  secondaryAction,
  notice,
  ...props
}: ProductDetailsProps) {
  const { Badge, Button, buttonVariants } = React.useContext(BlockUiContext)
  const [selectedIndex, setSelectedIndex] = React.useState(0)
  const activeIndex =
    images && selectedIndex < images.length ? selectedIndex : 0
  const activeImage = images?.[activeIndex]

  return (
    <Section data-slot="product-details" className={className} {...props}>
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          {activeImage ? (
            <div className="flex flex-col gap-3">
              <div
                data-slot="product-media"
                data-index={activeIndex}
                role="img"
                aria-label={activeImage.alt}
                className="aspect-square w-full overflow-hidden rounded-2xl bg-muted"
              >
                {activeImage.content}
              </div>
              {images && images.length > 1 ? (
                <div className="flex flex-wrap gap-3">
                  {images.map((image, index) => (
                    <Button
                      key={`${image.alt}-${index}`}
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label={`Show image ${index + 1}: ${image.alt}`}
                      aria-pressed={index === activeIndex}
                      onClick={() => setSelectedIndex(index)}
                      className={cn(
                        'size-20 overflow-hidden rounded-xl border-2 bg-muted p-0.5',
                        index === activeIndex
                          ? 'border-primary'
                          : 'border-transparent hover:border-border',
                      )}
                    >
                      {image.content}
                    </Button>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}

          <div className="flex flex-col gap-5">
            {badge ? (
              <div>
                <Badge>{badge}</Badge>
              </div>
            ) : null}
            {eyebrow ? (
              <p className="text-sm font-medium text-muted-foreground">
                {eyebrow}
              </p>
            ) : null}
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {title}
            </h2>
            <div className="flex items-baseline gap-3">
              <span className="font-heading text-2xl font-semibold">
                {price}
              </span>
              {compareAtPrice ? (
                <span className="text-muted-foreground line-through">
                  {compareAtPrice}
                </span>
              ) : null}
            </div>
            {description ? (
              <div className="text-muted-foreground">{description}</div>
            ) : null}
            {features && features.length > 0 ? (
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
            ) : null}
            {notice ? (
              <div
                data-slot="product-notice"
                className="rounded-xl border border-border bg-muted/40 p-3 text-sm text-muted-foreground"
              >
                {notice}
              </div>
            ) : null}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={primaryAction.href}
                onClick={primaryAction.onClick}
                className={buttonVariants({ size: 'lg' })}
              >
                {primaryAction.label}
              </a>
              {secondaryAction ? (
                <a
                  href={secondaryAction.href}
                  onClick={secondaryAction.onClick}
                  className={buttonVariants({ size: 'lg', variant: 'outline' })}
                >
                  {secondaryAction.label}
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}

export { ProductDetails }
export type { ProductDetailsProps, ProductImage }
