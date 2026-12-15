import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { initialsFromName } from '../../initials'

type ActivityTag = {
  label: string
  icon?: React.ReactNode
}

type ActivityItem = {
  id?: string
  actor: string
  action: string
  target?: string
  time: string
  dateTime?: string
  avatar?: React.ReactNode
  icon?: React.ReactNode
  tag?: ActivityTag
}

function ActivityFeedList({
  items,
  variant,
}: {
  items: ActivityItem[]
  variant: 'card' | 'plain' | 'stream'
}) {
  const { Avatar, AvatarFallback, Badge } = React.useContext(BlockUiContext)
  const stream = variant === 'stream'

  return (
    <ul className="flex flex-col">
      {items.map((item, index) => (
        <li
          key={item.id ?? `${item.actor}-${item.time}-${index}`}
          data-slot="activity-item"
          className={cn(
            'flex items-start gap-3 py-4',
            !stream && 'border-b border-border last:border-b-0',
          )}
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
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <p className="text-sm text-pretty">
              <span className="font-medium">{item.actor}</span> {item.action}
              {item.target ? (
                <>
                  {' '}
                  <span className="font-medium">{item.target}</span>
                </>
              ) : null}
            </p>
            {item.tag ? (
              <div>
                <Badge variant="outline" className="gap-1.5">
                  {item.tag.icon ? (
                    <span
                      aria-hidden="true"
                      className="inline-flex [&_svg:not([class*='size-'])]:size-3.5"
                    >
                      {item.tag.icon}
                    </span>
                  ) : null}
                  {item.tag.label}
                </Badge>
              </div>
            ) : null}
            {!stream ? (
              item.dateTime ? (
                <time
                  dateTime={item.dateTime}
                  className="text-xs text-muted-foreground"
                >
                  {item.time}
                </time>
              ) : (
                <span className="text-xs text-muted-foreground">
                  {item.time}
                </span>
              )
            ) : null}
          </div>
          {stream ? (
            item.dateTime ? (
              <time
                dateTime={item.dateTime}
                className="shrink-0 text-xs text-muted-foreground"
              >
                {item.time}
              </time>
            ) : (
              <span className="shrink-0 text-xs text-muted-foreground">
                {item.time}
              </span>
            )
          ) : null}
        </li>
      ))}
    </ul>
  )
}

export { ActivityFeedList }
export type { ActivityItem, ActivityTag }
