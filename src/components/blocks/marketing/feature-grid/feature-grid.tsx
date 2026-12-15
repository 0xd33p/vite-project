import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { FeatureItem } from '../../types'
import {
  AlternatingFeatures,
  BentoFeatures,
  MediaFeatures,
} from './feature-grid-media'
import { FeatureParagraphs, CardFeatures } from './feature-grid-collections'
import { InlineFeatures, StackedFeatures } from './feature-grid-items'
import { featureGridVariants } from './feature-grid-variants'

type FeatureGridLayout =
  | 'cards'
  | 'plain'
  | 'alternating'
  | 'split'
  | 'bento'
  | 'media'
  | 'text'
  | 'background'

type FeatureGridProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  eyebrow?: string
  title?: string
  description?: string
  paragraphs?: string[]
  items?: FeatureItem[]
  media?: React.ReactNode
  pointIcon?: React.ReactNode
  secondaryActionIcon?: React.ReactNode
  columns?: 'two' | 'three' | 'four'
  align?: 'left' | 'center'
  layout?: FeatureGridLayout
  mediaStyle?: 'plain' | 'inset' | 'panels'
  itemStyle?: 'stacked' | 'inline'
  emptyState?: React.ReactNode
}

function FeatureGrid({
  className,
  eyebrow,
  title,
  description,
  paragraphs,
  items = [],
  media,
  pointIcon,
  secondaryActionIcon,
  columns,
  align = 'left',
  layout = 'cards',
  mediaStyle = 'plain',
  itemStyle = 'stacked',
  emptyState,
  ...props
}: FeatureGridProps) {
  const { Badge } = React.useContext(BlockUiContext)
  const columnCount = columns ?? 'three'
  const centered =
    align === 'center' &&
    layout !== 'split' &&
    layout !== 'text' &&
    layout !== 'background'
  const hasHeader =
    layout !== 'background' && Boolean(eyebrow || title || description)

  const header = hasHeader ? (
    <div
      data-slot="feature-header"
      className={cn(
        'flex max-w-2xl flex-col gap-3',
        centered && 'mx-auto items-center text-center',
      )}
    >
      {eyebrow ? <Badge variant="secondary">{eyebrow}</Badge> : null}
      {title ? (
        <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {title}
        </h2>
      ) : null}
      {description ? (
        <p className="text-muted-foreground sm:text-lg">{description}</p>
      ) : null}
    </div>
  ) : null

  if (layout === 'background') {
    const hasCopy = Boolean(title || description)

    return (
      <Section
        data-slot="feature-grid"
        data-align={align}
        data-layout={layout}
        spacing="none"
        className={cn('overflow-hidden', className)}
        {...props}
      >
        <div
          data-slot="feature-background"
          className="relative isolate flex min-h-[30rem] items-end overflow-hidden bg-muted md:min-h-[38rem]"
        >
          {media ? (
            <div
              data-slot="feature-media"
              className="absolute inset-0 [&_img]:size-full [&_img]:object-cover [&>*]:size-full"
            >
              {media}
            </div>
          ) : null}
          {media ? (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/40 to-foreground/10"
            />
          ) : null}
          <Container className="relative py-12 md:py-16">
            {hasCopy ? (
              <h2
                className={cn(
                  'max-w-xl font-heading text-2xl leading-snug font-medium tracking-tight sm:text-3xl',
                  media ? 'text-background' : 'text-foreground',
                )}
              >
                {title ? <span>{title}</span> : null}
                {title && description ? ' ' : null}
                {description ? (
                  <span className={cn(media && title && 'text-background/75')}>
                    {description}
                  </span>
                ) : null}
              </h2>
            ) : (
              emptyState
            )}
          </Container>
        </div>
      </Section>
    )
  }

  const collectionBody =
    layout === 'cards' ? (
      items.length === 0 ? (
        emptyState
      ) : (
        <CardFeatures items={items} columns={columnCount} />
      )
    ) : layout === 'plain' ? (
      items.length === 0 ? (
        emptyState
      ) : (
        <StackedFeatures
          items={items}
          columns={columnCount}
          centered={centered}
        />
      )
    ) : layout === 'alternating' ? (
      items.length === 0 ? (
        emptyState
      ) : (
        <AlternatingFeatures
          items={items}
          mediaStyle={mediaStyle}
          pointIcon={pointIcon}
          secondaryActionIcon={secondaryActionIcon}
        />
      )
    ) : layout === 'bento' ? (
      items.length === 0 ? (
        emptyState
      ) : (
        <BentoFeatures items={items} />
      )
    ) : layout === 'media' ? (
      items.length === 0 && !media ? (
        emptyState
      ) : (
        <MediaFeatures items={items} media={media} columns={columnCount} />
      )
    ) : null

  const splitContent =
    items.length > 0 ? (
      itemStyle === 'inline' ? (
        <InlineFeatures items={items} columns={columnCount} />
      ) : (
        <StackedFeatures items={items} columns={columnCount} />
      )
    ) : paragraphs?.length ? (
      <FeatureParagraphs paragraphs={paragraphs} variant="stacked" />
    ) : (
      emptyState
    )

  return (
    <Section
      data-slot="feature-grid"
      data-align={align}
      data-layout={layout}
      data-media-style={mediaStyle}
      data-item-style={itemStyle}
      className={className}
      {...props}
    >
      <Container>
        {layout === 'split' ? (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
            {header}
            {splitContent}
          </div>
        ) : layout === 'text' ? (
          <div className="flex flex-col gap-10 md:gap-12">
            {header}
            {paragraphs?.length ? (
              <FeatureParagraphs paragraphs={paragraphs} variant="columns" />
            ) : (
              emptyState
            )}
          </div>
        ) : (
          <div
            className={cn(
              'flex flex-col',
              layout === 'media' ? 'gap-8 md:gap-10' : 'gap-10 md:gap-12',
            )}
          >
            {header}
            {collectionBody}
          </div>
        )}
      </Container>
    </Section>
  )
}

export { FeatureGrid, featureGridVariants }
export type { FeatureGridLayout, FeatureGridProps }
