import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'

type InlineCtaForm = {
  inputLabel: string
  inputPlaceholder: string
  inputType?: React.HTMLInputTypeAttribute
  inputName?: string
  submitLabel: string
  onSubmit?: React.FormEventHandler<HTMLFormElement>
}

type InlineCtaProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  eyebrow?: string
  title: string
  description?: string
  layout?: 'stacked' | 'split' | 'form'
  media?: React.ReactNode
  primaryAction?: BlockAction
  secondaryAction?: BlockAction
  form?: InlineCtaForm
}

function InlineCta({
  className,
  eyebrow,
  title,
  description,
  layout = 'stacked',
  media,
  primaryAction,
  secondaryAction,
  form,
  ...props
}: InlineCtaProps) {
  const { Badge, Button, buttonVariants, Card, Input } =
    React.useContext(BlockUiContext)
  const hasActions = Boolean(primaryAction || secondaryAction)
  const hasMedia = layout === 'split' && Boolean(media)

  return (
    <Section
      data-slot="inline-cta"
      data-layout={layout}
      className={className}
      {...props}
    >
      <Container>
        <Card
          data-slot="inline-cta-card"
          className={cn(
            'gap-0 py-0',
            hasMedia &&
              'md:grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]',
          )}
        >
          {hasMedia ? (
            <div
              data-slot="inline-cta-media"
              className="relative min-h-56 overflow-hidden bg-muted md:h-full [&_img]:absolute [&_img]:inset-0 [&_img]:size-full [&_img]:object-cover"
            >
              {media}
            </div>
          ) : null}

          <div
            data-slot="inline-cta-content"
            className="flex flex-col gap-4 px-6 py-6"
          >
            <div className="flex flex-col gap-2">
              {eyebrow ? (
                <div>
                  <Badge variant="secondary">{eyebrow}</Badge>
                </div>
              ) : null}
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                {title}
              </h2>
              {description ? (
                <p className="max-w-xl text-muted-foreground">{description}</p>
              ) : null}
            </div>

            {layout === 'form' && form ? (
              <form
                data-slot="inline-cta-form"
                className="flex flex-col gap-2 sm:flex-row"
                onSubmit={(event) => {
                  event.preventDefault()
                  form.onSubmit?.(event)
                }}
              >
                <Input
                  aria-label={form.inputLabel}
                  name={form.inputName}
                  type={form.inputType ?? 'text'}
                  placeholder={form.inputPlaceholder}
                  className="sm:flex-1"
                />
                <Button type="submit" className="sm:shrink-0">
                  {form.submitLabel}
                </Button>
              </form>
            ) : null}

            {hasActions ? (
              <div
                data-slot="inline-cta-actions"
                className="flex flex-wrap items-center gap-2"
              >
                {secondaryAction ? (
                  <a
                    href={secondaryAction.href}
                    onClick={secondaryAction.onClick}
                    className={buttonVariants({ variant: 'outline' })}
                  >
                    {secondaryAction.label}
                  </a>
                ) : null}
                {primaryAction ? (
                  <a
                    href={primaryAction.href}
                    onClick={primaryAction.onClick}
                    className={buttonVariants()}
                  >
                    {primaryAction.label}
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </Card>
      </Container>
    </Section>
  )
}

export { InlineCta }
export type { InlineCtaForm, InlineCtaProps }
