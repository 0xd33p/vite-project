import * as React from 'react'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { ProgressSteps, type ProgressItem } from './progress-steps'

type ProgressListProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  eyebrow?: string
  title: string
  description?: string
  items: ProgressItem[]
  layout?: 'bars' | 'steps'
  orientation?: 'horizontal' | 'vertical'
  activeStep?: number
  completeIcon?: React.ReactNode
  activeIcon?: React.ReactNode
  variant?: 'card' | 'plain'
  emptyState?: React.ReactNode
}

function ProgressList({
  className,
  eyebrow,
  title,
  description,
  items,
  layout = 'bars',
  orientation = 'horizontal',
  activeStep,
  completeIcon,
  activeIcon,
  variant = 'card',
  emptyState,
  ...props
}: ProgressListProps) {
  const { Badge, Card, CardContent, Progress } =
    React.useContext(BlockUiContext)
  const stepsLayout = layout === 'steps'

  const barList = (
    <ul className="flex flex-col gap-5">
      {items.map((item, index) => {
        const value = Math.min(100, Math.max(0, item.value ?? 0))
        return (
          <li
            key={`${item.label}-${index}`}
            data-slot="progress-item"
            className="flex flex-col gap-2"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium">{item.label}</span>
              <span className="text-sm text-muted-foreground tabular-nums">
                {item.meta ?? `${value}%`}
              </span>
            </div>
            <Progress
              value={value}
              aria-label={item.label}
              className="w-full"
            />
            {item.description ? (
              <p className="text-sm text-muted-foreground">
                {item.description}
              </p>
            ) : null}
          </li>
        )
      })}
    </ul>
  )

  return (
    <Section
      data-slot="progress-list"
      data-variant={variant}
      data-layout={layout}
      data-orientation={stepsLayout ? orientation : undefined}
      className={className}
      {...props}
    >
      <Container>
        <div className="flex flex-col gap-8">
          <div className="flex max-w-2xl flex-col gap-3">
            {eyebrow ? <Badge variant="secondary">{eyebrow}</Badge> : null}
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {title}
            </h2>
            {description ? (
              <p className="text-muted-foreground sm:text-lg">{description}</p>
            ) : null}
          </div>

          {items.length === 0 ? (
            emptyState
          ) : stepsLayout ? (
            <ProgressSteps
              items={items}
              orientation={orientation}
              activeStep={activeStep}
              completeIcon={completeIcon}
              activeIcon={activeIcon}
            />
          ) : variant === 'card' ? (
            <Card data-slot="progress-card">
              <CardContent>{barList}</CardContent>
            </Card>
          ) : (
            <div className="border-t border-border pt-6">{barList}</div>
          )}
        </div>
      </Container>
    </Section>
  )
}

export { ProgressList }
export type { ProgressListProps }
export type { ProgressItem, ProgressStepStatus } from './progress-steps'
