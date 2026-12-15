import type * as React from 'react'
import type { BlockAction } from '../../types'

type ProductSwatchTone = 'background' | 'foreground' | 'primary' | 'secondary'

type ProductSwatch = {
  label: string
  tone?: ProductSwatchTone
}

type ProductItem = {
  id?: string
  name: string
  category?: string
  description?: string
  price: string
  compareAtPrice?: string
  badge?: string
  rating?: React.ReactNode
  swatches?: ProductSwatch[]
  image?: React.ReactNode
  href?: string
  action?: BlockAction
}

type ProductCardVariant = 'default' | 'plain' | 'centered' | 'detailed'

export type {
  ProductCardVariant,
  ProductItem,
  ProductSwatch,
  ProductSwatchTone,
}
