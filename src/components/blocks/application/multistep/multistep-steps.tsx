import * as React from 'react'
import { cn } from 'cn'

type MultistepStep = {
  id?: string
  title: string
  description?: string
}

type MultistepStepsProps = {
  steps: MultistepStep[]
  activeStep: number
  orientation: 'horizontal' | 'vertical'
  completeIcon?: React.ReactNode
  activeIcon?: React.ReactNode
  emptyState?: React.ReactNode
}

function MultistepStepIndicator({
  index,
  status,
  completeIcon,
  activeIcon,
}: {
  index: number
  status: 'complete' | 'current' | 'upcoming'
  completeIcon?: React.ReactNode
  activeIcon?: React.ReactNode
}) {
  const isComplete = status === 'complete'
  const isCurrent = status === 'current'

  return (
    <span
      data-slot="multistep-indicator"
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
      {isComplete && completeIcon ? (
        <span className="inline-flex [&_svg:not([class*='size-'])]:size-4">
          {completeIcon}
        </span>
      ) : isCurrent && activeIcon ? (
        <span className="inline-flex [&_svg:not([class*='size-'])]:size-4">
          {activeIcon}
        </span>
      ) : (
        <span>{index + 1}</span>
      )}
    </span>
  )
}

function MultistepSteps({
  steps,
  activeStep,
  orientation,
  completeIcon,
  activeIcon,
  emptyState,
}: MultistepStepsProps) {
  if (steps.length === 0) {
    return <>{emptyState ?? null}</>
  }

  const horizontal = orientation === 'horizontal'

  return (
    <ol
      data-slot="multistep-steps"
      data-orientation={orientation}
      className={cn(
        horizontal
          ? 'grid gap-6 sm:grid-flow-col sm:auto-cols-fr'
          : 'flex flex-col',
      )}
    >
      {steps.map((step, index) => {
        const status =
          index < activeStep
            ? 'complete'
            : index === activeStep
              ? 'current'
              : 'upcoming'
        const last = index === steps.length - 1
        return (
          <li
            key={step.id ?? `${step.title}-${index}`}
            data-slot="multistep-step"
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
                  <MultistepStepIndicator
                    index={index}
                    status={status}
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
                  <h3 className="text-sm font-medium">{step.title}</h3>
                  {step.description ? (
                    <p className="text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  ) : null}
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-col items-center">
                  <MultistepStepIndicator
                    index={index}
                    status={status}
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
                  <h3 className="text-sm font-medium">{step.title}</h3>
                  {step.description ? (
                    <p className="text-sm text-muted-foreground">
                      {step.description}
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

export { MultistepSteps }
export type { MultistepStep, MultistepStepsProps }
