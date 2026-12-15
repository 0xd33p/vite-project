import { HugeiconsIcon } from '@hugeicons/react'
import {
  Analytics01Icon,
  CloudIcon,
  CodeIcon,
  FlashIcon,
  Rocket01Icon,
  Shield01Icon,
} from '@hugeicons/core-free-icons'
import preview from '../../../../../.storybook/preview'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { LogoCloud, type LogoItem } from './logo-cloud'

const logos: LogoItem[] = [
  { name: 'Northstar', href: '#northstar' },
  { name: 'Fieldwork' },
  { name: 'Atlas Labs' },
  { name: 'Orbit' },
  { name: 'Copperline' },
]

const icons = [
  Rocket01Icon,
  CodeIcon,
  FlashIcon,
  Shield01Icon,
  Analytics01Icon,
  CloudIcon,
]

const iconLogos: LogoItem[] = icons.map((icon, index) => ({
  name: [
    'Northstar',
    'Fieldwork',
    'Atlas Labs',
    'Orbit',
    'Copperline',
    'Quanta',
  ][index]!,
  icon: <HugeiconsIcon icon={icon} strokeWidth={2} />,
}))

const meta = preview.meta({
  title: 'Blocks/Marketing/Social Proof/Logo Cloud',
  component: LogoCloud,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Trusted by teams',
    title: 'Built for product teams of every size',
    description:
      'From early-stage startups to established platforms, teams rely on shared components.',
    logos,
    columns: 'five',
    variant: 'default',
  },
})

export const Default = meta.story()

export const WithIcons = meta.story({
  render: (args) => <LogoCloud {...args} logos={iconLogos} />,
})

export const Muted = meta.story({
  args: {
    variant: 'muted',
    description:
      'A compact social proof strip for landing pages and pricing sections.',
  },
})

export const FourColumns = meta.story({
  args: {
    columns: 'four',
    logos: logos.slice(0, 4),
  },
})

export const Inline = meta.story({
  args: {
    layout: 'inline',
    eyebrow: undefined,
    title: undefined,
    description: 'Trusted by leading companies',
    logos,
  },
})

export const InlineWithMedia = meta.story({
  args: {
    layout: 'inline',
    eyebrow: undefined,
    title: 'Trusted by leading teams',
    description:
      'Companies of every size use shared sections to keep their product pages consistent.',
    columns: 'four',
    logos: logos.slice(0, 4),
  },
  render: (args) => (
    <LogoCloud
      {...args}
      media={
        <div className="flex aspect-[21/9] w-full items-center justify-center bg-muted text-sm font-medium text-muted-foreground">
          Customer story showcase
        </div>
      }
    />
  ),
})

export const WithoutHeader = meta.story({
  args: {
    eyebrow: undefined,
    title: undefined,
    description: undefined,
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    logos: [],
  },
  render: (args) => (
    <LogoCloud
      {...args}
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No logos yet</EmptyTitle>
            <EmptyDescription>
              Add customer logos to populate this section.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      }
    />
  ),
})
