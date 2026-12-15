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
