import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'

type NotFoundChannel = {
  icon?: React.ReactNode
  title: string
  description?: string
  action: BlockAction
}

type NotFoundProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  eyebrow?: string
  title: string
  description?: React.ReactNode
  primaryAction?: BlockAction
  secondaryAction?: BlockAction
  secondaryIcon?: React.ReactNode
  media?: React.ReactNode
  illustration?: React.ReactNode
  channels?: NotFoundChannel[]
  layout?: 'centered' | 'split' | 'card'
}

function NotFound({
  className,
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  secondaryIcon,
  media,
  illustration,
  channels = [],
  layout = 'centered',
  ...props
}: NotFoundProps) {
  const { Badge, Card, CardContent, buttonVariants } =
    React.useContext(BlockUiContext)
  const split = layout === 'split'
  const card = layout === 'card'
  const centered = layout === 'centered'

  const content = (
    <div
      className={cn(
        'flex flex-col gap-4',
        centered && 'mx-auto max-w-2xl items-center text-center',
      )}
    >
      {illustration ? (
        <div
          data-slot="not-found-illustration"
          className="flex items-center justify-center"
        >
          {illustration}
        </div>
      ) : null}
      {eyebrow ? <Badge variant="secondary">{eyebrow}</Badge> : null}
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description ? (
        <div className="text-muted-foreground sm:text-lg">{description}</div>
      ) : null}
      {primaryAction || secondaryAction ? (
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
              className={buttonVariants({ size: 'lg', variant: 'outline' })}
            >
              {secondaryIcon}
              {secondaryAction.label}
            </a>
          ) : null}
        </div>
      ) : null}
    </div>
  )

  const channelGrid =
    channels.length > 0 ? (
      <div
        className={cn(
          'grid gap-4',
          centered
            ? 'mx-auto w-full max-w-4xl sm:grid-cols-3'
            : 'sm:grid-cols-3',
        )}
      >
        {channels.map((channel, index) => (
          <Card
            key={`${channel.title}-${index}`}
            size="sm"
            data-slot="not-found-channel"
            className="h-full"
          >
            <CardContent className="flex h-full flex-col gap-2">
              {channel.icon ? (
                <span
                  aria-hidden="true"
                  className="mb-1 flex size-9 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-4"
                >
                  {channel.icon}
                </span>
              ) : null}
              <h3 className="font-heading text-sm font-medium">
                {channel.title}
              </h3>
              {channel.description ? (
                <p className="text-sm text-muted-foreground">
                  {channel.description}
                </p>
              ) : null}
              <a
                href={channel.action.href}
                onClick={channel.action.onClick}
                className={buttonVariants({
                  variant: 'link',
                  size: 'sm',
                  className: 'mt-auto h-auto w-fit px-0',
                })}
              >
                {channel.action.label}
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    ) : null

  const mediaBlock = media ? (
    <div
      data-slot="not-found-media"
      className="min-h-64 w-full overflow-hidden rounded-2xl bg-muted [&_img]:size-full [&_img]:object-cover"
    >
      {media}
    </div>
  ) : null

  return (
    <Section
      data-slot="not-found"
      data-layout={layout}
      className={className}
      {...props}
    >
      <Container>
        {split ? (
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col gap-8">
              {content}
              {channelGrid}
            </div>
            {mediaBlock}
          </div>
        ) : card ? (
          <Card
            className={cn(
              'overflow-hidden p-0',
              media && 'md:flex-row md:items-stretch',
            )}
          >
            {media ? (
              <div className="min-h-64 w-full bg-muted [&_img]:size-full [&_img]:object-cover md:w-1/2">
                {media}
              </div>
            ) : null}
            <div className="flex flex-1 flex-col gap-6 p-6 md:p-8">
              {content}
              {channelGrid}
            </div>
          </Card>
        ) : (
          <div className="flex flex-col gap-10">
            {content}
            {channelGrid}
          </div>
        )}
      </Container>
    </Section>
  )
}

export { NotFound }
export type { NotFoundChannel, NotFoundProps }
