import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import type { BlockAction } from '../../types'
import { ContactForm, type ContactFormConfig } from './contact-form'

type ContactChannel = {
  icon?: React.ReactNode
  title: string
  description?: string
  action: BlockAction
}

type ContactProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  eyebrow?: string
  title: string
  description?: string
  layout?: 'form' | 'split' | 'channels'
  form?: ContactFormConfig
  channels?: ContactChannel[]
  media?: React.ReactNode
  emptyState?: React.ReactNode
}

function Contact({
  className,
  eyebrow,
  title,
  description,
  layout = 'form',
  form,
  channels = [],
  media,
  emptyState,
  ...props
}: ContactProps) {
  const { Badge, Card, CardContent, buttonVariants } =
    React.useContext(BlockUiContext)
  const split = layout === 'split'
  const channelsLayout = layout === 'channels'

  const header = (
    <div
      className={cn(
        'flex max-w-2xl flex-col gap-3',
        !split && 'mx-auto items-center text-center',
      )}
    >
      {eyebrow ? <Badge variant="secondary">{eyebrow}</Badge> : null}
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-muted-foreground sm:text-lg">{description}</p>
      ) : null}
    </div>
  )

  const formContent = form ? <ContactForm form={form} /> : emptyState

  const channelGrid = (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {channels.map((channel, index) => (
        <Card
          key={`${channel.title}-${index}`}
          size="sm"
          data-slot="contact-channel"
          className="h-full"
        >
          <CardContent className="flex h-full flex-col gap-2">
            {channel.icon ? (
              <span
                data-slot="contact-channel-icon"
                aria-hidden="true"
                className="mb-1 flex size-10 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-5"
              >
                {channel.icon}
              </span>
            ) : null}
            <h3 className="font-heading text-base font-medium tracking-tight">
              {channel.title}
            </h3>
            {channel.description ? (
              <p className="text-sm text-muted-foreground">
                {channel.description}
              </p>
            ) : null}
            <a
              href={channel.action.href}
              onClick={channel.action.onClick}
              className={buttonVariants({
                variant: 'link',
                size: 'sm',
                className: 'mt-auto h-auto w-fit px-0',
              })}
            >
              {channel.action.label}
            </a>
          </CardContent>
        </Card>
      ))}
    </div>
  )

  return (
    <Section
      data-slot="contact"
      data-layout={layout}
      className={className}
      {...props}
    >
      <Container>
        {split ? (
          <div
            className={cn(
              'grid gap-10',
              media && 'lg:grid-cols-2 lg:items-start lg:gap-12',
            )}
          >
            <div className="flex flex-col gap-8">
              {header}
              {formContent}
            </div>
            {media ? (
              <div
                data-slot="contact-media"
                className="min-h-80 w-full overflow-hidden rounded-2xl bg-muted [&_img]:size-full [&_img]:object-cover"
              >
                {media}
              </div>
            ) : null}
          </div>
        ) : (
          <div className="flex flex-col gap-10">
            {header}
            {media ? (
              <div
                data-slot="contact-media"
                className="aspect-[21/9] w-full overflow-hidden rounded-2xl bg-muted [&_img]:size-full [&_img]:object-cover"
              >
                {media}
              </div>
            ) : null}
            {channelsLayout ? (
              channels.length === 0 ? (
                emptyState
              ) : (
                channelGrid
              )
            ) : (
              <div className="mx-auto w-full max-w-xl">{formContent}</div>
            )}
          </div>
        )}
      </Container>
    </Section>
  )
}

export { Contact }
export type { ContactChannel, ContactProps }
export type {
  ContactField,
  ContactFormConfig,
  ContactFormValues,
} from './contact-form'
