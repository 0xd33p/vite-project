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
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import { FeatureGrid } from './feature-grid'
import type { FeatureItem } from '../../types'

const featureItems: FeatureItem[] = [
  {
    title: 'Composable sections',
    description:
      'Assemble pages from blocks that share layout primitives and design tokens.',
  },
  {
    title: 'Typed content contracts',
    description:
      'Pass content through explicit props so every section stays predictable.',
  },
  {
    title: 'Responsive by default',
    description:
      'Grids and spacing adapt from phone width to wide desktop screens.',
  },
  {
    title: 'Accessible primitives',
    description:
      'Interactive elements come from the shared UI library with built-in states.',
  },
  {
    title: 'Tested in isolation',
    description:
      'Each block has stories and assertions that run in a real browser.',
  },
  {
    title: 'Theme aware',
    description:
      'Colors and surfaces follow semantic tokens across light and dark modes.',
  },
]

const iconItems: FeatureItem[] = featureItems.map((item, index) => ({
  ...item,
  icon: (
    <HugeiconsIcon
      icon={
        [
          Rocket01Icon,
          CodeIcon,
          FlashIcon,
          Shield01Icon,
          Analytics01Icon,
          CloudIcon,
        ][index] ?? Rocket01Icon
      }
      strokeWidth={2}
    />
  ),
}))

const meta = preview.meta({
  title: 'Blocks/Marketing/Features/Feature Grid',
  component: FeatureGrid,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    eyebrow: 'Platform',
    title: 'Everything you need to ship faster',
    description:
      'Shared building blocks keep every page consistent while leaving room for product-specific composition.',
    items: featureItems,
    columns: 'three',
    align: 'left',
  },
})

export const Default = meta.story()

export const WithIcons = meta.story({
  render: (args) => <FeatureGrid {...args} items={iconItems} />,
})

export const TwoColumns = meta.story({
  args: {
    columns: 'two',
    items: featureItems.slice(0, 4),
  },
})

export const FourColumns = meta.story({
  args: {
    columns: 'four',
    items: featureItems.slice(0, 4),
  },
})

export const Centered = meta.story({
  args: {
    align: 'center',
    columns: 'two',
    items: featureItems.slice(0, 4),
  },
})

export const Plain = meta.story({
  args: {
    layout: 'plain',
    align: 'center',
    items: iconItems,
  },
})

export const Split = meta.story({
  args: {
    layout: 'split',
    columns: 'two',
    items: iconItems.slice(0, 4),
  },
})

const mediaItems: FeatureItem[] = [
  {
    title: 'Smarter analytics',
    description:
      'Gain clear insights into the habits that help you stay focused and make better decisions.',
    media: (
      <div className="flex size-full items-center justify-center bg-muted text-sm font-medium text-muted-foreground">
        Analytics preview
      </div>
    ),
  },
  {
    title: 'Seamless workflow',
    description:
      'Stay in the zone without constant context switching, so you can focus on impactful work.',
    media: (
      <div className="flex size-full items-center justify-center bg-muted text-sm font-medium text-muted-foreground">
        Workflow preview
      </div>
    ),
  },
  {
    title: 'Team alignment',
    description:
      'Keep everyone on the same page with shared workspace views and lightweight updates.',
    media: (
      <div className="flex size-full items-center justify-center bg-muted text-sm font-medium text-muted-foreground">
        Team preview
      </div>
    ),
  },
]

export const Alternating = meta.story({
  args: {
    layout: 'alternating',
    items: mediaItems,
  },
})

export const EmptyState = meta.story({
  name: 'Empty',
  args: {
    items: [],
  },
  render: (args) => (
    <FeatureGrid
      {...args}
      emptyState={
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <HugeiconsIcon icon={Rocket01Icon} strokeWidth={2} />
            </EmptyMedia>
            <EmptyTitle>No features yet</EmptyTitle>
            <EmptyDescription>
              Add feature items to populate this section.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      }
    />
  ),
})

export const LongContent = meta.story({
  args: {
    title:
      'Everything your team needs to plan, build, review, and ship accessible product pages',
    items: featureItems.map((item, index) =>
      index === 0
        ? {
            ...item,
            title:
              'Composable sections that stay visually consistent across every campaign and landing page',
            description:
              'Assemble pages from blocks that share layout primitives, design tokens, and typed content contracts so every team can move quickly without drifting from the system.',
          }
        : item,
    ),
  },
})
