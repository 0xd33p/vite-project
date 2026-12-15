import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'

type BannerForm = {
  inputLabel: string
  placeholder: string
  submitLabel: string
  onSubmit: (email: string) => void
}

type BannerDismiss = {
  label: string
  icon?: React.ReactNode
  onClick: () => void
}

const bannerVariants = cva('', {
  variants: {
    variant: {
      default: '',
      muted: 'bg-muted/40',
      accent: 'bg-primary text-primary-foreground',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

type BannerProps = Omit<React.ComponentProps<'section'>, 'title' | 'children'> &
  VariantProps<typeof bannerVariants> & {
    icon?: React.ReactNode
    title: string
    description?: React.ReactNode
    action?: BlockAction
    secondaryAction?: BlockAction
    form?: BannerForm
    dismiss?: BannerDismiss
    layout?: 'inline' | 'centered'
  }

function Banner({
  className,
  icon,
  title,
  description,
  action,
  secondaryAction,
  form,
  dismiss,
  layout = 'inline',
  variant = 'default',
  ...props
}: BannerProps) {
  const { Button, Input, Label, buttonVariants } =
    React.useContext(BlockUiContext)
  const inputId = React.useId()
  const accent = variant === 'accent'
  const centered = layout === 'centered'

  const copy = (
    <div
      className={cn(
        'flex flex-col gap-0.5',
        centered && 'items-center text-center',
      )}
    >
      <h2 className="font-heading text-sm font-medium tracking-tight">
        {title}
      </h2>
      {description ? (
        <div
          className={cn(
            'text-sm',
            accent ? 'text-primary-foreground/80' : 'text-muted-foreground',
          )}
        >
          {description}
        </div>
      ) : null}
    </div>
  )

  const actions =
    action || secondaryAction ? (
      <div
        className={cn(
          'flex flex-wrap items-center gap-2',
          centered && 'justify-center',
        )}
      >
        {action ? (
          <a
            href={action.href}
            onClick={action.onClick}
            className={buttonVariants({
              size: 'sm',
              variant: accent ? 'secondary' : centered ? 'link' : 'default',
              className: centered && !accent ? 'h-auto px-0' : undefined,
            })}
          >
            {action.label}
          </a>
        ) : null}
        {secondaryAction ? (
          <a
            href={secondaryAction.href}
            onClick={secondaryAction.onClick}
            className={buttonVariants({
              size: 'sm',
              variant: accent ? 'secondary' : 'outline',
            })}
          >
            {secondaryAction.label}
          </a>
        ) : null}
      </div>
    ) : null

  const formContent = form ? (
    <form
      data-slot="banner-form"
      className="flex w-full items-end gap-2 sm:w-auto"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        form.onSubmit(String(data.get('email') ?? ''))
      }}
    >
      <div className="grid flex-1 gap-1.5 sm:flex-none">
        <Label htmlFor={inputId} className="sr-only">
          {form.inputLabel}
        </Label>
        <Input
          id={inputId}
          name="email"
          type="email"
          required
          placeholder={form.placeholder}
          className="h-8 sm:w-56"
        />
      </div>
      <Button
        type="submit"
        size="sm"
        variant={accent ? 'secondary' : 'default'}
        className="shrink-0"
      >
        {form.submitLabel}
      </Button>
    </form>
  ) : null

  const dismissButton = dismiss ? (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      aria-label={dismiss.label}
      onClick={dismiss.onClick}
      className={cn(accent && 'hover:bg-primary-foreground/10')}
    >
      {dismiss.icon}
    </Button>
  ) : null

  return (
    <Section
      data-slot="banner"
      data-layout={layout}
      data-variant={variant}
      spacing="none"
      className={cn(bannerVariants({ variant }), className)}
      {...props}
    >
      <Container>
        {centered ? (
          <div className="relative flex flex-col items-center gap-2 py-3 pr-10 text-center">
            <div className="flex flex-col items-center gap-2">
              {icon ? (
                <span
                  data-slot="banner-icon"
                  aria-hidden="true"
                  className={cn(
                    "flex size-8 items-center justify-center rounded-lg [&_svg:not([class*='size-'])]:size-4",
                    accent
                      ? 'bg-primary-foreground/10 text-primary-foreground'
                      : 'bg-muted text-foreground',
                  )}
                >
                  {icon}
                </span>
              ) : null}
              {copy}
            </div>
            {actions}
            {formContent}
            {dismissButton ? (
              <div className="absolute top-1/2 right-0 -translate-y-1/2">
                {dismissButton}
              </div>
            ) : null}
          </div>
        ) : (
          <div className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3 sm:items-center">
              {icon ? (
                <span
                  data-slot="banner-icon"
                  aria-hidden="true"
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-lg [&_svg:not([class*='size-'])]:size-4",
                    accent
                      ? 'bg-primary-foreground/10 text-primary-foreground'
                      : 'bg-muted text-foreground',
                  )}
                >
                  {icon}
                </span>
              ) : null}
              {copy}
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:justify-end">
              {actions}
              {formContent}
              {dismissButton}
            </div>
          </div>
        )}
      </Container>
    </Section>
  )
}

export { Banner, bannerVariants }
export type { BannerDismiss, BannerForm, BannerProps }
