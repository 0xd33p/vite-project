import type * as React from 'react'
import type { BlockAction } from '../../types'

type BannerLayout = 'inline' | 'centered' | 'strip'
type BannerSurface = 'plain' | 'card'
type BannerVariant = 'default' | 'muted' | 'accent'
type BannerAlign = 'start' | 'center'

type BannerAction = BlockAction & {
  icon?: React.ReactNode
}

type BannerForm = {
  inputLabel: string
  placeholder: string
  submitLabel: string
  submitIcon?: React.ReactNode
  onSubmit: (email: string) => void
}

type BannerDismiss = {
  label: string
  icon?: React.ReactNode
  onClick: () => void
}

type BannerProps = Omit<
  React.ComponentProps<'section'>,
  'title' | 'children'
> & {
  icon?: React.ReactNode
  title?: string
  description?: React.ReactNode
  action?: BannerAction
  secondaryAction?: BannerAction
  tertiaryAction?: BannerAction
  form?: BannerForm
  dismiss?: BannerDismiss
  layout?: BannerLayout
  surface?: BannerSurface
  align?: BannerAlign
  variant?: BannerVariant
}

export type {
  BannerAction,
  BannerAlign,
  BannerDismiss,
  BannerForm,
  BannerLayout,
  BannerProps,
  BannerSurface,
  BannerVariant,
}
