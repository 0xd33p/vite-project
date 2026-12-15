import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { MultistepSteps, type MultistepStep } from './multistep-steps'

type MultistepLayout = 'steps-side' | 'media-in-card' | 'media-split'

type MultistepProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  brand?: React.ReactNode
  formTitle?: string
  formDescription?: string
  form: React.ReactNode
  footer?: React.ReactNode
  steps: MultistepStep[]
  activeStep?: number
  layout?: MultistepLayout
  media?: React.ReactNode
  completeIcon?: React.ReactNode
  activeIcon?: React.ReactNode
  emptySteps?: React.ReactNode
}

function Multistep({
  className,
  brand,
  formTitle,
  formDescription,
  form,
  footer,
  steps,
  activeStep = 0,
  layout = 'steps-side',
  media,
  completeIcon,
  activeIcon,
  emptySteps,
  ...props
}: MultistepProps) {
  const { Card, CardContent } = React.useContext(BlockUiContext)
  const hasSteps = steps.length > 0 || Boolean(emptySteps)
  const splitMedia = layout === 'media-split'
  const mediaCard = layout === 'media-in-card' && Boolean(media)

  const formBody = (
    <div className="flex flex-col gap-4">
      {formTitle ? (
        <h2 className="font-heading text-center text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
          {formTitle}
        </h2>
      ) : null}
      {formDescription ? (
        <p className="text-center text-sm text-muted-foreground">
          {formDescription}
        </p>
      ) : null}
      <div data-slot="multistep-form" className="flex flex-col gap-4">
        {form}
      </div>
    </div>
  )

  const cardForm = (
    <Card data-slot="multistep-card">
      <CardContent>{formBody}</CardContent>
    </Card>
  )

  const splitCard = (
    <Card
      data-slot="multistep-card"
      data-layout={layout}
      className="gap-0 py-0 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]"
    >
      <div className="flex flex-col justify-center px-6 py-8">{formBody}</div>
      <div
        data-slot="multistep-media"
        className="relative min-h-64 overflow-hidden bg-muted md:h-full [&_img]:absolute [&_img]:inset-0 [&_img]:size-full [&_img]:object-cover"
      >
        {media}
      </div>
    </Card>
  )

  const brandNode = brand ? (
    <div data-slot="multistep-brand" className="flex justify-center">
      {brand}
    </div>
  ) : null

  const footerNode = footer ? (
    <div
      data-slot="multistep-footer"
      className="text-center text-sm text-muted-foreground"
    >
      {footer}
    </div>
  ) : null

  const sideSteps = (
    <MultistepSteps
      steps={steps}
      activeStep={activeStep}
      orientation="vertical"
      completeIcon={completeIcon}
      activeIcon={activeIcon}
      emptyState={emptySteps}
    />
  )

  return (
    <Section
      data-slot="multistep"
      data-layout={layout}
      className={className}
      {...props}
    >
      <Container size={splitMedia ? 'wide' : 'default'}>
        {splitMedia ? (
          <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch">
            {media ? (
              <div
                data-slot="multistep-media"
                className="relative min-h-72 overflow-hidden rounded-2xl border border-border bg-muted lg:min-h-full [&_img]:absolute [&_img]:inset-0 [&_img]:size-full [&_img]:object-cover"
              >
                {media}
              </div>
            ) : null}
            <div
              className={cn('flex flex-col gap-8', !media && 'lg:col-span-2')}
            >
              {hasSteps ? (
                <MultistepSteps
                  steps={steps}
                  activeStep={activeStep}
                  orientation="horizontal"
                  completeIcon={completeIcon}
                  activeIcon={activeIcon}
                  emptyState={emptySteps}
                />
              ) : null}
              <div className="flex flex-col items-center gap-6">
                {brandNode}
                <div className="w-full max-w-md">{cardForm}</div>
                {footerNode}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-12">
            <div className="flex flex-col gap-6">
              {brandNode}
              {mediaCard ? splitCard : cardForm}
              {footerNode}
            </div>
            {hasSteps ? sideSteps : null}
          </div>
        )}
      </Container>
    </Section>
  )
}

export { Multistep }
export type { MultistepLayout, MultistepProps }
