import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import type { ProductGalleryNavigation, ProductImage } from './types'

type ProductGalleryProps = {
  images: ProductImage[]
  activeIndex: number
  onSelect: (index: number) => void
  thumbnailPosition?: 'below' | 'side'
  showThumbnails?: boolean
  navigation?: ProductGalleryNavigation
}

function ProductGallery({
  images,
  activeIndex,
  onSelect,
  thumbnailPosition = 'below',
  showThumbnails = true,
  navigation,
}: ProductGalleryProps) {
  const { Button } = React.useContext(BlockUiContext)
  const activeImage = images[activeIndex] ?? images[0]
  const side = thumbnailPosition === 'side'

  if (!activeImage) {
    return null
  }

  const mainMedia = (
    <div className="relative">
      <div
        data-slot="product-media"
        data-index={activeIndex}
        role="img"
        aria-label={activeImage.alt}
        className="aspect-square w-full overflow-hidden rounded-2xl bg-muted"
      >
        {activeImage.content}
      </div>
      {navigation ? (
        <div className="absolute right-3 bottom-3 flex items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            size="icon-sm"
            aria-label={navigation.previousLabel}
            disabled={navigation.disablePrevious}
            onClick={navigation.onPrevious}
          >
            <span aria-hidden="true">←</span>
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="icon-sm"
            aria-label={navigation.nextLabel}
            disabled={navigation.disableNext}
            onClick={navigation.onNext}
          >
            <span aria-hidden="true">→</span>
          </Button>
        </div>
      ) : null}
    </div>
  )

  const thumbnails =
    showThumbnails && images.length > 1 ? (
      <div
        data-slot="product-thumbnails"
        className={cn(side ? 'flex flex-col gap-3' : 'flex flex-wrap gap-3')}
      >
        {images.map((image, index) => (
          <Button
            key={`${image.alt}-${index}`}
            type="button"
            variant="ghost"
            size="icon"
            aria-label={`Show image ${index + 1}: ${image.alt}`}
            aria-pressed={index === activeIndex}
            onClick={() => onSelect(index)}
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
    ) : null

  if (side) {
    return (
      <div className="flex items-start gap-3">
        {thumbnails}
        <div className="min-w-0 flex-1">{mainMedia}</div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {mainMedia}
      {thumbnails}
    </div>
  )
}

function ProductImageStrip({ images }: { images?: ProductImage[] }) {
  if (!images || images.length === 0) {
    return null
  }

  return (
    <div
      data-slot="product-image-strip"
      className="grid grid-cols-2 gap-4 lg:grid-cols-4"
    >
      {images.map((image, index) => (
        <div
          key={`${image.alt}-${index}`}
          role="img"
          aria-label={image.alt}
          className="aspect-square w-full overflow-hidden rounded-2xl bg-muted"
        >
          {image.content}
        </div>
      ))}
    </div>
  )
}

export { ProductGallery, ProductImageStrip }
export type { ProductGalleryNavigation, ProductGalleryProps, ProductImage }
