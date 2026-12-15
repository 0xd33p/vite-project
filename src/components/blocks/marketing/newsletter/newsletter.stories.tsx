import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { Newsletter } from './newsletter'

const submitSpy = fn()

const meta = preview.meta({
  title: 'Blocks/Marketing/Newsletter Signup/Newsletter',
  component: Newsletter,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Newsletter',
    title: 'Get product updates in your inbox',
    description:
      'One short email each month with new blocks, accessibility notes, and release highlights.',
    inputLabel: 'Email address',
    placeholder: 'you@company.com',
    submitLabel: 'Subscribe',
    note: 'Unsubscribe at any time. We never share your address.',
    variant: 'default',
  },
})

export const Default = meta.story({
  args: {
    onSubmit: submitSpy,
  },
  play: async ({ canvas, userEvent }) => {
    submitSpy.mockClear()
    const input = canvas.getByLabelText('Email address')
    await userEvent.type(input, 'maya@northstar.dev')
    await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }))
    await expect(submitSpy).toHaveBeenCalledWith({
      email: 'maya@northstar.dev',
      consent: false,
    })
  },
})

export const Accent = meta.story({
  args: {
    variant: 'accent',
    consentLabel: 'Send me product updates and release notes',
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Email address')
    const submit = canvas.getByRole('button', { name: 'Subscribe' })
    await userEvent.type(input, 'not-an-email')
    await userEvent.click(submit)
    await expect(input).toBeInvalid()
  },
})

export const WithConsent = meta.story({
  args: {
    onSubmit: submitSpy,
    consentLabel: 'Send me product updates and release notes',
  },
  play: async ({ canvas, userEvent }) => {
    submitSpy.mockClear()
    const consent = canvas.getByRole('checkbox', {
      name: /send me product updates/i,
    })
    await expect(consent).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(consent)
    await expect(consent).toHaveAttribute('aria-checked', 'true')
    await userEvent.type(
      canvas.getByLabelText('Email address'),
      'team@atlas.io',
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }))
    await expect(submitSpy).toHaveBeenCalledWith({
      email: 'team@atlas.io',
      consent: true,
    })
  },
})

export const WithoutNote = meta.story({
  args: {
    note: undefined,
  },
})
