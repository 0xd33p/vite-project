import type * as React from 'react'
import type { BlockAction } from '../../types'

type ContactField = {
  name: string
  label: string
  type?: 'text' | 'email' | 'tel'
  placeholder?: string
  defaultValue?: string
  autoComplete?: string
  required?: boolean
  half?: boolean
}

type ContactFormValues = {
  [field: string]: string | boolean
  consent: boolean
}

type ContactFormConfig = {
  fields: ContactField[]
  messageLabel: string
  messagePlaceholder?: string
  messageDefaultValue?: string
  messageRequired?: boolean
  consentLabel: string
  consentRequired?: boolean
  submitLabel: string
  fieldLabelMode?: 'visible' | 'placeholder'
  onSubmit?: (values: ContactFormValues) => void
}

type ContactChannel = {
  icon?: React.ReactNode
  title: string
  description?: string
  action: BlockAction
}

type ContactLayout = 'form' | 'split' | 'channels' | 'booking' | 'card'

type ContactProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  eyebrow?: string
  title: string
  description?: string
  layout?: ContactLayout
  form?: ContactFormConfig
  formSurface?: 'plain' | 'card'
  channels?: ContactChannel[]
  channelVariant?: 'plain' | 'cards'
  media?: React.ReactNode
  mediaSurface?: 'muted' | 'plain'
  avatars?: React.ReactNode
  action?: BlockAction
  emptyState?: React.ReactNode
}

export type {
  ContactChannel,
  ContactField,
  ContactFormConfig,
  ContactFormValues,
  ContactLayout,
  ContactProps,
}
