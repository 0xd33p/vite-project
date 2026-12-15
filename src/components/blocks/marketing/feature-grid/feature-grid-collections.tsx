import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import type { FeatureItem } from '../../types'
import { FeatureIcon } from './feature-grid-items'
import {
  featureGridVariants,
  type FeatureGridColumns,
} from './feature-grid-variants'

function CardFeatures({
  items,
  columns,
}: {
  items: FeatureItem[]
  columns: FeatureGridColumns
}) {
  const { Card, CardDescription, CardHeader, CardTitle } =
    React.useContext(BlockUiContext)

  return (
    <div
      data-slot="feature-items"
      className={cn(featureGridVariants({ columns }))}
    >
      {items.map((item, index) => (
        <Card key={`${item.title}-${index}`} data-slot="feature-card" size="sm">
          <CardHeader>
            <FeatureIcon icon={item.icon} />
            <CardTitle>{item.title}</CardTitle>
            <CardDescription>{item.description}</CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  )
}

function FeatureParagraphs({
  paragraphs,
  variant,
}: {
  paragraphs?: string[]
  variant: 'columns' | 'stacked'
}) {
  if (!paragraphs?.length) {
    return null
  }

  if (variant === 'columns') {
    return (
      <div
        data-slot="feature-paragraphs"
        className="grid gap-6 md:grid-cols-2 md:gap-10"
      >
        {paragraphs.map((paragraph, index) => (
          <p
            key={`${paragraph.slice(0, 24)}-${index}`}
            className="text-muted-foreground sm:text-lg"
          >
            {paragraph}
          </p>
        ))}
      </div>
    )
  }

  return (
    <div
      data-slot="feature-paragraphs"
      className="flex max-w-2xl flex-col gap-6"
    >
      {paragraphs.map((paragraph, index) => (
        <p
          key={`${paragraph.slice(0, 24)}-${index}`}
          className={cn(
            'text-base sm:text-lg',
            index === 0 ? 'text-foreground' : 'text-muted-foreground',
          )}
        >
          {paragraph}
        </p>
      ))}
    </div>
  )
}

export { CardFeatures, FeatureParagraphs }
