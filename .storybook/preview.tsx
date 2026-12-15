import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import addonThemes, { withThemeByClassName } from '@storybook/addon-themes'
import { definePreview } from '@storybook/react-vite'
import type { Decorator } from '@storybook/react-vite'
import '../src/index.css'
import './themes/presets.css'

const withThemePreset: Decorator = (Story, context) => {
  const preset = context.globals.themePreset
  const root = document.documentElement

  if (typeof preset === 'string' && preset !== 'current') {
    root.dataset.themePreset = preset
  } else {
    delete root.dataset.themePreset
  }

  return <Story />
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
          { value: 'current', title: 'Maia · Neutral' },
          { value: 'blue', title: 'Maia · Blue' },
          { value: 'green', title: 'Maia · Green' },
          { value: 'rose', title: 'Maia · Rose' },
          { value: 'amber', title: 'Maia · Amber' },
          { value: 'violet', title: 'Maia · Violet' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    themePreset: 'current',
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
