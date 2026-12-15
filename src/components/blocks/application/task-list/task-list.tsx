import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'

type TaskItem = {
  id: string
  label: string
  description?: string
  done?: boolean
}

type TaskListProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  eyebrow?: string
  title: string
  description?: string
  items: TaskItem[]
  statusLabel: (completed: number, total: number) => string
  onCheckedChange?: (id: string, checked: boolean) => void
  variant?: 'card' | 'plain'
  emptyState?: React.ReactNode
}

function TaskList({
  className,
  eyebrow,
  title,
  description,
  items,
  statusLabel,
  onCheckedChange,
  variant = 'card',
  emptyState,
  ...props
}: TaskListProps) {
  const { Badge, Card, CardContent, Checkbox, Label } =
    React.useContext(BlockUiContext)
  const idPrefix = React.useId()
  const completed = items.filter((item) => item.done).length

  const list = (
    <ul className="flex flex-col">
      {items.map((item, index) => {
        const checkboxId = `${idPrefix}-${item.id}-${index}`
        return (
          <li
            key={`${item.id}-${index}`}
            data-slot="task-item"
            className="flex items-start gap-3 border-b border-border py-4 last:border-b-0"
          >
            <Checkbox
              id={checkboxId}
              checked={Boolean(item.done)}
              onCheckedChange={(checked) => onCheckedChange?.(item.id, checked)}
              className="mt-0.5"
            />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <Label
                htmlFor={checkboxId}
                className={cn(
                  'leading-snug',
                  item.done && 'text-muted-foreground line-through',
                )}
              >
                {item.label}
              </Label>
              {item.description ? (
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              ) : null}
            </div>
          </li>
        )
      })}
    </ul>
  )

  return (
    <Section
      data-slot="task-list"
      data-variant={variant}
      className={className}
      {...props}
    >
      <Container>
        <div className="flex flex-col gap-8">
          <div className="flex max-w-2xl flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {eyebrow ? <Badge variant="secondary">{eyebrow}</Badge> : null}
              {items.length > 0 ? (
                <Badge variant="outline">
                  {statusLabel(completed, items.length)}
                </Badge>
              ) : null}
            </div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {title}
            </h2>
            {description ? (
              <p className="text-muted-foreground sm:text-lg">{description}</p>
            ) : null}
          </div>

          {items.length === 0 ? (
            emptyState
          ) : variant === 'card' ? (
            <Card data-slot="task-card">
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

export { TaskList }
export type { TaskItem, TaskListProps }
