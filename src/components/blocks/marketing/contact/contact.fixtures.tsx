import { HugeiconsIcon } from '@hugeicons/react'
import {
  Call02Icon,
  Image01Icon,
  Mail01Icon,
  MapPinIcon,
  Message01Icon,
  PlayIcon,
  UserIcon,
} from '@hugeicons/core-free-icons'
import { Avatar, AvatarFallback, AvatarGroup } from '@/components/ui/avatar'
import { worldMap } from '../world-map.fixtures'
import type { ContactChannel, ContactFormConfig } from './contact-types'

const baseForm: ContactFormConfig = {
  fields: [
    {
      name: 'firstName',
      label: 'First name',
      placeholder: 'Maya',
      autoComplete: 'given-name',
      required: true,
      half: true,
    },
    {
      name: 'lastName',
      label: 'Last name',
      placeholder: 'Chen',
      autoComplete: 'family-name',
      required: true,
      half: true,
    },
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      placeholder: 'maya@company.com',
      autoComplete: 'email',
      required: true,
    },
    {
      name: 'phone',
      label: 'Phone',
      type: 'tel',
      placeholder: '(123) 456-7890',
      autoComplete: 'tel',
    },
  ],
  messageLabel: 'Message',
  messagePlaceholder: 'Tell us how we can help',
  messageRequired: true,
  consentLabel: 'You agree to our simple Privacy Policy',
  consentRequired: true,
  submitLabel: 'Send message',
}

const placeholderForm: ContactFormConfig = {
  fields: [
    {
      name: 'firstName',
      label: 'First name',
      autoComplete: 'given-name',
      required: true,
      half: true,
    },
    {
      name: 'lastName',
      label: 'Last name',
      autoComplete: 'family-name',
      required: true,
      half: true,
    },
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      autoComplete: 'email',
      required: true,
    },
    {
      name: 'phone',
      label: 'Phone',
      type: 'tel',
      autoComplete: 'tel',
    },
  ],
  messageLabel: 'Message',
  messageRequired: true,
  consentLabel: 'You agree to our simple Privacy Policy',
  consentRequired: true,
  submitLabel: 'Send message',
  fieldLabelMode: 'placeholder',
}

const supportForm: ContactFormConfig = {
  fields: [
    {
      name: 'name',
      label: 'Name',
      defaultValue: 'Joe Smith',
      autoComplete: 'name',
      required: true,
    },
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      defaultValue: 'joe@example.com',
      autoComplete: 'email',
      required: true,
    },
  ],
  messageLabel: 'Message',
  messageDefaultValue: 'Hi, this is my message',
  messageRequired: true,
  consentLabel: 'You agree to our simple Privacy Policy',
  consentRequired: true,
  submitLabel: 'Send message',
}

const channels: ContactChannel[] = [
  {
    icon: <HugeiconsIcon icon={Mail01Icon} strokeWidth={2} />,
    title: 'Email',
    description: 'Send us an email',
    action: { label: 'email@example.com', href: 'mailto:email@example.com' },
  },
  {
    icon: <HugeiconsIcon icon={Call02Icon} strokeWidth={2} />,
    title: 'Phone',
    description: 'Available for calls from 9 AM to 5 PM',
    action: { label: '(123) 456-7890', href: 'tel:+11234567890' },
  },
  {
    icon: <HugeiconsIcon icon={Message01Icon} strokeWidth={2} />,
    title: 'Live Chat',
    description: 'Chat with us for immediate assistance',
    action: { label: 'www.example.com/chat', href: '#chat' },
  },
]

const portraitMedia = (
  <div
    role="img"
    aria-label="Contact team portrait"
    className="flex size-full items-center justify-center bg-gradient-to-br from-muted via-secondary to-muted text-muted-foreground"
  >
    <HugeiconsIcon icon={UserIcon} strokeWidth={1.5} className="size-12" />
  </div>
)

const mediaPlaceholder = (
  <div
    role="img"
    aria-label="Contact media placeholder"
    className="size-full bg-muted"
  />
)

const photoMedia = (
  <div
    role="img"
    aria-label="Workspace photo"
    className="flex size-full items-center justify-center bg-gradient-to-br from-muted via-secondary to-muted text-muted-foreground"
  >
    <HugeiconsIcon icon={Image01Icon} strokeWidth={1.5} className="size-12" />
  </div>
)

const videoPreview = (
  <div
    role="img"
    aria-label="Video call preview"
    className="flex size-full items-center justify-center bg-muted text-muted-foreground"
  >
    <HugeiconsIcon icon={PlayIcon} strokeWidth={2} className="size-5" />
  </div>
)

const mapPinPositions = [
  'left-[18%] top-[34%]',
  'left-[32%] top-[62%]',
  'left-[47%] top-[31%]',
  'left-[64%] top-[65%]',
  'left-[77%] top-[75%]',
]

const contactMap = (
  <div className="relative">
    {worldMap}
    {mapPinPositions.map((position) => (
      <span
        key={position}
        aria-hidden="true"
        className={`absolute ${position} -translate-x-1/2 -translate-y-1/2 text-foreground`}
      >
        <HugeiconsIcon
          icon={MapPinIcon}
          strokeWidth={2}
          className="size-3 fill-current"
        />
      </span>
    ))}
  </div>
)

const avatars = (
  <AvatarGroup aria-hidden="true">
    {['AM', 'EC', 'ST'].map((initials) => (
      <Avatar key={initials} size="sm">
        <AvatarFallback className="text-foreground">{initials}</AvatarFallback>
      </Avatar>
    ))}
  </AvatarGroup>
)

export {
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
}
