import * as React from 'react'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { ProductBreadcrumbs } from './product-details-info'
import {
  ProductDetailsOverviewLayout,
  ProductDetailsSplitLayout,
  ProductDetailsTriptychLayout,
} from './product-details-layouts'
import { ProductGallery } from './product-gallery'
import type { ProductDetailsContentProps, ProductDetailsProps } from './types'

function ProductDetails({
  className,
  eyebrow,
  title,
  description,
  price,
  compareAtPrice,
  badge,
  rating,
  features,
  featureIcon,
  images,
  breadcrumbs,
  options,
  onOptionSelect,
  quantity,
  sections,
  galleryNavigation,
  thumbnailPosition = 'below',
  questions,
  layout = 'split',
  primaryAction,
  secondaryAction,
  notice,
  ...props
}: ProductDetailsProps) {
  const [selectedIndex, setSelectedIndex] = React.useState(0)
  const activeIndex =
    images && selectedIndex < images.length ? selectedIndex : 0
  const hasImages = Boolean(images && images.length > 0)

  const goToPrevious = () => {
    if (!images || images.length === 0) {
      return
    }
    setSelectedIndex((activeIndex - 1 + images.length) % images.length)
    galleryNavigation?.onPrevious?.()
  }

  const goToNext = () => {
    if (!images || images.length === 0) {
      return
    }
    setSelectedIndex((activeIndex + 1) % images.length)
    galleryNavigation?.onNext?.()
  }

  const gallery = hasImages ? (
    <ProductGallery
      images={images ?? []}
      activeIndex={activeIndex}
      onSelect={setSelectedIndex}
      thumbnailPosition={thumbnailPosition}
      navigation={
        galleryNavigation
          ? {
              ...galleryNavigation,
              onPrevious: goToPrevious,
              onNext: goToNext,
            }
          : undefined
      }
    />
  ) : null

  const content: ProductDetailsContentProps = {
    eyebrow,
    title,
    description,
    price,
    compareAtPrice,
    badge,
    rating,
    features,
    featureIcon,
    images,
    breadcrumbs,
    options,
    onOptionSelect,
    quantity,
    sections,
    galleryNavigation,
    thumbnailPosition,
    questions,
    layout,
    primaryAction,
    secondaryAction,
    notice,
  }

  const layoutProps = { content, gallery, hasImages }

  return (
    <Section
      data-slot="product-details"
      data-layout={layout}
      className={className}
      {...props}
    >
      <Container>
        <div className="flex flex-col gap-10">
          <ProductBreadcrumbs breadcrumbs={breadcrumbs} />
          {layout === 'overview' ? (
            <ProductDetailsOverviewLayout {...layoutProps} />
          ) : layout === 'triptych' ? (
            <ProductDetailsTriptychLayout {...layoutProps} />
          ) : (
            <ProductDetailsSplitLayout {...layoutProps} />
          )}
        </div>
      </Container>
    </Section>
  )
}

export { ProductDetails }
export type {
  ProductBreadcrumb,
  ProductDetailsContentProps,
  ProductDetailsLayout,
  ProductDetailsProps,
  ProductGalleryNavigation,
  ProductImage,
  ProductOption,
  ProductOptionValue,
  ProductQuestion,
  ProductQuestions,
  ProductQuantity,
  ProductSection,
  ProductSwatchTone,
} from './types'
