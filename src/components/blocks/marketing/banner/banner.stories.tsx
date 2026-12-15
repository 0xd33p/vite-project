import preview from '../../../../../.storybook/preview'
import { expect, fn } from 'storybook/test'
import { Banner } from './banner'
import {
  announcementArgs,
  cookieArgs,
  darkStripArgs,
  dismissWith,
  infoIcon,
  longContentArgs,
  newsletterArgs,
  sparklesIcon,
  stripArgs,
  stripBannerCopy,
} from './banner.fixtures'
import {
  expectActionOrder,
  expectCookieActions,
  expectCookieDescriptionLines,
  expectInlineLayout,
  expectNewsletterForm,
  expectStripLayout,
  getSlot,
} from './banner-play'

const submitSpy = fn()
const boxedSubmitSpy = fn()
const dismissSpy = fn()
const boxedDismissSpy = fn()
const announcementDismissSpy = fn()
const boxedAnnouncementDismissSpy = fn()
const cookieDismissSpy = fn()
const boxedCookieDismissSpy = fn()
const stripDismissSpy = fn()
const boxedStripDismissSpy = fn()
const mutedStripDismissSpy = fn()

const meta = preview.meta({
  title: 'Blocks/Marketing/Banners/Banner',
  component: Banner,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    icon: sparklesIcon,
    title: 'New from Acme Inc: AI Productivity Suite',
    description:
      'Plan, write, and organize your work with one shared workspace.',
    layout: 'inline',
    surface: 'plain',
    align: 'start',
    variant: 'default',
  },
})

export const Default = meta.story({
  args: {
    action: { label: 'Explore the update', href: '#updates' },
    secondaryAction: { label: 'Buy now', href: '#pricing' },
    dismiss: dismissWith(dismissSpy),
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    expectInlineLayout(canvasElement, false)
    const link = canvas.getByRole('link', { name: 'Explore the update' })
    const dismiss = canvas.getByRole('button', {
      name: 'Dismiss announcement',
    })
    dismissSpy.mockClear()
    await expect(link).toHaveAttribute('href', '#updates')
    await userEvent.click(dismiss)
    await expect(dismissSpy).toHaveBeenCalledOnce()
  },
})

export const Centered = meta.story({
  args: {
    layout: 'centered',
    title: 'We are hiring across design and engineering',
    description: 'Join a remote team building tools for product teams.',
    action: { label: 'View open roles', href: '#careers' },
  },
  play: async ({ canvas, canvasElement }) => {
    const copy = getSlot(canvasElement, 'banner-copy')
    expect(copy).toBeTruthy()
    expect(getComputedStyle(copy!).textAlign).toBe('center')
    await expect(
      canvas.getByRole('link', { name: 'View open roles' }),
    ).toHaveAttribute('href', '#careers')
  },
})

export const Muted = meta.story({
  args: {
    variant: 'muted',
    title: 'Free shipping on annual plans this week',
    action: { label: 'Claim offer', href: '#offer' },
  },
  play: async ({ canvas, canvasElement }) => {
    const banner = getSlot(canvasElement, 'banner')
    expect(getComputedStyle(banner!).backgroundColor).not.toBe(
      'rgba(0, 0, 0, 0)',
    )
    await expect(
      canvas.getByRole('link', { name: 'Claim offer' }),
    ).toHaveAttribute('href', '#offer')
  },
})

export const Accent = meta.story({
  args: {
    variant: 'accent',
    layout: 'centered',
    title: 'Acme AI is now generally available',
    action: { label: 'Read the launch post', href: '#launch' },
  },
  play: async ({ canvas, canvasElement }) => {
    const banner = getSlot(canvasElement, 'banner')
    expect(getComputedStyle(banner!).backgroundColor).not.toBe(
      'rgba(0, 0, 0, 0)',
    )
    await expect(
      canvas.getByRole('link', { name: 'Read the launch post' }),
    ).toHaveAttribute('href', '#launch')
  },
})

