import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import type {
  BannerAction,
  BannerDismiss,
  BannerForm,
  BannerVariant,
} from './banner-types'

type ButtonVariant = 'default' | 'secondary' | 'outline' | 'ghost' | 'link'

function BannerActionIcon({ icon }: { icon?: React.ReactNode }) {
  if (!icon) {
    return null
  }
  return (
    <span
      data-slot="banner-action-icon"
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center [&_svg:not([class*='size-'])]:size-4"
    >
      {icon}
    </span>
  )
}

type BannerActionsProps = {
  action?: BannerAction
  secondaryAction?: BannerAction
  tertiaryAction?: BannerAction
  layout: 'inline' | 'centered'
  variant: BannerVariant
}

function BannerActions({
  action,
  secondaryAction,
  tertiaryAction,
  layout,
  variant,
}: BannerActionsProps) {
  const { buttonVariants } = React.useContext(BlockUiContext)
  if (!action && !secondaryAction && !tertiaryAction) {
    return null
  }
  const accent = variant === 'accent'
  const centered = layout === 'centered'
  const secondaryVariant: ButtonVariant =
    centered && !accent ? 'outline' : 'secondary'
  const primaryVariant: ButtonVariant = centered
    ? accent
      ? 'secondary'
      : 'link'
    : accent
      ? 'secondary'
      : 'default'
  const tertiaryVariant: ButtonVariant = 'ghost'

  const renderAction = (
    item: BannerAction,
    kind: 'tertiary' | 'secondary' | 'primary',
    actionVariant: ButtonVariant,
  ) => (
    <a
      key={kind}
      data-slot="banner-action"
      data-action={kind}
      href={item.href}
      onClick={item.onClick}
      className={buttonVariants({
        size: 'sm',
        variant: actionVariant,
        className: cn(
          centered && kind === 'primary' && !accent && 'h-auto px-0',
          accent &&
            actionVariant === 'ghost' &&
            'text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground',
        ),
      })}
    >
      <BannerActionIcon icon={item.icon} />
      {item.label}
    </a>
  )

  return (
    <div
      data-slot="banner-actions"
      className={cn(
        'flex flex-wrap items-center gap-2 sm:gap-4',
        centered && 'justify-center',
      )}
    >
      {tertiaryAction
        ? renderAction(tertiaryAction, 'tertiary', tertiaryVariant)
        : null}
      {secondaryAction
        ? renderAction(secondaryAction, 'secondary', secondaryVariant)
        : null}
      {action ? renderAction(action, 'primary', primaryVariant) : null}
    </div>
  )
}

function BannerForm({
  form,
  variant,
}: {
  form: BannerForm
  variant: BannerVariant
}) {
  const { Button, Input, Label } = React.useContext(BlockUiContext)
  const inputId = React.useId()
  const accent = variant === 'accent'

  return (
    <form
      data-slot="banner-form"
      className="flex min-w-0 flex-1 items-center gap-2 sm:w-auto sm:flex-none"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        form.onSubmit(String(data.get('email') ?? ''))
      }}
    >
      <Label htmlFor={inputId} className="sr-only">
        {form.inputLabel}
      </Label>
      <Input
        id={inputId}
        name="email"
        type="email"
        required
        placeholder={form.placeholder}
        className="h-8 min-w-0 flex-1 sm:w-56 sm:flex-none"
      />
      <Button
        type="submit"
        size="sm"
        variant={accent ? 'secondary' : 'default'}
        className="shrink-0"
      >
        {form.submitIcon ? (
          <span
            data-slot="banner-submit-icon"
            aria-hidden="true"
            className="inline-flex items-center justify-center [&_svg:not([class*='size-'])]:size-4"
          >
            {form.submitIcon}
          </span>
        ) : null}
        {form.submitLabel}
      </Button>
    </form>
  )
}

function BannerDismissButton({
  dismiss,
  variant,
  tone = 'default',
  className,
}: {
  dismiss: BannerDismiss
  variant: BannerVariant
  tone?: 'default' | 'muted'
  className?: string
}) {
  const { Button } = React.useContext(BlockUiContext)
  const accent = variant === 'accent'

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      data-slot="banner-dismiss"
      aria-label={dismiss.label}
      onClick={dismiss.onClick}
      className={cn(
        "size-6 shrink-0 [&_svg:not([class*='size-'])]:size-4",
        accent
          ? 'text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground'
          : tone === 'muted' && 'text-muted-foreground hover:text-foreground',
        className,
      )}
    >
      {dismiss.icon}
    </Button>
  )
}

export { BannerActionIcon, BannerActions, BannerDismissButton, BannerForm }
