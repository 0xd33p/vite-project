import * as React from 'react'
import { cn } from 'cn'

type ProgressStepStatus = 'complete' | 'current' | 'upcoming'

type ProgressItem = {
  label: string
  value?: number
  description?: string
  meta?: string
  status?: ProgressStepStatus
  icon?: React.ReactNode
}

type ProgressStepsProps = {
  items: ProgressItem[]
  orientation: 'horizontal' | 'vertical'
  activeStep?: number
  completeIcon?: React.ReactNode
  activeIcon?: React.ReactNode
}

function ProgressStepIndicator({
  index,
  status,
  icon,
  completeIcon,
  activeIcon,
}: {
  index: number
  status: ProgressStepStatus
  icon?: React.ReactNode
  completeIcon?: React.ReactNode
  activeIcon?: React.ReactNode
}) {
  const isComplete = status === 'complete'
  const isCurrent = status === 'current'
  const content =
    icon ??
    (isComplete && completeIcon
      ? completeIcon
      : isCurrent && activeIcon
        ? activeIcon
        : index + 1)

  return (
    <span
      data-slot="progress-indicator"
      data-status={status}
      aria-hidden="true"
      className={cn(
        'flex size-8 shrink-0 items-center justify-center rounded-full border text-xs font-medium',
        isComplete && 'border-primary bg-primary text-primary-foreground',
        isCurrent &&
          'border-primary bg-background text-foreground ring-4 ring-primary/10',
        status === 'upcoming' &&
          'border-border bg-background text-muted-foreground',
      )}
    >
      <span className="inline-flex items-center justify-center [&_svg:not([class*='size-'])]:size-4">
        {content}
      </span>
    </span>
  )
}

function ProgressSteps({
  items,
  orientation,
  activeStep,
  completeIcon,
  activeIcon,
}: ProgressStepsProps) {
  const horizontal = orientation === 'horizontal'

  return (
    <ol
      data-slot="progress-steps"
      data-orientation={orientation}
      className={cn(
        horizontal
          ? 'grid gap-6 sm:grid-flow-col sm:auto-cols-fr'
          : 'flex flex-col',
      )}
    >
      {items.map((item, index) => {
        const status: ProgressStepStatus =
          item.status ??
          (activeStep === undefined
            ? 'upcoming'
            : index < activeStep
              ? 'complete'
              : index === activeStep
                ? 'current'
                : 'upcoming')
        const last = index === items.length - 1
        return (
          <li
            key={`${item.label}-${index}`}
            data-slot="progress-step"
            data-status={status}
            aria-current={status === 'current' ? 'step' : undefined}
            className={cn(
              'min-w-0',
              horizontal ? 'flex flex-col gap-3' : 'flex gap-4',
            )}
          >
            {horizontal ? (
              <>
                <div className="flex items-center gap-3">
                  <ProgressStepIndicator
                    index={index}
                    status={status}
                    icon={item.icon}
                    completeIcon={completeIcon}
                    activeIcon={activeIcon}
                  />
                  {!last ? (
                    <span
                      aria-hidden="true"
                      className="hidden h-px flex-1 bg-border sm:block"
                    />
                  ) : null}
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-sm font-medium">{item.label}</h3>
                  {item.description ? (
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  ) : null}
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-col items-center">
                  <ProgressStepIndicator
                    index={index}
                    status={status}
                    icon={item.icon}
                    completeIcon={completeIcon}
                    activeIcon={activeIcon}
                  />
                  {!last ? (
                    <span
                      aria-hidden="true"
                      className="my-1 w-px flex-1 bg-border"
                    />
                  ) : null}
                </div>
                <div
                  className={cn(
                    'flex min-w-0 flex-1 flex-col gap-1',
                    !last && 'pb-6',
                  )}
                >
                  <h3 className="text-sm font-medium">{item.label}</h3>
                  {item.description ? (
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  ) : null}
                </div>
              </>
            )}
          </li>
        )
      })}
    </ol>
  )
}

export { ProgressSteps }
export type { ProgressItem, ProgressStepStatus }
