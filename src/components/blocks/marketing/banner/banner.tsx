import * as React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import {
  BannerActions,
  BannerDismissButton,
  BannerForm,
} from './banner-actions'
import { BannerCopy, BannerIcon, BannerStripContent } from './banner-content'
import type { BannerProps } from './banner-types'

const bannerVariants = cva('', {
  variants: {
    variant: {
      default: '',
      muted: 'bg-muted',
      accent: 'bg-primary text-primary-foreground',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

function Banner({
  className,
  icon,
  title,
  description,
  action,
  secondaryAction,
  tertiaryAction,
  form,
  dismiss,
  layout = 'inline',
  surface = 'plain',
  align = 'start',
  variant = 'default',
  ...props
}: BannerProps) {
  const { Card, CardContent } = React.useContext(BlockUiContext)
  const accent = variant === 'accent'
  const centered = layout === 'centered'
  const strip = layout === 'strip'
  const cardSurface = surface === 'card'
  const hasActions = Boolean(action || secondaryAction || tertiaryAction)

  const body = strip ? (
    <div
      data-slot="banner-strip-row"
      className="flex w-full items-center gap-4"
    >
      <BannerStripContent
        icon={icon}
        title={title}
        description={description}
        action={action}
        variant={variant}
        align={align}
      />
      {dismiss ? (
        <BannerDismissButton
          dismiss={dismiss}
          variant={variant}
          tone={accent ? 'default' : 'muted'}
        />
      ) : null}
    </div>
  ) : centered ? (
    <div
      className={cn(
        'relative flex flex-col items-center gap-2 text-center',
        dismiss && 'pr-10',
      )}
    >
      <div className={cn('flex flex-col items-center', icon && 'gap-3')}>
        <BannerIcon icon={icon} variant={variant} />
        <BannerCopy
          title={title}
          description={description}
          variant={variant}
          centered
        />
      </div>
      <BannerActions
        action={action}
        secondaryAction={secondaryAction}
        tertiaryAction={tertiaryAction}
        layout="centered"
        variant={variant}
      />
      {form ? (
        <div className="flex w-full justify-center">
          <BannerForm form={form} variant={variant} />
        </div>
      ) : null}
      {dismiss ? (
        <div className="absolute top-1/2 right-0 -translate-y-1/2">
          <BannerDismissButton dismiss={dismiss} variant={variant} />
        </div>
      ) : null}
    </div>
  ) : (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <div
        data-slot="banner-leading"
        className="flex min-w-0 items-start gap-4 sm:items-center"
      >
        <BannerIcon icon={icon} variant={variant} />
        <BannerCopy
          title={title}
          description={description}
          variant={variant}
          className={cn(cardSurface && 'max-w-xl')}
        />
      </div>
      <div
        data-slot="banner-controls"
        className="flex flex-wrap items-center gap-2 sm:justify-end sm:gap-4"
      >
        {hasActions ? (
          <BannerActions
            action={action}
            secondaryAction={secondaryAction}
            tertiaryAction={tertiaryAction}
            layout="inline"
            variant={variant}
          />
        ) : null}
        {form ? <BannerForm form={form} variant={variant} /> : null}
        {dismiss ? (
          <BannerDismissButton
            dismiss={dismiss}
            variant={variant}
            className="ml-auto sm:ml-0"
          />
        ) : null}
      </div>
    </div>
  )

  return (
    <Section
      data-slot="banner"
      data-layout={layout}
      data-surface={surface}
      data-variant={variant}
      data-align={strip ? align : undefined}
      spacing="none"
      className={cn(
        bannerVariants({ variant }),
        'py-4',
        strip && accent && 'py-3',
        className,
      )}
      {...props}
    >
      <Container size="wide">
        {cardSurface ? (
          <Card
            data-slot="banner-card"
            className={cn(
              'gap-0 py-0',
              accent &&
                'bg-primary text-primary-foreground ring-primary-foreground/15',
            )}
          >
            <CardContent className="px-4 py-4">{body}</CardContent>
          </Card>
        ) : (
          body
        )}
      </Container>
    </Section>
  )
}

export { Banner, bannerVariants }
export type {
  BannerAction,
  BannerAlign,
  BannerDismiss,
  BannerForm,
  BannerLayout,
  BannerProps,
  BannerSurface,
  BannerVariant,
} from './banner-types'
