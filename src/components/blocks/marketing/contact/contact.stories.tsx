import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { Contact } from './contact'
import {
  avatars,
  baseForm,
  channels,
  contactMap,
  mediaPlaceholder,
  photoMedia,
  placeholderForm,
  portraitMedia,
  supportForm,
  videoPreview,
} from './contact.fixtures'
import {
  expectBookingLayout,
  expectCardChannels,
  expectCardForm,
  expectCenteredHeader,
  expectMediaAspect,
  expectPlainChannels,
  expectSplitForm,
} from './contact-play'

const submitSpy = fn()
const channelClick = fn()
const cardActionClick = fn()
const form = { ...baseForm, onSubmit: submitSpy }

const meta = preview.meta({
  title: 'Blocks/Marketing/Contact/Contact',
  component: Contact,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Contact us',
    title: 'Let’s Talk',
    description:
      'Have questions about Acme AI? Our team is here to help you get the answers you need.',
    layout: 'form',
    form,
    formSurface: 'plain',
    channelVariant: 'plain',
    mediaSurface: 'muted',
  },
})

export const Default = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    submitSpy.mockClear()
    expectCenteredHeader(canvasElement)
    const firstName = canvas.getByLabelText('First name')
    await expect(firstName).toBeVisible()
    await expect(firstName).toHaveAttribute('placeholder', 'Maya')
    await userEvent.type(firstName, 'Maya')
    await userEvent.type(canvas.getByLabelText('Last name'), 'Chen')
    await userEvent.type(canvas.getByLabelText('Email'), 'maya@northstar.dev')
    await userEvent.type(canvas.getByLabelText('Phone'), '555-0134')
    await userEvent.type(
      canvas.getByLabelText('Message'),
      'I would like a walkthrough.',
    )
    await userEvent.click(
      canvas.getByRole('checkbox', { name: /privacy policy/i }),
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Send message' }))
    await expect(submitSpy).toHaveBeenCalledOnce()
    await expect(submitSpy).toHaveBeenCalledWith({
      firstName: 'Maya',
      lastName: 'Chen',
      email: 'maya@northstar.dev',
      phone: '555-0134',
      message: 'I would like a walkthrough.',
      consent: true,
    })
  },
})

export const PlaceholderForm = meta.story({
  name: 'Placeholder Form',
  args: { form: placeholderForm },
  play: async ({ canvas, canvasElement }) => {
    expectCenteredHeader(canvasElement)
    const firstName = canvas.getByLabelText('First name')
    await expect(firstName).toHaveAttribute('placeholder', 'First name')
    const labels = canvasElement.querySelectorAll('label')
    expect(labels[0]?.className).toContain('sr-only')
    expect(
      canvasElement.querySelector('[data-slot="contact-form-panel"]'),
    ).toBeNull()
  },
})

export const CardForm = meta.story({
  name: 'Card Form',
  args: { form: placeholderForm, formSurface: 'card' },
  play: async ({ canvasElement }) => {
    expectCenteredHeader(canvasElement)
    expectCardForm(canvasElement)
  },
})

export const SplitWithMedia = meta.story({
  name: 'Split With Media',
  args: {
    layout: 'split',
    form: placeholderForm,
    media: portraitMedia,
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(
      canvas.getByRole('img', { name: 'Contact team portrait' }),
    ).toBeVisible()
    expectSplitForm(canvasElement)
  },
})

export const Channels = meta.story({
  args: {
    layout: 'channels',
    form: undefined,
    title: 'Let’s Connect',
    channels,
  },
  render: (args) => (
    <Contact
      {...args}
      channels={args.channels?.map((channel, index) =>
        index === 0
          ? {
              ...channel,
              action: {
                ...channel.action,
                onClick: (event) => {
                  event.preventDefault()
                  channelClick(event)
                },
              },
            }
          : channel,
      )}
    />
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    expectCenteredHeader(canvasElement)
    expectPlainChannels(canvasElement)
    const email = canvas.getByRole('link', { name: 'email@example.com' })
    channelClick.mockClear()
    await expect(email).toHaveAttribute('href', 'mailto:email@example.com')
    await expect(
      canvas.getByRole('link', { name: '(123) 456-7890' }),
    ).toHaveAttribute('href', 'tel:+11234567890')
    await userEvent.click(email)
    await expect(channelClick).toHaveBeenCalledOnce()
  },
})

export const MapChannels = meta.story({
  name: 'Map Channels',
  args: {
    layout: 'channels',
    form: undefined,
    title: 'Let’s Connect',
    channels,
    media: contactMap,
    mediaSurface: 'plain',
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('img', { name: 'World map' })).toBeVisible()
    expectPlainChannels(canvasElement)
    expect(
      canvasElement.querySelector('[data-slot="contact-media"]'),
    ).toHaveAttribute('data-surface', 'plain')
  },
})

