import * as React from 'react'
import { cn } from 'cn'
import type { BannerAction, BannerAlign, BannerVariant } from './banner-types'
import { BannerActionIcon } from './banner-actions'

function BannerIcon({
  icon,
  variant,
  plain = false,
  className,
}: {
  icon?: React.ReactNode
  variant: BannerVariant
  plain?: boolean
  className?: string
}) {
  if (!icon) {
    return null
  }
  const accent = variant === 'accent'
  if (plain) {
    return (
      <span
        data-slot="banner-icon"
        aria-hidden="true"
        className={cn(
          "inline-flex shrink-0 items-center justify-center [&_svg:not([class*='size-'])]:size-4",
          accent
            ? 'text-primary-foreground'
            : variant === 'muted'
              ? 'text-foreground/70'
              : 'text-muted-foreground',
          className,
        )}
      >
        {icon}
      </span>
    )
  }
  return (
    <span
      data-slot="banner-icon"
      aria-hidden="true"
      className={cn(
        "flex size-12 shrink-0 items-center justify-center rounded-lg border [&_svg:not([class*='size-'])]:size-5",
        accent
          ? 'border-primary-foreground/15 bg-primary-foreground/10 text-primary-foreground'
          : 'border-border bg-muted text-foreground',
        className,
      )}
    >
      {icon}
    </span>
  )
}

function BannerCopy({
  title,
  description,
  variant,
  centered = false,
  className,
}: {
  title?: string
  description?: React.ReactNode
  variant: BannerVariant
  centered?: boolean
  className?: string
}) {
  const accent = variant === 'accent'

  return (
    <div
      data-slot="banner-copy"
      className={cn(
        'flex min-w-0 flex-col gap-0.5',
        centered && 'items-center text-center',
        className,
      )}
    >
      {title ? (
        <h2
          data-slot="banner-title"
          className="font-heading text-sm font-medium tracking-tight"
        >
          {title}
        </h2>
      ) : null}
      {description ? (
        <div
          data-slot="banner-description"
          className={cn(
            'text-sm',
            accent
              ? 'text-primary-foreground/80'
              : variant === 'muted'
                ? 'text-foreground/70'
                : 'text-muted-foreground',
          )}
        >
          {description}
        </div>
      ) : null}
    </div>
  )
}

function BannerStripContent({
  icon,
  title,
  description,
  action,
  variant,
  align,
}: {
  icon?: React.ReactNode
  title?: string
  description?: React.ReactNode
  action?: BannerAction
  variant: BannerVariant
  align: BannerAlign
}) {
  const accent = variant === 'accent'
  const centered = align === 'center'

  return (
    <p
      data-slot="banner-strip-content"
      className={cn(
        'flex min-w-0 flex-1 flex-wrap items-center gap-x-1 gap-y-0.5 text-sm leading-6',
        centered ? 'justify-center text-center' : 'justify-start',
        accent
          ? 'font-medium text-primary-foreground'
          : variant === 'muted'
            ? 'font-normal text-foreground/70'
            : 'font-normal text-muted-foreground',
      )}
    >
      <BannerIcon
        icon={icon}
        variant={variant}
        plain
        className={icon ? 'mr-1' : undefined}
      />
      {title ? <span data-slot="banner-title">{title}</span> : null}
      {description ? (
        <span data-slot="banner-description">{description}</span>
      ) : null}
      {action ? (
        <a
          data-slot="banner-action"
          data-action="primary"
          href={action.href}
          onClick={action.onClick}
          className={cn(
            'inline-flex items-center gap-1',
            accent
              ? 'text-primary-foreground hover:underline'
              : 'text-inherit underline underline-offset-4 hover:text-foreground',
          )}
        >
          {action.label}
          <BannerActionIcon icon={action.icon} />
        </a>
      ) : null}
    </p>
  )
}

export { BannerCopy, BannerIcon, BannerStripContent }
