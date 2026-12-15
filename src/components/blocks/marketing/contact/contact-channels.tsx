import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import type { ContactChannel } from './contact-types'

function ContactChannels({
  channels,
  variant = 'cards',
}: {
  channels: ContactChannel[]
  variant?: 'plain' | 'cards'
}) {
  const { Card, CardContent, buttonVariants } = React.useContext(BlockUiContext)
  const cards = variant === 'cards'

  const renderChannel = (channel: ContactChannel) => (
    <>
      {channel.icon ? (
        <span
          data-slot="contact-channel-icon"
          aria-hidden="true"
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-4",
            cards && 'mb-1',
          )}
        >
          {channel.icon}
        </span>
      ) : null}
      <h3
        data-slot="contact-channel-title"
        className="font-heading text-sm font-medium tracking-tight"
      >
        {channel.title}
      </h3>
      {channel.description ? (
        <p
          data-slot="contact-channel-description"
          className="text-sm text-muted-foreground"
        >
          {channel.description}
        </p>
      ) : null}
      <a
        data-slot="contact-channel-action"
        href={channel.action.href}
        onClick={channel.action.onClick}
        className={buttonVariants({
          variant: 'link',
          size: 'sm',
          className: cn('h-auto px-0', cards ? 'mt-auto w-fit' : 'mt-1'),
        })}
      >
        {channel.action.label}
      </a>
    </>
  )

  return (
    <ul
      data-slot="contact-channels"
      data-variant={variant}
      className={cn(
        'grid gap-8',
        cards && 'gap-4 sm:grid-cols-2 lg:grid-cols-3',
        !cards && 'sm:grid-cols-3',
      )}
    >
      {channels.map((channel, index) => (
        <li
          key={`${channel.title}-${index}`}
          data-slot="contact-channel"
          data-variant={variant}
          className="min-w-0"
        >
          {cards ? (
            <Card size="sm" className="h-full">
              <CardContent className="flex h-full flex-col gap-2">
                {renderChannel(channel)}
              </CardContent>
            </Card>
          ) : (
            <div className="flex h-full flex-col items-center gap-1.5 text-center">
              {renderChannel(channel)}
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}

export { ContactChannels }
