import preview from '../../../.storybook/preview'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  Calendar01Icon,
  CheckmarkCircle02Icon,
  Link01Icon,
} from '@hugeicons/core-free-icons'
import { Marker, MarkerContent, MarkerIcon } from './marker'

const meta = preview.meta({
  component: Marker,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: {
    variant: 'default',
  },
})

export const Default = meta.story({
  render: (args) => (
    <Marker {...args} className="w-80">
      <MarkerIcon>
        <HugeiconsIcon icon={Calendar01Icon} strokeWidth={2} />
      </MarkerIcon>
      <MarkerContent>Today, 15 December</MarkerContent>
    </Marker>
  ),
})

export const Separator = meta.story({
  args: {
    variant: 'separator',
  },
  render: (args) => (
    <Marker {...args} className="w-80">
      <MarkerContent>New messages</MarkerContent>
    </Marker>
  ),
})

export const Border = meta.story({
  args: {
    variant: 'border',
  },
  render: (args) => (
    <Marker {...args} className="w-80">
      <MarkerIcon>
        <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} />
      </MarkerIcon>
      <MarkerContent>All changes saved</MarkerContent>
    </Marker>
  ),
})

export const Variants = meta.story({
  render: () => (
    <div className="flex w-80 flex-col gap-5">
      <Marker>
        <MarkerIcon>
          <HugeiconsIcon icon={Calendar01Icon} strokeWidth={2} />
        </MarkerIcon>
        <MarkerContent>Yesterday</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>Earlier this week</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerIcon>
          <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} />
        </MarkerIcon>
        <MarkerContent>Unread activity</MarkerContent>
      </Marker>
    </div>
  ),
})

export const WithLink = meta.story({
  args: {
    variant: 'border',
  },
  render: (args) => (
    <Marker {...args} className="w-80">
      <MarkerIcon>
        <HugeiconsIcon icon={Link01Icon} strokeWidth={2} />
      </MarkerIcon>
      <MarkerContent>
        Breaking change documented in <a href="#release-notes">release notes</a>
      </MarkerContent>
    </Marker>
  ),
})
