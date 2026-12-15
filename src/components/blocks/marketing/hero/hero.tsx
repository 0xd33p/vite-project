import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'

type HeroProps = Omit<React.ComponentProps<'section'>, 'title'> & {
  eyebrow?: string
  title: React.ReactNode
  description?: string
  primaryAction?: BlockAction
  secondaryAction?: BlockAction
  media?: React.ReactNode
  meta?: React.ReactNode
  align?: 'left' | 'center'
  variant?: 'default' | 'muted'
  mediaLayout?: 'side' | 'below' | 'background'
}

function Hero({
  className,
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  media,
  meta,
  align = 'left',
  variant = 'default',
  mediaLayout = 'side',
  ...props
}: HeroProps) {
  const { Badge, buttonVariants } = React.useContext(BlockUiContext)
  const centered = align === 'center'
  const background = mediaLayout === 'background'
  const sideMedia = mediaLayout === 'side' && Boolean(media) && !centered
  const belowMedia = Boolean(media) && !sideMedia && !background
  const hasActions = Boolean(primaryAction || secondaryAction)

  const content = (
    <div
      className={cn(
        'flex max-w-2xl flex-col gap-5',
        centered && 'mx-auto items-center text-center',
      )}
    >
      {eyebrow ? <Badge variant="secondary">{eyebrow}</Badge> : null}
      <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">
        {title}
      </h1>
      {description ? (
        <p className="text-base text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
      {hasActions ? (
        <div
          className={cn(
            'mt-2 flex flex-wrap gap-3',
            centered && 'justify-center',
          )}
        >
          {primaryAction ? (
            <a
              href={primaryAction.href}
              onClick={primaryAction.onClick}
              className={buttonVariants({ size: 'lg' })}
            >
              {primaryAction.label}
            </a>
          ) : null}
          {secondaryAction ? (
            <a
              href={secondaryAction.href}
              onClick={secondaryAction.onClick}
              className={buttonVariants({
                size: 'lg',
                variant: 'outline',
              })}
            >
              {secondaryAction.label}
            </a>
          ) : null}
        </div>
      ) : null}
      {meta ? (
        <div
          data-slot="hero-meta"
          className={cn(
            'mt-1 flex flex-wrap items-center gap-3',
            centered && 'justify-center',
          )}
        >
          {meta}
        </div>
      ) : null}
    </div>
  )

  if (background) {
    return (
      <Section
        data-slot="hero"
        data-align={align}
        data-variant={variant}
        data-media-layout={mediaLayout}
        className={cn('overflow-hidden', className)}
        {...props}
      >
        <div className="relative">
          {media ? (
            <div
              data-slot="hero-media"
              className="absolute inset-0 [&_img]:size-full [&_img]:object-cover"
            >
              {media}
            </div>
          ) : null}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/70 to-background/90"
          />
          <Container className="relative">{content}</Container>
        </div>
      </Section>
    )
  }

  return (
    <Section
      data-slot="hero"
      data-align={align}
      data-variant={variant}
      data-media-layout={mediaLayout}
      className={cn(variant === 'muted' && 'bg-muted/40', className)}
      {...props}
    >
      <Container>
        <div
          className={cn(
            'grid items-center gap-10',
            sideMedia && 'lg:grid-cols-2',
          )}
        >
          {content}
          {media ? (
            <div
              data-slot="hero-media"
              className={cn(
                'w-full',
                belowMedia && centered && 'mx-auto max-w-4xl',
              )}
            >
              {media}
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  )
}

export { Hero }
export type { HeroProps }
