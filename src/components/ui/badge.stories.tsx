import { HugeiconsIcon } from '@hugeicons/react'
import { CheckmarkCircle02Icon } from '@hugeicons/core-free-icons'
import preview from '../../../.storybook/preview'
import { Badge } from './badge'

const meta = preview.meta({
  component: Badge,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: {
    children: 'Badge',
    variant: 'default',
  },
})

export const Default = meta.story()

export const Variants = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="default">Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="ghost">Ghost</Badge>
      <Badge variant="link">Link</Badge>
    </div>
  ),
})

export const WithIcon = meta.story({
  render: () => (
    <Badge variant="secondary">
      <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} />
      Verified
    </Badge>
  ),
})
