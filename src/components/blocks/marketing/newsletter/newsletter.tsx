import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { NewsletterForm } from './newsletter-form'
import type { NewsletterFormValues } from './newsletter-form'

type NewsletterLayout = 'stacked' | 'split' | 'inline' | 'centered'

type NewsletterProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  eyebrow?: string
  title: string
  description?: string
  points?: string[]
  pointIcon?: React.ReactNode
  inputLabel: string
  placeholder: string
  submitLabel: string
  submitIcon?: React.ReactNode
  fieldLabelMode?: 'visible' | 'placeholder'
  note?: string
  consentLabel?: string
  consentRequired?: boolean
  onSubmit?: (values: NewsletterFormValues) => void
  layout?: NewsletterLayout
  surface?: 'plain' | 'card'
  media?: React.ReactNode
  mediaStyle?: 'contained' | 'bleed'
}

function NewsletterPoints({
  points,
  icon,
  className,
}: {
  points: string[]
  icon?: React.ReactNode
  className?: string
}) {
  return (
    <ul
      data-slot="newsletter-points"
      className={cn('flex flex-col gap-3', className)}
    >
      {points.map((point, index) => (
        <li
          key={`${point}-${index}`}
          className="flex items-center gap-3 text-base text-foreground"
        >
          {icon ? (
            <span
              aria-hidden="true"
              className="inline-flex shrink-0 items-center justify-center [&_svg:not([class*='size-'])]:size-5"
            >
              {icon}
            </span>
          ) : null}
          <span>{point}</span>
        </li>
      ))}
    </ul>
  )
}

function Newsletter({
  className,
  eyebrow,
  title,
  description,
  points = [],
  pointIcon,
  inputLabel,
  placeholder,
  submitLabel,
  submitIcon,
  fieldLabelMode = 'visible',
  note,
  consentLabel,
  consentRequired = false,
  onSubmit,
  layout = 'stacked',
  surface = 'plain',
  media,
  mediaStyle = 'contained',
  ...props
}: NewsletterProps) {
  const { Badge, Card, CardContent } = React.useContext(BlockUiContext)
  const split = layout === 'split'
  const inline = layout === 'inline'
  const centered = layout === 'centered'
  const cardSurface = surface === 'card'
  const bleed = split && Boolean(media) && mediaStyle === 'bleed'

  const header = (
    <div
      data-slot="newsletter-header"
      className={cn(
        'flex flex-col gap-3',
        centered && 'mx-auto items-center text-center',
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
    </div>
  )

  const form = (formClassName?: string, align?: 'start' | 'center' | 'end') => (
    <NewsletterForm
      inputLabel={inputLabel}
      placeholder={placeholder}
      submitLabel={submitLabel}
      submitIcon={submitIcon}
      fieldLabelMode={fieldLabelMode}
      note={note}
      consentLabel={consentLabel}
      consentRequired={consentRequired}
      align={align}
      className={formClassName}
      onSubmit={onSubmit}
    />
  )

  const mediaNode = media ? (
    <div
      data-slot="newsletter-media"
      data-media-style={mediaStyle}
      className={cn(
        'w-full',
        mediaStyle === 'bleed'
          ? 'lg:w-[calc(100%+2rem)] xl:w-[calc(100%+2rem+(100vw-72rem)/2)]'
          : 'mx-auto max-w-md',
      )}
    >
      {media}
    </div>
  ) : null

  const pointsNode = points.length ? (
    <NewsletterPoints points={points} icon={pointIcon} />
  ) : null

  const body = inline ? (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
      <div
        data-slot="newsletter-content"
        className="flex max-w-xl flex-col gap-4"
      >
        {header}
        {pointsNode}
      </div>
      <div
        data-slot="newsletter-form-panel"
        className="w-full lg:max-w-sm lg:shrink-0"
      >
        {form(undefined, cardSurface ? 'end' : 'start')}
      </div>
    </div>
  ) : split ? (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div data-slot="newsletter-content" className="flex flex-col gap-5">
        {header}
        {pointsNode}
        {form('mt-1 max-w-md')}
      </div>
      {mediaNode}
    </div>
  ) : centered ? (
    <div
      data-slot="newsletter-content"
      className="flex flex-col items-center gap-4 text-center"
    >
      {header}
      {pointsNode}
      {form('mx-auto mt-2 max-w-sm', 'center')}
    </div>
  ) : (
    <div data-slot="newsletter-content" className="flex flex-col gap-4">
      {header}
      {pointsNode}
      {form('mt-2 max-w-xl')}
    </div>
  )

  return (
    <Section
      data-slot="newsletter"
      data-layout={layout}
      data-surface={surface}
      data-media-style={mediaStyle}
      className={cn(bleed && 'overflow-hidden', className)}
      {...props}
    >
      <Container>
        {cardSurface ? (
          <Card data-slot="newsletter-card" className="gap-0 bg-muted/40 py-0">
            <CardContent className="px-6 py-8 sm:px-10 sm:py-10">
              {body}
            </CardContent>
          </Card>
        ) : (
          body
        )}
      </Container>
    </Section>
  )
}

export { Newsletter }
export type { NewsletterFormValues, NewsletterLayout, NewsletterProps }
