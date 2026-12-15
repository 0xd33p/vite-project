import * as React from 'react'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { initialsFromName } from '../../initials'
import type { BlockAction } from '../../types'

type ActivityItem = {
  id?: string
  actor: string
  action: string
  target?: string
  time: string
  dateTime?: string
  avatar?: React.ReactNode
  icon?: React.ReactNode
}

type ActivityFeedProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  eyebrow?: string
  title: string
  description?: string
  items: ActivityItem[]
  action?: BlockAction
  variant?: 'card' | 'plain'
  emptyState?: React.ReactNode
}

function ActivityFeed({
  className,
  eyebrow,
  title,
  description,
  items,
  action,
  variant = 'card',
  emptyState,
  ...props
}: ActivityFeedProps) {
  const { Avatar, AvatarFallback, Badge, buttonVariants, Card, CardContent } =
    React.useContext(BlockUiContext)

  const list = (
    <ul className="flex flex-col">
      {items.map((item, index) => (
        <li
          key={item.id ?? `${item.actor}-${item.time}-${index}`}
          data-slot="activity-item"
          className="flex items-start gap-3 border-b border-border py-4 last:border-b-0"
        >
          {item.icon ? (
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-foreground [&_svg:not([class*='size-'])]:size-4"
            >
              {item.icon}
            </span>
          ) : item.avatar ? (
            item.avatar
          ) : (
            <Avatar size="sm" aria-hidden="true" className="size-9">
              <AvatarFallback className="text-xs font-medium text-foreground">
                {initialsFromName(item.actor)}
              </AvatarFallback>
            </Avatar>
          )}
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <p className="text-sm text-pretty">
              <span className="font-medium">{item.actor}</span> {item.action}
              {item.target ? (
                <>
                  {' '}
                  <span className="font-medium">{item.target}</span>
                </>
              ) : null}
            </p>
            {item.dateTime ? (
              <time
                dateTime={item.dateTime}
                className="text-xs text-muted-foreground"
              >
                {item.time}
              </time>
            ) : (
              <span className="text-xs text-muted-foreground">{item.time}</span>
            )}
          </div>
        </li>
      ))}
    </ul>
  )

  return (
    <Section
      data-slot="activity-feed"
      data-variant={variant}
      className={className}
      {...props}
    >
      <Container>
        <div className="flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex max-w-2xl flex-col gap-3">
              {eyebrow ? <Badge variant="secondary">{eyebrow}</Badge> : null}
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                {title}
              </h2>
              {description ? (
                <p className="text-muted-foreground sm:text-lg">
                  {description}
                </p>
              ) : null}
            </div>
            {action ? (
              <a
                href={action.href}
                onClick={action.onClick}
                className={buttonVariants({ variant: 'outline', size: 'sm' })}
              >
                {action.label}
              </a>
            ) : null}
          </div>

          {items.length === 0 ? (
            emptyState
          ) : variant === 'card' ? (
            <Card data-slot="activity-card">
              <CardContent>{list}</CardContent>
            </Card>
          ) : (
            <div className="border-t border-border">{list}</div>
          )}
        </div>
      </Container>
    </Section>
  )
}

export { ActivityFeed }
export type { ActivityFeedProps, ActivityItem }
