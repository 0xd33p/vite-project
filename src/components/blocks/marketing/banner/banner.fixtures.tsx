import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowRight01Icon,
  Cancel01Icon,
  InformationCircleIcon,
  Mail01Icon,
  SparklesIcon,
} from '@hugeicons/core-free-icons'
import type { BannerDismiss } from './banner-types'

const dismissIcon = <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} />
const mailIcon = <HugeiconsIcon icon={Mail01Icon} strokeWidth={2} />
const sparklesIcon = <HugeiconsIcon icon={SparklesIcon} strokeWidth={2} />
const infoIcon = <HugeiconsIcon icon={InformationCircleIcon} strokeWidth={2} />
const arrowRightIcon = <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />

const newsletterBannerCopy = {
  icon: mailIcon,
  title: 'Stay in the loop',
  description:
    'Get insights, product updates, and productivity tips straight to your inbox.',
  form: {
    inputLabel: 'Email address',
    placeholder: 'Enter your email',
    submitLabel: 'Subscribe',
    submitIcon: mailIcon,
  },
  dismiss: {
    label: 'Dismiss newsletter banner',
    icon: dismissIcon,
  },
}

const announcementBannerCopy = {
  icon: sparklesIcon,
  title: 'New from Acme Inc: AI Productivity Suite',
  secondaryAction: { label: 'Explore The Update', href: '#update' },
  action: { label: 'Try It Now', href: '#try' },
  dismiss: {
    label: 'Dismiss announcement',
    icon: dismissIcon,
  },
}

const cookieBannerCopy = {
  icon: infoIcon,
  description:
    'Acme Inc. uses cookies to improve your experience. By using our site, you agree to our cookie policy.',
  tertiaryAction: { label: 'Preferences', href: '#preferences' },
  secondaryAction: { label: 'Decline', href: '#decline' },
  action: { label: 'Accept All', href: '#accept' },
  dismiss: {
    label: 'Dismiss cookie banner',
    icon: dismissIcon,
  },
}

const stripBannerCopy = {
  title: 'New from Acme Inc: AI Productivity Suite.',
  action: { label: 'Check it out', href: '#productivity-suite' },
  dismiss: {
    label: 'Dismiss announcement',
    icon: dismissIcon,
  },
}

const hiringBannerCopy = {
  title: "We're hiring!",
  action: {
    label: 'See open roles and apply today',
    href: '#careers',
    icon: arrowRightIcon,
  },
}

function dismissWith(
  onClick: () => void,
  label = 'Dismiss announcement',
): BannerDismiss {
  return { label, icon: dismissIcon, onClick }
}

function newsletterArgs(
  onSubmit: (email: string) => void,
  onDismiss: () => void,
) {
  return {
    icon: newsletterBannerCopy.icon,
    title: newsletterBannerCopy.title,
    description: newsletterBannerCopy.description,
    form: { ...newsletterBannerCopy.form, onSubmit },
    dismiss: dismissWith(onDismiss, 'Dismiss newsletter banner'),
  }
}

function announcementArgs(onDismiss: () => void) {
  return {
    ...announcementBannerCopy,
    description: undefined,
    dismiss: dismissWith(onDismiss),
  }
}

function cookieArgs(onDismiss: () => void) {
  return {
    ...cookieBannerCopy,
    title: undefined,
    dismiss: dismissWith(onDismiss, 'Dismiss cookie banner'),
  }
}

function stripArgs(onDismiss: () => void) {
  return {
    ...stripBannerCopy,
    icon: undefined,
    description: undefined,
    dismiss: dismissWith(onDismiss),
  }
}

function darkStripArgs() {
  return {
    ...hiringBannerCopy,
    icon: undefined,
    description: undefined,
    layout: 'strip' as const,
    variant: 'accent' as const,
    align: 'center' as const,
  }
}

function longContentArgs(onDismiss: () => void) {
  return {
    title:
      'Our biggest release of the year is here with shared workspaces, smarter automations, and new review tools',
    description:
      'Everything in the suite is available today for existing teams, with migration guides, live onboarding sessions, and updated documentation for every workflow.',
    action: { label: 'Read the full release notes', href: '#release' },
    secondaryAction: { label: 'Book a walkthrough', href: '#demo' },
    dismiss: dismissWith(onDismiss, 'Dismiss release banner'),
  }
}

export {
  announcementArgs,
  announcementBannerCopy,
  cookieArgs,
  cookieBannerCopy,
  darkStripArgs,
  dismissIcon,
  dismissWith,
  hiringBannerCopy,
  infoIcon,
  longContentArgs,
  newsletterArgs,
  newsletterBannerCopy,
  sparklesIcon,
  stripArgs,
  stripBannerCopy,
}