export const MediaChannels = meta.story({
  name: 'Media Channels',
  args: {
    layout: 'channels',
    form: undefined,
    title: 'Let’s Connect',
    channels,
    media: mediaPlaceholder,
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(
      canvas.getByRole('img', { name: 'Contact media placeholder' }),
    ).toBeVisible()
    expectMediaAspect(canvasElement, 21 / 9)
    expectPlainChannels(canvasElement)
  },
})

export const PhotoChannels = meta.story({
  name: 'Photo Channels',
  args: {
    layout: 'channels',
    form: undefined,
    title: 'Let’s Connect',
    channels,
    media: photoMedia,
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(
      canvas.getByRole('img', { name: 'Workspace photo' }),
    ).toBeVisible()
    expectMediaAspect(canvasElement, 21 / 9)
    expectPlainChannels(canvasElement)
  },
})

export const ChannelCards = meta.story({
  name: 'Channel Cards',
  args: {
    layout: 'channels',
    form: undefined,
    title: 'Let’s Connect',
    channels,
    channelVariant: 'cards',
    media: photoMedia,
  },
  play: async ({ canvasElement }) => {
    expectMediaAspect(canvasElement, 21 / 9)
    expectCardChannels(canvasElement)
  },
})

export const ContactCard = meta.story({
  name: 'Contact Card',
  args: {
    layout: 'card',
    form: undefined,
    eyebrow: undefined,
    title: 'Want to know more?',
    description: 'Our team is here to help you get the answers you need.',
    avatars,
    action: { label: 'Get in touch', href: '#contact' },
  },
  render: (args) => (
    <Contact
      {...args}
      action={
        args.action
          ? {
              ...args.action,
              onClick: (event) => {
                event.preventDefault()
                cardActionClick(event)
              },
            }
          : undefined
      }
    />
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    const card = canvasElement.querySelector<HTMLElement>(
      '[data-slot="contact-card"]',
    )
    expect(card).toBeTruthy()
    expect(getComputedStyle(card!).boxShadow).not.toBe('none')
    expect(
      canvasElement.querySelector('[data-slot="contact-avatars"]'),
    ).toBeVisible()
    const action = canvas.getByRole('link', { name: 'Get in touch' })
    cardActionClick.mockClear()
    await expect(action).toHaveAttribute('href', '#contact')
    await userEvent.click(action)
    await expect(cardActionClick).toHaveBeenCalledOnce()
  },
})

export const BookACall = meta.story({
  name: 'Book A Call',
  args: {
    layout: 'booking',
    form: undefined,
    eyebrow: undefined,
    title: 'Book a call',
    description:
      'Have questions about Acme AI? Our team is here to help you get the answers you need.',
    media: videoPreview,
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(
      canvas.getByRole('heading', { name: 'Book a call' }),
    ).toBeVisible()
    await expect(
      canvas.getByRole('img', { name: 'Video call preview' }),
    ).toBeVisible()
    expectBookingLayout(canvasElement)
  },
})

export const SupportForm = meta.story({
  name: 'Support Form',
  args: {
    eyebrow: 'Support',
    title: 'Need Help? We’re Here to Help',
    description:
      'Our support team is available to assist you with any questions or issues you may have.',
    form: supportForm,
  },
  play: async ({ canvas, canvasElement }) => {
    expectCenteredHeader(canvasElement)
    const name = canvas.getByLabelText('Name')
    await expect(name).toHaveValue('Joe Smith')
    await expect(canvas.getByLabelText('Email')).toHaveValue('joe@example.com')
    await expect(canvas.getByLabelText('Message')).toHaveValue(
      'Hi, this is my message',
    )
    const labels = canvasElement.querySelectorAll('label')
    expect(labels[0]?.className).not.toContain('sr-only')
  },
})

export const WithoutDescription = meta.story({
  name: 'Without Description',
  args: { description: undefined },
  play: async ({ canvasElement }) => {
    expectCenteredHeader(canvasElement)
    expect(
      canvasElement.querySelector('[data-slot="contact-header"] p'),
    ).toBeNull()
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    layout: 'channels',
    form: undefined,
    channels: [],
  },
  render: (args) => (
    <Contact
      {...args}
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No contact channels configured</EmptyTitle>
            <EmptyDescription>
              Add email, phone, or chat details to help visitors reach you.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      }
    />
  ),
  play: async ({ canvas, canvasElement }) => {
    await expect(
      canvas.getByText('No contact channels configured'),
    ).toBeVisible()
    expect(
      canvasElement.querySelector('[data-slot="contact-channels"]'),
    ).toBeNull()
  },
})

export const LongContent = meta.story({
  name: 'Long Content',
  args: {
    title: 'Need help? We are here to help with any product question.',
    description:
      'Reach out about onboarding, billing, security reviews, accessibility requests, or partnership opportunities. Our support team responds within one business day.',
    form: {
      ...form,
      messageLabel: 'How can our team help your organization?',
      messagePlaceholder:
        'Share the details of your request, including timelines and any tools you already use.',
    },
  },
})
