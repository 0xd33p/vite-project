import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import type { FeatureItem } from '../../types'
import {
  FeatureActions,
  FeatureIcon,
  FeaturePoints,
  InlineFeatures,
} from './feature-grid-items'
import type { FeatureGridColumns } from './feature-grid-variants'

function AlternatingFeatures({
  items,
  mediaStyle,
  pointIcon,
  secondaryActionIcon,
}: {
  items: FeatureItem[]
  mediaStyle: 'plain' | 'inset' | 'panels'
  pointIcon?: React.ReactNode
  secondaryActionIcon?: React.ReactNode
}) {
  if (mediaStyle === 'panels') {
    return (
      <div className="flex flex-col gap-5 md:gap-6">
        {items.map((item, index) => (
          <div
            key={`${item.title}-${index}`}
            data-slot="feature-row"
            data-media-style="panels"
            className={cn(
              'grid overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10',
              item.media && 'md:grid-cols-2',
            )}
          >
            <div
              data-slot="feature-copy"
              className={cn(
                'flex flex-col justify-center gap-4 bg-muted/40 p-8 lg:p-12',
                index % 2 === 1 && 'md:order-last',
              )}
            >
              <h3 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
                {item.title}
              </h3>
              <p className="text-muted-foreground">{item.description}</p>
              <FeaturePoints points={item.points} icon={pointIcon} />
              <FeatureActions
                item={item}
                secondaryActionIcon={secondaryActionIcon}
              />
            </div>
            {item.media ? (
              <div
                data-slot="feature-media"
                className="min-h-80 w-full overflow-hidden bg-muted [&_img]:size-full [&_img]:object-cover [&>*]:size-full md:min-h-[28rem]"
              >
                {item.media}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-12 md:gap-16">
      {items.map((item, index) => (
        <div
          key={`${item.title}-${index}`}
          data-slot="feature-row"
          data-media-style={mediaStyle}
          className={cn(
            'grid items-center gap-8 md:gap-12',
            item.media && 'md:grid-cols-2',
          )}
        >
          <div data-slot="feature-copy" className="flex flex-col gap-3">
            <FeatureIcon icon={item.icon} />
            <h3 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
              {item.title}
            </h3>
            <p className="text-muted-foreground sm:text-lg">
              {item.description}
            </p>
            <FeaturePoints points={item.points} icon={pointIcon} />
            <FeatureActions
              item={item}
              secondaryActionIcon={secondaryActionIcon}
            />
          </div>
          {item.media ? (
            mediaStyle === 'inset' ? (
              <div
                data-slot="feature-media-frame"
                className={cn(
                  'rounded-2xl bg-muted/50 p-4 sm:p-6',
                  index % 2 === 1 && 'md:order-first',
                )}
              >
                <div
                  data-slot="feature-media"
                  className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-card ring-1 ring-foreground/5 [&_img]:size-full [&_img]:object-cover [&>*]:size-full"
                >
                  {item.media}
                </div>
              </div>
            ) : (
              <div
                data-slot="feature-media"
                className={cn(
                  'aspect-[4/3] w-full overflow-hidden rounded-2xl bg-muted [&_img]:size-full [&_img]:object-cover [&>*]:size-full',
                  index % 2 === 1 && 'md:order-first',
                )}
              >
                {item.media}
              </div>
            )
          ) : null}
        </div>
      ))}
    </div>
  )
}

function BentoFeatures({ items }: { items: FeatureItem[] }) {
  const { Card } = React.useContext(BlockUiContext)

  return (
    <Card
      data-slot="feature-bento"
      className="grid gap-px overflow-hidden bg-border p-0 sm:grid-cols-2 lg:grid-cols-3"
    >
      {items.map((item, index) => (
        <article
          key={`${item.title}-${index}`}
          data-slot="feature-bento-item"
          className="flex flex-col gap-4 bg-card p-4"
        >
          {item.media ? (
            <div
              data-slot="feature-media"
              className={cn(
                'aspect-square w-full overflow-hidden rounded-xl bg-muted [&_img]:size-full [&_img]:object-cover [&>*]:size-full',
                index % 2 === 1 && 'order-last',
              )}
            >
              {item.media}
            </div>
          ) : null}
          <div className="flex flex-col gap-2">
            <h3 className="font-heading text-lg font-medium tracking-tight">
              {item.title}
            </h3>
            <p className="text-sm text-muted-foreground">{item.description}</p>
          </div>
        </article>
      ))}
    </Card>
  )
}

function MediaFeatures({
  items,
  media,
  columns,
}: {
  items: FeatureItem[]
  media?: React.ReactNode
  columns: FeatureGridColumns
}) {
  const mediaItems = items.filter((item) => Boolean(item.media))
  const compactItems = items.filter((item) => !item.media)
  const showDivider = mediaItems.length > 0 && !media

  return (
    <div
      data-slot="feature-media-layout"
      className="flex flex-col gap-8 md:gap-10"
    >
      {media ? (
        <div
          data-slot="feature-media"
          className="aspect-[16/9] w-full overflow-hidden rounded-2xl bg-muted [&_img]:size-full [&_img]:object-cover [&>*]:size-full"
        >
          {media}
        </div>
      ) : mediaItems.length > 0 ? (
        <div
          data-slot="feature-media-grid"
          className="grid gap-8 md:grid-cols-2 md:gap-0 md:divide-x md:divide-border"
        >
          {mediaItems.map((item, index) => (
            <article
              key={`${item.title}-${index}`}
              data-slot="feature-media-item"
              className={cn(
                'flex flex-col gap-5',
                index % 2 === 0 ? 'md:pr-8' : 'md:pl-8',
              )}
            >
              <div className="flex flex-col gap-2">
                <h3 className="font-heading text-2xl font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
              <div
                data-slot="feature-media"
                className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-muted [&_img]:size-full [&_img]:object-cover [&>*]:size-full"
              >
                {item.media}
              </div>
            </article>
          ))}
        </div>
      ) : null}
      {compactItems.length > 0 ? (
        <InlineFeatures
          items={compactItems}
          columns={columns}
          className={cn('gap-8', showDivider && 'border-t border-border pt-8')}
        />
      ) : null}
    </div>
  )
}

export { AlternatingFeatures, BentoFeatures, MediaFeatures }
