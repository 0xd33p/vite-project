import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'

type NewsletterFormValues = {
  email: string
  consent: boolean
}

type NewsletterFormProps = {
  inputLabel: string
  placeholder: string
  submitLabel: string
  submitIcon?: React.ReactNode
  fieldLabelMode?: 'visible' | 'placeholder'
  note?: string
  consentLabel?: string
  consentRequired?: boolean
  align?: 'start' | 'center' | 'end'
  className?: string
  onSubmit?: (values: NewsletterFormValues) => void
}

function NewsletterForm({
  inputLabel,
  placeholder,
  submitLabel,
  submitIcon,
  fieldLabelMode = 'visible',
  note,
  consentLabel,
  consentRequired = false,
  align = 'start',
  className,
  onSubmit,
}: NewsletterFormProps) {
  const { Button, Checkbox, Input, Label } = React.useContext(BlockUiContext)
  const inputId = React.useId()
  const consentId = React.useId()
  const placeholderLabels = fieldLabelMode === 'placeholder'

  return (
    <form
      data-slot="newsletter-form"
      data-label-mode={fieldLabelMode}
      data-align={align}
      className={cn('flex w-full flex-col gap-3', className)}
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        onSubmit?.({
          email: String(data.get('email') ?? ''),
          consent: data.get('consent') === 'on',
        })
      }}
    >
      <div className="grid gap-2 text-left">
        <Label
          htmlFor={inputId}
          className={placeholderLabels ? 'sr-only' : undefined}
        >
          {inputLabel}
        </Label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            id={inputId}
            name="email"
            type="email"
            required
            placeholder={placeholder}
          />
          <Button type="submit" className="sm:shrink-0">
            {submitIcon ? (
              <span
                aria-hidden="true"
                data-icon="inline-start"
                className="inline-flex [&_svg:not([class*='size-'])]:size-4"
              >
                {submitIcon}
              </span>
            ) : null}
            {submitLabel}
          </Button>
        </div>
      </div>
      {consentLabel ? (
        <div
          className={cn(
            'flex items-center gap-2 text-left',
            align === 'center' && 'justify-center text-center',
          )}
        >
          <Checkbox id={consentId} name="consent" required={consentRequired} />
          <Label htmlFor={consentId} className="font-normal">
            {consentLabel}
          </Label>
        </div>
      ) : null}
      {note ? (
        <p
          data-slot="newsletter-note"
          className={cn(
            'text-xs text-muted-foreground',
            align === 'center' && 'text-center',
            align === 'end' && 'text-right',
          )}
        >
          {note}
        </p>
      ) : null}
    </form>
  )
}

export { NewsletterForm }
export type { NewsletterFormProps, NewsletterFormValues }
