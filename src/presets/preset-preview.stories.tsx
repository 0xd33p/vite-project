import preview from '../../.storybook/preview'
import { expect } from 'storybook/test'
import { PresetPreview } from './preset-preview'

const meta = preview.meta({
  component: PresetPreview,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
})

export const Default = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    await expect(
      canvas.getByRole('heading', { name: 'Preset preview' }),
    ).toBeVisible()
    const preview = canvasElement.querySelector('[data-slot="preset-preview"]')
    await expect(preview?.getAttribute('data-style')).toMatch(
      /^(maia|nova|vega|lyra|mira|luma|sera|rhea)$/,
    )

    const generalTab = canvas.getByRole('tab', { name: 'General' })
    await expect(generalTab).toHaveAttribute('aria-selected', 'true')
    await userEvent.click(canvas.getByRole('tab', { name: 'Billing' }))
    await expect(generalTab).toHaveAttribute('aria-selected', 'false')
    await expect(canvas.getByText('Plan and invoices')).toBeVisible()
    await userEvent.click(generalTab)
    await expect(generalTab).toHaveAttribute('aria-selected', 'true')

    const digestSwitch = canvas.getByRole('switch', { name: 'Weekly digest' })
    await expect(digestSwitch).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(digestSwitch)
    await expect(digestSwitch).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(digestSwitch)
    await expect(digestSwitch).toHaveAttribute('aria-checked', 'true')
  },
})
