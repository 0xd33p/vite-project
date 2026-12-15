import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'

type NewsletterProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  eyebrow?: string
  title: string
  description?: string
  inputLabel: string
  placeholder: string
  submitLabel: string
  note?: string
  consentLabel?: string
  consentRequired?: boolean
  onSubmit?: (values: { email: string; consent: boolean }) => void
  variant?: 'default' | 'accent'
}

function Newsletter({
  className,
  eyebrow,
  title,
  description,
  inputLabel,
  placeholder,
  submitLabel,
  note,
  consentLabel,
  consentRequired = false,
  onSubmit,
  variant = 'default',
  ...props
}: NewsletterProps) {
  const { Badge, Button, Card, CardContent, Checkbox, Input, Label } =
    React.useContext(BlockUiContext)
  const inputId = React.useId()
  const consentId = React.useId()
  const accent = variant === 'accent'

  const content = (
    <div
      className={cn(
        'flex flex-col gap-4',
        accent && 'items-center text-center',
      )}
    >
      {eyebrow ? <Badge variant="secondary">{eyebrow}</Badge> : null}
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="max-w-xl text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}

      <form
        data-slot="newsletter-form"
        className={cn(
          'mt-2 flex w-full max-w-xl flex-col gap-3',
          accent && 'mx-auto',
        )}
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
          <Label htmlFor={inputId}>{inputLabel}</Label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              id={inputId}
              name="email"
              type="email"
              required
              placeholder={placeholder}
            />
            <Button type="submit" className="sm:shrink-0">
              {submitLabel}
            </Button>
          </div>
        </div>
        {consentLabel ? (
          <div className="flex items-center gap-2 text-left">
            <Checkbox
              id={consentId}
              name="consent"
              required={consentRequired}
            />
            <Label htmlFor={consentId} className="font-normal">
              {consentLabel}
            </Label>
          </div>
        ) : null}
        {note ? <p className="text-xs text-muted-foreground">{note}</p> : null}
      </form>
    </div>
  )

  return (
    <Section
      data-slot="newsletter"
      data-variant={variant}
      className={className}
      {...props}
    >
      <Container>
        {accent ? (
          <Card className="bg-muted/40">
            <CardContent>{content}</CardContent>
          </Card>
        ) : (
          content
        )}
      </Container>
    </Section>
  )
}

export { Newsletter }
export type { NewsletterProps }
