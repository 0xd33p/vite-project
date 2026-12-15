import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import addonThemes, { withThemeByClassName } from '@storybook/addon-themes'
import { definePreview } from '@storybook/react-vite'
import type { Decorator } from '@storybook/react-vite'
import '../src/index.css'
import { BlockUiContext } from '../src/components/block-ui-context'
import { styleUi } from '../src/presets/style-ui'
import {
  StylePresetContext,
  stylePresets,
  type StylePreset,
} from './style-preset-context'
import './themes/presets.css'

function isStylePreset(value: unknown): value is StylePreset {
  return (
    typeof value === 'string' &&
    (stylePresets as readonly string[]).includes(value)
  )
}

const withThemePreset: Decorator = (Story, context) => {
  const preset = context.globals.themePreset
  const styleGlobal = context.globals.stylePreset
  const stylePreset: StylePreset = isStylePreset(styleGlobal)
    ? styleGlobal
    : 'maia'
  const root = document.documentElement

  if (typeof preset === 'string' && preset !== 'current') {
    root.dataset.themePreset = preset
  } else {
    delete root.dataset.themePreset
  }
  root.dataset.stylePreset = stylePreset

  return (
    <StylePresetContext.Provider value={stylePreset}>
      <BlockUiContext.Provider value={styleUi[stylePreset]}>
        <Story />
      </BlockUiContext.Provider>
    </StylePresetContext.Provider>
  )
}

export default definePreview({
  addons: [addonDocs(), addonA11y(), addonThemes()],
  decorators: [
    withThemeByClassName({
      themes: {
        Light: '',
        Dark: 'dark',
      },
      defaultTheme: 'Light',
    }),
    withThemePreset,
  ],
  globalTypes: {
    themePreset: {
      description: 'shadcn token preset',
      toolbar: {
        title: 'Preset',
        icon: 'paintbrush',
        items: [
          { value: 'current', title: 'Neutral' },
          { value: 'blue', title: 'Blue' },
          { value: 'green', title: 'Green' },
          { value: 'rose', title: 'Rose' },
          { value: 'amber', title: 'Amber' },
          { value: 'violet', title: 'Violet' },
        ],
        dynamicTitle: true,
      },
    },
    stylePreset: {
      description: 'shadcn component style',
      toolbar: {
        title: 'Style',
        icon: 'component',
        items: [
          { value: 'maia', title: 'Maia' },
          { value: 'nova', title: 'Nova' },
          { value: 'vega', title: 'Vega' },
          { value: 'lyra', title: 'Lyra' },
          { value: 'mira', title: 'Mira' },
          { value: 'luma', title: 'Luma' },
          { value: 'sera', title: 'Sera' },
          { value: 'rhea', title: 'Rhea' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    themePreset: 'current',
    stylePreset: 'maia',
  },
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
})
