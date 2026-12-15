import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'

type CtaProps = Omit<React.ComponentProps<'section'>, 'title'> & {
  eyebrow?: string
  title: string
  description?: string
  items?: string[]
  itemIcon?: React.ReactNode
  primaryAction?: BlockAction
  secondaryAction?: BlockAction
  media?: React.ReactNode
  layout?: 'centered' | 'split'
  variant?: 'default' | 'accent'
}

function Cta({
  className,
  eyebrow,
  title,
  description,
  items = [],
  itemIcon,
  primaryAction,
  secondaryAction,
  media,
  layout = 'centered',
  variant = 'default',
  ...props
}: CtaProps) {
  const { Badge, Card, CardContent, buttonVariants } =
    React.useContext(BlockUiContext)
  const hasActions = Boolean(primaryAction || secondaryAction)
  const hasMedia = Boolean(media)
  const centered = layout === 'centered' && !hasMedia

  const copy = (
    <div
      className={cn(
        'flex max-w-2xl flex-col gap-3',
        centered && 'items-center text-center',
      )}
    >
      {eyebrow ? <Badge variant="secondary">{eyebrow}</Badge> : null}
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-muted-foreground sm:text-lg">{description}</p>
      ) : null}
      {items.length > 0 ? (
        <ul
          className={cn(
            'mt-1 flex flex-col gap-2 text-sm text-muted-foreground',
            centered && 'items-center',
          )}
        >
          {items.map((item, index) => (
            <li key={`${item}-${index}`} className="flex items-center gap-2">
              {itemIcon ? (
                <span aria-hidden="true" className="text-primary">
                  {itemIcon}
                </span>
              ) : null}
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )

  const actions = hasActions ? (
    <div className={cn('flex flex-wrap gap-3', centered && 'justify-center')}>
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
          className={buttonVariants({ size: 'lg', variant: 'outline' })}
        >
          {secondaryAction.label}
        </a>
      ) : null}
    </div>
  ) : null

  return (
    <Section
      data-slot="cta"
      data-layout={layout}
      data-variant={variant}
      className={className}
      {...props}
    >
      <Container>
        <Card
          data-slot="cta-card"
          className={cn(
            centered ? 'items-center' : 'items-stretch',
            variant === 'accent' && 'bg-muted/50',
          )}
        >
          <CardContent className="w-full">
            {hasMedia ? (
              <div className="grid gap-8 md:grid-cols-2 md:items-center">
                <div className="flex flex-col gap-5">
                  {copy}
                  {actions}
                </div>
                <div
                  data-slot="cta-media"
                  className="w-full overflow-hidden rounded-xl bg-muted [&_img]:size-full [&_img]:object-cover"
                >
                  {media}
                </div>
              </div>
            ) : (
              <div
                className={cn(
                  'flex flex-col gap-6',
                  centered
                    ? 'items-center'
                    : 'md:flex-row md:items-center md:justify-between',
                )}
              >
                {copy}
                {actions}
              </div>
            )}
          </CardContent>
        </Card>
      </Container>
    </Section>
  )
}

export { Cta }
export type { CtaProps }
