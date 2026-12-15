import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { Newsletter } from './newsletter'
import {
  newsletterCopy,
  newsletterPoints,
  phoneMedia,
  pointIcon,
  submitIcon,
} from './newsletter.fixtures'
import { dashboardMedia } from './newsletter-dashboard.fixtures'
import {
  expectBleedMedia,
  expectCenteredLayout,
  expectContainedMedia,
  expectInlineLayout,
  expectPoints,
  expectStackedLayout,
} from './newsletter-play'

const submitSpy = fn()
const splitSubmitSpy = fn()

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
    submitIcon,
    note: 'Unsubscribe at any time. We never share your address.',
    layout: 'stacked',
    surface: 'plain',
    mediaStyle: 'contained',
  },
})

export const Default = meta.story({
  args: {
    onSubmit: submitSpy,
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    submitSpy.mockClear()
    expectStackedLayout(canvasElement)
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
    layout: 'centered',
    surface: 'card',
    consentLabel: 'Send me product updates and release notes',
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    expectCenteredLayout(canvasElement, 'card')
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
  play: async ({ canvasElement }) => {
    expect(
      canvasElement.querySelector('[data-slot="newsletter-note"]'),
    ).toBeNull()
  },
})

export const SplitWithMedia = meta.story({
  name: 'Split With Media',
  args: {
    ...newsletterCopy,
    layout: 'split',
    title: 'Stay Ahead with Acme AI',
    onSubmit: splitSubmitSpy,
    media: phoneMedia,
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    splitSubmitSpy.mockClear()
    await expect(
      canvas.getByRole('img', { name: 'Acme AI mobile dashboard preview' }),
    ).toBeVisible()
    expectContainedMedia(canvasElement)
    const input = canvas.getByLabelText('Email address')
    await expect(input).toHaveAttribute('placeholder', 'email@example.com')
    const submit = canvas.getByRole('button', { name: 'Subscribe' })
    expect(submit.querySelector('svg')).toBeTruthy()
    await userEvent.type(input, 'maya@northstar.dev')
    await userEvent.click(submit)
    await expect(splitSubmitSpy).toHaveBeenCalledWith({
      email: 'maya@northstar.dev',
      consent: false,
    })
  },
})

export const SplitWithChecklist = meta.story({
  name: 'Split With Checklist',
  args: {
    ...newsletterCopy,
    layout: 'split',
    description: 'All this, straight to your inbox',
    points: newsletterPoints,
    pointIcon,
    media: dashboardMedia,
    mediaStyle: 'bleed',
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(
      canvas.getByRole('img', {
        name: 'Acme Inc. finance dashboard preview',
      }),
    ).toBeVisible()
    expectPoints(canvasElement, 3)
    expectBleedMedia(canvasElement)
  },
})

export const Inline = meta.story({
  args: {
    ...newsletterCopy,
    layout: 'inline',
  },
  play: async ({ canvasElement }) => {
    expectInlineLayout(canvasElement, false)
  },
})

export const Centered = meta.story({
  args: {
    ...newsletterCopy,
    layout: 'centered',
    note: 'We respect your privacy. No spam, ever. Unsubscribe anytime.',
  },
  play: async ({ canvasElement }) => {
    expectCenteredLayout(canvasElement, 'plain')
  },
})

export const BoxedInline = meta.story({
  name: 'Boxed Inline',
  args: {
    ...newsletterCopy,
    layout: 'inline',
    surface: 'card',
  },
  play: async ({ canvasElement }) => {
    expectInlineLayout(canvasElement, true)
  },
})

export const WithoutDescription = meta.story({
  name: 'Without Description',
  args: {
    description: undefined,
  },
  play: async ({ canvasElement }) => {
    expectStackedLayout(canvasElement)
    expect(
      canvasElement.querySelector('[data-slot="newsletter-header"] p'),
    ).toBeNull()
  },
})

export const LongContent = meta.story({
  name: 'Long Content',
  args: {
    title:
      'Get product updates, accessibility notes, and release highlights in your inbox',
    description:
      'One short email each month with new blocks, accessibility notes, release highlights, and practical guidance for teams building consistent interfaces across large products.',
    note: 'Unsubscribe at any time. We never share your address with partners or use it for anything other than this newsletter.',
    consentLabel:
      'Send me product updates, accessibility notes, and occasional release announcements',
  },
})