export const InlineNewsletter = meta.story({
  name: 'Inline Newsletter',
  args: newsletterArgs(submitSpy, dismissSpy),
  play: async ({ canvas, canvasElement, userEvent }) => {
    submitSpy.mockClear()
    dismissSpy.mockClear()
    expectInlineLayout(canvasElement, false)
    expectNewsletterForm(canvasElement)
    const input = canvas.getByLabelText('Email address')
    await expect(input).toHaveAttribute('placeholder', 'Enter your email')
    await userEvent.type(input, 'maya@northstar.dev')
    await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }))
    await expect(submitSpy).toHaveBeenCalledWith('maya@northstar.dev')
    await userEvent.click(
      canvas.getByRole('button', { name: 'Dismiss newsletter banner' }),
    )
    await expect(dismissSpy).toHaveBeenCalledOnce()
  },
})

export const BoxedNewsletter = meta.story({
  name: 'Boxed Newsletter',
  args: {
    ...newsletterArgs(boxedSubmitSpy, boxedDismissSpy),
    surface: 'card',
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    boxedSubmitSpy.mockClear()
    boxedDismissSpy.mockClear()
    expectInlineLayout(canvasElement, true)
    expectNewsletterForm(canvasElement)
    const input = canvas.getByLabelText('Email address')
    await userEvent.type(input, 'team@atlas.io')
    await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }))
    await expect(boxedSubmitSpy).toHaveBeenCalledWith('team@atlas.io')
    await userEvent.click(
      canvas.getByRole('button', { name: 'Dismiss newsletter banner' }),
    )
    await expect(boxedDismissSpy).toHaveBeenCalledOnce()
  },
})

export const InlineAnnouncement = meta.story({
  name: 'Inline Announcement',
  args: announcementArgs(announcementDismissSpy),
  play: async ({ canvas, canvasElement, userEvent }) => {
    announcementDismissSpy.mockClear()
    expectInlineLayout(canvasElement, false)
    const actions = expectActionOrder(canvasElement, [
      {
        kind: 'secondary',
        label: 'Explore The Update',
        href: '#update',
      },
      { kind: 'primary', label: 'Try It Now', href: '#try' },
    ])
    expect(getComputedStyle(actions[0]!).borderTopColor).toBe(
      'rgba(0, 0, 0, 0)',
    )
    expect(getSlot(canvasElement, 'banner-description')).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Dismiss announcement' }),
    )
    await expect(announcementDismissSpy).toHaveBeenCalledOnce()
  },
})

export const BoxedAnnouncement = meta.story({
  name: 'Boxed Announcement',
  args: {
    ...announcementArgs(boxedAnnouncementDismissSpy),
    surface: 'card',
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    boxedAnnouncementDismissSpy.mockClear()
    expectInlineLayout(canvasElement, true)
    expectActionOrder(canvasElement, [
      {
        kind: 'secondary',
        label: 'Explore The Update',
        href: '#update',
      },
      { kind: 'primary', label: 'Try It Now', href: '#try' },
    ])
    expect(getSlot(canvasElement, 'banner-description')).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Dismiss announcement' }),
    )
    await expect(boxedAnnouncementDismissSpy).toHaveBeenCalledOnce()
  },
})

export const InlineCookie = meta.story({
  name: 'Inline Cookie',
  args: cookieArgs(cookieDismissSpy),
  play: async ({ canvas, canvasElement, userEvent }) => {
    cookieDismissSpy.mockClear()
    expectInlineLayout(canvasElement, false)
    expectCookieActions(canvasElement)
    expectCookieDescriptionLines(canvasElement, false)
    expect(getSlot(canvasElement, 'banner-title')).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Dismiss cookie banner' }),
    )
    await expect(cookieDismissSpy).toHaveBeenCalledOnce()
  },
})

export const BoxedCookie = meta.story({
  name: 'Boxed Cookie',
  args: {
    ...cookieArgs(boxedCookieDismissSpy),
    surface: 'card',
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    boxedCookieDismissSpy.mockClear()
    expectInlineLayout(canvasElement, true)
    expectCookieActions(canvasElement)
    expectCookieDescriptionLines(canvasElement, true)
    expect(getSlot(canvasElement, 'banner-title')).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', { name: 'Dismiss cookie banner' }),
    )
    await expect(boxedCookieDismissSpy).toHaveBeenCalledOnce()
  },
})

