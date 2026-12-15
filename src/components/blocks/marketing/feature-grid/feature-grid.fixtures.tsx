import { HugeiconsIcon } from '@hugeicons/react'
import {
  Analytics01Icon,
  CloudIcon,
  CodeIcon,
  FlashIcon,
  Rocket01Icon,
  Shield01Icon,
} from '@hugeicons/core-free-icons'
import type { FeatureItem } from '../../types'

function createMedia(label: string) {
  return (
    <div
      role="img"
      aria-label={label}
      className="flex size-full items-center justify-center bg-gradient-to-br from-muted to-secondary p-4 text-center text-sm font-medium text-muted-foreground"
    >
      {label}
    </div>
  )
}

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

const longFeatureItems: FeatureItem[] = featureItems.map((item, index) =>
  index === 0
    ? {
        ...item,
        title:
          'Composable sections that stay visually consistent across every campaign and landing page',
        description:
          'Assemble pages from blocks that share layout primitives, design tokens, and typed content contracts so every team can move quickly without drifting from the system.',
      }
    : item,
)

export { createMedia, featureItems, iconItems, longFeatureItems }
