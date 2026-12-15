import type * as React from 'react'

export type BlockAction = {
  label: string
  href: string
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
}

export type FeatureItem = {
  title: string
  description: string
  icon?: React.ReactNode
  media?: React.ReactNode
  points?: string[]
  action?: BlockAction
  secondaryAction?: BlockAction
}
