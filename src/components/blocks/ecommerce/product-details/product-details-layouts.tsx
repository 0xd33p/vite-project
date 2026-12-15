import * as React from 'react'
import { cn } from 'cn'
import {
  ProductBadge,
  ProductEyebrow,
  ProductFeatureList,
  ProductNotice,
  ProductPriceRow,
  ProductRating,
  ProductTitle,
} from './product-details-info'
import {
  ProductOptions,
  ProductPurchaseActions,
} from './product-details-options'
import {
  ProductQuestionsList,
  ProductSections,
} from './product-details-sections'
import { ProductImageStrip } from './product-gallery'
import type { ProductDetailsContentProps } from './types'

type ProductDetailsLayoutProps = {
  content: ProductDetailsContentProps
  gallery: React.ReactNode
  hasImages: boolean
}

function ProductDetailsSplitLayout({
  content,
  gallery,
  hasImages,
}: ProductDetailsLayoutProps) {
  const {
    badge,
    eyebrow,
    title,
    rating,
    price,
    compareAtPrice,
    description,
    features,
    featureIcon,
    notice,
    options,
    onOptionSelect,
    quantity,
    primaryAction,
    secondaryAction,
    sections,
    questions,
  } = content

  return (
    <>
      <div
        className={cn('grid items-start gap-10', hasImages && 'lg:grid-cols-2')}
      >
        {gallery}
        <div className="flex flex-col gap-5">
          <ProductBadge badge={badge} />
          <ProductEyebrow eyebrow={eyebrow} />
          <ProductTitle title={title} />
          <ProductRating rating={rating} />
          <ProductPriceRow price={price} compareAtPrice={compareAtPrice} />
          {description ? (
            <div className="text-muted-foreground">{description}</div>
          ) : null}
          <ProductFeatureList features={features} featureIcon={featureIcon} />
          <ProductOptions options={options} onOptionSelect={onOptionSelect} />
          <ProductNotice notice={notice} />
          <ProductPurchaseActions
            primaryAction={primaryAction}
            secondaryAction={secondaryAction}
            quantity={quantity}
          />
        </div>
      </div>
      <ProductSections sections={sections} />
      <ProductQuestionsList questions={questions} />
    </>
  )
}

function ProductDetailsOverviewLayout({
  content,
  hasImages,
}: ProductDetailsLayoutProps) {
  const {
    badge,
    eyebrow,
    title,
    rating,
    price,
    compareAtPrice,
    description,
    features,
    featureIcon,
    notice,
    options,
    onOptionSelect,
    quantity,
    primaryAction,
    secondaryAction,
    sections,
    questions,
  } = content

  return (
    <>
      <div className="grid items-start gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <ProductBadge badge={badge} />
          <ProductEyebrow eyebrow={eyebrow} />
          <ProductTitle title={title} />
          <ProductRating rating={rating} />
          {description ? (
            <div className="text-muted-foreground">{description}</div>
          ) : null}
          <ProductFeatureList features={features} featureIcon={featureIcon} />
        </div>
        <div className="flex flex-col gap-5">
          <ProductPriceRow price={price} compareAtPrice={compareAtPrice} />
          <ProductOptions options={options} onOptionSelect={onOptionSelect} />
          <ProductNotice notice={notice} />
          <ProductPurchaseActions
            primaryAction={primaryAction}
            secondaryAction={secondaryAction}
            quantity={quantity}
          />
        </div>
      </div>
      {hasImages ? <ProductImageStrip images={content.images} /> : null}
      <ProductSections sections={sections} />
      <ProductQuestionsList questions={questions} />
    </>
  )
}

function ProductDetailsTriptychLayout({
  content,
  gallery,
  hasImages,
}: ProductDetailsLayoutProps) {
  const {
    badge,
    eyebrow,
    title,
    rating,
    price,
    compareAtPrice,
    description,
    features,
    featureIcon,
    notice,
    options,
    onOptionSelect,
    quantity,
    primaryAction,
    secondaryAction,
    sections,
    questions,
  } = content

  return (
    <>
      <div
        className={cn(
          'grid items-center gap-8',
          hasImages
            ? 'lg:grid-cols-[1fr_minmax(0,0.9fr)_1fr]'
            : 'lg:grid-cols-2',
        )}
      >
        <div className="flex flex-col gap-4">
          <ProductBadge badge={badge} />
          <ProductEyebrow eyebrow={eyebrow} />
          <ProductRating rating={rating} />
          <ProductTitle title={title} />
          <ProductPriceRow price={price} compareAtPrice={compareAtPrice} />
        </div>
        {gallery}
        <div className="flex flex-col gap-5">
          <ProductOptions options={options} onOptionSelect={onOptionSelect} />
          <ProductNotice notice={notice} />
          <ProductPurchaseActions
            primaryAction={primaryAction}
            secondaryAction={secondaryAction}
            quantity={quantity}
          />
        </div>
      </div>
      <div className="flex max-w-3xl flex-col gap-4">
        {description ? (
          <div className="text-muted-foreground">{description}</div>
        ) : null}
        <ProductFeatureList features={features} featureIcon={featureIcon} />
      </div>
      <ProductSections sections={sections} />
      <ProductQuestionsList questions={questions} />
    </>
  )
}

export {
  ProductDetailsOverviewLayout,
  ProductDetailsSplitLayout,
  ProductDetailsTriptychLayout,
}
