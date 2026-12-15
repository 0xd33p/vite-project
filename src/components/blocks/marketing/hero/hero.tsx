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
  align?: 'left' | 'center'
  variant?: 'default' | 'muted'
}

function Hero({
  className,
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  media,
  align = 'left',
  variant = 'default',
  ...props
}: HeroProps) {
  const { Badge, buttonVariants } = React.useContext(BlockUiContext)
  const centered = align === 'center'
  const hasActions = Boolean(primaryAction || secondaryAction)

  return (
    <Section
      data-slot="hero"
      data-align={align}
      data-variant={variant}
      className={cn(variant === 'muted' && 'bg-muted/40', className)}
      {...props}
    >
      <Container>
        <div
          className={cn(
            'grid items-center gap-10',
            media && !centered && 'lg:grid-cols-2',
            media && centered && 'justify-items-center',
          )}
        >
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
          </div>
          {media ? (
            <div
              data-slot="hero-media"
              className={cn('w-full', centered && 'mx-auto max-w-3xl')}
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
