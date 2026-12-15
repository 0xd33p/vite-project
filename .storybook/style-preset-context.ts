import { createContext } from 'react'

export const stylePresets = [
  'maia',
  'nova',
  'vega',
  'lyra',
  'mira',
  'luma',
  'sera',
  'rhea',
] as const

export type StylePreset = (typeof stylePresets)[number]

export const StylePresetContext = createContext<StylePreset>('maia')
