import * as React from 'react'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'
import {
  ActivityFeedList,
  type ActivityItem,
  type ActivityTag,
} from './activity-list'

type ActivityFilter = {
  label: string
  value: string
}

type ActivitySearch = {
  label: string
  placeholder: string
  onValueChange?: (value: string) => void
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
  variant?: 'card' | 'plain' | 'stream'
  search?: ActivitySearch
  filters?: ActivityFilter[]
  defaultFilter?: string
  onFilterChange?: (value: string) => void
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
  search,
  filters,
  defaultFilter,
  onFilterChange,
  emptyState,
  ...props
}: ActivityFeedProps) {
  const {
    Badge,
    buttonVariants,
    Card,
    CardContent,
    Input,
    Tabs,
    TabsList,
    TabsTrigger,
  } = React.useContext(BlockUiContext)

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

          {search || filters ? (
            <div data-slot="activity-controls" className="flex flex-col gap-4">
              {search ? (
                <Input
                  type="search"
                  aria-label={search.label}
                  placeholder={search.placeholder}
                  onChange={(event) =>
                    search.onValueChange?.(event.target.value)
                  }
                  className="w-full"
                />
              ) : null}
              {filters && filters.length > 0 ? (
                <div data-slot="activity-filters">
                  <Tabs
                    defaultValue={defaultFilter ?? filters[0]?.value}
                    onValueChange={(value) => onFilterChange?.(String(value))}
                    className="gap-0"
                  >
                    <TabsList>
                      {filters.map((filter) => (
                        <TabsTrigger key={filter.value} value={filter.value}>
                          {filter.label}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </Tabs>
                </div>
              ) : null}
            </div>
          ) : null}

          {items.length === 0 ? (
            emptyState
          ) : variant === 'card' ? (
            <Card data-slot="activity-card">
              <CardContent>
                <ActivityFeedList items={items} variant={variant} />
              </CardContent>
            </Card>
          ) : variant === 'plain' ? (
            <div className="border-t border-border">
              <ActivityFeedList items={items} variant={variant} />
            </div>
          ) : (
            <div data-slot="activity-stream">
              <ActivityFeedList items={items} variant={variant} />
            </div>
          )}
        </div>
      </Container>
    </Section>
  )
}

export { ActivityFeed }
export type {
  ActivityFeedProps,
  ActivityFilter,
  ActivityItem,
  ActivitySearch,
  ActivityTag,
}
