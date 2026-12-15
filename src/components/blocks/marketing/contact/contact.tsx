import * as React from 'react'
import { cn } from 'cn'
import { BlockUiContext } from '@/components/block-ui-context'
import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { ContactCard } from './contact-card'
import { ContactChannels } from './contact-channels'
import { ContactForm } from './contact-form'
import type { ContactProps } from './contact-types'

function Contact({
  className,
  eyebrow,
  title,
  description,
  layout = 'form',
  form,
  formSurface = 'plain',
  channels = [],
  channelVariant = 'cards',
  media,
  mediaSurface = 'muted',
  avatars,
  action,
  emptyState,
  ...props
}: ContactProps) {
  const { Badge, Card } = React.useContext(BlockUiContext)
  const split = layout === 'split'
  const channelsLayout = layout === 'channels'
  const booking = layout === 'booking'
  const cardLayout = layout === 'card'
  const centeredHeader = !split && !booking

  const header = (
    <div
      data-slot="contact-header"
      className={cn(
        'flex max-w-2xl flex-col gap-3',
        centeredHeader && 'mx-auto items-center text-center',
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

  const formContent = form ? (
    formSurface === 'card' ? (
      <Card
        size="sm"
        data-slot="contact-form-panel"
        className="mx-auto w-full max-w-lg gap-0 px-5 py-5"
      >
        <ContactForm form={form} />
      </Card>
    ) : (
      <ContactForm form={form} />
    )
  ) : (
    emptyState
  )

  const mediaNode = media ? (
    <div
      data-slot="contact-media"
      data-surface={mediaSurface}
      className={cn(
        'w-full overflow-hidden',
        mediaSurface === 'plain'
          ? '[&_img]:h-auto [&_img]:w-full'
          : cn(
              'rounded-2xl bg-muted [&_img]:size-full [&_img]:object-cover',
              split
                ? 'aspect-[4/5]'
                : booking
                  ? 'aspect-[2/1]'
                  : 'aspect-[21/9]',
            ),
      )}
    >
      {media}
    </div>
  ) : null

  const channelsContent =
    channels.length === 0 ? (
      emptyState
    ) : (
      <ContactChannels channels={channels} variant={channelVariant} />
    )

  return (
    <Section
      data-slot="contact"
      data-layout={layout}
      data-form-surface={formSurface}
      data-channel-variant={channelVariant}
      data-media-surface={mediaSurface}
      className={className}
      {...props}
    >
      <Container>
        {cardLayout ? (
          <ContactCard avatars={avatars} action={action}>
            {header}
          </ContactCard>
        ) : split ? (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start lg:gap-16">
            <div data-slot="contact-content" className="flex flex-col gap-8">
              {header}
              {formContent}
            </div>
            {mediaNode}
          </div>
        ) : booking ? (
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.5fr)] lg:gap-12">
            {header}
            {mediaNode ?? emptyState}
          </div>
        ) : (
          <div
            data-slot="contact-content"
            className="flex flex-col gap-10 md:gap-12"
          >
            {header}
            {mediaNode}
            {channelsLayout ? channelsContent : formContent}
          </div>
        )}
      </Container>
    </Section>
  )
}

export { Contact }
export type {
  ContactChannel,
  ContactField,
  ContactFormConfig,
  ContactFormValues,
  ContactLayout,
  ContactProps,
} from './contact-types'