export const BoxedStrip = meta.story({
  name: 'Boxed Strip',
  args: {
    ...stripArgs(boxedStripDismissSpy),
    layout: 'strip',
    surface: 'card',
    align: 'center',
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    boxedStripDismissSpy.mockClear()
    expectStripLayout(canvasElement, {
      boxed: true,
      align: 'center',
      underlined: true,
      dismiss: true,
      actionLabel: 'Check it out',
      actionHref: '#productivity-suite',
    })
    await userEvent.click(
      canvas.getByRole('button', { name: 'Dismiss announcement' }),
    )
    await expect(boxedStripDismissSpy).toHaveBeenCalledOnce()
  },
})

export const PlainStrip = meta.story({
  name: 'Plain Strip',
  args: {
    ...stripArgs(stripDismissSpy),
    layout: 'strip',
    align: 'start',
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    stripDismissSpy.mockClear()
    expectStripLayout(canvasElement, {
      boxed: false,
      align: 'start',
      underlined: true,
      dismiss: true,
      actionLabel: 'Check it out',
      actionHref: '#productivity-suite',
    })
    await userEvent.click(
      canvas.getByRole('button', { name: 'Dismiss announcement' }),
    )
    await expect(stripDismissSpy).toHaveBeenCalledOnce()
  },
})

export const DarkStrip = meta.story({
  name: 'Dark Strip',
  args: darkStripArgs(),
  play: async ({ canvasElement }) => {
    expectStripLayout(canvasElement, {
      boxed: false,
      align: 'center',
      underlined: false,
      fullBleed: true,
      accent: true,
      actionLabel: 'See open roles and apply today',
      actionHref: '#careers',
      actionIcon: true,
    })
  },
})

export const MutedStrip = meta.story({
  name: 'Muted Strip',
  args: {
    icon: infoIcon,
    title: stripBannerCopy.title,
    description: undefined,
    action: stripBannerCopy.action,
    layout: 'strip',
    variant: 'muted',
    align: 'start',
    dismiss: dismissWith(mutedStripDismissSpy),
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    mutedStripDismissSpy.mockClear()
    expectStripLayout(canvasElement, {
      boxed: false,
      align: 'start',
      underlined: true,
      fullBleed: true,
      icon: true,
      dismiss: true,
      actionLabel: 'Check it out',
      actionHref: '#productivity-suite',
    })
    await userEvent.click(
      canvas.getByRole('button', { name: 'Dismiss announcement' }),
    )
    await expect(mutedStripDismissSpy).toHaveBeenCalledOnce()
  },
})

export const WithoutDescription = meta.story({
  name: 'Without Description',
  args: {
    description: undefined,
    title: 'Scheduled maintenance this Sunday',
    action: { label: 'View status', href: '#status' },
  },
  play: async ({ canvas, canvasElement }) => {
    expectInlineLayout(canvasElement, false)
    expect(getSlot(canvasElement, 'banner-description')).toBeNull()
    await expect(
      canvas.getByRole('link', { name: 'View status' }),
    ).toHaveAttribute('href', '#status')
  },
})

export const WithoutActions = meta.story({
  name: 'Without Actions',
  args: {
    title: 'Scheduled maintenance this Sunday',
    description: 'Dashboards will be read-only from 02:00 to 04:00 UTC.',
    action: undefined,
    secondaryAction: undefined,
    dismiss: undefined,
  },
  play: async ({ canvasElement }) => {
    expect(getSlot(canvasElement, 'banner-actions')).toBeNull()
    expect(getSlot(canvasElement, 'banner-form')).toBeNull()
    expect(getSlot(canvasElement, 'banner-dismiss')).toBeNull()
    expect(getSlot(canvasElement, 'banner-description')?.textContent).toContain(
      'read-only',
    )
  },
})

export const LongContent = meta.story({
  name: 'Long Content',
  args: longContentArgs(dismissSpy),
  play: async ({ canvasElement }) => {
    expectInlineLayout(canvasElement, false)
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(
      window.innerWidth + 1,
    )
  },
})
