import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import type { FeatureItem } from '../../types'
import {
  featureGridVariants,
  type FeatureGridColumns,
} from './feature-grid-variants'

function FeatureIcon({
  icon,
  className,
}: {
  icon?: React.ReactNode
  className?: string
}) {
  if (!icon) {
    return null
  }

  return (
    <div
      data-slot="feature-icon"
      className={cn(
        'mb-1 flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*="size-"])]:size-5',
        className,
      )}
    >
      {icon}
    </div>
  )
}

function FeatureInlineIcon({ icon }: { icon?: React.ReactNode }) {
  if (!icon) {
    return null
  }

  return (
    <span
      aria-hidden="true"
      data-slot="feature-icon"
      className="inline-flex shrink-0 items-center justify-center text-foreground [&_svg:not([class*='size-'])]:size-5"
    >
      {icon}
    </span>
  )
}

function FeaturePoints({
  points,
  icon,
  className,
}: {
  points?: string[]
  icon?: React.ReactNode
  className?: string
}) {
  if (!points?.length) {
    return null
  }

  return (
    <ul
      data-slot="feature-points"
      className={cn('flex flex-col gap-2', className)}
    >
      {points.map((point, index) => (
        <li
          key={`${point}-${index}`}
          className="flex items-center gap-2 text-sm text-foreground"
        >
          {icon ? (
            <span
              aria-hidden="true"
              className="inline-flex shrink-0 items-center justify-center [&_svg:not([class*='size-'])]:size-4"
            >
              {icon}
            </span>
          ) : null}
          <span>{point}</span>
        </li>
      ))}
    </ul>
  )
}

function FeatureActions({
  item,
  secondaryActionIcon,
}: {
  item: FeatureItem
  secondaryActionIcon?: React.ReactNode
}) {
  const { buttonVariants } = React.useContext(BlockUiContext)
  if (!item.action && !item.secondaryAction) {
    return null
  }

  return (
    <div data-slot="feature-actions" className="mt-1 flex flex-wrap gap-2">
      {item.action ? (
        <a
          href={item.action.href}
          onClick={item.action.onClick}
          className={buttonVariants({ size: 'sm' })}
        >
          {item.action.label}
        </a>
      ) : null}
      {item.secondaryAction ? (
        <a
          href={item.secondaryAction.href}
          onClick={item.secondaryAction.onClick}
          className={buttonVariants({ size: 'sm', variant: 'outline' })}
        >
          {secondaryActionIcon ? (
            <span
              aria-hidden="true"
              data-icon="inline-start"
              className="inline-flex [&_svg:not([class*='size-'])]:size-4"
            >
              {secondaryActionIcon}
            </span>
          ) : null}
          {item.secondaryAction.label}
        </a>
      ) : null}
    </div>
  )
}

function InlineFeatureItem({
  item,
  className,
}: {
  item: FeatureItem
  className?: string
}) {
  return (
    <div
      data-slot="feature-item"
      data-style="inline"
      className={cn('flex flex-col gap-2', className)}
    >
      <div className="flex items-center gap-2">
        <FeatureInlineIcon icon={item.icon} />
        <h3 className="font-heading text-base font-medium tracking-tight">
          {item.title}
        </h3>
      </div>
      <p className="text-sm text-muted-foreground">{item.description}</p>
    </div>
  )
}

function InlineFeatures({
  items,
  columns,
  className,
}: {
  items: FeatureItem[]
  columns: FeatureGridColumns
  className?: string
}) {
  return (
    <div
      data-slot="feature-items"
      data-style="inline"
      className={cn(featureGridVariants({ columns }), className)}
    >
      {items.map((item, index) => (
        <InlineFeatureItem key={`${item.title}-${index}`} item={item} />
      ))}
    </div>
  )
}

function StackedFeatures({
  items,
  columns,
  centered = false,
}: {
  items: FeatureItem[]
  columns: FeatureGridColumns
  centered?: boolean
}) {
  return (
    <div
      data-slot="feature-items"
      className={cn(featureGridVariants({ columns }))}
    >
      {items.map((item, index) => (
        <div
          key={`${item.title}-${index}`}
          data-slot="feature-item"
          className={cn(
            'flex flex-col gap-3',
            centered && 'items-center text-center',
          )}
        >
          <FeatureIcon icon={item.icon} />
          <h3 className="font-heading text-base font-medium tracking-tight">
            {item.title}
          </h3>
          <p className="text-sm text-muted-foreground">{item.description}</p>
        </div>
      ))}
    </div>
  )
}

export {
  FeatureActions,
  FeatureIcon,
  FeatureInlineIcon,
  FeaturePoints,
  InlineFeatureItem,
  InlineFeatures,
  StackedFeatures,
}
